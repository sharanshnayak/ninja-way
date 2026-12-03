import express from 'express';
import type { Request, Response } from 'express';
import http from 'http';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';
import { WebSocketServer, WebSocket } from 'ws';
import { GoogleGenAI, Modality, Type } from '@google/genai';

dotenv.config({ path: ['.env.local', '.env'] });

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const isProd = process.env.NODE_ENV === 'production';

// Resolve port: respect --port CLI arg, avoid colliding with NGINX_PORT in dev, default to 3000
function resolvePort(): number {
  const portFlagIdx = process.argv.indexOf('--port');
  if (portFlagIdx !== -1 && process.argv[portFlagIdx + 1]) {
    const parsed = parseInt(process.argv[portFlagIdx + 1], 10);
    if (!Number.isNaN(parsed)) return parsed;
  }
  if (!isProd) {
    const defaultPort = process.env.DEFAULT_APP_PORT || '3000';
    if (!process.env.PORT || process.env.PORT === process.env.NGINX_PORT) {
      return parseInt(defaultPort, 10);
    }
  }
  return parseInt(process.env.PORT || '3000', 10);
}

const PORT = resolvePort();

const app = express();
const server = http.createServer(app);

// Increase payload limits for image base64 handling
app.use(express.json({ limit: '25mb' }));
app.use(express.urlencoded({ extended: true, limit: '25mb' }));

// Immediate health endpoint so startup probes succeed in <50ms
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', port: PORT, mode: isProd ? 'production' : 'development' });
});

// ----------------------------------------------------------------------
// 0B. FEEDBACK SYSTEM API (Path-confined storage + optional Gmail SMTP delivery)
// ----------------------------------------------------------------------
const FEEDBACK_DATA_DIR = path.resolve(__dirname, 'data');
const FEEDBACK_LOG_FILE = path.resolve(FEEDBACK_DATA_DIR, 'feedback-submissions.json');
const ALLOWED_FEEDBACK_CATEGORIES = new Set([
  'Bug Report',
  'Feature Suggestion',
  'Question / Content Issue',
  'Virtual Lab Issue',
  'General Feedback',
]);

const feedbackRateMap = new Map<string, number[]>();
const FEEDBACK_RATE_WINDOW_MS = 15 * 60 * 1000;
const FEEDBACK_RATE_MAX = 8;

