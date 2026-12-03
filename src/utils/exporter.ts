import { UserProfile, TaskItem, Question, TestResult } from '../types';

export function exportDataAsJSON(data: {
  profile: UserProfile;
  tasks: TaskItem[];
  questions: Question[];
  testResults: TestResult[];
}) {
  const jsonStr = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `ninja_way_backup_${new Date().toISOString().split('T')[0]}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export function generateStandaloneOfflineHTML(data: {
  profile: UserProfile;
  tasks: TaskItem[];
  questions: Question[];
  testResults: TestResult[];
}) {
  const serialized = JSON.stringify(data);
  const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>NINJA WAY - Offline Edition</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@700;800;900&family=JetBrains+Mono:wght@400;600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    body { font-family: 'Plus Jakarta Sans', sans-serif; background-color: #08090D; color: #F1F5F9; }
    .font-ninja { font-family: 'Cinzel', serif; }
    .font-mono-num { font-family: 'JetBrains Mono', monospace; font-variant-numeric: tabular-nums; }
  </style>
</head>
<body class="bg-[#08090D] min-h-screen text-slate-100 p-4 md:p-8">
  <div class="max-w-4xl mx-auto space-y-6">
    <header class="p-6 bg-[#11131C] border border-orange-500/30 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4">
      <div class="flex items-center gap-4">
        <div class="w-14 h-14 rounded-2xl bg-[#08090D] border border-orange-500/40 flex items-center justify-center shadow-lg shadow-orange-600/30">
          <svg width="36" height="36" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="256" cy="256" rx="176" ry="74" transform="rotate(42 256 256)" fill="none" stroke="#F59E0B" stroke-width="18" />
            <ellipse cx="256" cy="256" rx="176" ry="74" transform="rotate(-42 256 256)" fill="none" stroke="#F59E0B" stroke-width="18" />
            <path d="M256 68 L294 218 L444 256 L294 294 L256 444 L218 294 L68 256 L218 218 Z" fill="#EF4444" stroke="#FDBA74" stroke-width="8" />
            <circle cx="256" cy="256" r="34" fill="#08090D" stroke="#F97316" stroke-width="10" />
          </svg>
        </div>
        <div>
          <h1 class="text-2xl font-black font-ninja text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-red-400 to-amber-200">NINJA WAY</h1>
          <p class="text-xs text-orange-400/80 font-mono-num">OFFLINE ARCHIVE EDITION · ${data.questions.length} QUESTIONS</p>
        </div>
      </div>
      <div class="text-right">
        <div class="text-xs text-slate-400">Total Progress</div>
        <div class="text-xl font-bold text-orange-400 font-mono-num">${data.profile.totalXP} XP</div>
      </div>
    </header>

    <div class="p-6 bg-[#11131C] border border-slate-800 rounded-2xl space-y-4">
      <h2 class="text-lg font-bold font-ninja text-slate-200">Practice Question Vault (${data.questions.length} Questions Loaded)</h2>
      <div class="space-y-4 max-h-[600px] overflow-y-auto pr-2" id="questions-list">
        ${data.questions.slice(0, 250)
          .map(
            (q, i) => `
          <div class="p-4 bg-[#161824] border border-slate-800/80 rounded-xl space-y-3">
            <div class="flex items-center justify-between text-xs text-slate-400">
              <span class="text-orange-400 font-semibold">${q.subject} · ${q.chapter}</span>
              <span class="font-mono-num">#${i + 1}</span>
            </div>
            <p class="text-sm text-slate-200 font-medium">${q.question}</p>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
              ${q.options
                .map(
                  (opt, optIdx) => `
                <div class="p-2.5 rounded-lg border ${
                  optIdx === q.correctAnswer
                    ? 'border-emerald-500/50 bg-emerald-950/20 text-emerald-300'
                    : 'border-slate-800 bg-[#0E1017] text-slate-300'
                }">
                  <span class="font-bold mr-1.5">${String.fromCharCode(65 + optIdx)}.</span> ${opt}
                </div>
              `
                )
                .join('')}
            </div>
            <div class="text-xs p-3 bg-black/40 rounded-lg text-slate-400 border border-slate-800/60">
              <strong class="text-slate-300">Solution:</strong> ${q.solution || 'Formula-based JEE standard problem.'}
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    </div>
  </div>
  <script>
    console.log("NINJA WAY Offline App initialized with payload:", ${serialized});
  </script>
</body>
</html>`;

  const blob = new Blob([htmlContent], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'NINJA_WAY_OFFLINE.html';
  a.click();
  URL.revokeObjectURL(url);
}
