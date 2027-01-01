# Current portfolio presentation (December 2026)

The `/ucsc-portfolio/` page presents Intervene (Unreel), Collaborate (human–AI chess), and Recommend (course articulation) with a three-project selector. Only one project is expanded with JavaScript; direct hash links select a project, and Left/Right/Home/End keys navigate the tabs. Without JavaScript all projects remain readable. The writing sample is always available.

Universal control percentages have been removed. Unreel uses a four-stage radio group (none, vibration, sound, puzzle), accompanied by the original interface and descriptive stage text. The illustration is manual and silent. The HAX role-allocation diagram is restored; computing education includes a CS 32 coverage comparison from the source JSON, with the complete topic figure linked. The Unreel architecture sits in one optional disclosure. There are no repeated role blocks or model leaderboards.

The articulation manuscript is being revised for ITiCSE 2027 after SIGCSE rejection. Its pooled F1 is 0.872 over 628 courses from 116 colleges. The CCSC manuscript remains submitted to Southwest 2027 and unchanged. The homepage and CV are unchanged.

The notes below document the preceding implementation and source audit; its console UI has been superseded.

---

# UCSC research console — implementation and provenance

## Audit and implementation plan

The source is `pgunhal/devsite`, a Next.js 14 static-export application. GitHub Pages hosts the generated files in `pgunhal/pgunhal.github.io`. The homepage and deployment configuration are preserved.

The supplied brief replaces the earlier static portfolio with exactly three exhibits: HAX, computing education, and Unreel. Kannada is removed from this page. The new style is scoped to `.research-console`; it does not restyle the academic homepage. Narrowdesign was inspected as an example of interaction-led navigation, without copying its content, assets, or signature motion.

| Material found | Use |
| --- | --- |
| `hal-chess-ai/video_model_results_summary.md`, `deep_learning_results_deck.md` | Exploratory results, including video underperformance; evaluation scopes are shown with each metric. |
| `hal-chess-ai-repro/.../results/ablation_{full,neither}_summary.csv` | Aggregate 21-fold ablation results. No participant rows copied. |
| `HAX chess tutor/chesscoach/results/single_turn_followup/` | Six verbatim model replies to constructed benchmark prompts, automated constraint checks, and saved engine reference. No deployment URL or participant conversations. |
| `assist-scraper/11_26_missing_ccsc/ccsc_release/results/` | Frozen v14 topic inventory, topic prevalence, and mean tables. 432 topic/source measurements. |
| `assist-scraper/data_online_models/outputs/...course_holdout_course_final.csv` | Five saved CIC course-comparison predictions, split 0 / all signals. These are not live faculty recommendations or the final pooled benchmark. |
| `ucsb-articulation-app/artifacts/` | Public course descriptions and receiving-course text for the read-only comparison. No private faculty portal embedded. |
| `insta-research/Scripts/poster.pdf` | Native-app interface, architecture, 16 logged session endings, anonymized poster quotes. |
| `insta-research/unreel/UnreelBroadcast/SampleHandler.swift` | Thresholds: 0.90 confidence, three consecutive detections, pilot 180s threshold (comment), 5s vibration and 10s sound. Current testing values are distinguished. |
| `unreel/assets/demo-video.mp4`, public final report | Earlier team social-accountability prototype, clearly separated from the native feasibility study. Video inspected at 0–51 seconds using the video-understanding skill. |
| Updated `docs/cv.tex` | 628 courses, 116 colleges, pooled F1 0.872, within-distribution F1 0.926, and current manuscript statuses. Recompiled to `public/cv.pdf`. |
| Existing CCSC writing sample | Preserved byte-for-byte, including its anonymized author block. The applicant previously confirmed leading its research and writing and submission to CCSC Southwest 2027. |

Implementation order: establish the scoped workstation and normal navigation; build a manual native-app intervention sequence; export frozen curriculum measurements and saved faculty cases; add the HAX board, reconstructed decision timeline, scope-aware model table, and saved tutor responses; verify integration and publish.

## Current presentation (simplified after review)

