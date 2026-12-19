"""Deterministic human queue; all flags plus 50 stratified entries from a 500 set."""
import argparse,hashlib,json
from collections import defaultdict
from pathlib import Path

def select(entries,seed='bubrolinguo-human-review-v1',size=50):
    if type(size) is not int or not 1<=size<=500:raise ValueError('sample size must be an integer from 1 to 500')
    if len(entries)!=500:raise ValueError('50-of-500 review requires the full 500-entry candidate version')
    ids=[e.get('meaningId',e.get('lemma')) for e in entries]
    if len(set(ids))!=500:raise ValueError('review population contains duplicate identities')
    buckets=defaultdict(list)
    for e in entries:
        identity=e.get('meaningId',e.get('lemma'))
        rank=e.get('candidateNumber',e.get('frequency',{}).get('rank'))
        band='unknown' if rank is None else 'high' if rank<=100 else 'middle' if rank<=500 else 'lower'
        topic=next((p for p in e.get('packIds',[]) if p!='pl-common'),'selection-topic-pending')
        key=(e['partOfSpeech'],band,topic)
        buckets[key].append((hashlib.sha256(f'{seed}:{identity}'.encode()).hexdigest(),identity))
    for key in buckets:buckets[key].sort()
    # Deterministic round robin gives small strata representation before large ones.
    # If >50 nonempty strata, rotate their order by seeded hash, report uncovered strata.
    keys=sorted(buckets,key=lambda k:hashlib.sha256((seed+repr(k)).encode()).hexdigest())
    chosen=[];counts=defaultdict(int)
    while len(chosen)<size:
        for key in keys:
            if buckets[key] and len(chosen)<size:
                _,identity=buckets[key].pop(0);chosen.append(identity);counts[key]+=1
    flags=[{'identity':identity,'flags':e.get('review',{}).get('flags',e.get('flags',[]))} for identity,e in zip(ids,entries) if e.get('review',{}).get('flags',e.get('flags',[]))]
    return {'seed':seed,'population':500,'sampleCount':len(chosen),'sampleIds':chosen,'allFlagged':flags,'strata':[{'key':list(k),'sampled':counts[k]} for k in keys],'humanStatus':'BLOCKED','note':'Queue is not a completed review. All flags require adjudication in addition to sampled entries; expand the affected batch for systematic errors.'}

def main():
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('input',type=Path);p.add_argument('output',type=Path);a=p.parse_args()
    raw=a.input.read_bytes();data=json.loads(raw)
    entries=data.get('entries',data.get('candidates'))
    result=select(entries);result['candidateSha256']=hashlib.sha256(raw).hexdigest()
    result['scope']='lexical-selection-only' if 'candidates' in data else 'enriched-content'
    if 'candidates' in data:result['note']+=' This research-slate queue does NOT satisfy the final enriched-catalogue human-review gate; regenerate against final content.'
    a.output.write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
    print(json.dumps({'sampleCount':result['sampleCount'],'flaggedCount':len(result['allFlagged']),'scope':result['scope'],'humanStatus':result['humanStatus']}))
if __name__=='__main__':main()
