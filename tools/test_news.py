import unittest, json, copy
from datetime import datetime
from unittest.mock import patch
import news

class CheckNews(unittest.TestCase):
    def setUp(self):
        self.old=json.loads(news.FILE.read_text())
        self.now=datetime(2027,1,1,12,tzinfo=news.KST)
    def sample(self,date='2027-01-01 09:00:00',url='https://news.seoul.go.kr/env/archives/321'):
        xml=f"""<rss><channel><item><link>{url}</link><pubDate>{date}</pubDate>
              <title>새해 공원 산책 행사</title><description>서울시는 1월 3일 산책 행사를 개최합니다. 비가 오면 달라질 수 있습니다.</description></item></channel></rss>"""
        return list(news.parse(xml.encode(),'env',self.now))
    def test_seed(self):
        rows=self.old['items']
        self.assertTrue(3<=len(rows)<=5)
        for key in ('ask','url','title'):self.assertEqual(len(rows),len({x[key] for x in rows}))
        self.assertEqual(rows,sorted(rows,key=lambda r:r['published'],reverse=True))
        for r in rows:
            self.assertTrue(r['url'].startswith(news.HOST))
            self.assertTrue(1<=len(r['lines'])<=3 and len(r['words'])==2)
            self.assertTrue(r['ask'].endswith('?'))
    def test_question_and_plain_words(self):
        item=self.sample()[0]
        self.assertIn('열어요',item['lines'][0])
        self.assertIn('1월 3일',item['lines'][0])
        self.assertIn('걷던',item['ask'])
    def test_failure_no_change(self):
        self.assertEqual(news.merge(self.old,[]),self.old)
        self.assertEqual(news.merge(self.old,self.old['items']),self.old)
    def test_one_new(self):
        rows=self.old['items']
        item=self.sample()[0]
        item.update(published='2099-01-01T10:00:00+09:00',ask='새해를 어떻게 맞으셨어요?')
        out=news.merge(self.old,[item,item])
        self.assertEqual(out['items'],([item]+rows)[:5])
    def test_invalid_dates(self):
        for date in ('','2030-01-01 01:00:00','2026-01-01 01:00:00','2026-11-31 00:00:00'):
            self.assertFalse(self.sample(date))
    def test_origin(self):
        self.assertFalse(self.sample(url='https://invalid.example/'))
        self.assertFalse(self.sample(url='javascript:alert(1)'))
    def test_xml(self):
        with self.assertRaises(ValueError):list(news.parse(b'<!DOCTYPE data>', 'env',self.now))
    def test_unavailable(self):
        with patch("builtins.print"),patch('news.urllib.request.urlopen',side_effect=TimeoutError),patch('news.time.sleep'):
            self.assertEqual(news.fetch('env'),[])

if __name__=='__main__':unittest.main()
