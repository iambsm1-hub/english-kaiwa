// 문법 찾아보기: 챕터에 흩어진 문법을 주제별로 묶는다. 챕터 id 뒤의 1은 첫째(g), 2는 둘째(g2) 문법이다
// 어린이 챕터를 뺀 모든 문법이 한 번씩만 들어 있어야 한다(check.js가 본다). 챕터를 더하면 여기에도 두 개를 넣는다
const GTOP = [
  ["기본 문장", "be동사, 일반동사, there is", "hello1 hello2 family1 like1 she1 she2 routine1 house1 there1 there2 weather1 office2"],
  ["시제", "현재, 과거, 미래, 현재완료", "now1 now2 past1 past2 lost2 meet2 future1 future2 clean1 promise2 border2 sports1 sports2 emergency1 drug1 party1 interview2 club1 delivery2 chat1 chat2"],
  ["질문", "의문사, 얼마나, 돌려 묻기", "meet1 cost1 train1 bank2 hotel2 cd2"],
  ["부탁과 제안", "Can I, Would you, Let's", "can2 cafe1 shop1 invite1 invite2 way1 promise1 office1 bank1 hobby2 refund1 taxi2 plan2 clinic2 inn1"],
  ["조동사", "can, should, must, may", "can1 sick1 must1 must2 safety1 claim1 claim2 comfort2 delivery1 camp1"],
  ["명사와 대명사", "a와 the, 복수, 내 것", "thing1 thing2 family2 like2 cost2 lost1 shop2 sample1 dine2"],
  ["전치사", "시간, 위치, 방향, 범위", "where1 where2 time1 time2 week1 way2 cafe2 train2 safety2 border1 drug2 taxi1 plan1 report1 spec2 rent2"],
  ["형용사와 부사", "얼마나, 어떤 상태", "routine2 weather2 sick2 dine1 market1 film1 film2 defect1"],
  ["비교", "더, 가장, 만큼", "clothes1 clothes2 electro1 electro2 report2 price1 opinion2"],
  ["수동태와 시키는 말", "be + 과거분사, have, let", "hotel1 emergency2 sample2 delay1 culture1 market2 repair2 hair1 school1"],
  ["to와 -ing", "to부정사와 동명사", "hobby1 hair2 club2 phone1 interview1 gym1 gym2 guide2 school2 noise2"],
  ["문장 잇기", "그래서, 때문에, 하지만", "house2 week2 clean2 spec1 transfer2 guide1 change2 cd1 lwr1 lwr2 present2 delay2 aitalk1 green1 culture2 camp2 defect2 clinic1"],
  ["관계대명사와 말 전하기", "who, which, that", "refund2 rent1 change1 window1 phone2"],
  ["조건과 가정", "if, as long as, I wish", "transfer1 due1 due2 price2 comfort1 green2 inn2 debate2"],
  ["대화에 쓰는 틀", "고마움, 의견, 발표", "card1 card2 noise1 sim1 sim2 repair1 party2 opinion1 debate1 aitalk2 present1 window2"]
];
// 학교에서 배운 이름으로도 찾게 한다
const GNAME = {
  now1: "현재진행형", promise2: "현재진행형으로 미래", border2: "미래진행형", past1: "과거형", lost2: "불규칙 동사", meet2: "be동사 과거형", chat1: "과거진행형",
  sports1: "현재완료 경험", sports2: "현재완료 의문문", emergency1: "현재완료", drug1: "현재완료 계속", party1: "현재완료", interview2: "현재완료", club1: "현재완료진행형", delivery2: "현재완료",
  hotel1: "수동태", emergency2: "수동태 과거", sample2: "수동태 미래", delay1: "현재완료 수동태", culture1: "수동태", market2: "과거분사", repair2: "사역동사", hair1: "5형식", school1: "사역동사",
  refund2: "목적격 관계대명사 생략", rent1: "관계대명사", change1: "관계대명사", window1: "관계대명사 계속적 용법", phone2: "간접화법", hotel2: "간접의문문", cd2: "명사절",
  clothes1: "비교급", clothes2: "원급 비교", electro1: "최상급", electro2: "비교급 강조", opinion2: "비교급",
  hobby1: "동명사", hobby2: "to부정사", club2: "가주어 it", phone1: "목적격 보어 to부정사", gym1: "to부정사", gym2: "의문사 to부정사", guide2: "동명사", interview1: "동명사", hair2: "동명사", noise2: "지각동사",
  comfort1: "가정법 과거", green2: "가정법 과거", inn2: "가정법", comfort2: "조동사 완료", claim2: "조동사 완료", transfer1: "조건문", price2: "조건문", invite2: "명령문", way1: "명령문", thing1: "관사", sample1: "가산명사 불가산명사", lost1: "소유대명사", film1: "감정 분사"
};
