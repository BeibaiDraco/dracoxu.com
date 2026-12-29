export const site = {
  name: 'Draco (Yunlong) Xu',
  short: 'Draco Xu',
  position: 'PhD Candidate, Committee on Computational Neuroscience, University of Chicago',
  institution: 'University of Chicago',
  program: 'Committee on Computational Neuroscience',
  advisor: { name: 'Brent Doiron', href: 'https://brainmath.bsd.uchicago.edu/' },
  cvUpdated: 'December 2026',

  identity: 'principles of computation in natural and artificial intelligent systems, and the use of AI to advance scientific discovery',

  /* Rail facts, self-explanatory to a general reader — each names its referent. */
  status: [
    'Doctorate · 2023 — 2028 (expected)',
    'Advanced to candidacy · Dec 2025',
    'Research funded by the Kavli Foundation',
  ],

  /* One plain-language framing paragraph so a visitor understands the work
     before the three panels. ~75 words. */
  framing: `My research spans computational neuroscience, the science of intelligence, and AI for Science. I develop theories of how neural circuits compute, study the principles of information processing in biological and artificial neural networks, and develop AI systems that help scientists identify worthwhile questions and discover useful knowledge.`,

  /* The three approaches. Philosophy of perception is demoted to a note, below. */
  approaches: [
    { name: 'Computational Neuroscience', line: `I build mechanistic theories of how populations of cortical neurons compute, and hold them to what electrophysiology and two-photon imaging actually record. The model is chosen per question rather than fixed in advance: rate-based dynamical-systems and geometric analysis, biologically realistic spiking networks, and statistical analysis of population activity, often within a single study. Current questions include <a href="/projects/#balanced-networks">why cortical variability is structured the way it is</a>, <a href="/projects/#attention-representation">how attention rotates a population code</a>, and <a href="/projects/#inter-areal">what computations require signals to pass between cortical areas rather than within one</a>.` },
    { name: 'Science of Intelligence', line: `I investigate the computational principles underlying intelligence in biological and artificial neural networks, focusing on representation, dynamics, reasoning, and communication. Artificial neural networks offer direct access to many internal variables and computational processes that remain difficult to study in the brain. I use these systems to investigate how representations and computations emerge, how information is exchanged between networks, and how <a href="/projects/#mine-or-yours">functional distinctions such as self and other</a> can arise. This work also motivates new theoretical frameworks and methods for neuroscience.` },
    { name: 'AI for Science', line: `I study how AI can accelerate scientific discovery, from identifying worthwhile questions to developing theories that explain and predict the world and enable us to change it. <a href="/projects/#maieusis">Maieusis</a> and <a href="https://github.com/BeibaiDraco/maiwen">Maiwen</a> explore how AI can learn from scientific literature and formulate questions grounded in empirical data. <a href="https://github.com/BeibaiDraco/scientific-worlds-benchmark">Scientific Worlds</a>, starting with <a href="/virtual-brain/">Virtual Brain</a>, investigates a complementary approach: evaluating the value of scientific discoveries by what they make possible in abstract simulated systems. In <a href="/icarus/">Icarus</a>, I asked whether AI could use a fruit fly’s neural wiring to write rules that let a virtual fly follow a moving flower. My work also includes computational methods for <a href="/projects/#inter-areal">understanding neural population dynamics</a> and <a href="https://arxiv.org/abs/2612.01183">decoding brain activity</a>.` },
  ],
  approachesNote: `A common theme is the relationship between representation, computation, and scientific understanding: which variables matter, how they interact, and what understanding them enables us to do.`,

  /* His own words, from the old site, all three paragraphs, links restored.
     Rendered with set:html. Wei Wei dropped from the main paragraph (she stays
     a linked collaborator below). */
  intro: [
    `I am Draco (Yunlong) Xu, a PhD candidate in the Computational Neuroscience (CNS) program at the <a href="https://www.uchicago.edu/">University of Chicago</a>, advised by <a href="https://brainmath.bsd.uchicago.edu/">Prof. Brent Doiron</a>. I am also collaborating with <a href="http://www.cohenlab.com/">Prof. Marlene Cohen’s lab</a> and <a href="https://monkeylogic.uchicago.edu/">Prof. David J. Freedman’s lab</a>. My research is supported by the Kavli Foundation.`,
    `Before moving to Chicago, I was an undergraduate at the University of Rochester, where I received two honors B.S. degrees in Computer Science and Mathematics, and a minor in Philosophy. I was advised by <a href="https://fnargesian.com/">Prof. Fatemeh Nargesian</a> (database and data management), <a href="https://www2.bcs.rochester.edu/sites/duje/">Prof. Duje Tadin</a> (Brain and Cognitive Sciences), <a href="https://alexiosevich.com/">Prof. Alex Iosevich</a> (Applied Math), and Prof. Alison Peterman (Philosophy). I was affiliated with the <a href="https://cogtlab.stanford.edu/">CogT Lab</a> at Stanford University, advised by <a href="https://profiles.stanford.edu/f-lin">Prof. Vankee Lin</a> and <a href="https://stanford.edu/~eadeli/">Prof. Ehsan Adeli</a>, and the CCNN Lab at SJTU, advised by <a href="https://ruyuanzhang.github.io/index.html">Prof. Ruyuan Zhang</a>. I was also founding chair of the University of Rochester ACM Student Chapter.`,
    `I studied as an undergraduate at <a href="https://en.wikipedia.org/wiki/Fudan_University">Fudan University</a>, majoring in Mathematics and Applied Mathematics, before transferring to the University of Rochester.`,
  ],
  closing: 'Please drop me an email if you want to chat.',

  /* The research statement, unabridged, on /research/. */
  statement: [
    `My research is motivated by a fundamental question: how do intelligent systems perceive, reason about, and experience the world? I am particularly interested in consciousness and the relationship between subjective experience and the computations performed by neural systems. These questions concern not only the human brain but also the broader science of intelligence, encompassing both biological and artificial systems.`,
    `My current research approaches these questions through computational neuroscience, network theory, and the study of artificial neural networks. I investigate how neural populations represent information, how communication between brain regions supports computation, and how complex cognitive functions emerge from interacting neural systems. Artificial neural networks also provide an opportunity to investigate functional questions that remain difficult to address in biological brains, and to develop theoretical and conceptual frameworks for future neuroscience.`,
    `A complementary direction of my research concerns the nature of scientific understanding itself. As our ability to observe and model intelligent systems grows, an increasingly important question is which aspects of these systems we ought to explain. I am interested in how AI can help identify meaningful scientific questions, discover useful abstractions, and develop knowledge that enables us not only to explain and predict the world, but also to change it.`,
    `Ultimately, I hope to advance our understanding of intelligence and consciousness while developing new ways of doing the science necessary to understand them.`,
  ],

  education: [
    { years: '2023 — 2028', degree: 'Ph.D., Computational Neuroscience', where: 'University of Chicago',
      detail: 'Committee on Computational Neuroscience · Advisor Brent Doiron · Advanced to candidacy December 2025' },
    { years: '2020 — 2023', degree: 'B.S. (Honors) Computer Science and B.S. (Honors) Mathematics', where: 'University of Rochester',
      detail: 'Minor in Philosophy' },
    { years: '2018 — 2021', degree: 'Mathematics and Applied Mathematics', where: 'Fudan University',
      detail: 'Transferred to Rochester; no degree awarded' },
  ],

  /* Funding first — the awards section leads with money a lay reader grasps.
     Links added wherever one exists (from the CV / old site). */
  awardsSelected: [
    { when: '2025', what: 'NeuroData Discovery Award — $50,000', who: 'The Kavli Foundation', href: 'https://www.kavlifoundation.org/news/neurodata-discovery-awards' },
    { when: '2026', what: 'Science and Society Sparks Program — $7,500', who: 'The Kavli Foundation', href: 'https://www.kavlifoundation.org/science-and-society/special-projects/kavli-sparks-program' },
    { when: '2026', what: 'Research Grant Program', who: 'Adaption Labs', href: 'https://www.adaptionlabs.ai/blog/adaption-research-grant-program' },
    { when: '2026', what: 'Second Place, AI for Science Hackathon', who: 'Bloomberg & Columbia University' },
    { when: '2024 — 2025', what: 'NIH R90, Training Program in Theory and Computation for Next Generation Neuroscientists', who: 'NIH' },
    { when: '2023', what: 'Honorable Mention, Outstanding Undergraduate Researcher Award', who: 'Computing Research Association', href: 'https://cra.org/about/awards/outstanding-undergraduate-researcher-award/' },
    { when: '2022', what: 'Walt and Bobbi Makous Prize', who: 'Center for Visual Science, University of Rochester', href: 'https://www.cvs.rochester.edu/training/makous_prize.html' },
    { when: '2022', what: 'Schwartz Fellowship', who: 'Discover Grant, University of Rochester', href: 'https://www.rochester.edu/college/ugresearch/funding/discover-grant/index.html' },
  ],

  collaborators: [
    { name: 'Brent Doiron', where: 'University of Chicago', role: 'advisor', href: 'https://brainmath.bsd.uchicago.edu/' },
    { name: 'Marlene R. Cohen', where: 'University of Chicago', href: 'http://www.cohenlab.com/' },
    { name: 'David J. Freedman', where: 'University of Chicago', href: 'https://monkeylogic.uchicago.edu/' },
    { name: 'Wei Wei', where: 'University of Chicago', href: 'https://weilab.uchicago.edu/' },
    { name: 'Ramanujan Srinath', where: 'University of Chicago', href: 'https://www.ramsrinath.com/' },
    { name: 'Peijia Yu', where: 'University of Chicago', href: 'https://scholar.google.com/citations?user=-1hx3PoAAAAJ&hl=en' },
    { name: 'Vincenzo Vitelli', where: 'University of Chicago', href: 'https://home.uchicago.edu/~vitelli/' },
    { name: 'Sihan Chen', where: 'University of Chicago', href: 'https://sihanchenphysics.github.io/' },
    { name: 'Na Ji', where: 'UC Berkeley', href: 'https://www.jilab.net/' },
    { name: 'Fatemeh Nargesian', where: 'University of Rochester', href: 'https://fnargesian.com/' },
    { name: 'Duje Tadin', where: 'University of Rochester', href: 'https://www2.bcs.rochester.edu/sites/duje/' },
    { name: 'Alex Iosevich', where: 'University of Rochester', href: 'https://alexiosevich.com/' },
    { name: 'Alison Peterman', where: 'University of Rochester', href: 'https://www.rochester.edu/college/faculty/alisonpeterman/' },
    { name: 'Yurong Liu', where: 'New York University', href: 'https://lyrain2001.github.io/' },
    { name: 'Feng Vankee Lin', where: 'Stanford University', href: 'https://profiles.stanford.edu/f-lin' },
    { name: 'Ehsan Adeli', where: 'Stanford University', href: 'https://stanford.edu/~eadeli/' },
    { name: 'Yanchen Wang', where: 'Stanford University', href: 'https://ppwangyc.github.io/' },
    { name: 'Ruyuan Zhang', where: 'Shanghai Jiao Tong University', href: 'https://ruyuanzhang.github.io/index.html' },
  ],

  teaching: [
    { when: 'Fall 2026', what: 'NSCI 23110 — Introduction to Computational Neuroscience', where: 'University of Chicago' },
    { when: '2024', what: 'CPNS 30116 — Survey of Systems Neuroscience', where: 'University of Chicago' },
    { when: '2022', what: 'CSC 2/444 — Knowledge Representation and Reasoning in AI', where: 'University of Rochester', href: 'https://www.cs.rochester.edu/~schubert/444/' },
    { when: '2021', what: 'CSC 2/480 — Computer Models and Limitations', where: 'University of Rochester' },
    { when: '2021', what: 'Deep Learning', where: 'Neuromatch Academy', href: 'https://neuromatch.io/' },
  ],

  service: [
    { when: '2024 —', what: 'Founding Vice Chair, Student Chapter of the Biophysical Society', where: 'University of Chicago' },
    { when: '2022 — 2023', what: 'Founding Chair, ACM Student Chapter', where: 'University of Rochester' },
  ],

  reviewing: [
    'AISTATS 2027', 'NeurIPS 2026', 'AISTATS 2026', 'NeurIPS 2025', 'CogSci 2025', 'AISTATS 2025',
    'Frontiers in Neurology', 'NeurIPS 2024', 'ICML 2024 Workshop', 'CogSci 2024', 'ICLR 2024', 'NeurIPS 2023', 'ICML 2023 Workshop',
  ],

  motto: 'In Art We Live.',

  contact: {
    email: 'dracoxu@uchicago.edu',
    alt: 'xuyunlongbeibai@gmail.com',
    address: ['5812 South Ellis Ave.', 'MC 0912, Suite P-400', 'Chicago, IL 60637'],
  },

  links: [
    { label: 'Email', href: 'mailto:dracoxu@uchicago.edu' },
    { label: 'Scholar', href: 'https://scholar.google.com/citations?user=HHSvQskAAAAJ' },
    { label: 'GitHub', href: 'https://github.com/BeibaiDraco' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/draco-xu-6a293b1a4' },
    { label: 'X', href: 'https://x.com/DracoyunlongXu' },
  ],

  /* News lives in the footer, not the primary nav — it is an archive. */
  footerNav: [{ label: 'News', href: '/news/' }],

  nav: [
    { label: 'Research', href: '/research/' },
    { label: 'Projects', href: '/projects/' },
    { label: 'Publications', href: '/publications/' },
    { label: 'Writing', href: '/writing/' },
    { label: 'CV', href: '/cv/' },
    { label: 'Stage', href: '/stage/' },
  ],
};
