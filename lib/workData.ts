export interface WorkItem {
  id:          number;
  title:       string;
  description: string;
  tech:        string[];
  status:      'active' | 'wip' | 'archived';
  featured:    boolean;
  preview?:    string;
  github?:     string;
  link?:       string;
}

export const workData: WorkItem[] = [
  {
    id:          1,
    title:       'SAPORA',
    description: 'SAP job market intelligence dashboard. Tracks 173K+ roles, salaries, and skill demand across the global SAP ecosystem.',
    tech:        ['React', 'TypeScript', 'Node.js', 'Claude API', 'Supabase', 'PostgreSQL'],
    status:      'wip',
    featured:    true,
    preview:     '/thumbnails/sapora.png',
    github:      'https://github.com/rffgrayson',
  },
  {
    id:          2,
    title:       'GOGuardian × TNG',
    description: 'AI fraud prevention layer for TNG eWallet. Flags suspicious transactions via multi-cloud ML pipeline and Telegram trustee approval.',
    tech:         ['React', 'Node.js', 'AWS Lambda', 'DynamoDB', 'Groq', 'TypeScript'],
    status:      'active',
    featured:    true,
    preview:     '/thumbnails/goguardian.png',
    github:      'https://github.com/rffgrayson/GoGuardian',
  },
  {
    id:          3,
    title:       'infra-',
    description: 'Lightweight Go API powering this portfolio. Aggregates Last.fm, WakaTime, and GitHub data with in-memory caching.',
    tech:        ['Go', 'Fiber', 'Railway'],
    status:      'active',
    featured:    true,
    preview:     '/thumbnails/infra.png',
    github:      'https://github.com/rffgrayson/infra-',
  },
];

export function getFeaturedWork(n = 3): WorkItem[] {
  return workData.filter(w => w.featured).slice(0, n);
}

export function getWorkByStatus(status: WorkItem['status']): WorkItem[] {
  return workData.filter(w => w.status === status);
}