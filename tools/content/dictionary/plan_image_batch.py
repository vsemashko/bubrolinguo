"""Plan bounded image work from explicit captured manifests, never directory ordering."""
import argparse,json
from pathlib import Path
ROOT=Path(__file__).resolve().parents[3]/'content/dictionary'

def main():
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('--count',type=int,default=5);p.add_argument('--output',type=Path,required=True);a=p.parse_args()
    if not 1<=a.count<=5:raise ValueError('bounded image batch is1..5')
    existing={'woda','dom','mleko'}
    for path in (ROOT/'evidence').glob('art-batch-*-generation.json'):
        d=json.loads(path.read_text())
        if d.get('status','').startswith('QUARANTINED'):continue
        existing.update(e['lemma'] for e in d.get('entries',[]) if e.get('qualityStatus')!='PRODUCER_REJECTED_SEMANTIC')
    for path in (ROOT/'evidence').glob('art-direct-*/*.json'):existing.add(json.loads(path.read_text())['lemma'])
    entries=json.loads((ROOT/'source/catalogue-500.editorial.json').read_text())['entries']
    remaining=[e for e in entries if e['lemma'] not in existing]
    jobs=[{k:e[k] for k in ['selectionNumber','lemma','sense','meaning','illustrationBrief']} for e in remaining[:a.count]]
    if a.output.exists():raise ValueError('preserve earlier job file')
    a.output.parent.mkdir(parents=True,exist_ok=True);a.output.write_text(json.dumps({'jobs':jobs,'remainingBeforeBatch':len(remaining)},ensure_ascii=False,indent=2)+'\n');print(json.dumps({'jobs':len(jobs),'remaining':len(remaining),'lemmas':[e['lemma'] for e in jobs]},ensure_ascii=False))
if __name__=='__main__':main()
