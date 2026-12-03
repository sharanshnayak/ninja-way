// Editable Legal, Privacy, and Permissions Documentation for Ninja Way.
// NOTE: Review and customize organization/contact details with qualified legal counsel prior to public publication.

export const LEGAL_METADATA = {
  appName: 'NINJA WAY',
  termsVersion: '1.0.0',
  privacyVersion: '1.0.0',
  lastUpdated: '2026-12-01',
  reviewNotice:
    'Editable Educational Policy Template — Please review and finalize with legal counsel before public distribution.',
  supportChannel:
    'In-App Feedback & Support (Profile → Feedback) or your configured application administrator contact.',
};

export interface LegalSection {
  id: string;
  title: string;
  summary?: string;
  paragraphs: string[];
  bullets?: { label: string; detail: string }[];
}

export interface PermissionDocumentationItem {
  id: 'camera' | 'files' | 'microphone' | 'internet' | 'notifications' | 'storage';
  name: string;
  requirement: 'Optional · On-Demand' | 'Required for Online AI Features' | 'Local Browser Storage';
  whenRequested: string;
  purpose: string;
  ifDeclined: string;
}

export const TERMS_ABOUT_SECTIONS: LegalSection[] = [
  {
    id: 'about-application',
    title: '1. About Ninja Way & Educational Purpose',
    paragraphs: [
      'NINJA WAY is a personal JEE Main & Class 12 learning, practice, simulation, and study-discipline application designed to help students focus on consistent training with minimal distractions.',
      'How it works: Ninja Way organizes your daily study tasks, chapter-wise practice questions, mock tests, interactive simulations, and study progress locally in your browser while connecting to online AI services only when you explicitly use AI-assisted features.',
    ],
    bullets: [
      {
        label: 'Question Bank (PYQ Vault)',
        detail:
          'Browse and solve chapter-wise Physics, Chemistry, Mathematics, and board questions with step-by-step solutions, filters, and custom JSON batch imports.',
      },
      {
        label: 'Daily Practice Problems (DPP)',
        detail:
          'Generate focused daily mixed-subject or chapter-targeted problem sets with instant checking, explanations, Virtual Lab launch, and Ask Sensei support.',
      },
      {
        label: 'Test Arena',
        detail:
          'Attempt timed NTA-style computer-based mock tests and custom tests with +4/-1 marking, question palettes, and post-test score breakdowns.',
      },
      {
        label: 'Virtual Lab & Question-to-Lab',
        detail:
          'Run interactive Physics and Chemistry experiments and convert suitable questions into visual simulations with adjustable parameters.',
      },
      {
        label: 'Tasks, Profile & XP Rank System',
        detail:
          'Manage up to 8 daily study tasks per day, customize your Shinobi identity and interface theme, and earn XP to progress across 9 Ninja Ranks.',
      },
    ],
  },
  {
    id: 'acceptable-use',
    title: '2. Acceptable Use & User Responsibilities',
    paragraphs: [
      'You agree to use Ninja Way solely for lawful, personal educational preparation and study productivity.',
    ],
    bullets: [
      {
        label: 'Honest Practice & System Integrity',
        detail:
          'Do not attempt to exploit, automate, spam, or tamper with XP counters, daily task limits, feedback endpoints, or AI APIs.',
      },
      {
        label: 'User-Uploaded Content',
        detail:
          'You are responsible for ensuring that any PDFs, question images, profile photos, or JSON question files you upload do not violate applicable copyright, privacy, or local laws, and do not contain sensitive personal documents.',
      },
      {
        label: 'Device & Browser Safety',
        detail:
          'Because core progress is stored locally in your browser, you are responsible for maintaining access to your device and avoiding clearing browser storage unless you intend to reset your local progress.',
      },
    ],
  },
  {
    id: 'disclaimers',
    title: '3. Educational Accuracy & Third-Party Service Disclaimers',
    paragraphs: [
      'Ninja Way is an independent study aid and is not affiliated with, endorsed by, or officially connected to the National Testing Agency (NTA) or any examination board.',
    ],
    bullets: [
      {
        label: 'Educational Accuracy Disclaimer',
        detail:
          'While care is taken to align questions, answer keys, formulas, and virtual lab calculations with JEE Main standards, automated explanations, generated diagrams, and AI Sensei responses may occasionally contain errors. Always verify critical exam facts against official NTA notifications and standard textbooks.',
      },
      {
        label: 'Third-Party Service Limitations',
        detail:
          'Online AI features (AI Sensei chat, voice call, image diagramming, audio revisions, and AI-assisted Question-to-Lab parsing) depend on external services such as the Google Gemini API and network connectivity. These services may experience downtime, latency, or rate/quota limits outside our control.',
      },
      {
        label: 'No Automatic Legal Compliance Guarantee',
        detail:
          'These terms and privacy notices are provided as transparent application documentation and do not constitute formal legal advice or automatic regulatory certification. Operators publishing this application externally should review them with legal counsel for their jurisdiction.',
      },
    ],
  },
  {
    id: 'ip-updates-contact',
    title: '4. Intellectual Property, Updates & Contact',
    paragraphs: [
      'Application interface designs, custom Virtual Lab simulation engines, and original code components belong to the Ninja Way project authors. Examination questions and syllabus references are included for educational practice; user-imported questions and custom profile avatars remain the responsibility of the user.',
      'Updates and Changes: Features, XP rules, question banks, and these Terms & Privacy documents may be updated over time. When material terms change, the version number and last updated date above will be updated so you can review and re-confirm acceptance.',
    ],
    bullets: [
      {
        label: 'Contact & Support',
        detail: LEGAL_METADATA.supportChannel,
      },
    ],
  },
];

