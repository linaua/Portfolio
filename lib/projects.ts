export interface Project {
  id:          string;
  order:       number;
  title:       string;
  tagline:     string;
  description: string;
  tech:        string[];
  liveUrl:     string;
  githubUrl:   string;
  color:       string;   // gradient from color
  color2:      string;   // gradient to color
  emoji:       string;
  featured:    boolean;
}
 
export const projects: Project[] = [
  {
    id:          'fintech-dashboard',
    order:       1,
    title:       'Fintech Dashboard',
    tagline:     'Real-time financial analytics platform',
    description: 'Enterprise-grade dashboard with live data streaming, ' +
                 'complex charts, portfolio tracking, and dark-mode-first ' +
                 'design. Built for performance with sub-100ms updates.',
    tech:    ['React', 'TypeScript', 'Recharts', 'WebSockets', 'Tailwind'],
    liveUrl: 'https://fin-tech-dashboard-le6v.vercel.app',
    githubUrl: 'https://github.com/linaua/FinTech-Dashboard',
    color:   '#6366f1',
    color2:  '#8b5cf6',
    emoji:   '📊',
    featured: true,
  },
  {
    id:          'collab-board',
    order:       2,
    title:       'Collab Board',
    tagline:     'Real-time collaborative workspace',
    description: 'Figma-inspired real-time collaboration tool with ' +
                 'WebSocket sync, presence indicators, and shared ' +
                 'canvases. Multiple users editing simultaneously.',
    tech:    ['React', 'Node.js', 'Socket.io', 'PostgreSQL', 'Redis'],
    liveUrl: 'https://collabboard-dun.vercel.app',
    githubUrl: 'https://github.com/linaua/collabboard',
    color:   '#10b981',
    color2:  '#06b6d4',
    emoji:   '🎨',
    featured: true,
  },
  {
    id:          'saas-app',
    order:       3,
    title:       'Prodify — SaaS App',
    tagline:     'Task management with JWT auth + REST API',
    description: 'Full-cycle SaaS app: Next.js frontend, FastAPI ' +
                 'backend, Supabase Auth, PostgreSQL. Full CRUD for ' +
                 'tasks and projects with Swagger docs.',
    tech:    ['Next.js', 'FastAPI', 'Supabase', 'PostgreSQL', 'Docker'],
    liveUrl: 'https://saas-productivity-ivory.vercel.app/auth/login',
    githubUrl: 'https://github.com/linaua/saas-productivity',
    color:   '#06b6d4',
    color2:  '#10b981',
    emoji:   '🚀',
    featured: false,
  },
  {
    id:          'data-dashboard',
    order:       4,
    title:       'Analytics Dashboard',
    tagline:     'Interactive data visualization platform',
    description: 'Data-heavy dashboard with 4 chart types, real-time ' +
                 'simulation, skeleton loading, and persistent filters. ' +
                 'Showcases D3-level data work in pure Recharts.',
    tech:    ['React', 'TypeScript', 'Recharts', 'Framer Motion', 'Vite'],
    liveUrl: 'https://dashboard-rho-plum-70.vercel.app',
    githubUrl: 'https://github.com/linaua/Dashboard',
    color:   '#3b82f6',
    color2:  '#6366f1',
    emoji:   '📈',
    featured: false,
  },
  {
    id:          'realtime-collab',
    order:       5,
    title:       'Real-Time Chat Tool',
    tagline:     'Slack-like messaging with WebSockets',
    description: 'Full-featured chat application with rooms, online ' +
                 'presence, typing indicators, message history in ' +
                 'PostgreSQL, and Redis caching for performance.',
    tech:    ['React', 'Node.js', 'Socket.io', 'Redis', 'PostgreSQL'],
    liveUrl: 'https://realtime-collab-bay.vercel.app/login',
    githubUrl: 'https://github.com/linaua/realtime-collab',
    color:   '#ec4899',
    color2:  '#8b5cf6',
    emoji:   '💬',
    featured: false,
  },
  {
    id:          'ecommerce-shop',
    order:       6,
    title:       'Élume Shop',
    tagline:     'Full-stack e-commerce with Stripe',
    description: 'Production-ready e-commerce platform with Stripe ' +
                 'Checkout, Django REST API, product catalog, cart, ' +
                 'and admin panel. Mobile-first responsive design.',
    tech:    ['Next.js', 'Django', 'PostgreSQL', 'Stripe', 'Docker'],
    liveUrl: 'https://ecommerce-fullstack-ivory-phi.vercel.app',
    githubUrl: 'https://github.com/linaua/ecommerce-fullstack',
    color:   '#f59e0b',
    color2:  '#ef4444',
    emoji:   '🛒',
    featured: false,
  },
];
