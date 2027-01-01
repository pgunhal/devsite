"""Export public course documents and frozen lexical evidence, never participant rows.
Run from devsite: python3 scripts/export-portfolio-evidence.py
Every displayed match is verified against saved CCSC evidence offsets and scores.
"""
from pathlib import Path
import csv, gzip, hashlib, importlib.util, json
ROOT=Path(__file__).resolve().parents[1]
RESEARCH=ROOT.parent
RELEASE=RESEARCH/'assist-scraper/11_26_missing_ccsc/ccsc_release'
def rows(name):
    p=RELEASE/name
    with (gzip.open(p,'rt') if p.suffix=='.gz' else p.open()) as f:return list(csv.DictReader(f))
def digest(text):return hashlib.sha256(text.encode()).hexdigest()
spec=importlib.util.spec_from_file_location('frozen_matcher',RELEASE/'frozen_matcher.py')
matcher=importlib.util.module_from_spec(spec);spec.loader.exec_module(matcher)
manifest={r['original_path']:r for r in rows('source_file_manifest.csv')}
syllabus_manifest={r['original_path']:r for r in rows('syllabus_source_manifest.csv')}
freeze=rows('results/document_freeze.csv')
coverage=rows('rosters/document_coverage_by_option.csv')
scores=rows('results/all_union_topic_scores.csv.gz')
evidence=rows('results/evidence_spans.csv.gz')
inventory=json.loads((RELEASE/'inventory/inventory_used.json').read_text())
choices={'CS16':[('Chabot College','CSCI 15'),('Reedley College','CSCI 40')], 'CS24':[('Mount San Antonio College','CISP 34 + CISP 34L'),('Chabot College','CSCI 20')], 'CS32':[('Sacramento City College','CISP 400'),('Crafton Hills College','CSCI 120')]}
# An exact normalized institution/code identity, with no course-code aliases.
def key(value):return ''.join(c for c in value.casefold() if c.isalnum())
with (RESEARCH/'assist-scraper/data_online_models/outputs/shared_subset_pairwise_12_random_fast_predictions_course_holdout_course_final.csv').open() as f:
    predictions=[r for r in csv.DictReader(f) if r['split_id']=='0' and r['variant']=='all' and r['model']=='ccset_prototype_logreg']
result={'source':'CCSC frozen release, F26 inventory and COR evidence; saved CIC course-held-out predictions, split 0 / all signals / ccset_prototype_logreg.','courses':[]}
for course,options in choices.items():
    topics=[t for t in inventory['topics'] if t['course'].upper()==course and t['term']=='F26']
    # One normalized topic appears exactly once in each syllabus offering.
    assert len({t['topic_id'] for t in topics})==len(topics)
    syllabi={}
    topic_export=[]
    for t in topics:
        quotes=[]
        for e in t['evidence']:
            src=syllabus_manifest[e['source_path']];text=(RELEASE/src['release_path']).read_text()
            assert digest(text)==src['sha256']==e['source_sha256']
            a=e.get('source_start',text.find(e['source_quote']));b=e.get('source_end',a+len(e['source_quote']))
            assert a>=0 and text[a:b]==e['source_quote']
            sid=src['release_path']
            syllabi[sid]={'id':sid,'name':Path(sid).name,'text':text,'sha256':digest(text)}
            quotes.append({'document':sid,'start':a,'end':b,'text':e['source_quote']})
        topic_export.append({'id':t['topic_id'],'name':t['topic'],'syllabusEvidence':quotes})
    examples=[]
    for college,expression in options:
        record=next(r for r in freeze if r['university_course']==course and r['cohort']=='F26' and r['college']==college and r['sending_expression']==expression and r['source']=='cor')
        rid=record['articulated_course_id']
        meta=next(r for r in coverage if r['target']==course.lower() and r['offering']=='F26' and r['roster_id']==rid)
        identity=meta['joint_local_key'] or college.casefold()+'|'+expression
        docs={}
        for r in freeze:
            if (r['university_course'],r['cohort'],r['articulated_course_id'],r['source'])!=(course,'F26',rid,'cor'):continue
            source=manifest[r['source_path']];raw=(RELEASE/source['release_path']).read_text()
            assert digest(raw)==r['file_sha256']
            text=matcher.strict_analysis_text(raw,identity)
            assert digest(text)==r['searched_text_sha256']
            docs[r['source_path']]={'id':source['release_path'],'name':expression,'text':text,'sha256':digest(text)}
        matches=[]
        for t in topics:
            score=next(r for r in scores if (r['university_course'],r['cohort'],r['articulated_course_id'],r['source'],r['topic_id'])==(course,'F26',rid,'cor',t['topic_id']))
            found=[r for r in evidence if (r['university_course'],r['cohort'],r['articulated_course_id'],r['source'],r['topic_id'])==(course,'F26',rid,'cor',t['topic_id']) and r['matched']=='1']
            assert bool(found)==(score['matched']=='1')
            spans=[]
            for e in found:
                doc=docs[e['source_path']];a,b=int(e['start']),int(e['end'])
                assert doc['text'][a:b]==e['matched_text']
                spans.append({'document':doc['id'],'start':a,'end':b,'text':e['matched_text'],'alias':e['alias']})
            matches.append({'topic':t['topic_id'],'spans':spans})
        preds=[p for p in predictions if key(p['course_key'])==key(college+'|'+expression) and p['target']==course.lower()]
        assert len(preds)<=1
        prediction=None
        if preds:
            p=preds[0];prediction={'score':float(p['score']),'recommended':p['pred_label']=='1','historicalMatch':p['pair_label']=='1','source':'Saved course-held-out evaluation, split 0, all signals, ccset_prototype_logreg. Not a final pooled result or live faculty decision.'}
        examples.append({'id':rid,'college':college,'code':expression,'documents':list(docs.values()),'matches':matches,'matchedTopics':sum(bool(m['spans']) for m in matches),'prediction':prediction})
    result['courses'].append({'id':course,'term':'Fall 2026','syllabi':list(syllabi.values()),'topics':topic_export,'examples':examples})
for folder in [ROOT/'src/data/portfolio',ROOT/'public/portfolio/data']:
    (folder/'course-evidence.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
print('Verified',sum(len(c['topics'])*len(c['examples']) for c in result['courses']),'topic-course cells,',sum(bool(e['prediction']) for c in result['courses'] for e in c['examples']),'saved predictions.')
for c in result['courses']:
    for e in c['examples']:print(c['id'],e['college'],e['code'],f"{e['matchedTopics']}/{len(c['topics'])}",'prediction',e['prediction']['score'] if e['prediction'] else 'unavailable')