export const PRIVACY_POLICY_SECTIONS: LegalSection[] = [
  {
    id: 'info-collected',
    title: '1. What Information Ninja Way Handles',
    paragraphs: [
      'Ninja Way is designed with local-first privacy. We only handle the information needed to run your study workspace:',
    ],
    bullets: [
      {
        label: 'Profile Information',
        detail:
          'Your chosen display name/call-sign, selected Shinobi avatar or uploaded profile photo (stored as a local data URL in your browser), and selected colour theme.',
      },
      {
        label: 'Study Progress, Tasks & XP',
        detail:
          'Your study tasks, daily task quota count, question attempt history, DPP completions, mock test scores, study streaks, and XP progression.',
      },
      {
        label: 'Uploaded Files & Questions',
        detail:
          'Question images, PDFs, reference images, or JSON question files you explicitly upload inside Profile, PYQ Vault, Question-to-Lab, or AI Sensei.',
      },
      {
        label: 'Voluntary Feedback Submissions',
        detail:
          'Category, subject, description, optional screenshot, and basic app version/device metadata only when you explicitly submit feedback.',
      },
    ],
  },
  {
    id: 'storage-processing',
    title: '2. How Data, Progress & Uploaded Files Are Stored and Processed',
    paragraphs: [
      'Your profile, tasks, daily limits, question attempts, custom questions, test results, XP, and consent records are stored locally in your browser (localStorage) on your device.',
    ],
    bullets: [
      {
        label: 'Local-First Persistence',
        detail:
          'Refreshing or reopening Ninja Way restores your study progress from your browser storage without requiring an external account.',
      },
      {
        label: 'Uploaded Files & AI Processing',
        detail:
          'Profile pictures and JSON question imports are read directly inside your browser via FileReader. When you ask AI Sensei a question or upload a problem image/PDF to AI Question-to-Lab, that specific prompt or file payload is sent over HTTPS to the Ninja Way server proxy (/api/*) solely to generate your response or experiment configuration.',
      },
    ],
  },
  {
    id: 'third-party',
    title: '3. Third-Party Services',
    paragraphs: [
      'Core study features (Question Bank, DPP, Test Arena, Task Board, and local Virtual Lab presets) run without sending your profile or task history to third parties.',
    ],
    bullets: [
      {
        label: 'Google Gemini API (Server-Side Proxy)',
        detail:
          'When you actively use AI Sensei (text chat, Live Voice, Jujutsu Formula Sheet Maker, or AI Question-to-Lab parsing), your submitted prompt, audio stream, or uploaded question file is processed by Google Gemini models via the backend server. Do not submit sensitive personal secrets or private identity documents to AI prompts.',
      },
      {
        label: 'Web Search Grounding (Optional)',
        detail:
          'When you toggle Web Search inside AI Sensei, your query may use Google Search grounding to retrieve up-to-date educational references.',
      },
    ],
  },
  {
    id: 'deletion-rights',
    title: '4. Data Control & How to Request Deletion',
    paragraphs: [
      'You stay in control of your study data at all times:',
    ],
    bullets: [
      {
        label: 'Instant Local Data Deletion',
        detail:
          'You can delete all locally stored profile details, tasks, question attempts, test history, XP, and preferences immediately from Profile → Account & Data Management.',
      },
      {
        label: 'Feedback & Server Record Deletion',
        detail:
          'If you have submitted feedback or support requests and want them removed from owner records, submit a deletion request via the support/feedback channel referencing the date and subject of your submission.',
      },
    ],
  },
];

