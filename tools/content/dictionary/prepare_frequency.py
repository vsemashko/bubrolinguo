"""Reduce official public KWJP input into a research slate, never accepted content."""
import argparse,csv,gzip,hashlib,json,re
from collections import defaultdict
from pathlib import Path
ROOT=Path(__file__).resolve().parents[3]/'content/dictionary'
SOURCE_REVISION='26d82bd8b906dfed1cfcf8f903b1650b56daeabf'
EXPECTED_SHA256='5206e80669a054ad4d3c9d39b7643d13e75435afa3612a15d2847f39f42bb5fc'
TAG_MAP={'subst':'noun','adj':'adjective','adv':'adverb','prep':'preposition','conj':'conjunction','comp':'conjunction','part':'particle','ppron12':'pronoun','ppron3':'pronoun','siebie':'pronoun','num':'numeral','interj':'interjection'}
# Finite, infinitive and past tokens represent the same verb. Exclude aglt (mobile
# endings), gerunds and participles: do not count clitics twice or conflate derivatives.
TAG_MAP.update({x:'verb' for x in ['fin','praet','inf','bedzie','impt','imps']})

def main():
    parser=argparse.ArgumentParser(description=__doc__);parser.add_argument('source',type=Path);args=parser.parse_args()
    raw=args.source.read_bytes()
    if hashlib.sha256(raw).hexdigest()!=EXPECTED_SHA256:raise ValueError('source checksum differs from pinned KWJP snapshot')
    rows=list(csv.reader(gzip.decompress(raw).decode().splitlines()))[1:]
    groups=defaultdict(list)
    for rank,row in enumerate(rows,1):
        lemma,tag=row[:2]
        if tag not in TAG_MAP or not re.fullmatch('[a-ząćęłńóśźż]+(?:-[a-ząćęłńóśźż]+)*',lemma):continue
        groups[lemma,TAG_MAP[tag]].append({'sourceRank':rank,'sourcePos':tag,'frequency':int(float(row[2])),'ipm':float(row[3])})
    ordered=sorted(groups,key=lambda k:(-sum(x['frequency'] for x in groups[k]),k))
    slate=[];seen=set()
    for lemma,pos in ordered:
        if lemma in seen:continue
        seen.add(lemma)
        slate.append({'candidateNumber':len(slate)+1,'lemma':lemma,'partOfSpeech':pos,'selectionStatus':'UNREVIEWED','sourceRows':groups[lemma,pos],'frequencySum':sum(x['frequency'] for x in groups[lemma,pos]),'flags':['sense-selection-pending','forms-and-translations-pending','media-pending','human-review-pending']})
        if len(slate)==500:break
    output={'status':'RESEARCH_ONLY_NOT_IMPORTABLE','sourceId':'kwjp100-lemma-all-2026-09-12','sourceRevision':SOURCE_REVISION,'sourceSha256':hashlib.sha256(raw).hexdigest(),'sourceUrl':f'https://raw.githubusercontent.com/ipipan/kwjp100-varia/{SOURCE_REVISION}/freqlists/kwjp100-slowa-lemma-all.csv.gz','license':'CC-BY-4.0','candidateCount':len(slate),'acceptedCount':0,'note':'Automatic shortlist by frequency, one lemma each. No senses, translations or media accepted. Ordinal is derived frequency sum order, not an official KWJP lemma rank.','candidates':slate}
    ROOT.joinpath('source/candidates-500.json').write_text(json.dumps(output,ensure_ascii=False,indent=2)+'\n')
    sample_path=ROOT/'sample/entries.json';sample=json.loads(sample_path.read_text())
    for e in sample['entries']:
        lemma=e['frequency']['sourceLemma']; source_rows=groups.get((lemma,e['partOfSpeech']),[])
        e['frequency'].update(rank=min((r['sourceRank'] for r in source_rows),default=None),sourceRows=source_rows,selectionReason='editorial everyday/grammar coverage sample, not raw top-500; source ranks are flexeme-row ranks')
        if lemma!=e['lemma']:
            e['frequency']['senseFrequencyCaveat']='Source aggregates ucz yć without distinguishing reflexive learning from non-reflexive teaching.'.replace('ucz yć','uczyć')
            e['review']['flags'].append('reflexive-frequency-not-separated')
    sample_path.write_text(json.dumps(sample,ensure_ascii=False,indent=2)+'\n')
    print(json.dumps({'researchCandidates':len(slate),'sampleEntries':len(sample['entries']),'frequencyMatched':sum(bool(e['frequency']['sourceRows']) for e in sample['entries']),'accepted':0}))
if __name__=='__main__':main()
