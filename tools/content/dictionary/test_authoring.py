import copy,json,unittest
from pathlib import Path
from assemble_authoring import ROOT
from validate_authoring import check,records

class AuthoringTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.selection=json.loads((ROOT/'source/selection-500.json').read_text())['entries']
        cls.items=[e for p in sorted((ROOT/'source/authoring').glob('batch-*.json')) for e in records(p)]
        cls.catalogue=json.loads((ROOT/'source/catalogue-500.editorial.json').read_text())
    def test_all500_exact_unique_lemmas(self):
        self.assertEqual(len(self.items),500);self.assertEqual(len({e['lemma'] for e in self.items}),500)
        self.assertEqual(check(self.items,self.selection),[])
    def test_mutated_targets_and_distractors_rejected(self):
        items=copy.deepcopy(self.items);items[0]['acceptedAnswers']=[];items[1]['recognitionDistractors'][0]=items[1]['lemma']
        errors=check(items,self.selection);self.assertTrue(any('targets' in x for x in errors));self.assertTrue(any('alternatives' in x for x in errors))
    def test_malformed_containers_and_taxonomy_rejected(self):
        for field,bad in [('acceptedAnswers','ja'),('recognitionDistractors','xyz'),('meaning',None),('example',None),('forms',{}),('partOfSpeech','made-up'),('topic','made-up'),('selectionNumber',True)]:
            items=copy.deepcopy(self.items);items[0][field]=bad
            self.assertTrue(check(items,self.selection),field)
        for bad in [None,{},['not an object']]:self.assertTrue(check(bad,self.selection))

    def test_malformed_record_can_be_reported_without_crash(self):
        import tempfile,contextlib,io,sys
        import validate_authoring
        old_root,old_argv=validate_authoring.ROOT,sys.argv
        with tempfile.TemporaryDirectory() as tmp:
            root=Path(tmp);(root/'source/authoring').mkdir(parents=True)
            (root/'source/selection-500.json').write_text(json.dumps({'entries':self.selection}))
            (root/'source/authoring/batch-001-100.json').write_text(json.dumps([{'uncertaintyFlags':['bad']}]))
            validate_authoring.ROOT=root;sys.argv=['validate_authoring.py','--require500']
            try:
                out=io.StringIO()
                with contextlib.redirect_stdout(out):code=validate_authoring.main()
                self.assertEqual(code,1);self.assertEqual(json.loads(out.getvalue())['status'],'FAIL')
            finally:validate_authoring.ROOT=old_root;sys.argv=old_argv

    def test_overlapping_packs_never_inflate500(self):
        packs=self.catalogue['packProposals'];common=next(p for p in packs if p['key']=='common')['members']
        self.assertEqual(len(common),500);self.assertGreater(sum(len(p['members']) for p in packs),500)
        self.assertEqual(set(n for p in packs for n in p['members']),set(range(1,501)))
        self.assertEqual(len(set(n for p in packs for n in p['members'])),500)
    def test_synonyms_are_not_false_target_recall_evidence(self):
        for e in self.catalogue['entries']:
            p=e['answerEvidencePolicy'];self.assertEqual(p['canonical'],e['lemma']);self.assertTrue(p['equivalentIsLinguisticallyCorrect']);self.assertFalse(p['equivalentDemonstratesTargetRecall'])
    def test_one_letter_words_do_not_get_fake_reconstruction(self):
        entries=self.catalogue['entries'];short=[e for e in entries if len(set(e['lemma']))==1];self.assertGreater(len(short),0)
        for e in short:self.assertFalse(e['practiceEligibility']['shuffledLetters']);self.assertTrue(e['practiceEligibility']['dictionaryTyping'])
    def test_human50_covers_every_pos_and_topic(self):
        q=json.loads((ROOT/'evidence/human-queue-500-editorial.json').read_text());chosen=set(q['sampleIds']);entries=self.catalogue['entries'];sample=[e for e in entries if e['lemma'] in chosen]
        self.assertEqual(len(sample),50);self.assertEqual({e['partOfSpeech'] for e in entries},{e['partOfSpeech'] for e in sample})
        self.assertEqual({t for e in entries for t in e['topicKeys']},{t for e in sample for t in e['topicKeys']})
        self.assertLess(len(q['allFlagged']),500) # pending workflow alone is not a language finding
    def test_app_history_ids_are_not_silently_frozen(self):
        self.assertIn('NOT_CANONICAL_APP_IMPORT',self.catalogue['status'])
        self.assertTrue(all('wordId' not in e and 'meaningId' not in e for e in self.catalogue['entries']))

if __name__=='__main__':unittest.main()
