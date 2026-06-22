@import "tailwindcss";

@theme {
  --color-code-900: #0a0e17;
  --color-code-800: #111827;
  --color-code-700: #1e293b;
  --color-code-600: #334155;
  --color-code-500: #475569;
  --color-html: #e44d26;
  --color-html-bg: #e44d26/10;
  --color-css: #264de4;
  --color-css-bg: #264de4/10;
  --color-java: #f89820;
  --color-java-bg: #f89820/10;
  --color-python: #3776ab;
  --color-python-bg: #3776ab/10;
  --color-vert-400: #22c55e;
  --color-vert-500: #16a34a;
  --color-rose-400: #fb7185;
  --color-cyan-400: #22d3ee;
  --color-violet-400: #a78bfa;
  --font-mono: 'JetBrains Mono', monospace;
  --font-display: 'Space Grotesk', sans-serif;
  --font-body: 'Inter', sans-serif;
}

html { scroll-behavior: smooth; }
body { font-family: 'Inter', sans-serif; }

::-webkit-scrollbar { width: 8px; }
::-webkit-scrollbar-track { background: #0a0e17; }
::-webkit-scrollbar-thumb { background: #334155; border-radius: 4px; }
::-webkit-scrollbar-thumb:hover { background: #475569; }

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes codeBlink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}

@keyframes typing {
  from { width: 0; }
  to { width: 100%; }
}

@utility text-gradient-html {
  @apply bg-clip-text text-transparent bg-gradient-to-r from-orange-500 to-red-500;
}

@utility text-gradient-css {
  @apply bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-indigo-500;
}

@utility text-gradient-java {
  @apply bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-red-400;
}

@utility text-gradient-python {
  @apply bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400;
}
