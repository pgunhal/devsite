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

## Implemented interactions

- Conventional anchor navigation plus an optional command line (`projects`, `open hax`, `open curriculum`, `open unreel`, `papers`). Slash focuses the command input; it is not required for navigation.
- HAX: selectable positions, keyboard arrow navigation on the board, explicit unavailable fields for unreleased participant data, model-family filters, separate Socratic scenarios and model selectors. Benchmark outputs are read from saved files, never generated on demand.
- CCSC: CS16/24/32, Fall 2024/2026, and description/SLO/COR selectors. A topic selection compares exact source counts. Means and bootstrap intervals are precomputed, not recalculated statistically in the browser.
- ITiCSE: five saved course comparisons with public text, historical pair labels, recommendation scores, and the distinction between pooled and within-distribution evaluation.
- Unreel: manual stages, visual vibration/sound indications, stop/reset actions, and an example arithmetic puzzle. No screen recording, native alarm, network model call, or device permission request.
- Log/interview evidence toggle separates session resolution from broader behavioral interpretation. App substitution is an author-provided interpretation in the redesign brief; no fabricated transcript or quotation is attached to it.
- Prominent writing sample and updated CV. Original source images, poster, public earlier report/repository, and downloadable sanitized data remain accessible.

## Data export and validation

```sh
python3 -m venv /tmp/portfolio-export
/tmp/portfolio-export/bin/pip install -r scripts/portfolio-requirements.txt
/tmp/portfolio-export/bin/python scripts/export-portfolio-data.py --research-root /path/to/GitHub
cp src/data/portfolio/*.json public/portfolio/data/
npm run build
```

The exporter checks every topic-source mean against the frozen mean tables to numerical precision, validates the three legal chess snapshots with python-chess, selects only the intended saved model configurations, and records source hashes in `provenance.json`. Browser code reads JSON instead of running research models or statistics. No new runtime dependencies were added.

The JSON export includes public document aggregates, public course descriptions, aggregate model summaries, and constructed benchmark examples. Raw participant videos, individual decision records, gaze/timing records, private portal credentials, and deployment addresses are excluded. No unrelated research repository is modified.

## Deliberate limits and remaining data requirements

1. **Actual participant decision replay:** no approved participant-level release was supplied. The role timeline is prominently marked reconstructed; actual switches, behavioral features, and individual predictions are not shown. A future approved export needs `{fen, humanRole, aiRole, actualSwitch, approvedFeatures, modelPrediction, provenance}` without participant IDs or timestamps.
2. **Video comparison precision:** the saved exploratory report gives `< 0.600 F1` for the video branch, not an exact aggregate. The UI preserves that bound. Other exploratory CSV results use different cohorts/splits and are not ranked against the published PR-AUC.
3. **Tutoring:** saved synthetic-scenario replies and mechanical checks are available. No claims about human learning outcomes or deployment access are made.
4. **Faculty portal:** the exhibit is a read-only saved comparison, not the deployed review system. Model scores are not articulation decisions. The five examples do not reproduce the whole benchmark.
5. **Unreel versions:** the native progressive-intervention system and the earlier collaborative accountability design are distinct. The earlier team's video/report are labelled accordingly. The native study remains a five-person feasibility study.
6. **App substitution:** supported here by the researcher's supplied synthesis. No additional interview record was available to publish; no quotations were invented.
7. **Media:** no new audio is generated. Simulation is silent. Video is user-controlled and has a visual summary; the source video has no supplied caption track.

## Media inventory

Three interactive exhibits, all on the one portfolio URL. Four still-image artifacts: manuscript coverage figure, original native-app interface, original native-app architecture, and video cover. One video: 51.327 seconds. Two local research PDFs: writing sample and native poster. The original arXiv paper, public code repository, and earlier team report are supporting links. This is below the brief's stated still-image and video limits. No participant video or stock/generated illustration is used.

## Checks

- Production export, metadata and canonical route.
- Exact coverage means and unchanged writing-sample hash.
- Browser navigation, command input, model/scenario selectors, course/source/version selectors, faculty comparisons, all intervention stages, incorrect/correct puzzle answers, reset, and evidence switching.
- Desktop, 390px and 320px layouts; keyboard and reduced-motion behavior.
- PDF, figure, video, and sanitized JSON links; no autoplay.
- Homepage source unchanged; all new presentation styling scoped to the portfolio.
