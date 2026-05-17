export interface BlogPost {
  slug:        string;
  title:       string;
  date:        string;
  description: string;
  tags:        string[];
  published:   boolean;
}

export const blogPosts: BlogPost[] = [
  // Add your posts here. Example:
  // {
  //   slug:        'why-abap-still-matters',
  //   title:       'Why ABAP Still Matters in 2026',
  //   date:        '2026-05-01',
  //   description: 'Everyone writes off ABAP. Here is why that is wrong.',
  //   tags:        ['SAP', 'ABAP', 'career'],
  //   published:   true,
  // },
];

export function getLatestPosts(n = 3): BlogPost[] {
  return blogPosts
    .filter(p => p.published)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, n);
}