function sanitizeHeaderLine(input: unknown, maxLen: number): string {
  return String(input ?? '')
    .replace(/[\r\n\x00-\x1f\x7f]/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function getFeedbackRecipientEmail(): string {
  const candidate = sanitizeHeaderLine(process.env.FEEDBACK_RECIPIENT_EMAIL, 160);
  if (candidate && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(candidate)) {
    return candidate;
  }
  return 'jee121uzumaki@gmail.com';
}

function getMailTransportConfig(): { user: string; pass: string; host?: string; port?: number } | null {
  const gmailUser = (process.env.GMAIL_USER || process.env.SMTP_USER || '').trim();
  const gmailPass = (process.env.GMAIL_APP_PASSWORD || process.env.SMTP_PASS || '').trim();
  if (!gmailUser || !gmailPass) {
    return null;
  }
  const host = (process.env.SMTP_HOST || '').trim() || undefined;
  const parsedPort = process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT, 10) : undefined;
  return { user: gmailUser, pass: gmailPass, host, port: parsedPort };
}

function appendFeedbackToServerStore(entry: Record<string, unknown>): void {
  const dirsToTry = [FEEDBACK_DATA_DIR, path.resolve(os.tmpdir(), 'ninja-way-feedback')];
  for (const dir of dirsToTry) {
    try {
      const targetFile = path.resolve(dir, 'feedback-submissions.json');
      if (!targetFile.startsWith(dir + path.sep)) {
        continue;
      }
      fs.mkdirSync(dir, { recursive: true });
      let existing: unknown[] = [];
      if (fs.existsSync(targetFile)) {
        try {
          const parsed = JSON.parse(fs.readFileSync(targetFile, 'utf-8'));
          if (Array.isArray(parsed)) existing = parsed;
        } catch (_) {
          existing = [];
        }
      }
      existing.unshift(entry);
      fs.writeFileSync(targetFile, JSON.stringify(existing.slice(0, 500), null, 2), 'utf-8');
      return;
    } catch (_) {
      // Fallback to tmpdir if container workdir is read-only
    }
  }
}

app.get('/api/feedback/status', (_req: Request, res: Response) => {
  res.json({
    emailDeliveryConfigured: Boolean(getMailTransportConfig()),
  });
});

app.post('/api/feedback', async (req: Request, res: Response) => {
  try {
    const clientIp = String(req.ip || req.socket.remoteAddress || 'unknown');
    const nowMs = Date.now();
    const recentTimestamps = (feedbackRateMap.get(clientIp) || []).filter(
      (ts) => nowMs - ts < FEEDBACK_RATE_WINDOW_MS
    );
    if (recentTimestamps.length >= FEEDBACK_RATE_MAX) {
      return res.status(429).json({
        error: 'Too many feedback submissions in a short period. Please wait a few minutes and try again.',
      });
    }
    recentTimestamps.push(nowMs);
    feedbackRateMap.set(clientIp, recentTimestamps);

    const { category, subject, message, rating, senderName, replyEmail, deviceContext } =
      req.body ?? {};

    if (typeof category !== 'string' || !ALLOWED_FEEDBACK_CATEGORIES.has(category)) {
      return res.status(400).json({ error: 'Invalid feedback category.' });
    }

    const cleanSubject = sanitizeHeaderLine(subject, 140);
    if (cleanSubject.length < 3) {
      return res.status(400).json({ error: 'Subject must be at least 3 characters.' });
    }

    const cleanMessage = String(message ?? '')
      .replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/g, '')
      .trim()
      .slice(0, 4000);
    if (cleanMessage.length < 10) {
      return res.status(400).json({ error: 'Message must be at least 10 characters.' });
    }

    const cleanSender = sanitizeHeaderLine(senderName || 'Ninja Way User', 80) || 'Ninja Way User';
    const cleanReplyEmail = replyEmail ? sanitizeHeaderLine(replyEmail, 120) : undefined;
    if (cleanReplyEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanReplyEmail)) {
      return res.status(400).json({ error: 'Reply email format is invalid.' });
    }

    const numericRating =
      typeof rating === 'number' && Number.isInteger(rating) && rating >= 1 && rating <= 5
        ? rating
        : undefined;

    const safeContext = {
      displayMode: sanitizeHeaderLine(deviceContext?.displayMode, 24) || 'unknown',
      themeId: sanitizeHeaderLine(deviceContext?.themeId, 32) || 'unknown',
      viewport: sanitizeHeaderLine(deviceContext?.viewport, 32) || 'unknown',
    };

    const feedbackId = `fb-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const createdAt = new Date().toISOString();
    const recipientEmail = getFeedbackRecipientEmail();
    const mailConfig = getMailTransportConfig();
    let emailSent = false;

    if (mailConfig) {
      try {
        const transporter = mailConfig.host
          ? nodemailer.createTransport({
              host: mailConfig.host,
              port: mailConfig.port || 465,
              secure: (mailConfig.port || 465) === 465,
              auth: { user: mailConfig.user, pass: mailConfig.pass },
            })
          : nodemailer.createTransport({
              service: 'gmail',
              auth: { user: mailConfig.user, pass: mailConfig.pass },
            });

        const textBody = [
          `NINJA WAY Feedback Submission`,
          `-----------------------------`,
          `ID: ${feedbackId}`,
          `Submitted At: ${createdAt}`,
          `Category: ${category}`,
          `Rating: ${numericRating ? `${numericRating}/5` : 'Not specified'}`,
          `From: ${cleanSender}`,
          `Reply Email: ${cleanReplyEmail || 'Not provided'}`,
          `Environment: ${safeContext.displayMode} | Theme: ${safeContext.themeId} | Viewport: ${safeContext.viewport}`,
          ``,
          `Subject: ${cleanSubject}`,
          ``,
          `Message:`,
          cleanMessage,
        ].join('\n');

        await transporter.sendMail({
          from: `"NINJA WAY Feedback" <${mailConfig.user}>`,
          to: recipientEmail,
          ...(cleanReplyEmail ? { replyTo: cleanReplyEmail } : {}),
          subject: `[NINJA WAY - ${category}] ${cleanSubject}`,
          text: textBody,
        });
        emailSent = true;
      } catch (mailErr) {
        console.error('Feedback Gmail SMTP delivery error:', mailErr);
      }
    }

    appendFeedbackToServerStore({
      id: feedbackId,
      createdAt,
      category,
      subject: cleanSubject,
      message: cleanMessage,
      rating: numericRating,
      senderName: cleanSender,
      replyEmail: cleanReplyEmail,
      deviceContext: safeContext,
      emailSent,
    });

    return res.status(201).json({
      ok: true,
      id: feedbackId,
      createdAt,
      deliveryStatus: emailSent ? 'emailed' : 'saved_on_server',
      emailConfigured: Boolean(mailConfig),
      recipientEmail: emailSent ? undefined : recipientEmail,
    });
  } catch (err: any) {
    console.error('Feedback API Error:', err);
    return res.status(500).json({ error: 'Failed to record feedback submission.' });
  }
});

// Lazy-initialized server-side Google GenAI client so server boots even if env key is injected late
let aiClient: GoogleGenAI | null = null;
function getAI(): GoogleGenAI {
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY || '',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// ----------------------------------------------------------------------
// 1. MULTI-TURN CHAT & SEARCH GROUNDING API
// Models: gemini-4-hydrogen, gemini-3.1-flash-lite, gemini-4-neon, gemini-4-carbon, gemini-4-argon
// ----------------------------------------------------------------------
const VALID_CHAT_MODELS = [
  'gemini-4-hydrogen',
  'gemini-3.1-flash-lite',
  'gemini-4-neon',
  'gemini-4-carbon',
  'gemini-4-argon',
];

function formatGeminiError(error: any): string {
  const raw = error?.message || String(error || 'Unknown error');
  if (raw.includes('API_KEY_INVALID') || raw.includes('PERMISSION_DENIED') || raw.includes('403')) {
    return 'Gemini API key is missing or invalid. Please check GEMINI_API_KEY in Settings > Secrets.';
  }
  if (raw.includes('RESOURCE_EXHAUSTED') || raw.includes('429')) {
    return 'Rate limit or quota reached for the selected model. Try switching to gemini-4-hydrogen or wait a moment.';
  }
  return raw;
}

app.post('/api/chat', async (req: Request, res: Response) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        error: 'GEMINI_API_KEY is not set on the server. Configure it in Settings > Secrets.',
      });
    }

    const { messages, model = 'gemini-4-hydrogen', systemInstruction, useSearch = false } = req.body;

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'Messages array is required.' });
    }

    // Transform messages to Gemini contents format
    const contents = messages.map((m: { role: string; text: string }) => ({
      role: m.role === 'model' || m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.text }],
    }));

    // Choose target model and prepare configuration
    let targetModel = VALID_CHAT_MODELS.includes(model) ? model : 'gemini-4-hydrogen';

    const config: any = {};

    if (systemInstruction) {
      config.systemInstruction = systemInstruction;
    }

    // Apply Google Search grounding if requested
    if (useSearch) {
      targetModel = 'gemini-4-hydrogen';
      config.tools = [{ googleSearch: {} }];
    }

    // Resilient invocation with automatic retry on 503/429 spikes and model fallback
    const candidateModels = Array.from(
      new Set([targetModel, 'gemini-4-hydrogen', 'gemini-3.1-flash-lite'])
    );

    let lastError: any = null;

    for (const m of candidateModels) {
      const modelConfig = { ...config };
      if (m === 'gemini-3.1-flash-lite' && modelConfig.tools) {
        delete modelConfig.tools;
      }

      for (let attempt = 0; attempt < 2; attempt++) {
        try {
          const response = await getAI().models.generateContent({
            model: m,
            contents,
            config: modelConfig,
          });

          return res.json({
            text: response.text || '',
            model: m,
            groundingChunks: response.candidates?.[0]?.groundingMetadata?.groundingChunks || [],
            fallbackUsed: m !== targetModel,
          });
        } catch (err: any) {
          lastError = err;
          const errMsg = err?.message || String(err);
          const isTransient = errMsg.includes('503') || errMsg.includes('high demand') || errMsg.includes('429') || errMsg.includes('RESOURCE_EXHAUSTED');
          if (isTransient && attempt === 0) {
            await new Promise((resolve) => setTimeout(resolve, 800));
            continue;
          }
          break;
        }
      }
    }

    throw lastError;
  } catch (error: any) {
    console.error('Chat API Error:', error);
    return res.status(500).json({
      error: formatGeminiError(error),
    });
  }
});

// Real-Time Token Streaming Endpoint (Server-Sent Events)
app.post('/api/chat/stream', async (req: Request, res: Response) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        error: 'GEMINI_API_KEY is not set on the server. Configure it in Settings > Secrets.',
      });
    }

    const { messages, model = 'gemini-4-hydrogen', systemInstruction, useSearch = false } = req.body;

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'Messages array is required.' });
    }

    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders();

    const contents = messages.map((m: { role: string; text: string }) => ({
      role: m.role === 'model' || m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.text }],
    }));

    let targetModel = VALID_CHAT_MODELS.includes(model) ? model : 'gemini-4-hydrogen';

    const config: any = {};
    if (systemInstruction) {
      config.systemInstruction = systemInstruction;
    }
    if (useSearch) {
      targetModel = 'gemini-4-hydrogen';
      config.tools = [{ googleSearch: {} }];
    }

    const streamChain = Array.from(
      new Set([targetModel, 'gemini-4-hydrogen', 'gemini-3.1-flash-lite'])
    );

    let lastStreamErr: any = null;
    for (const m of streamChain) {
      const mConfig = { ...config };
      if (m === 'gemini-3.1-flash-lite' && mConfig.tools) {
        delete mConfig.tools;
      }
      try {
        const responseStream = await getAI().models.generateContentStream({
          model: m,
          contents,
          config: mConfig,
        });

        let streamedAnyChunk = false;
        for await (const chunk of responseStream) {
          if (chunk.text) {
            streamedAnyChunk = true;
            res.write(`data: ${JSON.stringify({ text: chunk.text, model: m })}\n\n`);
          }
          const grounding = chunk.candidates?.[0]?.groundingMetadata?.groundingChunks;
          if (grounding && grounding.length > 0) {
            res.write(`data: ${JSON.stringify({ groundingChunks: grounding })}\n\n`);
          }
        }
        if (streamedAnyChunk) {
          res.write('data: [DONE]\n\n');
          res.end();
          return;
        }
      } catch (streamErr: any) {
        lastStreamErr = streamErr;
        console.warn(`Stream model ${m} failed:`, streamErr?.message || streamErr);
      }
    }

    res.write(`data: ${JSON.stringify({ error: formatGeminiError(lastStreamErr) })}\n\n`);
    res.write('data: [DONE]\n\n');
    res.end();
  } catch (error: any) {
    console.error('Chat Stream API Error:', error);
    if (!res.headersSent) {
      return res.status(500).json({ error: formatGeminiError(error) });
    }
    res.write(`data: ${JSON.stringify({ error: formatGeminiError(error) })}\n\n`);
    res.end();
  }
});

// ----------------------------------------------------------------------
// 2. JUJUTSU FORMULA SHEET MAKER API (gemini-4-hydrogen)
// ----------------------------------------------------------------------
const ALLOWED_FORMULA_SUBJECTS = new Set(['Physics', 'Chemistry', 'Mathematics']);

app.post('/api/formula-sheet', async (req: Request, res: Response) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        error: 'GEMINI_API_KEY is not set on the server. Configure it in Settings > Secrets.',
      });
    }

    const rawSubject = String(req.body?.subject || '').trim();
    const rawChapter = String(req.body?.chapterName || '').trim().slice(0, 120);
    const isCustomChapter = Boolean(req.body?.isCustomChapter);

    if (!ALLOWED_FORMULA_SUBJECTS.has(rawSubject)) {
      return res.status(400).json({
        error: 'Subject must be Physics, Chemistry, or Mathematics.',
      });
    }

    if (rawChapter.length < 2) {
      return res.status(400).json({
        error: 'Please select or enter a valid chapter name (at least 2 characters).',
      });
    }

    const prompt = `You are an elite JEE Main & JEE Advanced academic author crafting an authentic, comprehensive, mathematically accurate Formula Sheet for NINJA WAY.

Subject: ${rawSubject}
Chapter: ${rawChapter}
${isCustomChapter ? 'Note: The student entered a custom chapter/topic name; stick strictly to established syllabus content matching that topic without inventing non-existent topics.' : 'Follow the official NTA JEE Main & JEE Advanced syllabus strictly.'}

CRITICAL FORMATTING & EDUCATIONAL ACCURACY RULES:
1. NEVER write placeholder formulas or invent syllabus topics. Every equation, constant, unit, and condition must be mathematically verified.
2. Use crisp Unicode math notation directly (e.g., θ, ω, μ₀, ε₀, Δ, π, √, ², ³, ⁻¹ , →, ⇒, ≈, ≥, ≤, ∫, ∑, °, ×, ÷) and clear readable parenthesized expressions like (G·M·m) / r² or ½·m·v². NEVER output raw LaTeX backslashes like \\frac or $...$.
3. Organize formulas into 3 to 5 logical topic-wise sections covering the full chapter depth.
4. For EVERY formula entry provide:
   - Exact formula name & equation
   - Clear explanation of what the formula computes and when it applies
   - Explicit definitions of important variables (e.g. "m = mass (kg)", "r = radius (m)")
   - SI units wherever applicable (or "Dimensionless" / N/A if purely dimensionless mathematics)
   - Important mathematical relationships (proportionalities, limiting trends, vector/calculus links)
   - Special cases and validity conditions (e.g. valid for uniform field, small angles θ << 1 rad, reversible isothermal ideal gas, etc.)
   - Mark the highest-yield exam formulas with isKeyFormula: true.
5. Also populate:
   - shortcutsAndTricks: 4 to 6 genuine JEE problem-solving shortcuts, dimensional checks, or rapid calculation tricks.
   - jeeConcepts: 4 to 6 core JEE Main & JEE Advanced conceptual pillars / multi-concept links.
   - commonMistakes: 4 to 6 frequent student sign traps, unit errors, and boundary-condition mistakes.`;

    const candidateModels = ['gemini-4-hydrogen', 'gemini-3.1-flash-lite'];
    let lastError: any = null;

    for (const modelName of candidateModels) {
      try {
        const response = await getAI().models.generateContent({
          model: modelName,
          contents: prompt,
          config: {
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                overview: { type: Type.STRING },
                sections: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      sectionTitle: { type: Type.STRING },
                      summary: { type: Type.STRING },
                      formulas: {
                        type: Type.ARRAY,
                        items: {
                          type: Type.OBJECT,
                          properties: {
                            name: { type: Type.STRING },
                            formula: { type: Type.STRING },
                            explanation: { type: Type.STRING },
                            variables: { type: Type.ARRAY, items: { type: Type.STRING } },
                            siUnits: { type: Type.STRING },
                            relationship: { type: Type.STRING },
                            specialCases: { type: Type.ARRAY, items: { type: Type.STRING } },
                            isKeyFormula: { type: Type.BOOLEAN },
                          },
                          required: [
                            'name',
                            'formula',
                            'explanation',
                            'variables',
                            'siUnits',
                            'relationship',
                            'specialCases',
                            'isKeyFormula',
                          ],
                        },
                      },
                    },
                    required: ['sectionTitle', 'formulas'],
                  },
                },
                shortcutsAndTricks: { type: Type.ARRAY, items: { type: Type.STRING } },
                jeeConcepts: { type: Type.ARRAY, items: { type: Type.STRING } },
                commonMistakes: { type: Type.ARRAY, items: { type: Type.STRING } },
              },
              required: [
                'overview',
                'sections',
                'shortcutsAndTricks',
                'jeeConcepts',
                'commonMistakes',
              ],
            },
          },
        });

        const parsed = JSON.parse(response.text || '{}');
        if (!Array.isArray(parsed.sections) || parsed.sections.length === 0) {
          throw new Error('Model returned empty formula sections.');
        }

        return res.json({
          sheet: {
            subject: rawSubject,
            chapterName: rawChapter,
            isCustomChapter,
            overview: String(parsed.overview || ''),
            sections: parsed.sections,
            shortcutsAndTricks: Array.isArray(parsed.shortcutsAndTricks)
              ? parsed.shortcutsAndTricks
              : [],
            jeeConcepts: Array.isArray(parsed.jeeConcepts) ? parsed.jeeConcepts : [],
            commonMistakes: Array.isArray(parsed.commonMistakes) ? parsed.commonMistakes : [],
            modelUsed: modelName,
          },
        });
      } catch (err: any) {
        lastError = err;
        console.warn(`Formula sheet generation attempt (${modelName}) failed:`, err?.message || err);
      }
    }

    throw lastError;
  } catch (error: any) {
    console.error('Formula Sheet API Error:', error);
    return res.status(500).json({
      error: formatGeminiError(error),
    });
  }
});

// ----------------------------------------------------------------------
// 2B. VIRTUAL LAB QUESTION-TO-EXPERIMENT & CUSTOM LAB GEMINI ENDPOINTS
// ----------------------------------------------------------------------
app.post('/api/lab/parse-question', async (req: Request, res: Response) => {
  try {
    const { questionText = '', imageBase64, mimeType = 'image/png', subjectHint, chapterHint } = req.body;

    if (!questionText.trim() && !imageBase64) {
      return res.status(400).json({ error: 'Provide question text or an uploaded image/PDF.' });
    }

    const parts: any[] = [];
    if (imageBase64) {
      const cleanData = String(imageBase64).replace(/^data:[^;]+;base64,/, '');
      parts.push({
        inlineData: {
          data: cleanData,
          mimeType,
        },
      });
    }

    const promptText = `Analyze this JEE Physics or Chemistry problem thoroughly as an interactive scientific simulator engine.
Question text (if provided): "${questionText}"
Subject hint: ${subjectHint || 'Auto-detect'} · Chapter hint: ${chapterHint || 'Auto-detect'}

Rules:
1. Extract ONLY exact given numbers, units, formulas, laws, chemical substances, and reaction conditions present in the question/image. NEVER invent missing essential values.
2. If essential physical/chemical parameters or an unattached referenced diagram are missing, list them clearly in "missingOrAmbiguous".
3. Classify labStatus STRICTLY as one of:
   - "LAB AVAILABLE": Dynamic physical/chemical experiment (inclined plane, projectile, pulley, pendulum, circular motion, boat drag/river, collision, spring/work-energy, fluids, circuits, optics, acid-base, indicator, titration, precipitation, electrochemistry, chemical equilibrium, kinetics).
   - "CONCEPT VISUALIZATION": Spatial/structural/field visual concept (VSEPR 3D geometry, Bohr atom/orbitals/periodic trends, Coulomb electric field lines).
   - "NOT SUITABLE FOR LAB": Purely theoretical, nomenclature/IUPAC, isomer counting, assertion-reason, dimensional analysis, pure statement trivia, or purely symbolic algebra with no matching apparatus.
4. For Physics, map physicsTopicId from: [inclined_plane, free_fall, vertical_motion, projectile_motion, horizontal_projectile, circular_motion, banking_roads, static_kinetic_friction, connected_blocks, atwood_machine, wedge_block, work_energy_theorem, conservation_energy, spring_mass, collisions, centre_of_mass, rolling_motion, satellite_motion, escape_velocity, keplers_laws, simple_pendulum, shm, standing_waves, doppler_effect, archimedes_principle, bernoullis_principle, torricellis_theorem, boat_water_resistance, terminal_velocity, capillary_action, calorimetry, thermal_expansion, conduction, radiation, ktg, pv_diagrams, carnot_engine, electric_field, capacitor_rc, wheatstone_bridge, magnetic_force, ac_circuits, transformers, snells_law, prism_deviation, lens_formula, ydse, photoelectric_effect, bohr_model, radioactive_decay]. Also emit extracted numeric simulation parameters in physicsParamsList (keys like mass, m1, m2, angle, mu, u, v0, u1, u2, e, length, height, h0, radius, width, dragK, k, emf, r1, capUF, lambdaNm).
5. For Chemistry, set chemistryMode from: [reaction, indicator, titration, electrochemistry, equilibrium, molecule_vsepr, atomic_periodic, kinetics], map chemistryReactionId if wet-lab ([hcl_naoh, agno3_hcl, pbno3_ki, bacl2_na2so4, fecl3_kscn, cuso4_naoh, kmno4_h2c2o4, na2co3_hcl, zn_hcl]), and populate chemistryParams.`;

    parts.push({ text: promptText });

    const response = await getAI().models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: { parts },
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            questionTextExtracted: { type: Type.STRING },
            subject: { type: Type.STRING, enum: ['Physics', 'Chemistry'] },
            chapter: { type: Type.STRING },
            topic: { type: Type.STRING },
            concept: { type: Type.STRING },
            labStatus: {
              type: Type.STRING,
              enum: ['LAB AVAILABLE', 'CONCEPT VISUALIZATION', 'NOT SUITABLE FOR LAB'],
            },
            eligibilityReason: { type: Type.STRING },
            confidence: { type: Type.STRING, enum: ['high', 'medium', 'low'] },
            extractedValues: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  label: { type: Type.STRING },
                  symbol: { type: Type.STRING },
                  value: { type: Type.STRING },
                  unit: { type: Type.STRING },
                },
                required: ['label', 'symbol', 'value', 'unit'],
              },
            },
            unknownQuantities: { type: Type.ARRAY, items: { type: Type.STRING } },
            formulas: { type: Type.ARRAY, items: { type: Type.STRING } },
            scientificLaws: { type: Type.ARRAY, items: { type: Type.STRING } },
            chemicalSubstances: { type: Type.ARRAY, items: { type: Type.STRING } },
            reactionConditions: { type: Type.ARRAY, items: { type: Type.STRING } },
            diagramContext: { type: Type.STRING },
            missingOrAmbiguous: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            physicsTopicId: { type: Type.STRING },
            physicsParamsList: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  key: { type: Type.STRING },
                  value: { type: Type.NUMBER },
                },
                required: ['key', 'value'],
              },
            },
            chemistryMode: {
              type: Type.STRING,
              enum: ['reaction', 'indicator', 'titration', 'electrochemistry', 'equilibrium', 'molecule_vsepr', 'atomic_periodic', 'kinetics'],
            },
            chemistryReactionId: { type: Type.STRING },
            chemistryParams: {
              type: Type.OBJECT,
              properties: {
                volA: { type: Type.NUMBER },
                molA: { type: Type.NUMBER },
                volB: { type: Type.NUMBER },
                molB: { type: Type.NUMBER },
                tempC: { type: Type.NUMBER },
                withIndicator: { type: Type.BOOLEAN },
                indicatorType: { type: Type.STRING, enum: ['phenolphthalein', 'methyl_orange', 'litmus'] },
                moleculeId: { type: Type.STRING },
                elementSymbol: { type: Type.STRING },
                anodeSpecies: { type: Type.STRING },
                cathodeSpecies: { type: Type.STRING },
                concAnode: { type: Type.NUMBER },
                concCathode: { type: Type.NUMBER },
                eqSystemId: { type: Type.STRING, enum: ['haber', 'no2_n2o4', 'pcl5', 'fe_scn'] },
                eqStress: { type: Type.STRING, enum: ['none', 'temp_up', 'temp_down', 'pressure_up', 'add_reactant'] },
              },
            },
            balancedEquation: { type: Type.STRING },
            stepByStepMath: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            whyItHappens: { type: Type.STRING },
            finalResultSummary: { type: Type.STRING },
          },
          required: ['subject', 'chapter', 'concept', 'labStatus', 'eligibilityReason', 'extractedValues', 'stepByStepMath', 'whyItHappens', 'finalResultSummary'],
        },
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    if (Array.isArray(parsed.physicsParamsList)) {
      const physicsParams: Record<string, number> = {};
      parsed.physicsParamsList.forEach((item: { key?: string; value?: number }) => {
        if (item?.key && typeof item.value === 'number' && Number.isFinite(item.value)) {
          physicsParams[item.key] = item.value;
        }
      });
      parsed.physicsParams = physicsParams;
    }
    return res.json(parsed);
  } catch (error: any) {
    console.error('Lab parse-question error:', error);
    return res.status(500).json({ error: error?.message || 'Failed to analyze question with Gemini.' });
  }
});

app.post('/api/lab/custom-generate', async (req: Request, res: Response) => {
  try {
    const { prompt = '', clarifications = '' } = req.body;
    if (!prompt.trim()) {
      return res.status(400).json({ error: 'Experiment description is required.' });
    }

    const instruction = `Convert this natural-language science lab request into a structured interactive simulation experiment.
Request: "${prompt}"
Additional user clarifications (if any): "${clarifications}"

CRITICAL SCIENTIFIC INTEGRITY RULE:
- Do NOT invent missing numerical constants that the user clearly left unspecified if they are essential to define the setup (e.g., if user asks "test acid with metal" without concentration/mass, either ask 1-2 short clarifying questions in clarifyingQuestions OR state explicit standard-state STP assumptions clearly in assumptions[]).
- Provide a valid JavaScript arithmetic formulaExpression using only variable symbols (e.g., "0.5 * k * x * x" or "(m * g * Math.sin(theta * Math.PI / 180))").`;

    const response = await getAI().models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: instruction,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            needsClarification: { type: Type.BOOLEAN },
            clarifyingQuestions: { type: Type.ARRAY, items: { type: Type.STRING } },
            name: { type: Type.STRING },
            discipline: { type: Type.STRING, enum: ['Physics', 'Chemistry'] },
            description: { type: Type.STRING },
            initialConditions: { type: Type.STRING },
            formulaExpression: { type: Type.STRING },
            outputLabel: { type: Type.STRING },
            outputUnit: { type: Type.STRING },
            equipment: { type: Type.ARRAY, items: { type: Type.STRING } },
            animationBehavior: {
              type: Type.STRING,
              enum: ['linear-motion', 'oscillation', 'projectile', 'circuit-flow', 'reaction-vessel'],
            },
            assumptions: { type: Type.ARRAY, items: { type: Type.STRING } },
            variables: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  symbol: { type: Type.STRING },
                  unit: { type: Type.STRING },
                  min: { type: Type.NUMBER },
                  max: { type: Type.NUMBER },
                  defaultValue: { type: Type.NUMBER },
                },
                required: ['name', 'symbol', 'unit', 'min', 'max', 'defaultValue'],
              },
            },
          },
          required: ['needsClarification', 'clarifyingQuestions', 'name', 'discipline', 'description', 'initialConditions', 'formulaExpression', 'outputLabel', 'outputUnit', 'equipment', 'animationBehavior', 'variables'],
        },
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    return res.json(parsed);
  } catch (error: any) {
    console.error('Lab custom-generate error:', error);
    return res.status(500).json({ error: error?.message || 'Failed to generate custom experiment.' });
  }
});

// ----------------------------------------------------------------------
// 3. WEBSOCKET SERVER FOR REAL-TIME VOICE CONVERSATIONS (gemini-3.8-live)
// ----------------------------------------------------------------------
const wss = new WebSocketServer({ noServer: true });

server.on('upgrade', (request, socket, head) => {
  const pathname = new URL(request.url || '', `http://${request.headers.host || 'localhost'}`).pathname;
  if (pathname === '/api/live' || pathname === '/live') {
    wss.handleUpgrade(request, socket, head, (ws) => {
      wss.emit('connection', ws, request);
    });
  } else {
    socket.destroy();
  }
});