export const PERMISSIONS_DOCUMENTATION: PermissionDocumentationItem[] = [
  {
    id: 'camera',
    name: 'Camera',
    requirement: 'Optional · On-Demand',
    whenRequested:
      'Only when you explicitly click "Take Photo with Camera" while setting or updating your profile picture.',
    purpose: 'Captures a snapshot on your device so you can set a custom profile avatar.',
    ifDeclined:
      'You can still pick any built-in Shinobi avatar or upload an existing photo from your device files.',
  },
  {
    id: 'files',
    name: 'Photo Library / Files',
    requirement: 'Optional · On-Demand',
    whenRequested:
      'Only when you select a file to upload a profile picture, import JSON questions, attach a feedback screenshot, or upload a question image/PDF in Question-to-Lab or AI Sensei.',
    purpose: 'Reads the exact file you choose so it can be displayed locally or parsed for your study question.',
    ifDeclined:
      'All built-in questions, DPPs, Virtual Labs, Tasks, and Tests continue to work normally without file uploads.',
  },
  {
    id: 'microphone',
    name: 'Microphone',
    requirement: 'Optional · On-Demand',
    whenRequested:
      'Only when you explicitly tap to start a Live Voice session in AI Sensei.',
    purpose: 'Streams your spoken physics/chemistry/math question to Kakashi Voice Sensei for real-time spoken tutoring.',
    ifDeclined:
      'You can use "Type to Spoken Sensei" or text chat in AI Sensei without granting microphone access.',
  },
  {
    id: 'internet',
    name: 'Internet / Network Access',
    requirement: 'Required for Online AI Features',
    whenRequested: 'Active when you use AI Sensei, Live Voice, AI Question-to-Lab parsing, or submit feedback.',
    purpose: 'Connects securely to backend AI endpoints, web search grounding, and feedback delivery.',
    ifDeclined:
      'Offline/local question banks, Tasks, DPPs, Test Arena, and deterministic Virtual Lab simulations remain accessible once loaded.',
  },
  {
    id: 'notifications',
    name: 'Notifications',
    requirement: 'Optional · On-Demand',
    whenRequested:
      'Only if you explicitly enable study reminders, daily DPP alerts, or task notifications in Preferences.',
    purpose: 'Delivers gentle reminders for pending tasks, daily DPP availability, or rank upgrades.',
    ifDeclined:
      'No browser notifications will be sent; in-app badges and progress tracking still work quietly.',
  },
  {
    id: 'storage',
    name: 'Local Browser Storage',
    requirement: 'Local Browser Storage',
    whenRequested: 'Used automatically while using the app in your browser.',
    purpose:
      'Saves your profile, daily task quota (8/day), XP, streaks, test history, and your Terms & Permission choices locally.',
    ifDeclined:
      'If browser storage is blocked or cleared, study progress and settings cannot persist across sessions.',
  },
];
