"""Validate lexical source batches independently of the future app import schema."""
import argparse,hashlib,json,sys,unicodedata
from pathlib import Path
from validate import POS
ROOT=Path(__file__).resolve().parents[3]/'content/dictionary'

def records(path):
    data=json.loads(path.read_text())
    rows=data if isinstance(data,list) else data.get('entries') if isinstance(data,dict) else None
    if not isinstance(rows,list):raise ValueError(f'{path.name}: expected entry array')
    return rows

def check(items,selection):
    errors=[];seen=set()
    if not isinstance(items,list) or any(not isinstance(e,dict) for e in items):return ['entries must be an array of objects']
    assigned={e['selectionNumber']:e for e in selection}
    for e in items:
        n=e.get('selectionNumber')
        if type(n) is not int or n not in assigned:errors.append('invalid selectionNumber');continue
        if not isinstance(e.get('partOfSpeech'),str) or e.get('partOfSpeech') not in POS:errors.append(f'{n}: unknown partOfSpeech')
        if e.get('topic')!=assigned[n]['topic']:errors.append(f'{n}: topic does not match assigned taxonomy')
        for k in ['meaning','example']:
            if not isinstance(e.get(k),dict):errors.append(f'{n}: {k} must be an object')
        for k in ['acceptedAnswers','recognitionDistractors']:
            if not isinstance(e.get(k),list) or any(not isinstance(x,str) or not x.strip() for x in e.get(k,[])):errors.append(f'{n}: {k} must be a string array')
        if not isinstance(e.get('forms'),list):errors.append(f'{n}: forms must be an array')
    if errors:return errors
    for e in items:
        n=e.get('selectionNumber');name=e.get('lemma');prefix=f'{n}:{name}'
        if n in seen:errors.append(f'{prefix}: duplicate identity')
        seen.add(n)
        if n not in assigned or name!=assigned[n]['lemma']:errors.append(f'{prefix}: assignment mismatch')
        for k in ['lemma','partOfSpeech','sense','topic','illustrationBrief']:
            if not isinstance(e.get(k),str) or not e[k].strip():errors.append(f'{prefix}: missing {k}')
        for field,langs in [('meaning',['en','ru']),('example',['pl','en','ru'])]:
            for lang in langs:
                value=e.get(field,{}).get(lang)
                if not isinstance(value,str) or not value.strip():errors.append(f'{prefix}: missing {field}.{lang}')
                elif unicodedata.normalize('NFC',value)!=value:errors.append(f'{prefix}: non-NFC {field}.{lang}')
        forms=e.get('forms',[])
        if not forms or any(not isinstance(x,dict) or any(not isinstance(x.get(k),str) or not x[k].strip() for k in ['label','value']) for x in forms):errors.append(f'{prefix}: invalid forms')
        answers=e.get('acceptedAnswers',[]);choices=e.get('recognitionDistractors',[])
        if name not in answers or any(not isinstance(x,str) or not x for x in answers) or len(answers)!=len(set(answers)):errors.append(f'{prefix}: invalid dictionary targets')
        if len(choices)!=3 or any(not isinstance(x,str) or not x for x in choices) or len(set(choices))!=3 or set(answers)&set(choices):errors.append(f'{prefix}: needs3 distinct wrong alternatives')
        if e.get('status')!='DRAFT':errors.append(f'{prefix}: source authoring must remain DRAFT')
        if not isinstance(e.get('uncertaintyFlags'),list):errors.append(f'{prefix}: uncertainty flags missing')
    return errors

def main():
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('--require500',action='store_true');p.add_argument('--report',type=Path);a=p.parse_args()
    source=ROOT/'source/authoring';files=sorted(source.glob('batch-*.json'))
    try:
        items=[e for f in files for e in records(f)]
        selection=json.loads((ROOT/'source/selection-500.json').read_text())['entries'];errors=check(items,selection)
    except (ValueError,KeyError,TypeError,OSError) as exc:
        items=[];errors=[f'malformed authoring source: {exc}']
    missing=sorted(set(range(1,501))-{e.get('selectionNumber') for e in items if isinstance(e,dict) and type(e.get('selectionNumber')) is int})
    if a.require500 and missing:errors.append(f'missing {len(missing)} source records')
    report={'schemaVersion':'dictionary-authoring-source-0.1','status':'FAIL' if errors else 'PASS','scope':'text-source structural validation only; not app import/media/language/human acceptance','targetCount':500,'authoredCount':len(items),'missingCount':len(missing),'sourceHashes':{str(f.relative_to(ROOT)):hashlib.sha256(f.read_bytes()).hexdigest() for f in files},'errors':errors,'authorFlags':[{'selectionNumber':e.get('selectionNumber'),'lemma':e.get('lemma'),'flags':e.get('uncertaintyFlags')} for e in items if isinstance(e,dict) and e.get('uncertaintyFlags')]}
    if a.report:a.report.write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
    print(json.dumps({k:v for k,v in report.items() if k not in ['sourceHashes','authorFlags']},ensure_ascii=False));return 1 if errors else 0
if __name__=='__main__':sys.exit(main())