wss.on('connection', async (clientWs: WebSocket) => {
  let session: any = null;
  let isClosed = false;

  const sendJson = (payload: Record<string, any>) => {
    if (!isClosed && clientWs.readyState === WebSocket.OPEN) {
      clientWs.send(JSON.stringify(payload));
    }
  };

  if (!process.env.GEMINI_API_KEY) {
    sendJson({
      type: 'error',
      message: 'GEMINI_API_KEY is missing on the server. Add your key in Settings > Secrets.',
    });
    clientWs.close();
    return;
  }

  // Register listeners immediately before async connect so no frames or close events are lost
  clientWs.on('message', (data: Buffer | string) => {
    try {
      if (!session || isClosed) return;
      const parsed = JSON.parse(data.toString());
      if (parsed.audio) {
        session.sendRealtimeInput({
          audio: {
            data: parsed.audio,
            mimeType: 'audio/pcm;rate=16000',
          },
        });
      } else if (typeof parsed.text === 'string' && parsed.text.trim()) {
        session.sendRealtimeInput({
          text: parsed.text.trim(),
        });
      }
    } catch (err) {
      console.error('Error sending live input to Gemini Live API:', err);
    }
  });

  clientWs.on('close', () => {
    isClosed = true;
    if (session) {
      try {
        session.close();
      } catch (_) {}
      session = null;
    }
  });

  sendJson({ type: 'status', message: 'Connecting to Kakashi Shinobi Voice Sensei...' });

  try {
    session = await getAI().live.connect({
      model: 'gemini-3.8-live',
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Zephyr' } },
        },
        inputAudioTranscription: {},
        outputAudioTranscription: {},
        systemInstruction:
          'You are Kakashi Sensei, the legendary Shinobi mentor and elite JEE academic coach in NINJA WAY. You speak directly, calmly, and clearly, offering concise spoken explanations for JEE Physics, Chemistry, and Mathematics while keeping formulas intuitive.',
      },
      callbacks: {
        onmessage: (message: any) => {
          if (isClosed) return;
          const content = message.serverContent;

          if (content?.inputTranscription?.text) {
            sendJson({ inputTranscript: content.inputTranscription.text });
          }
          if (content?.outputTranscription?.text) {
            sendJson({ outputTranscript: content.outputTranscription.text });
          }
          for (const part of content?.modelTurn?.parts ?? []) {
            if (part.inlineData?.data) {
              sendJson({ audio: part.inlineData.data });
            }
          }
          if (content?.turnComplete) {
            sendJson({ turnComplete: true });
          }
          if (content?.interrupted) {
            sendJson({ interrupted: true });
          }
        },
        onerror: (err: any) => {
          console.error('Gemini Live callback error:', err);
          sendJson({
            type: 'error',
            message: formatGeminiError(err) || 'Live voice stream encountered an error.',
          });
        },
        onclose: () => {
          if (!isClosed) {
            sendJson({ type: 'status', message: 'Live session ended.' });
          }
        },
      },
    });

    if (isClosed) {
      try {
        session.close();
      } catch (_) {}
      session = null;
      return;
    }

    sendJson({
      type: 'connected',
      message: 'Connected to Kakashi Voice Sensei! Speak freely.',
    });
  } catch (liveErr: any) {
    console.error('Failed to establish Live API session:', liveErr);
    sendJson({
      type: 'error',
      message: formatGeminiError(liveErr) || 'Could not connect to Gemini Live API.',
    });
    if (clientWs.readyState === WebSocket.OPEN) {
      clientWs.close();
    }
  }
});

