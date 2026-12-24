import hashlib,io,json,math,struct,sys,tempfile,unittest,wave
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
from m4a import inspect_m4a
from audio_checks import inspect_wav
from assemble_authoring import ROOT,current_review
import assemble_authoring

class AudioAndEvidenceTests(unittest.TestCase):
    def test_all500_audio_payloads_match_manifest(self):
        m=json.loads((ROOT/'source/media-candidates-500.json').read_text());self.assertEqual(m['audioCount'],500);self.assertEqual(len({a['selectionNumber'] for a in m['audios']}),500)
        for a in m['audios']:
            facts=inspect_m4a((ROOT/a['path']).read_bytes())
            for key in ['sha256','bytes','durationMs']:self.assertEqual(facts[key],a[key])
            self.assertEqual(a['mimeType'],'audio/mp4')
            self.assertLessEqual(abs(facts['durationMs']-1000*a['master']['frames']/a['master']['sampleRate']),100)
            self.assertEqual(a['provenance']['spokenInput'],a['lemma']+'.')
        self.assertFalse(m['publishable'])
    def test_truncated_audio_cannot_pass_by_updating_checksum(self):
        raw=(ROOT/'media/audio/candidates-500-v1/word-001.m4a').read_bytes()
        for count in (1,2,100,len(raw)-40):
            with self.assertRaises(ValueError):inspect_m4a(raw[:-count])
    def test_truncated_or_silent_master_is_rejected(self):
        def master(level):
            out=io.BytesIO()
            with wave.open(out,'wb') as w:
                w.setnchannels(1);w.setsampwidth(2);w.setframerate(22050)
                w.writeframes(b''.join(struct.pack('<h',int(level*math.sin(i/8))) for i in range(11025)))
            return out.getvalue()
        self.assertEqual(inspect_wav(master(9000))['frames'],11025)
        for bad in (master(9000)[:-100],master(0)):
            with self.assertRaises(ValueError):inspect_wav(bad)
    def test_newer_review_is_used_and_tampered_snapshot_is_rejected(self):
        old_root=assemble_authoring.ROOT
        with tempfile.TemporaryDirectory() as tmp:
            root=Path(tmp);(root/'evidence/candidate-snapshots').mkdir(parents=True);assemble_authoring.ROOT=root
            try:
                entry={'selectionNumber':1,'lemma':'ja'};digest='a'*64;old='b'*64
                for version,sha,verdict in [(1,old,'FAIL'),(2,digest,'PASS')]:
                    (root/f'evidence/language-batch-001-100-r{version}.json').write_text(json.dumps({'fileSHA256':sha,'entries':[{'selectionNumber':1,'verdict':verdict}]}))
                self.assertEqual(current_review(entry,[entry],digest)['verdict'],'PASS')
                (root/'evidence/candidate-snapshots'/f'{digest}.json').write_text(json.dumps([entry]))
                self.assertEqual(current_review(entry,[entry],'c'*64)['verdict'],'REPAIRED_AWAITING_RETEST')
            finally:assemble_authoring.ROOT=old_root
    def test_all500_current_language_records_have_applicable_pass(self):
        data=json.loads((ROOT/'source/catalogue-500.editorial.json').read_text())
        self.assertEqual(len(data['entries']),500)
        self.assertTrue(all(e['sourceReview']['verdict']=='PASS' and '-r2.json' in e['sourceReview']['evidence'] for e in data['entries']))

if __name__=='__main__':unittest.main()
