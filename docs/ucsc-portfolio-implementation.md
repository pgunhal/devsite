# UCSC portfolio: artifacts and provenance

The `/ucsc-portfolio/` route retains a minimal three-project selector: Intervene / Unreel, Collaborate / HAX, Recommend / Computing education. Arrow keys, Home and End navigate the project tabs. Hash links select a project directly. All projects are readable without JavaScript. The navigation contains one direct Writing Sample PDF link; there is no separate writing-sample section. Homepage and CV content are unchanged.

## Unreel

The original `unreel-interface.png` is retained. The silent manual illustration follows the native implementation: three consecutive Reels detections at confidence ≥ 0.90, a 180-second pilot threshold, five seconds of vibration, then ten seconds of sound, then a puzzle. The current development checkout uses an eight-second threshold and three-second cooldown; these testing values are not presented as pilot settings.

The browser puzzle uses the actual `ContentView.swift` fallback question, “What is 12 × 7 - 9?”, and answer 75. Validation follows `PuzzleGateView.swift` (integer parsing, incorrect answer, successful resolution). It is an implementation example, not a recorded participant puzzle. No timers, audio, vibration, activity capture or required animations run in the browser.

Pilot scope: five people, 1–2 days each, 16 logged session endings; 11 ended during vibration or sound. App switching comes from the researcher's supplied interview synthesis. No quotations or extra observations were invented. The native poster and architecture remain linked. The public code link is explicitly the earlier prototype: `pgunhal/insta-research`, which holds the native implementation, is private and was not republished.

## HAX

No evidence of public-release approval for participant decision records was found. No participant boards, individual predictions, gaze traces, video, observed decisions or reconstructed walkthroughs are exported.

The main artifact instead exposes the actual modeling pipeline from `hal-chess-ai/phase_two_rowtrain_moveeval_no_cutoff.py`, `phase_two_lopo_temporal_eval.py` and `PHASE_TWO_ROWTRAIN_MOVEEVAL_MODEL.md`: pre-decision gaze/timing measurements, Maia2 penultimate chess-state representations, prior history, training-fold feature selection, and move-level role-switch prediction evaluated with held-out participants. Features and model estimates are distinguished from psychological states. The current choice is a target, not an input. The published behavioral PR-AUC (0.56, random baseline 0.39; 21 participants, 1,100+ decisions) is explicitly separate from ongoing chess-embedding experiments; no experimental leaderboard is shown.

One supplementary disclosure shows a verbatim constructed benchmark: S2 / llama-4-maverick-17b-instruct from `HAX chess tutor/chesscoach/results/single_turn_followup/first_turn_replies.json`. Its exact FEN, learner prompt, response and mechanical checks come from the saved export. The response introduces Rfg8 and fails the no-unmentioned-move check. This is not a participant conversation or evidence of learning outcomes. Source hashes are in `public/portfolio/data/hax-pipeline.json`.

## Course review

`scripts/export-portfolio-evidence.py` exports six exact F26 course options from the finalized CCSC release:

| UCSB course | Sending course | Saved matched topics |
| --- | --- | --- |
| CS16 | Chabot CSCI 15 | 21 / 28 |
| CS16 | Reedley CSCI 40 | 13 / 28 |
| CS24 | Mount San Antonio CISP 34 + CISP 34L | 7 / 21 |
| CS24 | Chabot CSCI 20 | 11 / 21 |
| CS32 | Sacramento City CISP 400 | 11 / 26 |
| CS32 | Crafton Hills CSCI 120 | 11 / 26 |

The export contains the actual syllabus/outline text and topic-specific evidence offsets. It verifies source and searched-text hashes; every syllabus quote is checked against its original text. Each of the 150 topic/course cells is checked against both the frozen binary score and saved evidence. No new semantic matches or hand-written match descriptions are introduced. Browser highlighting uses Unicode code-point offsets to preserve Python's saved positions, including text with supplementary characters.

The interface displays the syllabus and outline side by side (stacked on mobile). Selecting a topic scrolls each document within its own region to the saved evidence. All saved outline matches are shaded, with the selected topic outlined. The coverage summary counts matched topic IDs, not phrases. A missing lexical match is not proof of absence from instruction; documented mentions are not measures of instructional depth or learning.

A separate articulation result appears below the evidence. Three exact pairs have saved CIC predictions from `shared_subset_pairwise_12_random_fast_predictions_course_holdout_course_final.csv`, split 0, all signals, `ccset_prototype_logreg`. Course identities are matched exactly after removing punctuation/case, without inventing course-code aliases. Scores, recommendations and historical labels are preserved. The other pairs explicitly report unavailable predictions. No topic percentage is used as a prediction score. Saved scores are not approval decisions or calibrated probabilities. Faculty retain decision authority; the predictive manuscript is being revised for ITiCSE 2027 after SIGCSE rejection.

The downloadable course-evidence JSON omits absolute original file paths and all unrelated datasets. It contains portable release paths, source hashes, public course documents, syllabus evidence and saved course-pair results. The CCSC manuscript remains unchanged and submitted to CCSC Southwest 2027.

## Regenerate and verify

```sh
python3 scripts/export-portfolio-evidence.py
npm run build
```

The original aggregate exporter, `scripts/export-portfolio-data.py`, is retained separately. Neither exporter trains models or modifies the research repositories. Browser checks cover all 150 topic/course cells, exact highlights, saved prediction values and missing predictions; the saved tutor failure; puzzle validation and resolution; keyboard navigation and direct project links; desktop, 390px and 320px layouts; no horizontal overflow; papers/data links; and access without JavaScript.
