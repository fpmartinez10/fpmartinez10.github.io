// Single place for identity, links and feature flags.
export const site = {
  name: 'Felipe P. Martinez',
  role: 'Scientific Software Engineer',
  tagline: 'Research software that runs in production.',
  keywords: ['Python', 'R', 'TypeScript', 'Swift', 'Nextflow', 'HPC / SLURM', 'CI/CD', 'MCP & LLM tooling', 'DNA methylation'],
  // First professional role. Years of experience are computed from this at every build.
  careerStart: '2024-04',
  url: 'https://fpmartinez10.github.io',
  email: 'fpmartinez10@gmail.com',
  repo: 'https://github.com/fpmartinez10/fpmartinez10.github.io',
  // Flip to true when the first paper (mesa) is out. Hides nav link, home card and page.
  showPublications: false,
  // Add a Google Scholar profile URL here to show its icon.
  socials: {
    github: 'https://github.com/fpmartinez10',
    linkedin: 'https://linkedin.com/in/felipe-perez-martinez-263a94206',
    orcid: 'https://orcid.org/0009-0007-9138-3674',
    scholar: '' as string,
  },
} as const;

export const nav = [
  { href: '/experience/', label: 'Experience' },
  { href: '/projects/', label: 'Projects' },
  ...(site.showPublications ? [{ href: '/publications/', label: 'Publications' }] : []),
  { href: '/contact/', label: 'Contact' },
];

// Whole years since careerStart, at build time. The deploy workflow rebuilds monthly.
export function yearsOfExperience(now = new Date()): number {
  const [y, m] = site.careerStart.split('-').map(Number);
  return now.getFullYear() - y - (now.getMonth() + 1 < m ? 1 : 0);
}