// ----------------------------------------------------------------------
// 4. DEV MIDDLEWARE / STATIC ASSETS (Non-blocking port bind)
// ----------------------------------------------------------------------
async function startServer() {
  if (!isProd) {
    let viteMiddleware: any = null;
    const viteReady = import('vite')
      .then(({ createServer: createViteServer }) =>
        createViteServer({
          server: { middlewareMode: true },
          appType: 'spa',
        })
      )
      .then((vite) => {
        viteMiddleware = vite.middlewares;
        console.log('Vite dev middleware ready.');
        return vite;
      })
      .catch((err) => {
        console.error('Failed to initialize Vite dev server:', err);
        throw err;
      });

    app.use(async (req, res, next) => {
      if (!viteMiddleware) {
        await viteReady;
      }
      return viteMiddleware(req, res, next);
    });
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(
      express.static(distPath, {
        setHeaders: (res, filePath) => {
          if (
            filePath.endsWith('index.html') ||
            filePath.endsWith('sw.js') ||
            filePath.endsWith('registerSW.js')
          ) {
            res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
            if (filePath.endsWith('sw.js') || filePath.endsWith('registerSW.js')) {
              res.setHeader('Service-Worker-Allowed', '/');
            }
          } else if (
            filePath.endsWith('.webmanifest') ||
            filePath.endsWith('manifest.json')
          ) {
            res.setHeader('Content-Type', 'application/manifest+json; charset=utf-8');
            res.setHeader('Cache-Control', 'no-cache');
          }
        },
      })
    );
    app.get('*', (_req: Request, res: Response) => {
      res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`NINJA WAY Full-Stack AI Server listening on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server failed to start:', err);
  process.exit(1);
});
