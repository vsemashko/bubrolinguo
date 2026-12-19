import copy,json,tempfile,unittest
from pathlib import Path
from practice import accepts_missing_marks,fixture,shuffled_letters,validate_fixture
from validate import ROOT,errors_for

class ContentTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):cls.data=json.loads((ROOT/'sample/entries.json').read_text())
    def test_sample_structure_is_valid_but_not_accepted(self):
        errors,blocked=errors_for(self.data)
        self.assertEqual(errors,[]);self.assertEqual(len(blocked),24)
        self.assertEqual(sum('illustration-missing' in v for v in blocked.values()),23)
        self.assertEqual(sum('audio-missing' in v for v in blocked.values()),23)
    def test_pack_overlap_does_not_inflate_histories(self):
        common=next(p for p in self.data['packs'] if p['packId']=='pl-common')['meaningIds']
        food=next(p for p in self.data['packs'] if p['packId']=='pl-food')['meaningIds']
        self.assertTrue(set(food)<=set(common));self.assertEqual(len(set(common+food)),24)
    def test_reject_duplicate_and_dangling_pack(self):
        d=copy.deepcopy(self.data);d['entries'].append(d['entries'][0]);d['packs'][0]['meaningIds'].append('unknown')
        errors,_=errors_for(d)
        self.assertIn('meaningId: duplicate',errors);self.assertTrue(any('dangling' in e for e in errors))
    def test_empty_translations_or_forms_fail_import(self):
        d=copy.deepcopy(self.data);d['entries'][0]['meaning']['ru']='';d['entries'][1]['forms']=[]
        errors,_=errors_for(d);self.assertTrue(any('meaning.ru' in e for e in errors));self.assertTrue(any('forms' in e for e in errors))
    def test_forms_are_not_unrestricted_recall_aliases(self):
        d=copy.deepcopy(self.data);e=next(e for e in d['entries'] if e['lemma']=='iść');e['acceptedAnswers']=['idę']
        self.assertTrue(any('dictionary target' in x for x in errors_for(d)[0]))
    def test_diacritic_omission_is_directional(self):
        for value in ['ręka','reka',' RĘKA ']:self.assertTrue(accepts_missing_marks(value,'ręka'))
        for value in ['rąka','ręką','reką','rzeka']:self.assertFalse(accepts_missing_marks(value,'ręka'))
        self.assertFalse(accepts_missing_marks('idę','iść'))
        self.assertTrue(accepts_missing_marks('uczyc sie','uczyć się'))
        self.assertFalse(accepts_missing_marks('uczyć','uczyć się'))
    def test_repeated_letter_and_reflexive_tiles_survive_shuffle(self):
        from collections import Counter
        for target in ['dzisiaj','uczyć się','człowiek']:
            for seed in range(10):
                tiles=shuffled_letters(target,seed)
                self.assertEqual(Counter(tiles),Counter(target));self.assertNotEqual(''.join(tiles),target)
    def test_four_choices_and_recall_front_all_entries_both_languages(self):
        for e in self.data['entries']:
            for lang in ['en','ru']:
                f=fixture(e,lang)
                self.assertEqual(validate_fixture(e,f),[])
                self.assertEqual(set(f['translationRecall']['beforeReveal']),{'prompt','actions'})
                self.assertEqual(f['translationRecall']['beforeReveal']['actions'],['type','reveal'])
    def test_reject_ambiguous_choices_and_answer_leak(self):
        e=self.data['entries'][0];f=fixture(e,'en');f['recognition']['options']=['dom']*4
        f['translationRecall']['beforeReveal']['illustrationBrief']=e['illustrationBrief']
        self.assertEqual(len(validate_fixture(e,f)),2)
    def test_missing_and_tampered_media_cannot_pass(self):
        import hashlib
        d=copy.deepcopy(self.data);d['entries'][0]['media']['audioId']='audio-dom'
        with tempfile.TemporaryDirectory() as tmp:
            p=Path(tmp);(p/'clip.wav').write_bytes(b'not audio')
            asset=copy.deepcopy(d['mediaManifest'][0]);asset.update(mediaId='audio-dom',path='clip.wav',sha256='0'*64,bytes=9)
            d['mediaManifest']=[asset]
            self.assertTrue(any('checksum' in x for x in errors_for(d,p)[0]))
    def test_human_queue_is_stratified_deterministic_and_unique(self):
        from review_queue import select
        entries=json.loads((ROOT/'source/candidates-500.json').read_text())['candidates']
        q=select(entries)
        self.assertEqual(q['sampleIds'],select(list(reversed(entries)))['sampleIds'])
        self.assertEqual(len(set(q['sampleIds'])),50)
        self.assertEqual(len(q['allFlagged']),500)
        self.assertTrue(all(s['sampled']>0 for s in q['strata']))
        with self.assertRaises(ValueError):select(entries[:24])

    def test_recall_controls_and_prompt_are_required(self):
        e=self.data['entries'][0]
        for branch,key,bad in [('beforeReveal','actions',[]),('beforeReveal','prompt','dom'),('afterReveal','selfRatings',[])]:
            f=fixture(e,'en');f['translationRecall'][branch][key]=bad
            self.assertTrue(validate_fixture(e,f))
    def test_only_reviewed_dictionary_variants_are_accepted(self):
        d=copy.deepcopy(self.data);d['entries'][0]['acceptedAnswers'].append('domu')
        self.assertTrue(any('unreviewed variant' in x for x in errors_for(d)[0]))
        e=next(e for e in self.data['entries'] if e['lemma']=='dzisiaj')
        self.assertEqual(e['acceptedAnswers'],['dzisiaj','dziś'])
    def test_malformed_media_and_form_fields_fail_without_crash(self):
        for field,value in [('path',None),('durationSeconds','bad')]:
            d=copy.deepcopy(self.data);d['mediaManifest'][0][field]=value
            self.assertTrue(errors_for(d)[0])
        d=copy.deepcopy(self.data);d['entries'][0]['media']['audioId']={}
        self.assertTrue(errors_for(d)[0])
        d=copy.deepcopy(self.data);d['entries'][0]['forms'][0]['value']=123
        self.assertTrue(errors_for(d)[0])
    def test_audio_cannot_masquerade_as_illustration(self):
        d=copy.deepcopy(self.data);d['entries'][0]['media']['illustrationId']=d['mediaManifest'][0]['mediaId']
        self.assertTrue(any('kind mismatch' in x for x in errors_for(d)[0]))
    def test_checksum_correct_invalid_audio_fails(self):
        import hashlib
        d=copy.deepcopy(self.data)
        with tempfile.TemporaryDirectory() as tmp:
            raw=b'Not real audio';p=Path(tmp);(p/'fake.wav').write_bytes(raw)
            d['mediaManifest'][0].update(path='fake.wav',bytes=len(raw),sha256=hashlib.sha256(raw).hexdigest())
            self.assertTrue(any('encoding' in x for x in errors_for(d,p)[0]))
    def test_out_of_range_review_queue_does_not_hang(self):
        from review_queue import select
        entries=json.loads((ROOT/'source/candidates-500.json').read_text())['candidates']
        for size in [-1,0,501,'50']:
            with self.assertRaises(ValueError):select(entries,size=size)
    def test_png_decode_rejects_corruption_and_fake_payload(self):
        from media_checks import png_dimensions
        raw=(ROOT/'media/illustrations/woda-v1.png').read_bytes()
        self.assertEqual(png_dimensions(raw),(1254,1254))
        bad=bytearray(raw);bad[-20]^=1
        for candidate in [bytes(bad),raw[:40],b'not image']:
            with self.assertRaises(ValueError):png_dimensions(candidate)

    def test_invalid_top_level_cli_returns_fail(self):
        import subprocess,sys
        for raw in ['null','{}','{broken']:
            with tempfile.NamedTemporaryFile(mode='w',suffix='.json') as f:
                f.write(raw);f.flush()
                result=subprocess.run([sys.executable,str(ROOT.parents[1]/'tools/content/dictionary/validate.py'),'--input',f.name],capture_output=True,text=True)
                self.assertEqual(result.returncode,1)
                self.assertEqual(json.loads(result.stdout)['structure'],'FAIL')
                self.assertNotIn('Traceback',result.stderr)

    def test_media_cannot_escape_owned_root(self):
        d=copy.deepcopy(self.data);d['entries'][0]['media']['audioId']='bad';asset=copy.deepcopy(d['mediaManifest'][0]);asset.update(mediaId='bad',path='../../etc/passwd');d['mediaManifest']=[asset]
        self.assertTrue(any('escapes' in x for x in errors_for(d)[0]))

if __name__=='__main__':unittest.main()
