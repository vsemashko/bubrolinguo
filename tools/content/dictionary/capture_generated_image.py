"""Capture one explicit Image Gen result immediately; never infer file ordering."""
import argparse,hashlib,json,shutil,subprocess
from pathlib import Path
from media_checks import png_dimensions
ROOT=Path(__file__).resolve().parents[3]/'content/dictionary'

def capture(source,output,metadata,evidence):
    source=source.resolve();output=output.resolve();evidence=evidence.resolve()
    output.relative_to((ROOT/'media/illustrations').resolve());evidence.relative_to((ROOT/'evidence').resolve())
    if output.exists() or evidence.exists():raise ValueError('capture paths already exist; preserve prior revisions')
    raw=source.read_bytes();width,height=png_dimensions(raw);digest=hashlib.sha256(raw).hexdigest()
    output.parent.mkdir(parents=True,exist_ok=True);evidence.parent.mkdir(parents=True,exist_ok=True)
    shutil.copy2(source,output)
    if hashlib.sha256(output.read_bytes()).hexdigest()!=digest:raise ValueError('source/copy mismatch')
    qa=output.with_name(output.stem+'-160.png');subprocess.run(['sips','-Z','160',str(output),'--out',str(qa)],check=True,capture_output=True)
    record={**metadata,'sourceGeneratedPath':str(source),'ownedPath':'content/dictionary/'+str(output.relative_to(ROOT)),'SHA256':digest,'bytes':len(raw),'dimensions':{'width':width,'height':height},'thumbnailPath':'content/dictionary/'+str(qa.relative_to(ROOT)),'sourceCopyHashMatch':True,'qualityStatus':'PENDING_INDEPENDENT_REVIEW'}
    evidence.write_text(json.dumps(record,ensure_ascii=False,indent=2)+'\n');return record

def main():
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('--source',type=Path,required=True);p.add_argument('--output',type=Path,required=True);p.add_argument('--metadata',required=True);p.add_argument('--evidence',type=Path,required=True);a=p.parse_args();r=capture(a.source,a.output,json.loads(a.metadata),a.evidence);print(json.dumps({'lemma':r['lemma'],'path':r['ownedPath'],'sha256':r['SHA256']}))
if __name__=='__main__':main()
