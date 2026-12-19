import hashlib,json,unittest
from pathlib import Path
ROOT=Path(__file__).resolve().parents[3]/'content/dictionary'
class VisualRegistryTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):cls.data=json.loads((ROOT/'source/visual-registry.json').read_text());cls.entries=cls.data['entries'];cls.by={e['lemma']:e for e in cls.entries}
    def test_one_current_image_per_word_not_per_file(self):
        self.assertEqual(len(self.by),len(self.entries));self.assertEqual(self.data['wordCount'],len(self.entries))
        self.assertEqual(self.data['missingWordCount']+len(self.entries),500)
        self.assertGreater(len(list((ROOT/'media/illustrations').rglob('*.png'))),len(self.entries))
    def test_quarantined_wrong_associations_never_reappear(self):
        self.assertTrue(all('/batch-ef/' not in e['path'] for e in self.entries))
        self.assertIn('/batch-ef-corrected/zupa.png',self.by['zupa']['path'])
        self.assertNotEqual(self.by['słońce']['sha256'],self.by['mleko']['sha256'])
        self.assertIn('/batch-gh-repaired/',self.by['but']['path'])
    def test_registry_points_to_actual_verified_bytes(self):
        for e in self.entries:self.assertEqual(hashlib.sha256((ROOT/e['path']).read_bytes()).hexdigest(),e['sha256'])
    def test_review_states_remain_distinct(self):
        self.assertEqual(self.by['deszcz']['visualReview']['status'],'REVISE')
        self.assertEqual(self.by['ja']['visualReview']['status'],'PENDING_INDEPENDENT_REVIEW')
        self.assertEqual(self.by['woda']['visualReview']['status'],'PASS')
if __name__=='__main__':unittest.main()
