// Content adapted from Pranav Gunhal's CV, supplied November 2026.
// Keep publication status explicit; manuscripts are not published papers.
export const research = [
  {
    id: 'human-ai',
    area: 'Human–AI interaction',
    title: 'Human–AI collaboration and AI chess tutoring',
    affiliation: 'Human-AI Experience Lab · UC Santa Barbara',
    period: 'Apr. 2026 – Present',
    description: 'How do people decide when to take control and when to rely on AI? I study role switching in human–AI chess collaboration using gaze, emotion estimates, board state, and decision history. Across 1,100+ role-selection decisions from 21 participants, the final behavioral model achieved PR-AUC = 0.56 against a 0.39 random baseline. I use participant-held-out evaluation to understand how these signals generalize across people. I am also developing an LLM-based chess tutor and evaluating the quality and grounding of its explanations.',
    methods: 'Multimodal modeling · Human–AI collaboration · Explainable AI',
  },
  {
    id: 'transfer',
    area: 'AI-supported educational decisions',
    title: 'Modeling community college transfer pathways',
    affiliation: 'UC Santa Barbara · Advisors: Nabeel Nasir and Phill Conrad',
    period: 'Jan. 2026 – Present',
    description: 'I investigate how machine learning can support course-articulation decisions for California community college students. I built a benchmark of 598 computer science courses from 116 colleges and developed Cross-Institutional Consensus, which combines semantic similarity with previously approved transfer pathways. Across 20 repeated splits, CIC achieved F1 = 0.926 and significantly outperformed pairwise baselines. The pipeline now supports internal UCSB CS articulation review. I am extending this work to study how curricular changes affect predicted transfer equivalencies.',
    methods: 'Natural language processing · Counterfactual analysis · Education',
  },
  {
    id: 'faithfulness',
    area: 'Understanding algorithmic decisions',
    title: 'Evaluating the faithfulness of language models',
    affiliation: 'Rochester Institute of Technology · REU · Advisor: Zhe Yu',
    period: 'Jun. 2026 – Aug. 2026',
    description: 'Do the explanations language models give reflect the evidence that actually drives their decisions? I developed causal attribution benchmarks for personally identifiable information detection across five model families. By comparing self-cited evidence with token-ablation results, we found that citations could align with labeled evidence while showing little alignment with causally influential tokens.',
    methods: 'LLM evaluation · Causal attribution · Evidence-grounded explanations',
  },
  {
    id: 'social-computing',
    area: 'Social computing & digital wellbeing',
    title: 'College admissions stress in online communities',
    affiliation: 'UC Santa Barbara · Advisor: Jason Duque',
    period: 'Apr. 2026 – Present',
    description: 'I study how students interpret college-admissions outcomes through online communities, peer validation, and their own priorities. My work combines longitudinal analysis of Reddit discourse with student interviews, using semantic clustering, topic modeling, and sentiment analysis to examine how narratives of success, disappointment, and stress change across the application cycle.',
    methods: 'Computational social science · NLP · Student interviews',
  },
  {
    id: 'unreel',
    area: 'Intelligent user interfaces',
    title: 'Unreel: progressive interventions for short-form video use',
    affiliation: 'Independent HCI research project',
    period: 'Jun. 2026 – Jul. 2026',
    description: 'I designed an iOS system that recognizes Instagram Reels use and offers progressively stronger haptic, auditory, and puzzle interventions while preserving access to messaging and other activities. The Core ML classifier achieved F1 = 0.92. A five-participant, two-day feasibility study explored whether lightweight interventions could interrupt scrolling before more intrusive friction was needed.',
    methods: 'Human-centered design · Core ML · Digital wellbeing',
  },
  {
    id: 'supply-chains',
    area: 'Computing & society',
    title: 'Supply chains and e-waste flows of electronics',
    affiliation: 'ArchLab · UC Santa Barbara',
    period: 'Jan. 2025 – Mar. 2026',
    description: 'I modeled global computer-system supply chains using multi-region input–output analysis across 15,909 sectors in 190 countries. This work traces upstream economic activity, emissions, and material extraction alongside bilateral trade records. We found that demand is concentrated in high-income economies while upstream emissions and resource extraction are disproportionately distributed across production regions in Asia, Africa, and South America.',
    methods: 'Environmental accounting · Trade data · Supply-chain analysis',
  },
];

