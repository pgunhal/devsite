const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
const asset = (path) => `${basePath}${path}`;

export const metadata = {
  title: 'UCSC Computational Media Portfolio | Pranav Gunhal',
  description: 'Selected work by Pranav Gunhal in human–AI collaboration, digital wellbeing, and language learning, with individual contributions and a computing education writing sample.',
  alternates: { canonical: '/ucsc-portfolio/' },
};

function Figure({ src, alt, children, portrait = false }) {
  return (
    <figure className={`portfolio-figure${portrait ? ' portfolio-figure-portrait' : ''}`}>
      <a href={asset(src)} aria-label={`Open full-size image: ${alt}`}>
        <img src={asset(src)} alt={alt} loading="lazy" />
      </a>
      <figcaption>{children}</figcaption>
    </figure>
  );
}

export default function UCSCPortfolio() {
  return (
    <>
      <a className="skip-link" href="#portfolio-content">Skip to content</a>
      <header className="site-header">
        <nav aria-label="Portfolio navigation">
          <a href={asset('/')}>Pranav Gunhal · Home</a>
          <a href="#hax">HAX chess</a>
          <a href="#unreel">Unreel</a>
          <a href="#kannada">Kannada</a>
          <a href="#writing-sample">Writing sample</a>
        </nav>
      </header>

      <main id="portfolio-content" className="page portfolio-page">
        <header className="portfolio-intro">
          <p className="muted">Pranav Gunhal · UC Santa Barbara</p>
          <h1>Computational Media Portfolio</h1>
          <p className="portfolio-subtitle">University of California, Santa Cruz</p>
          <p>My work explores how people learn with, understand, and exercise control over intelligent systems. These projects combine technical implementation with interaction design and the interpretation of human behavior.</p>
          <p className="portfolio-resources"><a href={asset('/cv.pdf')}>Curriculum vitae</a><a href={asset('/portfolio/ccsc-curricular-gaps.pdf')}>Writing sample (PDF)</a><a href="mailto:pgunhal@ucsb.edu">Contact</a></p>
        </header>

        <section id="hax" className="portfolio-case">
          <p className="portfolio-context">Human-AI Experience Lab · UC Santa Barbara · 2026–present</p>
          <h2>Human–AI collaboration & chess tutoring</h2>
          <p><strong>Research problem.</strong> In a collaborative task, people may want to change which decisions they make and which they delegate to AI. Chess provides a setting for studying those changes, and for designing assistance that supports a learner’s reasoning.</p>

          <h3>My contributions</h3>
          <ul>
            <li>Engineered move-level features from gaze, emotion estimates, board state, and decision history across more than 1,100 role-selection decisions from 21 participants.</li>
            <li>Adapted Maia 2 to extract 1,024-dimensional board representations and benchmarked tree-based, feedforward, and recurrent models.</li>
            <li>Built participant-held-out evaluation with feature ablations and leave-one-participant-out validation, identifying leakage from move-dependent features.</li>
            <li>Developing an LLM-based chess tutor and evaluating explanation quality, grounding in student reasoning, and pedagogical interaction constraints.</li>
          </ul>

          <h3>Evidence & interpretation</h3>
          <p>In the collaborative role-switching study, the final behavioral model achieved PR-AUC = 0.56 against a 0.39 random baseline. The study’s interviews also showed that perceived control depended on how responsibilities were divided, rather than simply on how much of the task a person performed. These results motivate assistance that recognizes when users want to reallocate responsibilities.</p>
          <p>My ongoing chess-tutoring work is a separate direction: it makes the interaction itself a design variable, including whether a coach asks the learner to reason through candidate moves before offering guidance. The role-switching results above come from the collaborative hand-and-brain study illustrated below.</p>

          <Figure src="/portfolio/hax-role-switching.png" alt="Hand-and-brain chess diagram: participants choose between selecting a piece type and choosing a move, and may switch roles between turns">
            Hand-and-brain role allocation, Figure 2 from <a href="https://arxiv.org/abs/2509.20666">Nargund et al., Understanding Role Switching in Human–AI Collaboration through Multimodal Behavioral Signals</a>. Both roles combine a human decision with an AI decision.
          </Figure>
          <p className="portfolio-links"><a href="https://arxiv.org/abs/2509.20666">Role-switching paper</a><span className="muted">Accepted to ACM IUI 2027</span></p>
        </section>

        <section id="unreel" className="portfolio-case">
          <p className="portfolio-context">Independent HCI research project · June–July 2026</p>
          <h2>Unreel: interrupting short-form video scrolling</h2>
          <p><strong>Design problem.</strong> A person may want to interrupt habitual Reels scrolling while continuing to use Instagram for messaging and other activities. Unreel explores intervention at the level of a behavior, rather than blocking an entire app.</p>

          <h3>My contributions</h3>
          <ul>
            <li>Developed an iOS system using ReplayKit screen capture and a Core ML classifier to distinguish Instagram Reels from other in-app activity; the classifier achieved F1 = 0.92.</li>
            <li>Designed and implemented a dwell-time pipeline that escalates from vibration to sound to a puzzle, with structured logging across the broadcast extension and main app.</li>
            <li>Evaluated the system in a five-participant, two-day feasibility study.</li>
          </ul>

          <Figure src="/portfolio/unreel-interface.png" alt="Two Unreel app screens showing accumulated Reels time, projected usage, intervention statistics, and sound settings">
            Interface examples from my Unreel research poster: the home screen makes accumulated scrolling visible, while the statistics and settings screen exposes intervention history and sound choices.
          </Figure>
          <Figure src="/portfolio/unreel-system.png" alt="Unreel poster diagrams showing escalation from vibration to sound to a puzzle and communication between a ReplayKit extension and the main app">
            The intervention sequence and implementation architecture from my research poster. The broadcast extension detects Reels and advances intervention stages; the main app and extension communicate through a shared App Group container.
          </Figure>

          <h3>Evaluation & design implications</h3>
          <p>Most logged sessions resolved at the vibration or sound stage. This suggests that lightweight interventions may interrupt scrolling before stronger friction is needed. The small, short feasibility study does not establish long-term behavior change; it instead offers an initial view of how people respond to progressive interventions.</p>
          <p className="portfolio-links"><a href={asset('/portfolio/unreel-poster.pdf')}>Research poster (PDF)</a><a href={asset('/images/reu_pres.jpeg')}>RIT poster presentation, July 2026</a></p>
        </section>

        <section id="kannada" className="portfolio-case">
          <p className="portfolio-context">Bay Area Kannada Kali · 2024–2026</p>
          <h2>Kannada reading & pronunciation feedback</h2>
          <p><strong>Learning problem.</strong> Diaspora students need opportunities to practice Kannada reading and pronunciation between classes, while instructors need a way to follow individual progress. This project brings reading, assessment, and language-specific feedback into a shared learning platform.</p>

          <h3>My contributions</h3>
          <ul>
            <li>Built and iteratively redesigned a reading tool into a learning platform for more than 400 students, with guided practice, comprehension assessment, retries, and progress tracking.</li>
            <li>Engineered authenticated student and teacher workflows, personalized question banks, difficulty-aware assignments, reading-time verification, grading, and gradebook analytics.</li>
            <li>Developed real-time pronunciation feedback using streaming speech recognition, phoneme- and suffix-aware features, and a lightweight MLP.</li>
          </ul>

          <Figure src="/portfolio/kannada-reading-tool.png" alt="An early Kannada Kali reading interface showing a weekly Kannada passage and a button for the previous week">
            An early reading interface with a weekly Kannada passage. Later iterations added guided practice, assessment, and teacher workflows.
          </Figure>

          <h3>Evaluation & design rationale</h3>
          <p>The pronunciation system achieved RMSE = 0.121 against instructor-rated samples, with end-to-end feedback in under 600 ms. Using phoneme- and suffix-aware features addresses the structure of Kannada rather than treating all transcript differences alike. Agreement with instructor scores is evidence about the feedback model; it does not by itself demonstrate improved learning outcomes.</p>
          <p className="portfolio-links"><a href="https://doi.org/10.1051/itmconf/20257901011">Pronunciation paper</a><a href="https://github.com/pgunhal/kkalisite">Reading tool code</a></p>
        </section>

        <section id="writing-sample" className="portfolio-case">
          <p className="portfolio-context">Writing sample · Submitted to CCSC Southwest 2027</p>
          <h2>Identifying Curricular Gaps in California’s Computer Science Transfer Pathways</h2>
          <p><strong>My contribution.</strong> I led the research and writing for this manuscript, submitted to CCSC Southwest 2027.</p>
          <p>This manuscript examines documented differences in prerequisite preparation within California’s CS transfer pathways. It analyzes documented topic coverage across 485 articulation records for three lower-division CS courses, comparing descriptions, Student Learning Outcomes, and full Course Outlines of Record against two versions of university syllabi.</p>
          <p>The paper combines a keyword-based analysis, college-level bootstrap uncertainty estimates, validation, and interpretation of curricular change. Full course outlines revealed an additional 10.2–22.9 percentage points of topic coverage beyond descriptions and learning outcomes combined. Across all three courses, topics appearing only in revised syllabi had lower mean documented coverage than retained topics.</p>
          <Figure src="/portfolio/ccsc-topic-coverage.png" alt="Figure 1 from the writing sample: topic coverage for Fall 2024-only, retained, and Fall 2026-only topics across three CS courses">
            Figure 1 from the attached manuscript. Dots represent syllabus topics; vertical markers show mean coverage. The analysis holds the articulated-course cohort constant when comparing syllabus versions.
          </Figure>
          <p><strong>Interpretation.</strong> The analysis is intended to support faculty review and targeted preparation. Course documents describe intended content, so an unmatched topic does not prove that students were never taught it or have not mastered it. The paper discusses these limits alongside its implications for transfer-student support.</p>
          <p className="portfolio-links"><a href={asset('/portfolio/ccsc-curricular-gaps.pdf')}>Read the writing sample (PDF, 18 pages)</a><a href={asset('/portfolio/ccsc-curricular-gaps.pdf')} download>Download PDF</a></p>
          <p className="muted portfolio-note">The supplied manuscript is an anonymized version; its author block is preserved as provided.</p>
        </section>

        <footer><a href={asset('/')}>Pranav Gunhal · Main website</a><span>Portfolio updated December 2026</span></footer>
      </main>
    </>
  );
}
