"""Export only aggregate research and non-sensitive saved benchmark examples.
Run: python scripts/export-portfolio-data.py --research-root ../
No participant records, videos, credentials, or deployed tutor URLs are exported.
"""
import argparse, csv, hashlib, json
from pathlib import Path
import chess

args = argparse.ArgumentParser()
args.add_argument('--research-root', type=Path, default=Path('..'))
root=args.parse_args().research_root.resolve()
out=Path(__file__).resolve().parents[1]/'src/data/portfolio'
out.mkdir(parents=True,exist_ok=True)
provenance=[]
def load(rel):
 p=root/rel
 provenance.append({'file':rel,'sha256':hashlib.sha256(p.read_bytes()).hexdigest()})
 if p.suffix=='.json':return json.loads(p.read_text())
 return list(csv.DictReader(p.open()))
def save(name,value):
 (out/name).write_text(json.dumps(value,ensure_ascii=False,indent=2)+'\n')

release='assist-scraper/11_26_missing_ccsc/ccsc_release/results/'
inv=load(release+'topic_inventory.csv')
means=load(release+'mean_coverage.csv')
prevalence=load(release+'topic_prevalence.csv')
measurements=[]
for r in prevalence:
 measurements.append({'course':r['university_course'],'year':r['curriculum_version'],'topic':r['topic_id'],'name':r['topic_name'],'source':r['source'],'n':int(r['n_courses']),'matched':int(r['n_matched']),'value':float(r['prevalence'])})
summary=[]
for r in means:
 if r['analysis']!='year_specific':continue
 for source in ['description','slo','cor']:
  matching=[x for x in measurements if (x['course'],x['year'],x['source'])==(r['university_course'],r['curriculum_version'],source)]
  assert len(matching)==int(r['n_topics'])
  assert abs(sum(x['value'] for x in matching)/len(matching)-float(r[source+'_mean']))<1e-10
  summary.append({'course':r['university_course'],'year':r['curriculum_version'],'source':source,'value':float(r[source+'_mean']),'low':float(r[source+'_ci_lower']),'high':float(r[source+'_ci_upper']),'n':int(r['n_courses']),'topics':int(r['n_topics'])})
availability=load(release+'cohort_verification.csv')
availability=[{'course':r['university_course'],'year':y,'recorded':int(r[y+'_recorded']),'analyzed':int(r[y+'_field_complete'])} for r in availability for y in ['F24','F26']]
save('curriculum.json',{'availability':availability,'source':'CCSC release v14, December 4, 2026','topics':[{'id':r['topic_id'],'course':r['university_course'],'name':r['topic_name'],'set':r['topic_set']} for r in inv],'measurements':measurements,'summary':summary})

pred=load('assist-scraper/data_online_models/outputs/shared_subset_pairwise_12_random_fast_predictions_course_holdout_course_final.csv')
courses=load('ucsb-articulation-app/artifacts/courses.csv')
meta=load('ucsb-articulation-app/artifacts/metadata.json')
lookup={r['course_key'].casefold():r for r in courses}
selected=[]
for r in pred:
 if r['split_id']=='0' and r['variant']=='all' and r['model']=='ccset_prototype_logreg' and r['course_key'].casefold() in lookup:
  c=lookup[r['course_key'].casefold()]
  if r['target'] not in ['cs16','cs24','cs32']:continue
  if r['course_key'] not in [x['key'] for x in selected]:
   selected.append({'key':r['course_key'],'institution':c['institution'],'course':c['prefix']+' '+c['number'],'title':c['title_clean'],'description':c['description_signal'],'target':r['target'].upper(),'score':float(r['score']),'recommendation':r['pred_label']=='1','historicalMatch':r['pair_label']=='1','targetDescription':meta['label_texts'].get(r['target'],'')[:1300]})
 if len(selected)>=5:break
assert len(selected)>=3
save('faculty.json',{'source':'Saved course-held-out evaluation, split 0, all signals, ccset_prototype_logreg. Selected examples; not a live portal or final pooled evaluation.','examples':selected,'metrics':{'courses':628,'colleges':116,'pooledF1':0.872,'withinDistributionF1':0.926,'source':'Updated docs/cv.tex; different evaluation scopes.'}})

# Saved model outputs are benchmark prompts, not human participant conversations.
replies=load('HAX chess tutor/chesscoach/results/single_turn_followup/first_turn_replies.json')
tutor=[]
for persona in ['S1','S2']:
 for model in ['llama-4-maverick-17b-instruct','llama-4-scout-17b-instruct','nova-pro']:
  r=next(x for x in replies if x['persona']==persona and x['model_id']==model)
  checks=r['scores']['checks']
  tutor.append({'scenario':persona,'model':model,'learner':r['dialogue'][0]['content'],'response':r['reply']['text'],'checks':{k:checks[k] for k in ['one_question','no_unmentioned_move','no_answer_phrase','at_most_70_words']}})