export const publications = [
  {
    title: 'Understanding Role Switching in Human–AI Collaboration through Multimodal Behavioral Signals',
    url: 'https://arxiv.org/abs/2509.20666',
    authors: 'Nargund, A. A., Caetano, A., Yang, K. S., Liu, R. Y., Gunhal, P., Tezaur, P., Shrestha, K., Pan, Q., Höllerer, T., & Sra, M.',
    venue: 'ACM IUI 2027',
    year: '2026',
  },
  {
    title: 'Tracing the Computer System Supply Chain',
    url: 'https://hotethics.github.io/papers/2026-papers/tracing-the-computer-system-supply-chain.pdf',
    authors: 'Pranjali Jain, Pranav Gunhal, Jonathan Balkind, Timothy Sherwood',
    venue: 'HotEthics',
    year: '2026',
  },
  {
    title: 'Suffix-Aware AI-Driven Pronunciation Evaluation for Kannada Language Learning in Diaspora Student Education',
    url: 'https://doi.org/10.1051/itmconf/20257901011',
    authors: 'Pranav Gunhal',
    venue: 'ITM Web of Conferences, Vol. 79, 01011',
    year: '2025',
  },
  {
    title: 'Stance Detection of Political Tweets with Transformer Architectures',
    url: 'https://doi.org/10.1109/ICTC55196.2022.9952951',
    authors: 'Pranav Gunhal, Aditya Bashyam, Kelly Zhang, Alexandra Koster, Julianne Huang, Neha Haresh, Rudransh Singh, Michael Lutz',
    venue: '13th International Conference on Information and Communication Technology Convergence (ICTC), pp. 658–663, IEEE',
    year: '2022',
  },
];

export const manuscripts = [
  {
    title: 'Predicting Course Articulation with Cross-Institutional Consensus Using Publicly Available Data',
    authors: 'Pranav Gunhal, Noah Revell, Phill Conrad, Nabeel Nasir',
    status: 'In preparation for submission to ITiCSE 2027',
  },
  {
    title: 'Designing for Transfer: Predicting Articulation Outcomes from Curricular Changes',
    authors: 'Pranav Gunhal, Nabeel Nasir',
    status: 'In preparation for submission to CCSC Southwest 2027',
  },
  {
    title: 'Mixed Signals: A Systematic Review of Algorithmic Personalization and User Control in TikTok’s Mental Health Content',
    authors: 'Pranav Gunhal',
    status: 'In preparation for submission to ACM WebSci 2027',
  },
  {
    title: 'Evaluating Attribution and Instruction Faithfulness of Large Language Models',
    authors: 'Pranav Gunhal, Siyuan Fan, Zhe Yu',
    status: 'Manuscript in preparation',
  },
];

export const presentations = [
  {
    title: 'ML-Driven Course Articulation for California Community Colleges',
    authors: 'Pranav Gunhal, Annika Damstedt',
    venue: 'Poster · 19th CCSC Southwest Region Conference · UC Riverside',
    year: '2026',
    award: '3rd Place, Best Poster Award',
  },
  {
    title: 'Benchmarking Attribution Faithfulness in LLMs for PII Detection',
    authors: 'Pranav Gunhal, Siyuan Fan, Zhe Yu',
    venue: 'Oral presentation · 35th Annual RIT Undergraduate Research Symposium',
    year: '2026',
  },
  {
    title: 'Unreel: A Progressive Intervention System for Short-Form Video Scrolling',
    authors: 'Pranav Gunhal',
    venue: 'Poster · 35th Annual RIT Undergraduate Research Symposium',
    year: '2026',
  },
  {
    title: 'Suffix-Aware AI-Driven Pronunciation Evaluation for Kannada Language Learning in Diaspora Student Education',
    url: 'https://doi.org/10.1051/itmconf/20257901011',
    authors: 'Pranav Gunhal',
    venue: 'Oral presentation · KEIS · Seshadripuram College',
    year: '2025',
    award: 'Best Paper Presentation',
  },
];

export const experience = [
  {
    title: 'GPU-Accelerated Static Timing Analysis',
    organization: 'ChipAgents',
    affiliation: 'UCSB CS Capstone',
    period: 'Sept. 2026 – Present',
    description: 'Developing a CUDA-based timing-analysis pipeline, with GPU kernels for timing propagation, slack computation, and critical-path recovery, validated against OpenSTA reference results.',
  },
  {
    title: 'Software Engineer',
    organization: 'OurFreedom.ai',
    period: 'Jan. 2026 – Apr. 2026',
    description: 'Built backend community features for 2,000+ users with Spring Boot and PostgreSQL, integrated mobile authentication, and managed production iOS releases across three application updates.',
  },
  {
    title: 'Software Engineering Intern',
    organization: 'NextFoundArtist',
    period: 'Jan. 2025 – May 2025',
    description: 'Built a full-stack video platform with secured APIs and asynchronous media processing, alongside creator-facing analytics and onboarding interfaces.',
  },
];