- A name, one-line interests, three retained project graphics, and visible links to publications, writing sample, and CV. The terminal, command shortcut, numbered exhibit branding, and media-count footer are removed.
- HAX presents one static benchmark board, three representative results, and one genuine saved tutor interaction. The full six-row model comparison and exported benchmark responses remain available on request. No reconstructed decision timeline, participant-data inspector, study tabs, model filters, or model/scenario selectors remain.
- CCSC retains course, syllabus, and document selectors. It defaults to four lowest- and four highest-coverage topics, with a clearly stated selection rule and an option to show every topic. The headline mean still uses the complete topic set. Source-inspection panels and clickable topic rows are removed.
- ITiCSE is a smaller, expandable subsection retaining the five saved faculty-review examples, benchmark scope, and manuscript status.
- Unreel retains its manual phone simulation, stage selection, stop/reset actions, and puzzle. Two findings appear directly beneath it: 11/16 session endings at vibration/sound, and interview-reported app switching. Evidence tabs, extra log charts, quote panels, and the embedded older prototype video are removed. The earlier team design remains linked as supplementary work.
- Contributions and original materials remain accessible in short paragraphs and ordinary links. The writing sample is a direct PDF link with status and attribution.

## Data export and validation

```sh
python3 -m venv /tmp/portfolio-export
/tmp/portfolio-export/bin/pip install -r scripts/portfolio-requirements.txt
/tmp/portfolio-export/bin/python scripts/export-portfolio-data.py --research-root /path/to/GitHub
cp src/data/portfolio/*.json public/portfolio/data/
npm run build
```

The exporter checks every topic-source mean against the frozen mean tables to numerical precision, validates the saved benchmark position with python-chess, selects only the intended saved model configurations, and records source hashes in `provenance.json`. Browser code reads JSON instead of running research models or statistics. No new runtime dependencies were added.

The JSON export includes public document aggregates, public course descriptions, aggregate model summaries, and constructed benchmark examples. Raw participant videos, individual decision records, gaze/timing records, private portal credentials, and deployment addresses are excluded. No unrelated research repository is modified.

## Deliberate limits and remaining data requirements

1. **Participant decision replay:** removed. The single board shows a saved constructed benchmark position and does not present participant observations. No raw participant release is needed for the current design.
2. **Video comparison precision:** the saved exploratory report gives `< 0.600 F1` for the video branch, not an exact aggregate. The UI preserves that bound. Other exploratory CSV results use different cohorts/splits and are not ranked against the published PR-AUC.
3. **Tutoring:** saved synthetic-scenario replies and mechanical checks are available. No claims about human learning outcomes or deployment access are made.
4. **Faculty portal:** the exhibit is a read-only saved comparison, not the deployed review system. Model scores are not articulation decisions. The five examples do not reproduce the whole benchmark.
5. **Unreel versions:** the native progressive-intervention system and the earlier collaborative accountability design are distinct. The earlier team's video/report are labelled accordingly. The native study remains a five-person feasibility study.
6. **App substitution:** supported here by the researcher's supplied synthesis. No additional interview record was available to publish; no quotations were invented.
7. **Media:** no new audio is generated. Simulation is silent. Video is user-controlled and has a visual summary; the source video has no supplied caption track.

## Media inventory

Three primary projects on one portfolio URL. The current page embeds no video and no raster illustrations; it retains the chessboard, data chart, and phone simulation. Original still-image artifacts, the native poster, and research data remain linked. The earlier team prototype and its 51-second video are available through a supplementary external link. Two local research PDFs remain: writing sample and native poster. No participant video or stock/generated illustration is used.

## Checks

- Production export, canonical route, and working internal/resource links.
- Exact coverage means and unchanged writing-sample hash.
- Three representative HAX results by default; all six available through native disclosure; tutor response matches its saved source verbatim.
- Exactly eight topic bars initially; full-dataset expansion; all course/source/year controls; five saved faculty comparisons.
- All phone stages, incorrect/correct puzzle answers, stop/reset, and both study findings without tab interaction.
- Desktop, 390px and 320px layouts, keyboard operation, reduced motion, and no-JavaScript access to papers and supporting work.
- No command interface, reconstructed inspector, numbered exhibit branding, embedded legacy video, or evidence tabs.
- Homepage source and CV are unchanged by this simplification.