fen='5r1k/pp5p/6r1/2pBPp1q/2P2P2/P1Q4P/1P2bP1K/4R3 w - - 1 1'
b=chess.Board(fen);positions=[{'fen':b.fen(),'label':'Before the decision','human':'Select a piece type','ai':'Choose a legal move','switched':None}]
b.push_san('e6+');positions.append({'fen':b.fen(),'label':'After e6+','human':'Choose the move','ai':'Select a piece type','switched':None})
b.push_san('Rg7');positions.append({'fen':b.fen(),'label':'After …Rg7','human':'Select a piece type','ai':'Choose a legal move','switched':None})
models=[
 {'name':'Behavioral model (published study)','family':'behavior','value':0.56,'metric':'PR-AUC','scope':'21 participants; random PR-AUC baseline 0.39','status':'Paper result','source':'IUI paper / updated CV'},
 {'name':'XGBoost without Maia weights','family':'chess','value':0.7724,'metric':'F1','scope':'Corrected subset; LOPO; excludes an inconsistent fold','status':'Exploratory','source':'hal-chess-ai/video_model_results_summary.md'},
 {'name':'True Maia2 penultimate stack','family':'chess','value':0.733,'metric':'F1','scope':'Same corrected subset report; 1,024-d representations','status':'Exploratory','source':'hal-chess-ai/deep_learning_results_deck.md'},
 {'name':'Deep video embeddings','family':'video','bound':'< 0.600','metric':'F1','scope':'Broader video cohort; report supplies a bound, not an exact aggregate','status':'Exploratory / underperformed','source':'hal-chess-ai/video_model_results_summary.md'},
]
for filename,label in [('ablation_full_summary.csv','Video-mixture + emotion + surprise'),('ablation_neither_summary.csv','Video-mixture without emotion / surprise')]:
 r=load('hal-chess-ai-repro/handoff_surprise_integration/data/results/'+filename)[0]
 models.append({'name':label,'family':'video','value':float(r['mean_f1']),'metric':'Mean F1','scope':r['folds']+' held-out folds; saved ablation; not the paper score','status':'Exploratory ablation','source':filename})
save('hax.json',{'fen':fen,'positions':positions,'positionNote':'Reconstructed role-allocation examples using a saved benchmark position and legal continuation. These are not participant decisions. Actual switch labels, per-person features, and per-position predictions are not released here.','models':models,'tutor':tutor,'tutorNote':'Verbatim saved first-turn benchmark responses. S1 tests e6+; S2 tests the flawed Bxb7 candidate. Automated checks describe response constraints, not human learning outcomes.','reference':{'sound':'e6+','soundCp':389,'flawed':'Bxb7','flawedCp':-262,'engine':'Stockfish 18, depth 20; saved reference, White perspective'}})

save('unreel.json',{'stages':[{'id':'normal','label':'Normal activity','time':'0:00','description':'Messaging and other active use remain available.'},{'id':'detect','label':'Reels detected','time':'0:01','description':'Classifier confidence must be at least 0.90 for three consecutive detections.'},{'id':'vibration','label':'Vibration','time':'3:00','description':'Pilot threshold: 180 seconds. Vibration stage: 5 seconds.'},{'id':'sound','label':'Sound + vibration','time':'3:05','description':'Sound stage: 10 seconds. This browser demonstration stays silent.'},{'id':'puzzle','label':'Puzzle required','time':'3:15','description':'If scrolling continues, a puzzle must be resolved.'}], 'timingNote':'Manual step-through, not a real-time recording. Pilot thresholds come from the source comment and poster; the current Swift checkout uses 8-second / 3-second testing values. No Instagram activity is captured.','logs':[{'label':'Vibration','count':5},{'label':'Sound','count':6},{'label':'Puzzle','count':3},{'label':'Other ending','count':2}],'sample':{'participants':5,'days':'1–2','sessions':16},'interviews':[{'id':'P1','quote':'Just having Unreel installed made me more aware of when I opened Instagram, even before it ever buzzed.','source':'Native-app research poster'},{'id':'P2','quote':'The harsher sound worked way better than the default tone. I left almost right away when that one played.','source':'Native-app research poster'},{'id':'P3','quote':'I only hit the puzzle once, but it definitely worked. Usually the sound was enough before I got that far.','source':'Native-app research poster'}], 'substitution':'Some participants switched to other short-form video apps. Lower recorded Instagram use therefore did not necessarily mean lower overall short-form video consumption.','substitutionSource':'Researcher-provided interview synthesis in the redesign brief; no additional interview transcript is released.'})
for rel in ['hal-chess-ai/video_model_results_summary.md','hal-chess-ai/deep_learning_results_deck.md','HAX chess tutor/chesscoach/results/single_turn_followup/position_reference.md','insta-research/Scripts/poster.pdf','insta-research/unreel/UnreelBroadcast/SampleHandler.swift','devsite/docs/cv.tex']:
 p=root/rel
 provenance.append({'file':rel,'sha256':hashlib.sha256(p.read_bytes()).hexdigest()})
save('provenance.json',{'files':provenance,'notes':['No HAX participant-level source records or videos exported.','Tutor examples are saved model responses to constructed benchmark prompts.','CCSC values are aggregated published-document matches, checked against source mean tables.','Faculty examples are precomputed predictions with public course descriptions; no live faculty portal access.','Unreel log counts and anonymized quotes come from the native-app poster.','The course-design video/report belong to the earlier team social-accountability prototype, not the native feasibility study.']})
print('Exported and validated',len(measurements),'CCSC topic-source measurements,',len(selected),'faculty cases,',len(tutor),'saved tutor responses.')
