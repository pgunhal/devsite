# UCSC portfolio: artifacts and provenance

The `/ucsc-portfolio/` route retains a minimal three-project selector: Intervene / Unreel, Collaborate / HAX, Recommend / Computing education. Arrow keys, Home and End navigate the project tabs. Hash links select a project directly. All projects are readable without JavaScript. The navigation contains one direct Writing Sample PDF link; there is no separate writing-sample section. Homepage and CV content are unchanged.

## Unreel

The project presentation follows Abstract, Research question, My role, Demo, Results, and Limitations. The phone implementation is preserved. Results and limitations follow the supplied UCSC SOP: logs suggested intervention success, while interviews revealed switching to other short-form apps. The text distinguishes ending a recorded Reels session from reducing total viewing, and describes the resulting interest in combining interaction traces with users’ explanations and indicators of intent. The table, participant quotation and proposed counterbalanced follow-up are removed from this presentation; the poster remains linked.

The main artifact starts on a placeholder Instagram home feed, with Home, Reels and Messages navigation. DMs use explicitly labeled sample conversations. Home and DMs do not trigger Unreel; entering Reels starts the scrollable demonstration. Leaving Reels resets the sequence. Wheel, touch swipe, and ArrowDown/PageDown/Space advance through normal scrolling → vibration → sound → puzzle. Time is explicitly compressed: each new reel advances a stage instead of waiting the pilot's 180 seconds, then five seconds of vibration and ten seconds of sound. There is no Next reel button or timing/instruction paragraph. A single live caption above the phone reads “Tap Reels to try Unreel” on Home and DMs, then explains the design intent of each intervention: awareness, a stronger cue, and a deliberate task. The feed's original CSS scenery and `demo.reels` account are illustrative, not Instagram recordings or participant observations. The original `unreel-interface.png` remains in a supplementary disclosure.

A notification appears over the feed at the vibration and sound stages; the puzzle overlays and locks the feed. Messages remains accessible before the puzzle and exits Reels. Solving the native fallback question (“What is 12 × 7 - 9?”, answer 75) ends the demo, which can be replayed. An explicit speaker button opts into a quiet, single-frequency cue synthesized with Web Audio; there is no music or automatic audio. Haptics use `navigator.vibrate` where supported. Audio stops when leaving Reels, solving the puzzle, or selecting another project. Vibration and sound stages produce a brief phone-shake animation (under one second per cue), disabled for reduced-motion preferences and when leaving Reels. There are no real-time waits.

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
