// Add future essays here after creating their article routes. The archive sorts
// by date, groups by year, and supports entries with or without a cover image.
// `hidden: true` keeps an entry reachable at its URL but out of this archive and the
// sitemap, and marks the page noindex; delete the line to publish it.
export const writing = [
  {
    href: '/writing/scientific-questions/',
    pdf: '/writing/scientific-questions/scientific-questions.pdf',
    title: 'How Can AI Learn to Ask Better Scientific Questions (in Neuroscience)?',
    description: 'AI can learn from how scientists choose their questions. In virtual worlds, it can also test which questions lead to useful discoveries.',
    date: '2026-12-09',
    kind: 'Perspective',
    readingTime: '3 min read',
    cta: 'Read perspective',
  },
  {
    href: '/writing/understanding-the-brain/',
    pdf: '/writing/understanding-the-brain/understanding-the-brain.pdf',
    title: 'What would count as understanding the brain?',
    description: 'What knowledge would let us understand a neural system as a whole, and must that understanding be human?',
    date: '2026-12-09',
    kind: 'Short essay',
    readingTime: '6 min read',
  },
  {
    href: '/writing/equal-time-covariance/',
    title: 'Computing the equal-time covariance spectrum of random recurrent networks',
    description: 'The critical rank exponent is 2/3 at exact symmetry and 4/3 at any fixed asymmetry. In a nearly symmetric network the steep decay can occupy just a few leading modes, leaving a shallow slope over the ranks used in a fit.',
    date: '2026-12-03',
    kind: 'Research note',
    readingTime: '4 min read',
    cta: 'Read research note',
    image: { src: '/writing/equal-time-covariance/critical-profiles.png', width: 1034, height: 921, paperPlot: true },
  },
  {
    href: '/virtual-brain/',
    title: 'Solving Virtual Brain',
    description: 'A benchmark that grades an AI’s research questions by what they let it change. To re-engineer a virtual brain, the AI must first work out what is worth measuring. Across 25 tests on 19 brains, Astra 6.0 solved 2. Claude Opus 5.5, DeepSeek V4 Pro, GLM 5.3 and Grok 4.7 each solved 0.',
    date: '2026-11-17',
    kind: 'Research',
    readingTime: '7 min read',
    image: { src: '/images/writing/scientific-worlds/solving-virtual-brain-v1.3.3.png', width: 1200, height: 630 },
  },
  {
    href: '/writing/mine-or-yours/',
    title: 'Mine or Yours? Self–Other Confusion in Latent LLM Communication',
    description: 'Reading its partner’s key–value cache, a language model uses the partner’s facts but takes the partner’s priority as its own. Where the cache sits decides how often.',
    date: '2026-11-03',
    kind: 'Research',
    readingTime: '7 min read',
    cta: 'Read post',
    image: {
      src: '/images/writing/mine-or-yours/cover-v3.png',
      width: 2400,
      height: 1260,
    },
  },
  {
    href: '/writing/scientific-understanding/',
    title: 'I Don’t Know What Scientific Understanding Means',
    description: 'Complete access to a system’s inner workings still leaves a question: what would count as understanding it?',
    date: '2026-10-11',
    kind: 'Essay',
    readingTime: '12 min read',
    image: {
      src: '/images/writing/scientific-understanding/cover-v1.png',
      width: 1731,
      height: 909,
    },
  },
  {
    href: '/writing/scientific-value/',
    title: 'What Are We Training AI Scientists to Pursue?',
    description: 'Why AI scientists need a theory of scientific value.',
    date: '2026-09-08',
    kind: 'Research essay',
    readingTime: '15–20 min read',
    image: {
      src: '/images/writing/scientific-value/social-card-v3.png',
      width: 1737,
      height: 905,
    },
  },
];
