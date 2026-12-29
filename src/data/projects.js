// Editable project content. Replace the demo/github/live URLs with real links later.
const placeholderThumb = (title, subtitle) => {
  const svg = encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" viewBox="0 0 800 450">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#0a0900"/>
          <stop offset="0.5" stop-color="#1a1400"/>
          <stop offset="1" stop-color="#2a2000"/>
        </linearGradient>
      </defs>
      <rect width="800" height="450" fill="url(#g)"/>
      <circle cx="640" cy="90"  r="140" fill="#D4AF37" opacity="0.08"/>
      <circle cx="120" cy="380" r="160" fill="#A0872A" opacity="0.07"/>
      <line x1="0" y1="449" x2="800" y2="449" stroke="#D4AF37" stroke-width="2" opacity="0.4"/>
      <text x="400" y="210" font-family="Segoe UI, Arial" font-size="38" font-weight="700" fill="#F5F0E8" text-anchor="middle">${title}</text>
      <text x="400" y="258" font-family="Segoe UI, Arial" font-size="18" fill="#D4AF37" text-anchor="middle">${subtitle}</text>
    </svg>`
  );
  return `data:image/svg+xml,${svg}`;
};

const base = import.meta.env.BASE_URL;

export const projects = [
  {
    title: 'AI-Powered Event Management & Team Coordination System',
    description:
      'An AI-powered event management and team command center with team management, QR code generation, attendance tracking and event coordination.',
    technologies: ['Go (Golang)', 'HTML5', 'CSS3', 'JavaScript', 'PostgreSQL', 'REST API', 'QR Code Integration'],
    github: 'https://github.com/Divaranan/ai-workshop-hub',
    demo: '#projects',
    image: base + 'images/project-event.jpg',
  },
  {
    title: 'VoiceDuo',
    description:
      'A voice-based AI interaction platform that enables two AI assistants to communicate with each other.',
    technologies: ['React.js', 'Vite', 'Node.js', 'Express.js', 'Socket.IO', 'Groq AI', 'OpenAI-compatible API', 'Web Speech API', 'Speech Synthesis', 'MySQL', 'Cloudflare Tunnel'],
    github: 'https://github.com/VenySync/VoiceDue',
    demo: '#projects',
    image: base + 'images/project-voiceduo.jpg',
  },
  {
    title: 'AI Answer Sheet Evaluator',
    description:
      'A multilingual AI-powered system designed to evaluate handwritten examination answer sheets.',
    technologies: ['Next.js', 'React.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express.js', 'Python', 'FastAPI', 'PyTorch', 'Hugging Face', 'PaddleOCR', 'TrOCR', 'OpenCV', 'LaBSE', 'XLM-RoBERTa', 'PostgreSQL', 'Prisma ORM', 'Redis', 'Celery', 'Docker'],
    github: 'https://github.com/VenySync/ai-answer-sheet-evaluator',
    demo: '#projects',
    image: base + 'images/project-ai-evaluator.jpg',
  },
  {
    title: 'Hostel Pass System — Geo Fencing with AI',
    description:
      'Developed a smart hostel management system with location tracking and AI-based features.',
    technologies: ['React 19', 'Vite', 'React Router', 'Axios', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT', 'bcryptjs', 'Leaflet.js', 'OpenStreetMap', 'Nominatim'],
    github: 'https://github.com/VenySync/hostel-pass-system',
    demo: '#projects',
    image: base + 'images/project-hostel.jpg',
  },
  {
    title: 'MediCore HMS',
    description:
      'A hospital management system for managing core hospital workflows and records.',
    technologies: ['React.js', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT', 'bcrypt', 'Zod', 'Recharts'],
    github: 'https://github.com/VenySync/MediCore-HMS',
    demo: '#projects',
    image: base + 'images/project-medicore.jpg',
  },
  {
    title: 'Signora',
    description:
      'A digital signing management system designed to simplify document signing, approval, and verification processes through digital workflows.',
    technologies: ['Next.js', 'React', 'JavaScript', 'Go (Golang)', 'PostgreSQL', 'JWT', 'REST API', 'pdf-lib', 'SMTP', 'Node.js'],
    github: 'https://github.com/VenySync/Signora',
    demo: '#projects',
    image: base + 'images/project-signora.jpg',
  },
  {
    title: 'Voxey',
    description:
      'An AI-powered multilingual meeting transcription system that turns spoken meetings into accurate text across languages.',
    technologies: ['Tauri 2', 'Svelte', 'TypeScript', 'Vite', 'Rust', 'Tokio', 'WASAPI', 'Whisper AI', 'whisper.cpp', 'Rubato', 'Silero VAD', 'sherpa-onnx', 'ONNX Runtime'],
    github: 'https://github.com/yashharie/VOXY-AI-Powered-Multilingual-Meeting-Transcription-System',
    demo: '#projects',
    image: base + 'images/project-voxey.jpg',
  },
];
