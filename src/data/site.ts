// Single place for identity, links and feature flags.
export const site = {
  name: 'Felipe P. Martinez',
  role: 'Scientific Software Engineer',
  headline: 'Scientific Software Engineer for Genomics',
  focus:
    'I build reliable research software: production Nextflow pipelines on HPC, tested R and Python packages, CI/CD, and AI tools such as MCP servers that let scientists run pipelines in plain language. Current domain: epigenomics and DNA methylation for cancer biomarkers.',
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
  { href: '/work/', label: 'Work' },
  { href: '/projects/', label: 'Projects' },
  ...(site.showPublications ? [{ href: '/publications/', label: 'Publications' }] : []),
  { href: '/contact/', label: 'Contact' },
];
