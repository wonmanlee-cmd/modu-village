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
            self.assertTrue(r['url'].startswith((news.HOST,news.POLICY)) or r['url']==news.KMA)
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
        self.assertEqual(out['items'][0],item)
        self.assertEqual(len(out['items']),min(5,len(rows)+1))
        self.assertTrue(all(x in rows for x in out['items'][1:]))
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


    def test_forecast(self):
        page='<span>2027년 01월 01일 (금)요일 05:00 발표</span><span class="depth_1">□ (종합) 오늘과 내일 전국 비, 빙판길 주의</span>'
        item=news.forecast(page,self.now)[0]
        self.assertIn('1월 2일',item['lines'][0])
        self.assertEqual(item['url'],news.KMA)
        self.assertFalse(news.forecast(page.replace("2027년","2026년"),self.now))
        self.assertFalse(news.forecast(page.replace("05:00","17:00"),self.now))
        self.assertFalse(news.forecast("not a forecast",self.now))
    def test_policy(self):
        doc='open_type_01.png "datePublished":"2026-12-31T15:00:00+09:00" <div class="view_title"><h1>새로운 건강검진 안내</h1></div><div class="view_cont"><p>보건소에서 건강검진을 받을 수 있다.</p></div>'
        item=news.policy_item("123456789",doc,self.now)
        self.assertEqual(item['cat'],'건강')
        self.assertIn('있어요',item['lines'][0])
        self.assertFalse(news.policy_item("123456789",doc.replace('01.png','04.png'),self.now))
        self.assertFalse(news.policy_item("123456789",doc.replace("건강검진","주식시장"),self.now))
    def test_balance(self):
        rows=[]
        for j,cat in enumerate(['건강','복지','생활','날씨','생활','생활']):
            item=self.sample()[0]
            url=news.KMA if cat=='날씨' else news.POLICY+str(111111111+j)
            item.update(url=url,cat=cat,ask=str(j),title=str(j))
            rows.append(item)
        result=news.merge({},rows+self.sample())
        self.assertEqual(set(news.PRIORITY),{x['cat'] for x in result['items']})
        self.assertTrue(any(x['url'].startswith(news.HOST) for x in result['items']))
        self.assertEqual(news.merge(result,[]),result)
        self.assertEqual(news.merge(result,rows+self.sample()),result)
        new=dict(rows[3],published='2027-01-01T11:00:00+09:00')
        current=news.merge(result,[new])['items']
        self.assertEqual(current[0],new)
        self.assertEqual(len(current),5)
    def test_no_false_local_news(self):
        self.assertFalse(news.topic('청년을 위한 건강보험'))
        self.assertFalse(news.topic('대통령 외교 회담'))
        self.assertEqual(news.topic('통합돌봄 소식')[0],'복지')
    def test_list(self):
        page='<a href="/news/policyNewsView.do?newsId=148123456"><strong>노인일자리 모집</strong><span class="lead">본문</span></a>'
        self.assertEqual(list(news.candidates(page)),['148123456'])
        self.assertEqual(list(news.candidates(page.replace('148123456','not-a-number'))),[])
if __name__=='__main__':unittest.main()
