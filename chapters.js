// 챕터 순서와 단어·문법. 회화 대본은 dialogs.js에 있고 id로 이어진다
// @ id   G 문법 제목|틀|설명   X 틀린 문장|맞는 문장   E 예문|뜻   W 단어=뜻; ...
const PARTINFO = [
  ["1단계", "첫 문장", "be동사와 일반동사로 나와 주변을 말합니다.", "hello family thing where time routine like she"],
  ["2단계", "기본 뼈대", "묻기, 할 수 있는 것, 과거와 미래를 익힙니다.", "cost there can now past future weather sick"],
  ["3단계", "생활 회화", "가게, 길, 약속, 직장에서 바로 쓰는 문장입니다.", "meet cafe shop way train clothes promise hobby sports card office clean safety"],
  ["4단계", "상황 넓히기", "사정을 설명하고 부탁하고 일정을 맞춥니다.", "chat dine hotel drug repair electro refund taxi transfer club phone plan party sample spec report"],
  ["5단계", "의견과 협상", "의견을 내고, 문제를 풀고, 조건을 조율합니다.", "opinion comfort film camp delivery market delay guide inn claim due price change cd defect window lwr"],
  ["어린이", "7살 아이의 첫 영어", "쉬운 낱말로 짧게 주고받습니다. 부모님이 옆에서 함께 읽어 주세요.", "kidhi kidcolor kidice kidlost kidlunch kidzoo kidfeel kidtoy kidwc"]
];
const COURSE = `
@ hello
G 나는 ~입니다: be동사|I'm + 이름·직업   /   I'm not ~   /   Are you ~?|영어 문장은 "누가 + 동사" 순서입니다. "~이다"에 해당하는 동사가 be동사이고, I에는 am, you에는 are를 씁니다. I am은 말할 때 I'm으로 줄입니다. 물을 때는 Are를 앞으로 보냅니다.
X I engineer.|I'm an engineer.
E I'm a *student.|저는 학생입니다.
E I'm not *busy.|저는 바쁘지 않습니다.
E Are you *Amy?|당신이 에이미예요?
W hello=안녕하세요;name=이름;student=학생;teacher=선생님;engineer=엔지니어;friend=친구;busy=바쁜;nice=좋은, 친절한
@ family
G 그는, 그녀는: he is, she is|He's / She's ~   ·   We're / They're ~|한 사람(he, she)이나 한 개(it)에는 is, 여럿(we, they)에는 are를 씁니다. 사람을 소개할 때는 This is ~(이쪽은 ~입니다)로 시작합니다.
X She are kind.|She is kind.
E This is my *father.|이분은 저희 아버지입니다.
E She's a *doctor.|그녀는 의사입니다.
E They're my *parents.|그분들은 제 부모님입니다.
W mother=어머니;father=아버지;brother=형제;sister=자매;parents=부모님;tall=키가 큰;kind=친절한;happy=행복한
@ thing
G 하나일 때는 a, an|a + 자음 소리   ·   an + 모음 소리|셀 수 있는 물건 하나 앞에는 a를 붙입니다. 뒤 단어가 모음 소리(아에이오우)로 시작하면 an입니다. 철자가 아니라 소리가 기준입니다(an hour). 한국어에는 없는 규칙이라 가장 자주 빠뜨립니다.
X It is apple.|It is an apple.
E This is a *book.|이것은 책입니다.
E That's an *umbrella.|저것은 우산입니다.
E Is it a *clock?|그것은 시계예요?
W this=이것;that=저것;candle=양초;box=상자;clock=시계;old=오래된;new=새로운;beautiful=아름다운
@ where
G 위치를 말하는 in, on, under|be동사 + in / on / under / next to + 장소|in은 안에, on은 표면에 붙어서 위에, under는 아래에, next to는 옆에입니다. 한국어와 반대로 위치 말이 장소 앞에 옵니다. (테이블 위에 → on the table)
X My phone is the table on.|My phone is on the table.
E The *cat is under the *bed.|고양이는 침대 아래에 있습니다.
E Your *keys are in the *box.|네 열쇠는 상자 안에 있어.
E Where is the *bathroom?|화장실이 어디예요?
W phone=휴대폰;bag=가방;key=열쇠;table=테이블;chair=의자;bed=침대;bathroom=화장실;under=~ 아래에
@ time
G 시간은 It's, 약속 시각은 at|It's + 시각   ·   at + 시각   ·   on + 요일|지금 시각을 말할 때는 뜻 없는 it을 주어로 씁니다. "~시에"는 at, "~요일에"는 on입니다. 숫자는 one부터 twelve까지, 분은 ten, twenty, thirty부터 익히세요.
X The movie is in three o'clock.|The movie is at three o'clock.
E It's *ten *fifteen.|10시 15분입니다.
E The *class is at *seven.|수업은 7시입니다.
E My *birthday is on *Monday.|제 생일은 월요일입니다.
W time=시간;o'clock=(정각) ~시;movie=영화;class=수업;second=두 번째의;floor=층;Monday=월요일;today=오늘
@ routine
G 매일 하는 일: 일반동사|I + 동사 + 목적어 + 시간|움직임이나 습관은 일반동사로 말합니다. be동사와 함께 쓰지 않습니다. 순서는 "나는 / 먹는다 / 아침을 / 7시에"이고, 시간은 맨 뒤에 둡니다.
X I am eat breakfast at seven.|I eat breakfast at seven.
E I go to *work by *bus.|저는 버스로 출근합니다.
E I read *books at *night.|저는 밤에 책을 읽습니다.
E We have *lunch at *noon.|우리는 정오에 점심을 먹습니다.
W get up=일어나다;eat=먹다;breakfast=아침 식사;work=일, 일하다;start=시작하다;cook=요리하다;dinner=저녁 식사;evening=저녁
@ like
G 묻고 아니라고 하기: do, don't|Do you + 동사 ~?   ·   I don't + 동사|일반동사 문장을 물을 때는 앞에 Do, 부정할 때는 동사 앞에 don't를 넣습니다. be동사(Are you ~?)와 섞지 않는 것이 핵심입니다. 짧은 답은 Yes, I do. / No, I don't.입니다.
X Are you like coffee?|Do you like coffee?
E Do you like *tea?|차 좋아하세요?
E I don't eat *meat.|저는 고기를 먹지 않습니다.
E Do you have a *car?|차 있으세요?
W like=좋아하다;drink=마시다;want=원하다;coffee=커피;spicy=매운;sweet=단;delicious=맛있는;every morning=매일 아침
@ she
G 그녀는 일해요: 동사에 -s|He / She + 동사s   ·   Does she + 동사 ~?   ·   She doesn't + 동사|주어가 he, she, it이면 동사에 -s를 붙입니다. 물음과 부정에서는 does가 -s를 가져가므로 뒤 동사는 원래 모양입니다. study는 studies, go는 goes, have는 has입니다.
X She work at a bank.|She works at a bank.
E He *lives in *Seoul.|그는 서울에 삽니다.
E Does she *drive?|그녀는 운전하나요?
E My *sister doesn't like *cats.|제 여동생은 고양이를 좋아하지 않습니다.
W live=살다;speak=말하다;study=공부하다;nurse=간호사;hospital=병원;bank=은행;drive=운전하다;near here=이 근처에
@ cost
G 얼마, 몇 개: how much, how many|How much is / are ~?   ·   How many + 복수명사 ~?|가격이나 셀 수 없는 양은 how much, 셀 수 있는 개수는 how many입니다. 두 개 이상이면 명사에 -s를 붙입니다(two apples). 물건이 여러 개면 are, 하나면 is를 씁니다.
X How many apple do you want?|How many apples do you want?
E How much is this *hat?|이 모자 얼마예요?
E How many *people are there?|몇 명 있나요?
E I want *two *tickets.|표 두 장 주세요.
W apple=사과;dollar=달러;each=각각, 한 개에;fruit=과일;hat=모자;ticket=표;people=사람들;buy=사다
@ there
G ~이 있다: there is, there are|There is + 하나   ·   There are + 여럿   ·   Is there ~?|어디에 무엇이 "있다"고 처음 알릴 때 씁니다. 뒤에 오는 것이 하나면 is, 여럿이면 are입니다. 묻거나 부정하는 문장에서 여럿을 말할 때는 any를 붙입니다.
X There is two banks.|There are two banks.
E There is a *park near my *house.|우리 집 근처에 공원이 있습니다.
E There are *three *chairs.|의자가 세 개 있습니다.
E Is there a *hotel near *here?|이 근처에 호텔이 있나요?
W post office=우체국;restaurant=식당;park=공원;street=거리;next to=~ 옆에;across from=~ 맞은편에;between=~ 사이에;both=둘 다
@ can
G 할 수 있다: can|주어 + can + 동사   ·   Can you ~?|can 뒤에는 항상 동사의 원래 모양이 옵니다. he, she여도 -s를 붙이지 않습니다. Can you ~?는 능력을 묻기도 하고 가벼운 부탁도 됩니다.
X She can swims.|She can swim.
E I can *play the *guitar.|저는 기타를 칠 수 있습니다.
E He can't *cook.|그는 요리를 못 합니다.
E Can you *help me?|도와주실 수 있나요?
W swim=수영하다;teach=가르치다;need=필요하다;fast=빨리;towel=수건;guitar=기타;help=돕다;Sunday=일요일
@ now
G 지금 하는 중: be + -ing|I'm + 동사ing   ·   Are you + 동사ing ~?|바로 지금 진행 중인 일입니다. 매일 하는 습관은 I cook, 지금 하는 중이면 I'm cooking입니다. be동사를 빠뜨리지 마세요. make는 making, run은 running처럼 모양이 조금 바뀝니다.
X I cooking now.|I'm cooking now.
E I'm *waiting for the *train.|기차를 기다리고 있습니다.
E She's *reading a *book.|그녀는 책을 읽고 있습니다.
E Are you *listening?|듣고 있어요?
W make=만들다;wait=기다리다;listen=듣다;read=읽다;home=집, 집으로;umbrella=우산;rain=비가 오다;soon=곧
@ past
G 지난 일: 과거형|동사ed / 불규칙   ·   Did you + 동사 ~?   ·   was / were|과거의 일은 동사에 -ed를 붙입니다(walked). 자주 쓰는 동사는 불규칙합니다(went, ate). did가 나오면 뒤 동사는 원래 모양으로 돌아갑니다. be동사의 과거는 was, were입니다.
X Did you went there?|Did you go there?
E I *watched a *movie last night.|어젯밤에 영화를 봤습니다.
E We *had *lunch together.|우리는 함께 점심을 먹었습니다.
E I didn't *sleep *well.|잠을 잘 못 잤습니다.
W yesterday=어제;last night=어젯밤;went=갔다 (go의 과거);ate=먹었다 (eat의 과거);had=가졌다, 먹었다 (have의 과거);beach=바닷가;walk=걷다;warm=따뜻한
@ future
G 할 예정이다: be going to|I'm going to + 동사   ·   Are you going to ~?|이미 마음먹은 계획을 말합니다. to 뒤에는 동사의 원래 모양이 옵니다. be동사를 주어에 맞춰 바꾸는 것만 조심하면 됩니다.
X I going to see a movie.|I'm going to see a movie.
E I'm going to *visit my *parents.|부모님을 찾아뵐 예정입니다.
E It's going to *rain.|비가 올 것 같습니다.
E Are you going to *work *tomorrow?|내일 일할 거예요?
W tomorrow=내일;plan=계획;clean=청소하다;room=방;visit=방문하다;all day=하루 종일;weekend=주말;together=함께
@ weather
G 날씨는 it으로|It's + 날씨 형용사   ·   It + 비·눈 동사|날씨, 시간, 거리처럼 주어가 마땅치 않은 말은 it을 주어로 씁니다. "오늘은 춥다"를 Today is cold라고 해도 통하지만 It's cold today가 자연스럽습니다.
X Outside is raining.|It's raining outside.
E It's *hot today.|오늘 덥네요.
E It *snows a lot in *winter.|겨울에는 눈이 많이 옵니다.
E Is it *cloudy?|흐려요?
W weather=날씨;cold=추운;hot=더운;windy=바람 부는;cloudy=흐린;snow=눈, 눈이 오다;coat=코트;winter=겨울
@ sick
G 증상은 have, 조언은 should|I have a + 증상   ·   You should + 동사|"머리가 아프다"는 영어로 "두통을 가지고 있다"(I have a headache)입니다. "~하는 게 좋겠다"는 should를 쓰고, 뒤에는 동사 원래 모양이 옵니다.
X You should to rest.|You should rest.
E I have a *cold.|감기에 걸렸습니다.
E You should *drink some *water.|물을 좀 마시는 게 좋겠어요.
E You shouldn't *work *today.|오늘은 일하지 않는 게 좋겠어요.
W headache=두통;fever=열;a cold=감기;medicine=약;rest=쉬다;tired=피곤한;feel=느끼다;water=물
@ meet
G 의문사로 묻기|의문사 + do you + 동사 ~?   ·   의문사 + are you ~?|What, Where, When, How 같은 의문사는 항상 맨 앞에 옵니다. 그 뒤는 평소 의문문과 같습니다. 답할 때는 Yes나 No로 시작하지 않습니다.
X Where you are from?|Where are you from?
E Where do you *live?|어디 사세요?
E What do you *do?|무슨 일 하세요?
E When do you *start?|언제 시작해요?
W neighbor=이웃;welcome=환영합니다;company=회사;work for=~에서 일하다;interesting=흥미로운
@ cafe
G 정중하게 주문하기: Can I get ~?|Can I get + 메뉴, please?   ·   I'd like + 메뉴|I want ~는 어린아이처럼 들릴 수 있습니다. Can I get ~?이나 I'd like ~(= I would like)를 쓰면 자연스럽고 정중합니다.
X I want coffee.|I'd like a coffee, please.
E Can I get a *latte, please?|라테 한 잔 주시겠어요?
E I'd like a *sandwich.|샌드위치 하나 주세요.
E Would you like some *water?|물 좀 드릴까요?
W iced=얼음을 넣은;size=크기;medium=중간의;pay=지불하다;anything else=그 밖에 다른 것
@ shop
G 권유에 답하기: Would you like ~?|Would you like + 명사?   ·   Yes, please. / No, thanks.|Would you like ~?는 Do you want ~?의 정중한 표현입니다. 점원이 가장 많이 하는 말이니 귀에 익혀 두세요. 앞으로 할 일을 그 자리에서 정할 때는 I'll을 씁니다.
X I pay by card now.|I'll pay by card.
E Would you like a *bag?|봉투 드릴까요?
E I'll *take *two.|두 개 살게요.
E I'll pay in *cash.|현금으로 낼게요.
W cash=현금;own=자신의;change=거스름돈;find=찾다;cheap=값이 싼
@ way
G 길 안내는 명령문|동사로 시작: Go / Turn / Take ~|주어 없이 동사로 시작하면 지시나 안내가 됩니다. 길 안내에서는 무례하지 않습니다. "~하지 마세요"는 Don't를 앞에 붙입니다.
X You turn to right.|Turn right.
E Turn *left at the *corner.|모퉁이에서 왼쪽으로 도세요.
E Go *past the *school.|학교를 지나가세요.
E Don't *cross the *street.|길을 건너지 마세요.
W station=역;turn=돌다;left=왼쪽;right=오른쪽;corner=모퉁이
@ train
G 어느 것, 얼마나: which, how + 형용사|Which + 명사 ~?   ·   How many / long / far ~?|정해진 것 중에서 고를 때는 which를 씁니다. how 뒤에 many, long, far 등을 붙이면 "얼마나 ~한지"를 물을 수 있습니다.
X How long it takes?|How long does it take?
E Which *bus goes *downtown?|시내로 가는 버스가 어느 거예요?
E How *long does it *take?|얼마나 걸려요?
E How *far is the *airport?|공항이 얼마나 멀어요?
W subway=지하철;stairs=계단;machine=기계;downtown=시내, 시내로;airport=공항
@ clothes
G 비교하기: -er, more|형용사er (than)   ·   more + 긴 형용사|짧은 형용사는 -er(larger, cheaper), 긴 형용사는 앞에 more(more expensive)를 붙입니다. "~보다"는 than입니다. 둘을 겹쳐 쓰지 않습니다.
X This is more cheaper.|This is cheaper.
E Do you have a *smaller size?|더 작은 사이즈 있나요?
E This one is more *expensive.|이게 더 비쌉니다.
E The *blue one is *better than the *red one.|파란 것이 빨간 것보다 낫습니다.
W shirt=셔츠;larger=더 큰;fit=(크기가) 맞다;expensive=비싼;color=색
@ promise
G 제안하기: How about, Let's, Should we|Let's + 동사   ·   How about + 명사 / 동사ing?|Let's는 "~하자", How about ~?은 "~은 어때?"입니다. How about 뒤에 동사가 오면 -ing를 붙입니다.
X How about meet at noon?|How about meeting at noon?
E Let's *go for a *walk.|산책하러 가자.
E How about *pizza?|피자 어때?
E What time should we *leave?|몇 시에 출발할까?
W Saturday=토요일;have lunch=점심을 먹다;meet=만나다;leave=떠나다;sound good=좋게 들리다
@ hobby
G 좋아하는 일: like + -ing|like / love / enjoy + 동사ing|"~하는 것"을 좋아한다고 할 때 동사에 -ing를 붙여 명사처럼 씁니다. always, often, sometimes 같은 빈도 말은 일반동사 앞에 옵니다.
X I like listen to music.|I like listening to music.
E I love *traveling.|여행하는 걸 정말 좋아합니다.
E I *often *watch *documentaries.|저는 다큐멘터리를 자주 봅니다.
E Do you enjoy *cooking?|요리하는 거 즐기세요?
W hobby=취미;music=음악;often=자주;sometimes=가끔;travel=여행하다
@ sports
G 해 본 적 있다: have + 과거분사|I've + 과거분사   ·   I've never ~   ·   Have you ever ~?|살면서 겪은 경험은 have + 과거분사로 말합니다. 언제인지는 말하지 않습니다. "어제"처럼 때가 분명하면 그냥 과거형을 씁니다.
X I have played tennis yesterday.|I played tennis yesterday.
E I've *been to *Japan.|일본에 가 본 적이 있습니다.
E I've never *seen *snow.|눈을 본 적이 없습니다.
E Have you ever *tried *yoga?|요가 해 본 적 있어요?
W gym=헬스장;once a week=일주일에 한 번;try=해 보다;difficult=어려운;exercise=운동하다
@ card
G 고맙다는 말: Thank you for ~|Thank you for + 명사 / 동사ing|무엇이 고마운지는 for 뒤에 붙입니다. 전치사 for 뒤의 동사는 항상 -ing입니다. 이 한 문장으로 첫 만남과 메일 첫 줄이 해결됩니다.
X Thank you for come.|Thank you for coming.
E Thank you for your *help.|도와주셔서 감사합니다.
E Thank you for *waiting.|기다려 주셔서 감사합니다.
E Thanks for the *invitation.|초대 감사합니다.
W business card=명함;flight=비행, 항공편;invitation=초대;customer=고객;meeting room=회의실
@ office
G 부탁의 단계: Can you, Could you|Can you ~? < Could you ~? < Would you mind + 동사ing?|오른쪽으로 갈수록 정중합니다. 동료에게는 Can you, 상사나 고객에게는 Could you가 무난합니다. Would you mind ~?는 "꺼리시나요?"라는 뜻이라 들어줄 때 No, not at all.로 답합니다.
X Could you to print this?|Could you print this?
E Could you *open the *window?|창문 좀 열어 주시겠어요?
E Can you *send me the *file?|파일 좀 보내 줄래요?
E Would you mind *closing the *door?|문 좀 닫아 주시겠어요?
W print=출력하다;meeting=회의;send=보내다;file=파일;bring=가져오다
@ clean
G 지금 정하는 일: I'll|I'll + 동사|말하는 순간 결정하거나 자청하는 일은 I'll(= I will)로 말합니다. 미리 세워 둔 계획은 be going to입니다. 현장에서 "제가 할게요"는 거의 I'll입니다.
X I check it now for you.|I'll check it now.
E I'll *check the *temperature.|온도를 확인하겠습니다.
E I'll *do it *again.|다시 하겠습니다.
E We'll *start in *five *minutes.|5분 뒤에 시작하겠습니다.
W wafer=웨이퍼;coater=코터 (도포 장비);measure=측정하다;thick=두꺼운;thin=얇은
@ safety
G 해야 한다, 하면 안 된다: must, have to|must / have to + 동사   ·   must not   ·   don't have to|must not은 "하면 안 된다", don't have to는 "할 필요 없다"로 뜻이 전혀 다릅니다. 안전 규칙에서 혼동하면 위험하니 꼭 구별하세요.
X You don't have to touch it. (금지의 뜻으로)|You must not touch it.
E You must *wear *gloves.|장갑을 껴야 합니다.
E You must not *eat here.|여기서 음식을 먹으면 안 됩니다.
E You don't have to *hurry.|서두를 필요는 없습니다.
W gloves=장갑;goggles=보안경;waste=폐기물;container=용기;careful=조심하는
@ chat
G 과거 이야기에 살 붙이기|went + 동사ing   ·   과거 문장 + 느낌(It was ~)|"등산하러 갔다"는 went hiking입니다. go to hiking이라고 하지 않습니다. 사실 한 문장 뒤에 It was ~로 느낌을 붙이면 이야기가 됩니다.
X I went to hiking.|I went hiking.
E We went *shopping on *Sunday.|일요일에 쇼핑하러 갔어요.
E The *food was *amazing.|음식이 굉장했어요.
E It was *tiring, but *fun.|피곤했지만 재미있었어요.
W hiking=등산;mountain=산;view=경치;amazing=굉장한;stay home=집에 있다
@ dine
G 형용사로 상태 말하기: allergic to, popular with|be + 형용사 + 전치사 + 명사|형용사마다 짝이 되는 전치사가 있습니다. allergic to, good at, interested in처럼 덩어리로 외워야 바로 나옵니다.
X I have allergic with shrimp.|I'm allergic to shrimp.
E I'm allergic to *peanuts.|땅콩 알레르기가 있습니다.
E She's *good at *cooking.|그녀는 요리를 잘합니다.
E I'm *interested in *wine.|와인에 관심이 있습니다.
W reservation=예약;menu=메뉴판;recommend=추천하다;grilled=구운;dish=요리, 접시
@ hotel
G 수동태 기초: is served|be + 과거분사|누가 하는지보다 무엇이 되는지가 중요할 때 씁니다. 안내문과 업무 문서에 자주 나옵니다. "제공된다, 포함되어 있다, 닫혀 있다"가 모두 이 모양입니다.
X Breakfast serves at seven.|Breakfast is served at seven.
E Breakfast is *included.|조식이 포함되어 있습니다.
E The *pool is *closed today.|수영장은 오늘 닫습니다.
E The *rooms are *cleaned every *day.|객실은 매일 청소됩니다.
W passport=여권;credit card=신용카드;password=비밀번호;included=포함된;closed=닫힌
@ drug
G 지금까지 계속: have had ~ since / for|I've had ~ since + 시작점   ·   for + 기간|과거에 시작해 지금도 계속되는 일입니다. since 뒤에는 시작한 때(yesterday), for 뒤에는 길이(two days)가 옵니다.
X I have a fever since yesterday.|I've had a fever since yesterday.
E I've had a *cough for *three *days.|사흘째 기침을 하고 있습니다.
E I've *lived here since *2020.|2020년부터 여기 살고 있습니다.
E She's been *sick since *Monday.|그녀는 월요일부터 아픕니다.
W pharmacy=약국;cough=기침;tablet=알약;meal=식사;sleepy=졸린
@ repair
G 고장 말하기: isn't working, won't|is not working   ·   won't + 동사|"작동이 안 된다"는 isn't working, "아무리 해도 안 된다"는 won't를 씁니다(The door won't open). broken은 고장 난 것에도, 부서진 것에도 씁니다.
X My air conditioner is not work.|My air conditioner isn't working.
E The *printer isn't *working.|프린터가 작동하지 않습니다.
E The *window won't *close.|창문이 안 닫힙니다.
E The *light keeps *blinking.|전등이 계속 깜박입니다.
W air conditioner=에어컨;repair=수리, 수리하다;strange=이상한;blow=(바람을) 내보내다;leak=새다
@ electro
G 여럿 중 최고: the -est, the most|the + 형용사est   ·   the most + 긴 형용사|셋 이상에서 으뜸을 말합니다. 앞에 the를 꼭 붙입니다. 둘을 견줄 때는 비교급(better, longer)을 씁니다. good은 better, the best로 바뀝니다.
X This is most popular model.|This is the most popular model.
E This is the *cheapest one.|이게 가장 싼 거예요.
E Which one is the most *popular?|어느 게 가장 인기 있나요?
E It has the *best *battery.|배터리가 가장 좋습니다.
W wireless=무선의;difference=차이;charge=충전;last=지속되다;popular=인기 있는
@ refund
G 원하는 것 고르기: I'd like to, I'd prefer|I'd like to + 동사   ·   I'd prefer + 명사 / to 동사|I want to의 정중한 말이 I'd like to입니다. 둘 중 하나를 고를 때는 I'd prefer를 씁니다. 불만을 말할 때일수록 이 표현이 힘이 있습니다.
X I'd like return this.|I'd like to return this.
E I'd like to *exchange this.|이걸 교환하고 싶습니다.
E I'd prefer a *smaller one.|더 작은 것이 좋겠습니다.
E I'd like to *speak to the *manager.|매니저와 이야기하고 싶습니다.
W return=반품하다;manager=매니저;broken=고장 난;same=같은;customer service=고객 서비스
@ taxi
G 소요 시간: It takes ~|It takes + 시간   ·   How long will it take?|"~ 걸린다"의 주어는 it입니다. "나에게 30분 걸린다"는 It takes me thirty minutes입니다. 아직 안 일어난 일이면 will을 씁니다.
X I take thirty minutes to go.|It takes me thirty minutes to get there.
E It takes *an *hour by *car.|차로 한 시간 걸립니다.
E It took *two *days.|이틀 걸렸습니다.
E How long does it take to *get there?|거기까지 가는 데 얼마나 걸리나요?
W entrance=입구;highway=고속도로;in front=앞에;late=늦은;fast=빠른
@ transfer
G 조건 말하기: if|If + 현재형, 주어 + will / can + 동사|"만약 ~하면"입니다. 미래의 일이라도 if 쪽에는 will을 쓰지 않습니다. 순서를 바꿔 If를 뒤에 둬도 됩니다.
X If you will hurry, you can make it.|If you hurry, you can make it.
E If it *rains, we'll take a *taxi.|비가 오면 택시를 탈 겁니다.
E Call me if you get *lost.|길을 잃으면 전화하세요.
E If you *miss the bus, *wait here.|버스를 놓치면 여기서 기다리세요.
W last train=막차;hurry=서두르다;miss=놓치다;express=급행;get lost=길을 잃다
@ club
G 얼마 동안 해 왔다: have been -ing|have been + 동사ing + for / since|과거에 시작해 지금도 하고 있는 동작을 강조합니다. "영어를 배운 지 1년 됐어요"가 바로 이 모양입니다.
X I study English since one year.|I've been studying English for a year.
E I've been *waiting for an *hour.|한 시간째 기다리고 있습니다.
E How long have you been *working *here?|여기서 일한 지 얼마나 됐어요?
E It's been *raining since *morning.|아침부터 비가 오고 있습니다.
W online=온라인에서;group=모임;take photos=사진을 찍다;join=가입하다, 함께하다;river=강
@ phone
G 간접적으로 부탁하기: ask her to|ask / tell + 사람 + to 동사|"그녀에게 ~해 달라고 전하다"입니다. 사람 바로 뒤에 to 동사가 옵니다. 메시지를 전할 때와 업무를 맡길 때 꼭 필요합니다.
X Please ask her call me.|Please ask her to call me.
E Could you ask him to *call me *back?|저에게 다시 전화해 달라고 전해 주시겠어요?
E She asked me to *send the *file.|그녀가 파일을 보내 달라고 했습니다.
E Please tell them to *wait.|그분들께 기다리시라고 전해 주세요.
W message=메시지;call back=다시 전화하다;delivery=납품, 배송;number=번호;in a meeting=회의 중인
@ plan
G 마감과 지속: by, until|by + 마감   ·   until + 끝나는 때|by는 "그때까지 한 번 끝내기", until은 "그때까지 쭉 계속"입니다. 한국어로는 둘 다 "까지"라 가장 많이 틀립니다.
X Please send it until Friday.|Please send it by Friday.
E I'll *finish it by *Monday.|월요일까지 끝내겠습니다.
E The *office is open until *six.|사무실은 6시까지 엽니다.
E Can you *wait until *tomorrow?|내일까지 기다려 주실 수 있나요?
W schedule=일정;link=링크;invite=초대, 초대하다;morning=오전;work for=(일정이) 맞다
@ party
G 가 봤다, 가 버렸다: been, gone|have been to (다녀온 경험)   ·   have gone to (가고 없음)|"한국에 가 본 적 있다"는 have been to입니다. have gone to는 가서 지금 여기에 없다는 뜻입니다.
X I have gone to Paris twice. (경험의 뜻으로)|I've been to Paris twice.
E Have you ever been to *Korea?|한국에 가 본 적 있으세요?
E I've been there *twice.|거기에 두 번 가 봤습니다.
E She's gone *home.|그녀는 집에 갔습니다.
W cheers=건배;another=하나 더;seafood=해산물;early=이른, 일찍;fall=가을
@ sample
G 셀 수 있는 것과 없는 것|much + 셀 수 없음   ·   many + 셀 수 있음   ·   a bottle of ~|액체, 정보, 데이터, 장비(equipment)는 보통 세지 않습니다. 세려면 bottle, piece 같은 단위를 붙입니다. a lot of는 둘 다에 쓸 수 있습니다.
X We need two resists sample.|We need two bottles of resist.
E How much *resist do you *need?|레지스트가 얼마나 필요하세요?
E We need *two *bottles.|두 병이 필요합니다.
E I need more *information.|정보가 더 필요합니다.
W resist=(포토)레지스트;bottle=병;target=목표;include=포함하다;condition=조건
@ spec
G 이유와 결과: because, so|결과 + because + 이유   ·   이유 + , so + 결과|같은 내용을 두 방향으로 말하는 접속사입니다. 한 문장에 because와 so를 같이 쓰지 않습니다. 명사만 이유로 올 때는 because of입니다.
X Because the data is stable, so we kept the limit.|The data is stable, so we kept the limit.
E We *stopped because the *pressure was *low.|압력이 낮아서 멈췄습니다.
E The *process is *stable, so we can *start.|공정이 안정적이어서 시작할 수 있습니다.
E It was *late because of the *storm.|폭풍 때문에 늦었습니다.
W range=범위;percent=퍼센트;stable=안정적인;process=공정;add=추가하다
@ report
G 변화 말하기: by와 to|increase / improve / drop + by 차이 / to 결과|by는 변한 만큼, to는 도착한 값입니다. 10에서 8이 되었다면 dropped by two, dropped to eight입니다. 보고서에서 틀리면 숫자가 완전히 달라집니다.
X Defects decreased 10%. (10%가 되었다는 뜻으로)|Defects decreased to 10%.
E Sales *increased by *five *percent.|매출이 5퍼센트 늘었습니다.
E The *cost dropped to *ten *dollars.|비용이 10달러로 떨어졌습니다.
E The *yield has *improved.|수율이 개선되었습니다.
W result=결과;improve=개선되다;defect=결함;edge=가장자리;cause=원인, 일으키다
@ opinion
G 의견과 반론 쌓기|I think ~   ·   I see your point, but ~   ·   That's why ~|의견은 세 토막으로 말합니다. 입장(I think), 상대 인정(I see your point), 근거와 결론(That's why). That's because는 이유, That's why는 결과를 이끕니다.
X I'm agree with you.|I agree with you.
E I see your *point, but it's too *expensive.|무슨 말인지 알지만 너무 비쌉니다.
E That's why I *changed my *job.|그래서 직장을 옮겼습니다.
E I *agree with you to some *extent.|어느 정도는 동의합니다.
W remote work=재택근무;focus=집중;commute=통근하다;management=관리;agree=동의하다
@ comfort
G 가정해서 조언하기: If I were you|If + 과거형, 주어 + would + 동사|사실이 아닌 일을 상상합니다. 뜻은 현재지만 모양은 과거형입니다. 직접 "You should"라고 하는 것보다 부드럽습니다.
X If I am you, I will take it.|If I were you, I'd take it.
E If I were you, I'd *talk to *her.|내가 너라면 그녀와 이야기해 볼 거야.
E If I *had *time, I'd *travel more.|시간이 있으면 여행을 더 할 텐데.
E What would *you *do?|너라면 어떻게 하겠어?
W job offer=일자리 제안;decide=결정하다;scary=겁나는;regret=후회하다;probably=아마
@ film
G 느낌의 주인: -ing와 -ed|사물 + -ing   ·   사람 + -ed|느낌을 일으키는 쪽은 boring, 느끼는 사람은 bored입니다. I'm boring은 "나는 지루한 사람이다"가 되니 조심하세요.
X I was very boring.|I was very bored.
E The *ending was *surprising.|결말이 놀라웠습니다.
E I was *surprised by the *ending.|결말에 놀랐습니다.
E It's a *confusing *story.|헷갈리는 이야기입니다.
W ending=결말;scene=장면;expect=예상하다;frustrating=답답한;empty=비어 있는
@ camp
G 차라리 ~하겠다: would rather|I'd rather + 동사 + than + 동사|두 선택지 중 더 나은 쪽을 고릅니다. rather와 than 뒤에는 to 없이 동사 원래 모양이 옵니다.
X I'd rather to stay home.|I'd rather stay home.
E I'd rather *walk than *wait.|기다리느니 걷겠습니다.
E I'd rather not *say.|말하지 않는 게 좋겠습니다.
E What if we *leave *earlier?|더 일찍 출발하면 어때요?
W forecast=예보;tent=텐트;rent=빌리다;cabin=오두막;confirm=확정하다
@ delivery
G 했어야 하는데: was supposed to|was supposed to + 동사   ·   should have + 과거분사|약속이나 예정과 다르게 된 일을 말합니다. should have는 아쉬움이나 책망이 더 강합니다. 상대를 직접 탓하지 않아 항의할 때 좋습니다.
X It supposed to arrive Monday.|It was supposed to arrive on Monday.
E The *train was supposed to *leave at *nine.|기차는 9시에 떠났어야 했습니다.
E You should have *called me.|전화를 하셨어야죠.
E We're supposed to *meet at *noon.|우리는 정오에 만나기로 되어 있습니다.
W order=주문;arrive=도착하다;package=소포;apologize=사과하다;cancel=취소하다
@ market
G 조금, 꽤, 너무: 정도 말하기|a bit / pretty / too / enough|a bit은 조금, pretty는 꽤, too는 지나치게입니다. too는 부정의 느낌이라 칭찬에는 쓰지 않습니다. enough는 형용사 뒤에 옵니다(big enough).
X It's enough big.|It's big enough.
E It's a bit *expensive for me.|저에게는 조금 비쌉니다.
E This *bag isn't *big enough.|이 가방은 충분히 크지 않습니다.
E It's too *heavy to *carry.|들고 가기에는 너무 무겁습니다.
W rare=드문;charm=매력;pair=한 쌍;wrap=포장하다;deal=거래, 좋습니다
@ delay
G 지금 막 된 일: has been + 과거분사|has / have been + 과거분사|현재완료와 수동태가 합쳐진 모양입니다. "결항되었습니다, 연기되었습니다" 같은 안내 방송이 대부분 이 문장입니다.
X The flight has cancelled.|The flight has been cancelled.
E The *meeting has been *moved to *Friday.|회의가 금요일로 옮겨졌습니다.
E Your *order has been *shipped.|주문하신 물건이 발송되었습니다.
E The *problem has been *fixed.|문제가 해결되었습니다.
W storm=폭풍;seat=좌석;option=선택지;available=이용할 수 있는;transfer=옮기다, 환승하다
@ guide
G ~할 때까지, ~하면서: until, while, as|주어 + 동사 + until / while / when + 주어 + 동사|시간 접속사로 두 문장을 잇습니다. if와 마찬가지로 미래의 일이라도 접속사 뒤에는 현재형을 씁니다.
X Go straight until you will see a bank.|Go straight until you see a bank.
E *Wait here until I *call you.|제가 부를 때까지 여기서 기다리세요.
E *Call me when you *arrive.|도착하면 전화하세요.
E I *listen to *music while I *work.|일하면서 음악을 듣습니다.
W lost=길을 잃은;pharmacy=약국;block=(거리의) 블록;gas station=주유소;lobby=로비
@ inn
G 아주 정중한 부탁|I was wondering if I could ~   ·   I'd appreciate it if you could ~|과거형을 쓰면 거리가 생겨 더 정중해집니다. 부탁이 클수록 문장이 길어진다고 생각하면 됩니다. appreciate 뒤의 it을 빠뜨리지 마세요.
X I'd appreciate if you could help.|I'd appreciate it if you could help.
E I was wondering if you were *free.|혹시 시간이 되시는지 궁금합니다.
E I'd appreciate it if you could *reply *today.|오늘 답장해 주시면 감사하겠습니다.
E Is there any *chance of a *discount?|혹시 할인을 받을 수 있을까요?
W booking=예약;guest=손님;upstairs=위층의;anniversary=기념일;salty=짠
@ claim
G 확실한 정도: should, may, must|must (틀림없이) > should (아마 ~일 것) > may / might (~일지도)|근거의 세기에 따라 골라 씁니다. 원인이 확인되기 전에는 may나 might로 말해야 나중에 말을 바꾸지 않습니다.
X It is maybe a filter problem.|It may be a filter problem.
E It should *arrive by *Thursday.|목요일까지는 도착할 것입니다.
E It may be a *filter *problem.|필터 문제일 수 있습니다.
E There must be a *reason.|틀림없이 이유가 있을 것입니다.
W particle=이물, 입자;inspection=검사;urgent=급한;replacement=대체품;report=보고서
@ due
G 조건 걸고 대안 내기|If you could ~, we could ~   ·   What if we ~?|could를 쓰면 "가능할 수도 있다"는 여지가 생깁니다. 거절할 때는 이유 한 문장, 대안 한 문장을 붙이세요.
X If you can send today, we could to start.|If you could send it today, we could start.
E If you could *pay in *advance, we could *start *now.|선불로 해 주시면 지금 시작할 수 있습니다.
E What if we *split the *cost?|비용을 나누면 어떨까요?
E That would be *difficult for us.|저희로서는 어렵습니다.
W double=두 배로 하다;quantity=수량;supplier=공급사;raw material=원료;production=생산
@ price
G 비교 수치 말하기: % higher than|수치 + 비교급 + than   ·   twice as + 형용사 + as|차이는 비교급 바로 앞에 붙입니다(eight percent higher). 배수는 twice as high as처럼 as ~ as 앞에 둡니다. 같은 정도면 as ~ as만 씁니다.
X It is higher 8% than yours.|It is 8% higher than yours.
E It's *ten percent *cheaper than *last year.|작년보다 10퍼센트 쌉니다.
E This one is *twice as *fast as the *old one.|이건 예전 것보다 두 배 빠릅니다.
E Our *price isn't as *high as *theirs.|저희 가격은 그쪽만큼 높지 않습니다.
W competitor=경쟁사;reduction=인하, 감소;volume=물량;contract=계약;flexibility=유연성
@ change
G 관계대명사: who, which, that|명사 + who / which / that + 동사|명사를 뒤에서 설명합니다. 사람은 who, 사물은 which나 that입니다. 한국어는 앞에서 꾸미지만 영어는 뒤에서 꾸민다는 점만 기억하세요.
X The supplier which he makes this is closing.|The supplier that makes this is closing.
E The *company that makes this *part is in *Germany.|이 부품을 만드는 회사는 독일에 있습니다.
E I need *someone who can *speak *Korean.|한국어를 할 수 있는 사람이 필요합니다.
E This is the *data that you *asked for.|이것이 요청하신 데이터입니다.
W approval=승인;notify=통지하다;compare=비교하다;evaluation=평가;provide=제공하다
@ cd
G 원인 말하기: cause, be caused by, lead to|원인 + causes / leads to + 결과   ·   결과 + is caused by + 원인|화살표 방향을 생각하세요. cause와 lead to는 원인에서 결과로, be caused by는 결과에서 원인으로 갑니다. 단정하기 어려우면 may나 often을 끼웁니다.
X Wide lines are caused low dose.|Wide lines are caused by a low dose.
E *Heat can cause *cracks.|열은 균열을 일으킬 수 있습니다.
E The *delay was caused by *rain.|지연은 비 때문에 생겼습니다.
E Small *errors can lead to big *problems.|작은 오류가 큰 문제로 이어질 수 있습니다.
W dose=노광량;temperature=온도;uniform=균일한;suspect=의심하다;recalibrate=재교정하다
@ defect
G 확률 말하기: likely, unlikely|be likely to + 동사   ·   be unlikely to + 동사|"~일 가능성이 높다, 낮다"를 한 단어로 말합니다. maybe보다 훨씬 분석적으로 들려 회의와 보고서에 잘 맞습니다.
X It is likely fail.|It is likely to fail.
E It's likely to *rain *tonight.|오늘 밤 비가 올 가능성이 높습니다.
E The *filter is unlikely to be the *cause.|필터가 원인일 가능성은 낮습니다.
E How *likely is *that?|그럴 가능성이 얼마나 되나요?
W random=무작위의;pattern=패턴;filter=필터;development=현상 (공정), 개발;count=개수
@ window
G 앞 문장 풀어 주기: which means|문장 + , which means (that) + 해석|앞 문장 전체를 받아 의미를 풀어 줍니다. "데이터 → 그래서 무슨 뜻인지"를 한 호흡에 말할 수 있어 발표에서 가장 쓸모 있습니다. 앞에 쉼표를 찍습니다.
X The curve is flat, it means CD is stable.|The curve is flat, which means CD is stable.
E The *store is *closed, which means we have to *wait.|가게가 닫아서 우리는 기다려야 합니다.
E The *line is *flat, which means the *value is *stable.|선이 평평한데, 값이 안정적이라는 뜻입니다.
E The *y-axis shows the *temperature.|y축은 온도를 나타냅니다.
W chart=차트;axis=축;curve=곡선;flat=평평한;sensitive=민감한
@ lwr
G 장단점 균형 있게: although, while, however|Although + 문장, 문장   ·   문장. However, 문장|although는 한 문장 안에서 두 내용을 대비하고, however는 새 문장을 시작합니다. although와 but을 함께 쓰지 않습니다.
X Although it is expensive, but it works.|Although it is expensive, it works.
E Although it's *expensive, it *lasts *longer.|비싸지만 더 오래갑니다.
E It's *fast. However, it uses more *power.|빠릅니다. 하지만 전력을 더 씁니다.
E While the *cost is *higher, the *quality is *better.|비용은 더 높지만 품질은 더 좋습니다.
W resolution=해상도;approach=접근법;absorption=흡수;downside=단점;verify=검증하다
@ kidhi
G 나는 준이야: I'm ~|I'm + 이름   ·   I'm + 나이|"나는 ~야"라고 말할 때는 I'm으로 시작해요. 이름도, 나이도 I'm 뒤에 붙이면 돼요.
X I seven.|I'm seven.
E I'm *Mia.|나는 미아야.
E I'm *six.|나는 여섯 살이야.
E I'm *Korean.|나는 한국 사람이야.
W friend=친구;name=이름;play=놀다;six=여섯, 6;seven=일곱, 7
@ kidcolor
G 나는 ~가 좋아: I like ~|I like + 좋아하는 것|좋아하는 것을 말할 때는 I like 뒤에 붙여요. 색도, 음식도, 동물도 다 돼요.
X I blue like.|I like blue.
E I like *red.|나는 빨간색이 좋아.
E I like *cake.|나는 케이크가 좋아.
E I like *my *mom.|나는 우리 엄마가 좋아.
W red=빨간색;blue=파란색;yellow=노란색;green=초록색;whale=고래
@ kidice
G 주세요: ~, please|먹고 싶은 것 + please|갖고 싶은 것을 말하고 please를 붙이면 "주세요"가 돼요. 예쁜 말이에요.
X Give me milk.|Milk, please.
E *Milk, *please.|우유 주세요.
E Two *cookies, please.|쿠키 두 개 주세요.
E A *spoon, please.|숟가락 주세요.
W ice cream=아이스크림;chocolate=초콜릿;milk=우유;one=하나, 1;two=둘, 2
@ kidlost
G 못 해요: I can't ~|I can ~ (할 수 있어요)   ·   I can't ~ (못 해요)|할 수 있으면 I can, 못 하면 I can't예요. 도움이 필요할 때 꼭 써요.
X I no find my mom.|I can't find my mom.
E I can't *see.|안 보여요.
E I can't *open it.|못 열겠어요.
E I can *swim.|나는 수영할 수 있어요.
W mom=엄마;dad=아빠;help=도와주다;wait=기다리다;find=찾다
@ kidlunch
G 나는 배고파: I'm + 상태|I'm + hungry / thirsty / full|배고프거나 목마를 때도 I'm으로 시작해요. 배부르면 I'm full이라고 해요.
X I hungry.|I'm hungry.
E I'm *thirsty.|목말라요.
E I'm *full.|배불러요.
E Can I have some *water?|물 마셔도 돼요?
W rice=밥;water=물;thirsty=목마른;full=배부른;yummy=맛있는
@ kidzoo
G ~가 보여: I see a ~|I see a / an + 동물|눈에 보이는 것을 말할 때 I see로 시작해요. 하나면 앞에 a를 붙이고, elephant 앞에는 an을 붙여요.
X I see elephant.|I see an elephant.
E I see a *lion.|사자가 보여요.
E I see a *monkey.|원숭이가 보여요.
E I see an *ant.|개미가 보여요.
W lion=사자;monkey=원숭이;giraffe=기린;big=커다란;small=작은
@ kidfeel
G 기분 말하기: I'm happy|I'm + 기분   ·   Are you + 기분?|내 기분은 I'm 뒤에 붙여요. 친구 기분을 물을 때는 Are you로 시작해요.
X I happy today.|I'm happy today.
E I'm *sad.|슬퍼요.
E I'm *sleepy.|졸려요.
E Are you *angry?|화났어?
W sad=슬픈;angry=화난;sleepy=졸린;morning=아침;teacher=선생님
@ kidtoy
G 갖고 싶어: I want a ~|I want a + 물건   ·   Can I have a ~?|갖고 싶은 것은 I want a로 말해요. 어른에게는 Can I have a로 물어보면 더 예의 발라요.
X I want robot.|I want a robot.
E I want a *ball.|공이 갖고 싶어요.
E I want a *doll.|인형이 갖고 싶어요.
E Can I have a *puzzle?|퍼즐 가져도 돼요?
W toy=장난감;robot=로봇;ball=공;doll=인형;car=자동차
@ kidwc
G 어디예요: Where is ~?|Where is + 찾는 것?|어디 있는지 물을 때는 Where is로 시작해요. 대답은 It's로 해요.
X Where bathroom?|Where is the bathroom?
E Where is my *shoe?|내 신발 어디 있어요?
E Where is *Dad?|아빠 어디 있어요?
E It's *under the *bed.|침대 아래에 있어요.
W door=문;shoe=신발;where=어디;here=여기;go=가다
`;
const PARTS5 = PARTINFO.map(([no, name, desc]) => ({ no, name, desc, list: [] }));
{
  const G = {}; let c;
  for (const raw of COURSE.trim().split("\n")) {
    const k = raw[0], f = raw.slice(2).split("|");
    if (k === "@") c = G[f[0]] = { ex: [], words: [] };
    else if (k === "G") [c.title, c.form, c.desc] = f;
    else if (k === "X") [c.bad, c.good] = f;
    else if (k === "E") c.ex.push({ en: f[0], ko: f[1] });
    else if (k === "W") c.words = raw.slice(2).split(";").map(w => { const i = w.indexOf("="); return { en: w.slice(0, i), ko: w.slice(i + 1) }; });
  }
  const order = PARTINFO.map(p => p[3].split(" "));
  const by = Object.fromEntries(LESSONS.map(l => [l.id, l]));
  LESSONS.length = 0;
  order.forEach((ids, p) => ids.forEach(id => {
    const l = by[id], g = G[id];
    // 단어는 회화에 딸린 것을 앞에, 챕터 단어를 뒤에 둔다. 복습 카드가 순서로 찾으므로 새 단어는 끝에만 더한다
    Object.assign(l, { part: p, no: PARTS5[p].no === "어린이" ? PARTS5[p].list.length + 1 : LESSONS.length + 1, g, words: [...l.words, ...g.words] });
    LESSONS.push(l); PARTS5[p].list.push(l);
  }));
}
