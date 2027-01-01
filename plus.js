// 새 챕터, 기존 챕터에 더한 단어·예문, 시험 대비 학습 단계
// # id|난이도(1~3)+주제|영어 제목|한국어 제목|상대|상대 역할|상황|단계(0~4)  새 챕터. 그 단계의 끝에 붙는다
// A·B 첫 대화   T 포인트   D 둘째 대화 제목|상황   a·b 둘째 대화   W 단어=뜻=그림; ...
// G·X·E 첫 문법 제목|틀|설명, 틀린 문장|맞는 문장, 예문|뜻   g·x·e 둘째 문법
// + id  기존 챕터에 더하기: W, E, e
// ! id|수준(0 초급, 1 중급, 2 고급)|시험(t TOEIC Speaking, o OPIc)|제목|실전 연습(파트 번호나 문제 종류)|요령  시험 학습 단계
// 단어와 예문은 복습 카드가 순서로 찾으므로 나중에 더할 때는 끝에만 붙인다
const PLUS = `
# house|1일상|I Have Two Rooms|우리 집 소개하기|에이미|영어 교실 친구|친구가 어떤 집에 사는지 묻습니다.|0
A Do you live in a *house?|주택에 살아요?
B *No, I live in an *apartment.|아니요, 아파트에 살아요.
A How many *rooms do you have?|방이 몇 개예요?
B I have *two rooms and a *kitchen.|방 두 개와 부엌이 있어요.
A Is it *big?|커요?
B It's *small, but it's very *clean.|작지만 아주 깨끗해요.
T 가진 것을 말할 때는 have, 어떤지를 말할 때는 be동사를 씁니다.
D 집에 초대하며 설명하기|에이미가 집이 어디인지 묻습니다.
a *Where is your home?|집이 어디예요?
b It's near the *park. It has a red *door.|공원 근처예요. 문이 빨간색이에요.
a Does it have a *garden?|정원이 있어요?
b *No, but it has a big *balcony.|아니요, 그래도 큰 발코니가 있어요.
a *Lovely! Do you have a *cat?|좋네요! 고양이 키워요?
b *Yes, I have *two cats.|네, 두 마리 있어요.
W house=주택, 집=🏠;apartment=아파트=🏢;living room=거실=🛋️;bedroom=침실=🛏️;balcony=발코니=🪴;door=문=🚪;wall=벽=🧱;roof=지붕=🏠;stairs=계단=🪜;yard=마당=🌿;shower=샤워기=🚿;lamp=램프=💡;cat=고양이=🐈;clean=깨끗한=✨;dirty=더러운=🧽;bright=밝은=☀️
G 가지고 있어요: have, has|I / you / we / they have   ·   he / she / it has|가진 것이나 있는 것을 말합니다. he, she, it 뒤에서는 haves가 아니라 has로 바뀝니다.
X My house have three rooms.|My house has three rooms.
E I have a small *kitchen.|작은 부엌이 있어요.
E She has a big *desk.|그녀는 큰 책상이 있어요.
E It has *two doors.|그건 문이 두 개예요.
E We have a *yard.|우리는 마당이 있어요.
g 하지만, 그리고: but, and|A, but B   ·   A and B|비슷한 말을 이을 때는 and, 반대되는 말을 이을 때는 but을 씁니다. 짧은 문장 두 개를 이으면 훨씬 자연스럽습니다.
x It's small, and it's nice. (반대되는 말)|It's small, but it's nice.
e It's *old, but it's *beautiful.|오래됐지만 아름다워요.
e The room is *warm and *bright.|방이 따뜻하고 밝아요.
e I like *dogs, but I have a *cat.|개를 좋아하지만 고양이를 키워요.
e It's *near, but it's *expensive.|가깝지만 비싸요.
# week|1일상|What Do You Do on Mondays?|요일별로 하는 일 말하기|샘|같은 반 친구|샘이 일주일을 어떻게 보내는지 묻습니다.|0
A What do you do on *Mondays?|월요일에는 뭐 해요?
B I have an *English class.|영어 수업이 있어요.
A And on *Fridays?|금요일에는요?
B I go to the *gym after work.|퇴근하고 체육관에 가요.
A You're *busy! What about *Sundays?|바쁘네요! 일요일은요?
B I *sleep, and I call my *mom.|자고, 엄마한테 전화해요.
T on Mondays처럼 요일에 s를 붙이면 "월요일마다"라는 뜻입니다.
D 쉬는 날 이야기하기|샘이 쉬는 날을 묻습니다.
a Do you work on *Saturdays?|토요일에 일해요?
b *No, I don't. I rest at *home.|아니요. 집에서 쉬어요.
a What do you do in the *afternoon?|오후에는 뭐 해요?
b I clean my *room, so I'm a little *tired.|방을 청소해서 조금 피곤해요.
a Let's have *coffee this Saturday.|이번 토요일에 커피 마셔요.
b *Good idea!|좋은 생각이에요!
W Tuesday=화요일=📅;Wednesday=수요일=📅;Thursday=목요일=📅;week=주, 일주일=🗓️;month=달, 월=🗓️;every week=매주=🔁;game=경기, 게임=🎮;newspaper=신문=📰;homework=숙제=📝;guitar lesson=기타 수업=🎸;church=교회=⛪;market=시장=🛒;visit=방문하다=🏡;rest=쉬다=😌;together=함께=👫;alone=혼자=🧍
G 요일마다: on Mondays, every Monday|on + 요일s   ·   every + 요일|매주 되풀이하는 일은 on Mondays 또는 every Monday로 말합니다. every 앞에는 on을 쓰지 않습니다.
X I swim on every Monday.|I swim every Monday.
E I work on *Saturdays.|저는 토요일마다 일해요.
E We eat *pizza every *Friday.|우리는 금요일마다 피자를 먹어요.
E She visits her *mother on *Sundays.|그녀는 일요일마다 어머니를 찾아가요.
E I study English every *day.|저는 매일 영어를 공부해요.
g 그래서, 왜냐하면: so, because|이유, so 결과   ·   결과 because 이유|so 뒤에는 결과가, because 뒤에는 이유가 옵니다. 한 문장에 두 개를 함께 쓰지 않습니다.
x Because I'm tired, so I sleep.|I'm tired, so I sleep.
e I'm *busy, so I can't *go.|바빠서 못 가요.
e I like *Fridays because I'm *free.|한가해서 금요일이 좋아요.
e It's *cold, so I drink *tea.|추워서 차를 마셔요.
e I walk because it's *healthy.|건강에 좋아서 걸어요.
# must|1일상|I Need to Go Now|해야 할 일 말하기|에이미|영어 교실 친구|에이미와 이야기하다가 가야 할 시간이 됐습니다.|1
A Do you want some *cake?|케이크 먹을래요?
B *Sorry, I need to *go now.|미안해요, 지금 가야 해요.
A *Already? *Why?|벌써요? 왜요?
B I have to pick up my *son at *four.|4시에 아들을 데리러 가야 해요.
A Oh, you don't have to *run. It's only *three.|뛰지 않아도 돼요. 아직 3시예요.
B *Really? Then I'll have *one piece.|정말요? 그럼 한 조각 먹을게요.
T have to는 "해야 한다", don't have to는 "안 해도 된다"입니다. "하면 안 된다"가 아닙니다.
D 내일 준비물 묻기|에이미에게 내일 수업에 필요한 것을 묻습니다.
b Do I need to bring a *book tomorrow?|내일 책을 가져가야 해요?
a *No, you don't have to. Just bring a *pen.|아니요, 안 그래도 돼요. 펜만 가져와요.
b Do we have to come *early?|일찍 와야 해요?
a *Yes, we need to be there by *nine.|네, 9시까지 가야 해요.
b *OK. I need to set my *alarm!|알겠어요. 알람을 맞춰야겠어요!
W need=필요하다=❗;bring=가져오다=🎒;pick up=데리러 가다, 집다=🚗;finish=끝내다=🏁;send=보내다=📤;pay=지불하다=💳;fix=고치다=🔧;return=돌려주다=↩️;alarm=알람=⏰;bill=청구서=🧾;letter=편지=✉️;dentist=치과 의사=🦷;meeting=회의=👥;important=중요한=⭐;ready=준비된=✅;piece=조각=🍰
G 해야 해요: need to, have to|need to / have to + 동사원형|해야 할 일을 말합니다. he, she 뒤에서는 needs to, has to가 됩니다.
X I need go now.|I need to go now.
E I have to *work today.|오늘 일해야 해요.
E She has to see a *dentist.|그녀는 치과에 가야 해요.
E We need to *finish this.|이걸 끝내야 해요.
E I need to buy some *milk.|우유를 사야 해요.
g 안 해도 돼요: don't have to|don't / doesn't have to + 동사원형|할 필요가 없다는 뜻입니다. 하면 안 된다는 말은 must not이나 can't를 씁니다.
x You don't have pay.|You don't have to pay.
e You don't have to *wait.|기다리지 않아도 돼요.
e He doesn't have to *come.|그는 안 와도 돼요.
e I don't have to *work tomorrow.|내일은 일 안 해도 돼요.
e Do I have to *sign here?|여기 서명해야 하나요?
# lost|1일상|I Lost My Wallet|물건을 잃어버렸을 때|직원|분실물 센터 직원|지하철역 분실물 센터에 갔습니다.|1
A Hello. Can I *help you?|안녕하세요. 도와드릴까요?
B *Yes. I lost my *wallet.|네. 지갑을 잃어버렸어요.
A What does it *look like?|어떻게 생겼나요?
B It's *brown, and it's *small.|갈색이고 작아요.
A Is this one *yours?|이게 손님 것인가요?
B *Yes, it's *mine! *Thank you so much!|네, 제 거예요! 정말 감사합니다!
T "내 것"은 mine, "당신 것"은 yours입니다. 뒤에 명사를 붙이지 않습니다.
D 주운 물건 돌려주기|옆자리 사람이 우산을 두고 일어섭니다.
b *Excuse me. Is this *your umbrella?|실례합니다. 이 우산 손님 것인가요?
a *Oh, yes! It's *mine. I *forgot it.|아, 네! 제 거예요. 잊었네요.
b It was *under the chair.|의자 밑에 있었어요.
a You're so *kind. And is that bag *yours?|친절하시네요. 저 가방은 손님 것인가요?
b *No, it isn't mine. Maybe it's *hers.|아니요, 제 것이 아니에요. 아마 저분 것일 거예요.
W lose=잃어버리다=😟;lost=잃어버렸다=😟;find=찾다=🔎;found=찾았다=🙌;forget=잊다=💭;brown=갈색의=🟤;card=카드=💳;ring=반지=💍;backpack=배낭=🎒;police station=경찰서=🚓;office=사무실=🏢;inside=안에=📥;empty=빈=🫙;leave=두고 오다, 떠나다=🚶;again=다시=🔁;luckily=다행히=🍀
G 누구 것이에요: mine, yours, hers|It's mine / yours / his / hers / ours / theirs.|mine은 my wallet을 한 단어로 줄인 말입니다. 그래서 뒤에 명사를 쓰지 않습니다.
X This is mine bag.|This bag is mine.
E The *blue one is *mine.|파란 것이 제 거예요.
E Is this *pen *yours?|이 펜은 당신 거예요?
E That *car is *hers.|저 차는 그녀 거예요.
E These *seats are *ours.|이 자리는 우리 거예요.
g 불규칙 과거: lost, found, left, forgot|lose→lost   find→found   leave→left   forget→forgot|ed를 붙이지 않고 모양이 바뀌는 동사입니다. 자주 쓰는 것부터 소리로 외우세요.
x I losed my key.|I lost my key.
e I *left my phone at *home.|휴대폰을 집에 두고 왔어요.
e He *found his *card.|그는 카드를 찾았어요.
e I *forgot her *name.|그녀의 이름을 잊었어요.
e We *lost the *game.|우리는 경기에 졌어요.
# invite|1일상|Come to My House|집에 초대하기|올리버|회사 동료|동료를 저녁에 초대합니다.|1
B Do you want to come to my *house on *Saturday?|토요일에 우리 집에 올래요?
A I'd *love to! What *time?|좋아요! 몇 시에요?
B Come at *six. We'll have *dinner.|6시에 오세요. 같이 저녁 먹어요.
A Can I bring *something?|뭘 좀 가져갈까요?
B *No, just bring *yourself.|아니요, 몸만 오세요.
A *Great. I'm looking *forward to it.|좋아요. 기대돼요.
T "Just bring yourself."는 아무것도 가져오지 말고 편하게 오라는 말입니다.
D 손님 맞이하기|올리버가 집에 도착했습니다.
a *Hi! *Thank you for inviting me.|안녕하세요! 초대해 줘서 고마워요.
b Come *in! Please *sit down.|들어오세요! 앉으세요.
a *Wow, it smells *good. What is it?|와, 냄새가 좋네요. 뭐예요?
b It's chicken *soup. Would you like some *water first?|닭고기 수프예요. 먼저 물 드릴까요?
a *Yes, please. Don't *worry about me.|네, 주세요. 저는 신경 쓰지 마세요.
b Make yourself at *home.|편하게 계세요.
W invite=초대하다=💌;invitation=초대, 초대장=💌;guest=손님=🧑‍🤝‍🧑;come in=들어오다=🚪;sit down=앉다=🪑;smell=냄새가 나다=👃;plate=접시=🍽️;spoon=숟가락=🥄;glass=유리잔=🥛;table=식탁=🍽️;present=선물=🎁;share=나누다=🤝;stay=머무르다=🏠;late=늦은=⏰;fun=재미=🎉;See you then=그때 봐요=👋
G ~할래요?: Do you want to ~?|Do you want to + 동사원형?|친한 사이에서 권할 때 씁니다. 정중하게는 Would you like to ~?라고 합니다. 좋으면 I'd love to.라고 답합니다.
X Do you want come?|Do you want to come?
E Do you want to *eat here?|여기서 먹을래요?
E Do you want to see a *movie?|영화 볼래요?
E Would you like to *join us?|함께하시겠어요?
E Do you want to go for a *walk?|산책할래요?
g ~하세요, ~하지 마세요|동사원형 ~.   ·   Don't + 동사원형 ~.   ·   please|동사로 시작하면 권하거나 시키는 말입니다. please를 붙이면 부드러워지고, 하지 말라고 할 때는 Don't로 시작합니다.
x You sit down please here.|Please sit down here.
e Please come *in.|들어오세요.
e Don't be *late.|늦지 마세요.
e *Try this.|이거 먹어 봐요.
e Don't *worry.|걱정하지 마세요.
# bank|1일상|I'd Like to Open an Account|은행에서 계좌 만들기|직원|은행 직원|은행 창구에서 계좌를 만들려고 합니다.|2
A Next, *please. How can I *help you?|다음 분이요. 무엇을 도와드릴까요?
B I'd like to open a *bank account.|계좌를 만들고 싶어요.
A Sure. Do you have your *ID with you?|네. 신분증 가지고 계신가요?
B *Yes, here's my *passport.|네, 여권 여기 있어요.
A *Great. Please fill out this *form.|좋습니다. 이 양식을 작성해 주세요.
B How *long will it take?|얼마나 걸릴까요?
A About *ten minutes. You'll get your *card today.|10분쯤요. 카드는 오늘 받으실 수 있어요.
T fill out은 양식의 빈칸을 모두 채운다는 뜻입니다.
D 현금 인출기가 카드를 먹었을 때|기계에서 카드가 나오지 않습니다.
b *Excuse me. The machine took my *card.|실례합니다. 기계가 카드를 먹었어요.
a I'm *sorry about that. Which *machine was it?|죄송합니다. 어느 기계였나요?
b The one by the *entrance.|입구 옆에 있는 거요.
a *OK. Could you tell me your *name?|네. 성함을 알려 주시겠어요?
b It's *Jun Park. Can I get it *back today?|박준이에요. 오늘 돌려받을 수 있나요?
a *Yes. Please wait *five minutes.|네. 5분만 기다려 주세요.
W bank account=은행 계좌=🏦;ID=신분증=🪪;form=양식=📄;fill out=작성하다=📝;send money=송금하다=💸;save=저축하다=🐖;coin=동전=🪙;bill=지폐, 청구서=💵;cash machine=현금 인출기=🏧;fee=수수료=🧾;exchange rate=환율=💱;loan=대출=🏦;take out=인출하다=💴;PIN number=비밀번호=🔢;safe=안전한=🔒;line=줄=🧍
G ~하고 싶습니다: I'd like to ~|I'd like to + 동사원형|I want to보다 정중해서 은행, 호텔, 관공서에서 용건을 말할 때 좋습니다.
X I'd like open an account.|I'd like to open an account.
E I'd like to send some *money.|송금하고 싶습니다.
E I'd like to change my *address.|주소를 바꾸고 싶습니다.
E I'd like to *close this *account.|이 계좌를 해지하고 싶습니다.
E I'd like to ask a *question.|질문을 하나 드리고 싶습니다.
g 얼마나 걸려요?: How long, How often, How far|How + long / often / far / soon ~?|how 뒤의 말에 따라 걸리는 시간, 횟수, 거리, 얼마나 빨리를 묻습니다.
x How long time does it take?|How long does it take?
e How *long is the *line today?|오늘 줄이 얼마나 긴가요?
e How *far is the *bank?|은행은 얼마나 먼가요?
e How *often do you come *here?|여기 얼마나 자주 오세요?
e How *soon can I get it?|얼마나 빨리 받을 수 있나요?
# hair|1일상|Just a Little Shorter|미용실에서 말하기|리사|미용사|머리를 자르러 미용실에 갔습니다.|2
A How would you like your *hair today?|오늘 머리 어떻게 해 드릴까요?
B Just a little *shorter, please.|조금만 짧게 해 주세요.
A Do you want to keep your *bangs?|앞머리는 그대로 둘까요?
B *Yes, but please make them *lighter.|네, 그런데 좀 가볍게 해 주세요.
A *Got it. How is *this?|알겠습니다. 이 정도면 어떠세요?
B *Perfect! It looks much *better.|완벽해요! 훨씬 좋아 보여요.
T 길이는 손가락으로 보여 주며 "this much"라고 하면 정확합니다.
D 염색 상담하기|머리 색을 바꿔 보고 싶습니다.
b I'm *thinking of changing my hair *color.|머리 색을 바꿔 볼까 해요.
a *Nice! Do you have a *color in mind?|좋네요! 생각해 둔 색이 있으세요?
b Something *dark, but not *black.|어둡지만 검은색은 아닌 걸로요.
a How about *dark brown? It makes your face look *brighter.|짙은 갈색은 어때요? 얼굴이 밝아 보여요.
b *Great. Will it *damage my hair?|좋아요. 머리가 상할까요?
a A *little, so let me use a *treatment, too.|조금요. 그래서 트리트먼트도 해 드릴게요.
W hair=머리카락=💇;haircut=이발=✂️;short=짧은=📏;long=긴=📏;bangs=앞머리=💇‍♀️;curly=곱슬한=➰;straight=곧은=📏;dye=염색하다=🎨;scissors=가위=✂️;shampoo=샴푸=🧴;beard=턱수염=🧔;side=옆=↔️;top=윗부분=⬆️;style=스타일=💈;trim=다듬다=✂️;dry=말리다, 마른=💨
G ~하게 해 주세요: make it shorter|make + 대상 + 형용사|무엇을 어떤 상태로 만들어 달라고 할 때 씁니다. 대상 바로 뒤에 형용사가 옵니다.
X Please make shorter it.|Please make it shorter.
E Can you make it *smaller?|더 작게 해 줄 수 있나요?
E This song makes me *happy.|이 노래는 나를 행복하게 해요.
E Please keep it *simple.|간단하게 해 주세요.
E The sun made the room *warm.|햇볕에 방이 따뜻해졌어요.
g 생각 중이에요: I'm thinking of -ing|I'm thinking of / about + -ing|아직 정하지 않고 고민하는 일을 말합니다. of나 about 뒤에는 동사에 ing를 붙입니다.
x I'm thinking of change jobs.|I'm thinking of changing jobs.
e I'm thinking of buying a *car.|차를 살까 생각 중이에요.
e We're thinking about *moving.|이사할까 생각 중이에요.
e She's thinking of taking a *class.|그녀는 수업을 들을까 해요.
e Are you thinking of *quitting?|그만둘 생각이에요?
# clinic|2일상|It Hurts When I Move|병원에서 진료받기|의사|동네 병원 의사|며칠 전부터 어깨가 아파 병원에 왔습니다.|3
A What seems to be the *problem?|어디가 불편하세요?
B My *shoulder hurts when I lift my *arm.|팔을 들면 어깨가 아파요.
A When did the *pain start?|언제부터 아프셨어요?
B *Three days ago, after I moved some *boxes.|사흘 전에 상자를 옮긴 뒤부터요.
A Does it hurt when I *press here?|여기를 누르면 아프세요?
B *Ouch! *Yes, right *there.|아야! 네, 바로 거기예요.
A It's not *serious. Avoid *heavy things for a week.|심각하지는 않아요. 일주일 동안 무거운 것은 피하세요.
B Is it OK to *exercise?|운동은 해도 되나요?
T hurt는 과거형도 hurt입니다. 아픈 부위를 주어로 "My back hurts."라고 합니다.
D 검사 결과 듣기|일주일 뒤 결과를 들으러 왔습니다.
a How are you *feeling today?|오늘은 좀 어떠세요?
b *Better, but I still can't *sleep on that side.|나아졌는데 그쪽으로는 아직 못 자요.
a That's *normal. Your *X-ray looks fine.|흔한 일입니다. 엑스레이는 괜찮아요.
b That's a *relief. Should I keep taking the *medicine?|다행이네요. 약은 계속 먹어야 하나요?
a *Yes, until it's all *gone.|네, 다 드실 때까지요.
b *OK. When should I come *back?|네. 언제 다시 올까요?
W shoulder=어깨=💪;arm=팔=💪;knee=무릎=🦵;neck=목=🧣;ankle=발목=🦶;pain=통증=⚡;lift=들어 올리다=🏋️;press=누르다=👇;serious=심각한=😟;X-ray=엑스레이=🩻;blood test=피검사=🩸;nurse=간호사=👩‍⚕️;patient=환자=🤒;breathe=숨 쉬다=🌬️;swollen=부은=🎈;dizzy=어지러운=😵‍💫;appointment=예약=📅;recover=회복하다=🌱
G 언제 아픈지 말하기: It hurts when ~|증상 + when + 주어 + 동사|언제 그런 증상이 생기는지 when으로 붙입니다. when 뒤에도 주어와 동사를 갖춥니다.
X It hurts when walk.|It hurts when I walk.
E My *knee hurts when I go *down the stairs.|계단을 내려갈 때 무릎이 아파요.
E I feel *dizzy when I stand *up.|일어설 때 어지러워요.
E It hurts when I *laugh.|웃으면 아파요.
E I get a *headache when I don't *sleep.|잠을 못 자면 머리가 아파요.
g 해도 되나요?: Is it OK to ~?|Is it OK to + 동사원형?   ·   It's OK to ~|해도 괜찮은지 물을 때 씁니다. 의사, 직원, 선생님에게 두루 쓸 수 있습니다.
x Is it OK drink coffee?|Is it OK to drink coffee?
e Is it OK to drink *coffee?|커피를 마셔도 되나요?
e Is it OK to take a *shower?|샤워해도 되나요?
e It's OK to *walk a little.|조금 걷는 것은 괜찮아요.
e Is it OK to park *here?|여기 주차해도 되나요?
# rent|2일상|An Apartment That Has a Balcony|살 집 구하기|중개인|부동산 중개인|새로 살 집을 찾고 있습니다.|3
A What kind of *place are you looking for?|어떤 집을 찾으세요?
B I'm looking for an apartment that has *two bedrooms.|침실이 두 개인 아파트를 찾고 있어요.
A What's your *budget?|예산은 얼마인가요?
B Up to *eight hundred a month, *including utilities.|공과금 포함해서 한 달에 800달러까지요.
A There's one near the *station. It's *old but quiet.|역 근처에 하나 있어요. 오래됐지만 조용해요.
B *Sounds good. Is there anything *else I should know?|좋네요. 더 알아야 할 것이 있나요?
A There's *no elevator, and it's on the *fourth floor.|엘리베이터가 없고 4층이에요.
B *Hmm. Could I *see it before I decide?|흠. 정하기 전에 볼 수 있을까요?
T utilities는 전기, 수도, 가스 요금을 묶어 부르는 말입니다.
D 집을 둘러보며 묻기|중개인과 집을 보고 있습니다.
a This is the *living room. It faces *south.|여기가 거실이에요. 남향입니다.
b It's *brighter than I expected. Who lives *upstairs?|생각보다 밝네요. 위층에는 누가 사나요?
a A *couple who both work. It's very *quiet.|둘 다 일하는 부부예요. 아주 조용해요.
b *Good. Is the *refrigerator included?|좋네요. 냉장고는 포함인가요?
a *Yes, everything you *see is included.|네, 보이는 것은 모두 포함이에요.
b When would I be able to move *in?|언제 들어올 수 있을까요?
W rent=집세, 빌리다=🏠;utilities=공과금=💡;budget=예산=💰;landlord=집주인=🧑‍💼;tenant=세입자=🧑;contract=계약서=📃;sign=서명하다=✍️;furniture=가구=🛋️;furnished=가구가 딸린=🛏️;upstairs=위층=⬆️;downstairs=아래층=⬇️;heating=난방=♨️;face south=남향이다=🧭;move in=이사 들어오다=📦;move out=이사 나가다=🚚;neighborhood=동네=🏘️;convenient=편리한=👍;parking space=주차 자리=🅿️
G 어떤 집인지 설명하기: a place that ~|명사 + that / who + 동사|사물은 that, 사람은 who로 이어 어떤 것인지 설명합니다. 설명 안의 동사는 앞의 명사에 맞춥니다.
X I want a room that have a window.|I want a room that has a window.
E I need a *desk that isn't too *big.|너무 크지 않은 책상이 필요해요.
E She's the *agent who *helped me.|그녀가 저를 도와준 중개인이에요.
E I want a place that's near my *office.|사무실 근처인 집을 원해요.
E Do you have one that's *cheaper?|더 싼 것이 있나요?
g 포함해서, 빼고: including, except|including + 명사   ·   except (for) + 명사|금액이나 범위를 말할 때 무엇이 들어가고 빠지는지 덧붙입니다.
x It's $500, include water.|It's $500, including water.
e It's *fifty dollars, including *tax.|세금 포함 50달러예요.
e We're open every day except *Monday.|월요일을 빼고 매일 열어요.
e Five people came, including *me.|저를 포함해 다섯 명이 왔어요.
e Everything is *new except for the *carpet.|카펫을 빼고 모두 새것이에요.
# interview|2비즈니스|Tell Me About Yourself|면접 보기|면접관|지원한 회사의 면접관|가고 싶던 회사의 영어 면접입니다.|3
A Thank you for *coming. Please tell me about *yourself.|와 주셔서 감사합니다. 자기소개를 부탁합니다.
B I'm *Jun, and I've worked in *quality control for five years.|저는 준이고 5년 동안 품질 관리 일을 했습니다.
A Why did you *apply for this job?|왜 지원하셨나요?
B I want to *use my experience in a *global company.|제 경험을 글로벌 회사에서 쓰고 싶습니다.
A What is your biggest *strength?|가장 큰 강점은 무엇인가요?
B I'm good at finding the *cause of a problem.|문제의 원인을 잘 찾습니다.
A Can you give me an *example?|예를 들어 주시겠어요?
B *Sure. Last year, I cut our *defect rate in *half.|네. 작년에 불량률을 절반으로 줄였습니다.
T 강점을 말한 뒤에는 숫자가 있는 예를 하나 붙이면 믿음이 갑니다.
D 면접관에게 질문하기|면접이 끝나 갑니다.
a Do you have any *questions for us?|저희에게 질문 있으신가요?
b *Yes. What would my first *project be?|네. 첫 프로젝트는 무엇일까요?
a You'd be *responsible for the new *test line.|새 시험 라인을 맡게 됩니다.
b That sounds *exciting. How big is the *team?|흥미롭네요. 팀은 몇 명인가요?
a There are *eight of us. When could you *start?|여덟 명입니다. 언제 시작할 수 있으세요?
b I could start in *early *March.|3월 초에 시작할 수 있습니다.
W apply for=지원하다=📮;job interview=면접=🧑‍💼;résumé=이력서=📄;experience=경험, 경력=🧰;strength=강점=💪;weakness=약점=🪫;goal=목표=🎯;skill=기술, 능력=🛠️;career=경력, 직업=📈;position=직책=🪑;hire=채용하다=🤝;quit=그만두다=🚪;major=전공=🎓;graduate=졸업하다=🎓;certificate=자격증=📜;confident=자신 있는=😎;nervous=긴장한=😰;challenge=어려움, 도전=🧗
G 잘하는 것, 관심 있는 것: good at -ing|good at / interested in / responsible for + -ing|전치사 뒤에 동작이 올 때는 동사에 ing를 붙입니다. 면접에서 강점을 말할 때 기본 틀입니다.
X I'm good at solve problems.|I'm good at solving problems.
E I'm interested in learning new *skills.|새 기술을 배우는 데 관심이 있습니다.
E She's responsible for training *new staff.|그녀는 신입 교육을 맡고 있습니다.
E I'm used to working under *pressure.|압박 속에서 일하는 데 익숙합니다.
E He's good at explaining *difficult ideas.|그는 어려운 개념을 잘 설명합니다.
g 경력 말하기: I've worked ~ for / since|have + 과거분사 + for 기간 / since 시작점|지금까지 이어진 경력은 현재완료로 말합니다. 끝난 일은 과거형에 in 2020처럼 때를 붙입니다.
x I work here since 2020.|I've worked here since 2020.
e I've worked in *sales for *three years.|영업에서 3년 일했습니다.
e I've lived abroad *twice.|해외에서 두 번 살았습니다.
e I've been a *manager since *May.|5월부터 관리자로 일하고 있습니다.
e I *graduated in 2019.|2019년에 졸업했습니다.
# present|3비즈니스|Let Me Start With the Results|발표하고 질문 받기|애나|해외 지사 팀장|분기 실적을 영어로 발표합니다.|4
B Good morning. Let me start with the *main *results.|안녕하세요. 먼저 주요 결과부터 말씀드리겠습니다.
B Sales went up by *twelve percent, mainly *thanks to our new product.|매출이 12퍼센트 올랐고 주로 신제품 덕분입니다.
A That's *impressive. But what about the *costs?|인상적이네요. 그런데 비용은 어떤가요?
B That's a *good question. I'll come *to that in a moment.|좋은 질문입니다. 잠시 뒤에 말씀드리겠습니다.
B As this *chart shows, costs have also *risen slightly.|이 차트에서 보시듯 비용도 조금 올랐습니다.
A Do you expect that to *continue?|계속될 것으로 보시나요?
B *Not for long. We're changing *suppliers in June.|오래가지 않을 겁니다. 6월에 공급사를 바꿉니다.
A *Good. What are the *next steps?|좋습니다. 다음 단계는 무엇인가요?
B To *sum up, we'll focus on *cost and expand to *two more markets.|정리하면 비용에 집중하고 시장 두 곳에 더 진출하겠습니다.
T 바로 답하기 어려운 질문에는 "Let me get back to you on that."이라고 하고 나중에 답하세요.
D 답을 모르는 질문 받기|발표가 끝나고 애나가 어려운 질문을 합니다.
a How does this compare with your *competitors?|경쟁사와 비교하면 어떤가요?
b I don't have the *exact figures with me.|정확한 수치는 지금 없습니다.
a A *rough idea is fine.|대략이면 됩니다.
b *Roughly speaking, we're growing *faster than average.|대략 말하면 평균보다 빠르게 성장하고 있습니다.
a Can you *back that up with data?|자료로 뒷받침할 수 있나요?
b *Certainly. Let me *get back to you by tomorrow.|물론입니다. 내일까지 알려 드리겠습니다.
W presentation=발표=📊;audience=청중=👥;figure=수치=🔢;quarter=분기=🗓️;growth=성장=📈;market share=시장 점유율=🥧;rise=오르다=⬆️;fall=떨어지다=⬇️;slightly=약간=🤏;sharply=급격히=📉;handout=나눠 주는 자료=📄;highlight=강조하다=🖍️;key point=핵심=🔑;roughly=대략=〰️;back up=뒷받침하다=🧱;sum up=요약하다=📝;expand=확장하다=↔️;expectation=기대, 예상=🔮
G 발표 흐름 잡기: Let me start with ~|Let me start with / Moving on to / To sum up|시작, 전환, 마무리를 알리는 말입니다. 듣는 사람이 지금 어디를 말하는지 알게 해 줍니다.
X Let me to start with the results.|Let me start with the results.
E *Moving on to the next *slide, you'll see our *plan.|다음 슬라이드로 넘어가면 계획이 나옵니다.
E Before I *continue, are there any *questions?|계속하기 전에 질문 있으신가요?
E Let me give you an *example.|예를 하나 들겠습니다.
E To *sum up, we need more *time.|정리하면 시간이 더 필요합니다.
g 덕분에, 때문에: thanks to, due to|thanks to + 좋은 원인   ·   due to / because of + 원인|뒤에 문장이 아니라 명사가 옵니다. thanks to는 대개 좋은 결과에 씁니다.
x Due to it rained, we stopped.|Due to the rain, we stopped.
e *Thanks to your help, we finished *early.|도와주신 덕분에 일찍 끝났습니다.
e The delay was due to a *software problem.|지연은 소프트웨어 문제 때문이었습니다.
e Prices rose because of the *shortage.|부족 때문에 가격이 올랐습니다.
e *Thanks to the new system, errors *dropped.|새 시스템 덕분에 오류가 줄었습니다.
# debate|3비즈니스|I See Your Point, But|회의에서 반대 의견 내기|빅터|다른 부서 팀장|제품 출시를 앞당기자는 의견이 나왔습니다.|4
A I think we should launch a *month earlier.|한 달 일찍 출시해야 한다고 봅니다.
B I see your *point, but I have some *concerns.|말씀은 이해하지만 걱정되는 점이 있습니다.
A *Such as?|예를 들면요?
B We haven't finished *testing. What if we find a *serious problem?|시험이 안 끝났습니다. 심각한 문제가 나오면 어떻게 하죠?
A Our competitor is launching in *May, though.|하지만 경쟁사가 5월에 출시합니다.
B *True. But a *recall would cost us far *more.|맞습니다. 하지만 리콜을 하면 훨씬 큰 비용이 듭니다.
A So what do you *suggest?|그럼 무엇을 제안하시나요?
B How about a *limited launch in one *city first?|먼저 한 도시에서만 제한적으로 출시하면 어떨까요?
T 반대하기 전에 상대 말을 한 번 인정하면 대화가 부드럽게 이어집니다.
D 합의점 찾기|회의를 마무리할 시간입니다.
a I could live with a *limited launch.|제한적 출시라면 받아들일 수 있습니다.
b I'm *glad to hear that. Are we all *agreed on Busan?|다행입니다. 부산으로 모두 동의하시나요?
a *Yes, as long as we review it after *two weeks.|네, 2주 뒤에 검토한다면요.
b That's *fair. Who should be in *charge?|타당합니다. 누가 맡을까요?
a *Your team knows it best.|그쪽 팀이 가장 잘 알죠.
b *All right. I'll send a *summary this afternoon.|좋습니다. 오늘 오후에 요약을 보내겠습니다.
W concern=걱정, 우려=😟;launch=출시하다=🚀;recall=리콜, 회수=↩️;limited=제한된=🚧;suggest=제안하다=💡;agreement=합의=🤝;disagree=동의하지 않다=🙅;point of view=관점=👀;evidence=근거=🔍;realistic=현실적인=📏;compromise=타협, 절충=⚖️;vote=투표하다=🗳️;majority=다수=👥;object to=반대하다=✋;consider=고려하다=🤔;risky=위험한=⚠️;in favor of=~에 찬성하는=👍;conclusion=결론=🏁
G 인정하고 반대하기: I see your point, but ~|I see your point, but   ·   That may be true, but|먼저 상대 의견을 받아 준 뒤 자기 의견을 냅니다. You are wrong.은 공격적으로 들립니다.
X I am not agree with you.|I don't agree with you.
E That may be *true, but it's too *expensive.|그럴 수도 있지만 너무 비쌉니다.
E I'm *afraid I don't *agree.|죄송하지만 동의하지 않습니다.
E I see what you *mean, but is it *realistic?|무슨 말씀인지 알겠지만 현실적일까요?
E You have a *point there.|그 말씀은 일리가 있네요.
g 만약 ~라면요?: What if ~?|What if + 주어 + 동사?|문제가 될 상황이나 새로운 제안을 꺼냅니다. 일어나기 어려운 일을 가정할 때는 과거형을 씁니다.
x What if will we fail?|What if we fail?
e What if the *supplier is late?|공급사가 늦으면 어떡하죠?
e What if we *hire *more *people?|사람을 더 뽑으면 어떨까요?
e What if nobody *comes?|아무도 안 오면요?
e What if we had *more time?|시간이 더 있다면 어떨까요?
# aitalk|3일상|Will AI Take Our Jobs?|인공지능에 대해 이야기하기|제니|대학 동창|오랜만에 만난 친구와 인공지능 이야기를 합니다.|4
A My company just started using *AI for reports.|우리 회사가 보고서에 AI를 쓰기 시작했어.
B *Really? Does it *actually save time?|정말? 실제로 시간이 절약돼?
A It does, but I'm *worried about my job.|그렇긴 한데 내 일자리가 걱정돼.
B I don't think it'll *replace you. It can't talk to *customers the way you do.|널 대신하진 못할 거야. 너처럼 고객과 이야기할 수는 없잖아.
A Not only is it *fast, but it never gets *tired.|빠를 뿐만 아니라 지치지도 않아.
B *True, but it makes *mistakes with total *confidence.|맞아, 그런데 확신에 차서 틀리기도 해.
A *Ha! Like my old *boss.|하! 예전 상사 같네.
B As far as I'm *concerned, people who use it *well will do fine.|내 생각엔 잘 쓰는 사람은 괜찮을 거야.
T As far as I'm concerned는 "내 생각으로는"이라는 뜻으로 의견을 분명히 할 때 씁니다.
D 아이들과 기술|제니가 아이 교육을 고민합니다.
a Should I let my son use AI for *homework?|아들이 숙제에 AI를 쓰게 둬야 할까?
b It *depends on how he uses it.|어떻게 쓰느냐에 달렸지.
a He just *copies the answers.|답을 그냥 베껴.
b Then he's not *learning. Why not have him *check the answers instead?|그럼 배우는 게 아니야. 대신 답을 검토하게 하면 어때?
a That's *clever. He loves finding *mistakes.|좋은 생각이네. 틀린 걸 찾는 건 아주 좋아하거든.
b *See? That's a skill no *machine can give him.|봐. 그건 기계가 줄 수 없는 능력이야.
W artificial intelligence=인공지능=🤖;replace=대신하다, 대체하다=🔄;automatic=자동의=⚙️;accurate=정확한=🎯;mistake=실수=❌;rely on=의존하다=🪝;creative=창의적인=🎨;human=인간=🧑;data=자료, 데이터=💾;privacy=사생활=🔒;benefit=이점=➕;harm=해, 피해=⚠️;advance=발전=🚀;generation=세대=👨‍👩‍👧;adapt=적응하다=🦎;skeptical=회의적인=🤨;efficient=효율적인=⚡;copy=베끼다=📋
G 뿐만 아니라: not only A but also B|not only A but also B   ·   B as well as A|두 가지를 함께 강조합니다. A와 B는 같은 모양(형용사끼리, 동사끼리)으로 맞춥니다.
X It's not only fast but also cheaply.|It's not only fast but also cheap.
E It's not only *useful but also *fun.|유용할 뿐만 아니라 재미있어요.
E He speaks *French as well as *English.|그는 영어뿐 아니라 프랑스어도 해요.
E It saves not only *money but also *time.|돈뿐만 아니라 시간도 아껴 줘요.
E She not only *sings but also *writes songs.|그녀는 노래할 뿐만 아니라 곡도 써요.
g ~에 달려 있다: It depends on ~|It depends on + 명사 / how, whether + 문장|한쪽으로 단정하지 않고 조건을 말할 때 씁니다. 시험의 의견 문제에서도 쓸모가 많습니다.
x It depends how is the weather.|It depends on how the weather is.
e It depends on the *price.|가격에 달려 있어요.
e It depends on whether he *agrees.|그가 동의하느냐에 달렸어요.
e It depends on how *much you *practice.|얼마나 연습하느냐에 달렸어요.
e Success depends on *teamwork.|성공은 팀워크에 달려 있어요.
# green|3일상|Instead of Plastic|환경 문제 이야기하기|루시|환경 동아리 회원|동네 환경 모임에서 의견을 나눕니다.|4
A What's the biggest *problem in our area?|우리 지역에서 가장 큰 문제가 뭘까요?
B I'd say it's *plastic. We use it once and *throw it away.|플라스틱이요. 한 번 쓰고 버리잖아요.
A What could we do *instead?|대신 무엇을 할 수 있을까요?
B We could use *glass containers instead of plastic *ones.|플라스틱 대신 유리 용기를 쓸 수 있어요.
A Would *people really do that?|사람들이 정말 그렇게 할까요?
B If shops gave a small *discount, more people *would.|가게에서 조금 할인해 주면 더 많이 할 거예요.
A That's *practical. Who should we *talk to?|현실적이네요. 누구와 이야기해야 할까요?
B Let's start with the *market. I know the *manager.|시장부터 시작해요. 관리자를 알아요.
T instead of 뒤에는 명사나 동사ing가 오고, 문장 끝에는 instead만 씁니다.
D 집에서 에너지 아끼기|루시가 전기 요금을 줄이는 방법을 묻습니다.
a My electricity *bill doubled this summer.|이번 여름 전기 요금이 두 배가 됐어요.
b Do you leave the air conditioner *on all night?|에어컨을 밤새 켜 두세요?
a *Yes. I can't *sleep without it.|네. 없으면 잠을 못 자요.
b Try using a *fan instead of lowering the *temperature.|온도를 낮추는 대신 선풍기를 써 보세요.
a Does that *really work?|정말 효과가 있어요?
b If I hadn't *tried it, I wouldn't *believe it either.|안 해 봤다면 저도 못 믿었을 거예요.
W environment=환경=🌍;plastic=플라스틱=🥤;throw away=버리다=🗑️;recycle=재활용하다=♻️;reduce=줄이다=📉;reuse=다시 쓰다=🔁;pollution=오염=🏭;climate=기후=🌡️;energy=에너지=⚡;electricity=전기=🔌;solar power=태양광 에너지=☀️;protect=보호하다=🛡️;wildlife=야생 동물=🦌;plant a tree=나무를 심다=🌳;practical=현실적인=🧰;habit=습관=🔁;government=정부=🏛️;solution=해결책=💡
G 대신에: instead of ~|instead of + 명사 / -ing   ·   문장 + instead.|무엇을 대신하는지 밝힐 때는 instead of, 앞에서 이미 말했으면 끝에 instead만 붙입니다.
X I walked instead of drive.|I walked instead of driving.
E Let's take the *stairs instead of the *elevator.|엘리베이터 대신 계단으로 가요.
E I drank *tea instead of *coffee.|커피 대신 차를 마셨어요.
E He *complained instead of *helping.|그는 돕는 대신 불평했어요.
E There was no bus, so we *walked instead.|버스가 없어서 대신 걸었어요.
g 만약 ~한다면 ~할 텐데: If + 과거, would|If + 주어 + 과거형, 주어 + would + 동사원형|지금 사실이 아니거나 일어나기 어려운 일을 상상합니다. 모양은 과거지만 뜻은 현재입니다.
x If I would have time, I would help.|If I had time, I would help.
e If I had a *garden, I'd grow *tomatoes.|정원이 있다면 토마토를 기를 텐데.
e If buses were *free, more people would *use them.|버스가 무료라면 더 많은 사람이 탈 텐데.
e What would you do if you had a *million dollars?|백만 달러가 있다면 뭘 하겠어요?
e If I were *taller, I'd play *basketball.|키가 더 크면 농구를 할 텐데.
# culture|3여행·음식|That's Considered Rude|문화 차이 설명하기|마르코|한국에 처음 온 동료|외국인 동료와 저녁을 먹으며 예절을 알려 줍니다.|4
A Should I pour my *own drink?|제 잔은 제가 따르면 되나요?
B *Usually, someone else pours it *for you.|보통은 다른 사람이 따라 줘요.
A *Interesting! In Italy, we just *help ourselves.|흥미롭네요! 이탈리아에서는 그냥 알아서 마셔요.
B Here, it's considered *polite to use *both hands.|여기서는 두 손을 쓰는 게 예의로 여겨져요.
A What about leaving a *tip?|팁은요?
B You don't *need to. Tipping isn't *expected here.|안 줘도 돼요. 여기서는 팁을 기대하지 않아요.
A *Whereas in the US, it's almost *required.|반면 미국에서는 거의 필수죠.
B *Exactly. I once *forgot, and it was so *awkward.|맞아요. 한 번 잊었는데 정말 어색했어요.
T It's considered ~는 "~로 여겨진다"로, 나라마다 다른 예절을 설명할 때 좋습니다.
D 인사 예절 비교하기|마르코가 인사하는 방법을 묻습니다.
a Is it OK to *hug people here?|여기서는 포옹해도 되나요?
b *Close friends might, but a small *bow is safer.|친한 친구는 그럴 수 있지만 가볍게 고개를 숙이는 게 안전해요.
a In Italy, we *kiss on both cheeks.|이탈리아에서는 양 볼에 입을 맞춰요.
b I'm *used to that now, but it *surprised me at first.|지금은 익숙하지만 처음에는 놀랐어요.
a What surprises *visitors the most in Korea?|한국에서 방문객이 가장 놀라는 것은 뭔가요?
b *Probably that people ask your *age right away.|아마 바로 나이를 묻는 것일 거예요.
W culture=문화=🎎;custom=관습=🏮;manners=예절=🎩;polite=예의 바른=🙇;rude=무례한=😠;bow=고개 숙여 인사하다=🙇;pour=따르다=🫗;elder=어른, 연장자=👴;respect=존중, 존경=🙏;tradition=전통=🏯;foreigner=외국인=🌏;awkward=어색한=😬;offend=불쾌하게 하다=😤;gesture=몸짓=🤌;greet=인사하다=👋;similar=비슷한=👯;common=흔한=🔁;curious=궁금한=🧐
G ~로 여겨진다: It's considered ~|It's considered + 형용사 + to ~   ·   People are expected to ~|사회에서 보통 그렇게 본다는 뜻입니다. 개인 의견이 아니라 관습을 설명할 때 씁니다.
X It considers rude to be late.|It's considered rude to be late.
E It's considered *rude to *shout here.|여기서 소리치는 것은 무례하게 여겨져요.
E *Guests are expected to take off their *shoes.|손님은 신발을 벗어야 해요.
E It's considered *lucky in my country.|우리나라에서는 행운으로 여겨져요.
E You're supposed to *wait until everyone is *served.|모두에게 음식이 나올 때까지 기다려야 해요.
g 반면에, 익숙한: whereas, be used to|A, whereas B   ·   be used to + 명사 / -ing|whereas는 두 가지를 나란히 대조합니다. be used to는 "~에 익숙하다"이고 used to(예전에 ~했다)와 다릅니다.
x I'm used to eat spicy food.|I'm used to eating spicy food.
e She's *quiet, whereas her sister is *loud.|그녀는 조용한 반면 언니는 시끄러워요.
e I'm used to getting up *early.|일찍 일어나는 데 익숙해요.
e Are you used to the *weather yet?|이제 날씨에 익숙해졌어요?
e *Koreans use metal chopsticks, whereas the *Japanese use wooden ones.|한국인은 쇠젓가락을 쓰는 반면 일본인은 나무젓가락을 써요.
# border|2여행·음식|I'm Here on Vacation|입국 심사 받기|심사관|공항 입국 심사관|비행기에서 내려 입국 심사대 앞에 섰습니다.|2
A Good *morning. May I see your *passport?|안녕하세요. 여권 좀 보여 주시겠어요?
B *Sure. Here you *are.|네, 여기 있습니다.
A What's the *purpose of your visit?|방문 목적이 무엇입니까?
B I'm here on *vacation.|휴가로 왔습니다.
A How *long will you be staying?|얼마나 머무르실 예정입니까?
B For *ten days. I leave on the *twentieth.|열흘이요. 20일에 떠납니다.
A Where will you be *staying?|어디에 묵으실 겁니까?
B At the *Park Hotel, near the *station.|역 근처 파크 호텔이요.
T 짧고 정확하게 답하면 됩니다. 못 알아들었으면 "Sorry, could you say that again?"이라고 다시 묻습니다.
D 세관에서 답하기|짐을 찾은 뒤 세관 직원이 가방에 대해 묻습니다.
a Do you have anything to *declare?|신고할 물건이 있습니까?
b *No, just *clothes and some *gifts.|아니요, 옷이랑 선물 조금뿐이에요.
a Are you carrying any *food?|음식을 가지고 계십니까?
b *Yes, I have some dried *seaweed.|네, 말린 김이 조금 있어요.
a Could you *open your bag, please?|가방을 열어 주시겠어요?
b *Of course. It's in the *side pocket.|그럼요. 옆 주머니에 있어요.
a That's *fine. Enjoy your *stay.|괜찮습니다. 즐겁게 지내세요.
W immigration=입국 심사=🛂;passport=여권=📘;visa=비자=📄;purpose=목적=🎯;vacation=휴가=🏖️;business trip=출장=💼;declare=신고하다=📝;customs=세관=🛃;officer=심사관, 담당 직원=👮;fingerprint=지문=👆;return ticket=돌아가는 표=🎫;baggage claim=짐 찾는 곳=🧳;arrival card=입국 신고서=📋;relative=친척=👪;stay=머무르다=🏨;foreigner=외국인=🌍
G 온 이유 말하기: I'm here on ~, to ~|I'm here on + vacation / business   ·   I'm here to + 동사원형|휴가나 출장이면 on, 하려는 일을 말할 때는 to를 씁니다. 관광은 for sightseeing이라고 합니다.
X I'm here for visit my friend.|I'm here to visit my friend.
E I'm here on *business.|출장으로 왔습니다.
E I'm here to visit my *sister.|언니를 만나러 왔습니다.
E I'm here for *sightseeing.|관광하러 왔습니다.
E She's here to *study English.|그녀는 영어를 공부하러 왔어요.
g 머무는 예정 말하기: I'll be staying|I'll be staying + for 기간 / at 장소 / with 사람|이미 정해진 일정을 부드럽게 말할 때 will be -ing를 씁니다. 기간 앞에는 for가 옵니다.
x I'll be staying during ten days.|I'll be staying for ten days.
e I'll be staying for *two weeks.|2주 동안 머무를 거예요.
e I'll be staying at a *hotel downtown.|시내 호텔에 묵을 거예요.
e I'll be staying with a *friend.|친구 집에 묵을 거예요.
e How long will you be *staying?|얼마나 머무르실 건가요?
# sim|2쇼핑|I Need a SIM Card|휴대전화 유심 개통하기|직원|통신사 매장 직원|여행지에 도착해 휴대전화를 쓰려고 합니다.|2
A *Hi there. What can I *do for you?|안녕하세요. 무엇을 도와드릴까요?
B I need a *SIM card for my *phone.|휴대전화에 넣을 유심이 필요해요.
A How *long are you staying?|얼마나 계세요?
B *Two weeks. I need a lot of *data.|2주요. 데이터가 많이 필요해요.
A This plan comes with *twenty gigabytes.|이 요금제는 20기가바이트가 들어 있어요.
B Does it include *calls, too?|통화도 포함돼요?
A *Yes, local calls are *free.|네, 국내 통화는 무료예요.
B *Great. I'll *take it.|좋아요. 그걸로 할게요.
T 요금제는 plan이라고 합니다. "20기가바이트가 들어 있다"는 comes with로 말합니다.
D 인터넷이 안 될 때|유심을 넣었는데 인터넷이 되지 않아 다시 왔습니다.
b *Excuse me. My *data isn't working.|실례합니다. 데이터가 안 돼요.
a Let me *see. Did you *restart your phone?|한번 볼게요. 전화기를 껐다 켜 보셨어요?
b *Yes, twice. There's still no *signal.|네, 두 번이요. 아직도 신호가 없어요.
a *Ah, you need to turn on *roaming here.|아, 여기서 로밍을 켜셔야 해요.
b Oh, *now it works! What happens if I run *out of data?|오, 이제 돼요! 데이터를 다 쓰면 어떻게 돼요?
a You can *add more in the *app.|앱에서 더 충전하시면 돼요.
W SIM card=유심 카드=📶;plan=요금제, 계획=📋;data=데이터=📊;signal=신호=📡;roaming=로밍=🌐;prepaid=선불의=💵;contract=계약=✍️;local call=국내 통화=📞;text message=문자 메시지=💬;activate=개통하다, 켜다=✅;restart=다시 켜다=🔄;unlock=잠금을 풀다=🔓;include=포함하다=🧺;unlimited=무제한의=♾️;settings=설정=⚙️;top up=충전하다=🔋
G 무엇이 들어 있나요: come with ~|상품 + comes with + 딸려 오는 것|물건이나 요금제에 함께 들어 있는 것을 말합니다. 주어가 하나이면 comes로 바뀝니다.
X This plan is come with free calls.|This plan comes with free calls.
E This plan comes with free *texts.|이 요금제에는 무료 문자가 들어 있어요.
E Does it come with a *charger?|충전기도 같이 줘요?
E The *room comes with *breakfast.|그 방은 아침 식사가 포함돼 있어요.
E It doesn't come with *batteries.|건전지는 들어 있지 않아요.
g 다 떨어졌어요: run out of ~|run out of + 떨어진 것|쓰던 것이 다 없어졌을 때 씁니다. 지금 거의 없어지는 중이면 I'm running out of라고 합니다.
x I ran out data.|I ran out of data.
e I ran out of *data.|데이터를 다 썼어요.
e We're running out of *time.|시간이 얼마 안 남았어요.
e My *phone ran out of *battery.|전화기 배터리가 다 됐어요.
e Don't run out of *water.|물이 떨어지지 않게 하세요.
# emergency|2일상|Please Send an Ambulance|응급 상황 신고하기|상황실|응급 전화 상담원|길에서 쓰러진 사람을 보고 응급 전화를 걸었습니다.|2
A *Emergency services. What's your *location?|응급 센터입니다. 위치가 어디십니까?
B I'm at *Green Park, by the main *gate.|그린 공원 정문 옆이에요.
A What *happened?|무슨 일입니까?
B A man has *fallen. He isn't *moving.|남자분이 쓰러졌어요. 움직이지 않아요.
A Is he *breathing?|숨을 쉬고 있습니까?
B *Yes, but he's *bleeding.|네, 그런데 피를 흘리고 있어요.
A An *ambulance is on the way. Stay on the *line.|구급차가 가고 있습니다. 전화를 끊지 마세요.
B *OK. Please *hurry.|네. 빨리 와 주세요.
T 위치를 가장 먼저 말합니다. 미국은 911, 영국은 999, 유럽 연합은 112로 겁니다. 여행 전에 그 나라 번호를 확인하세요.
D 도둑맞은 일 신고하기|경찰서에 가서 가방을 도둑맞았다고 말합니다.
b I'd like to *report a *theft.|도난 신고를 하고 싶어요.
a What was *stolen?|무엇을 도둑맞았습니까?
b My *bag was stolen on the *subway.|지하철에서 가방을 도둑맞았어요.
a Did you *see the person?|그 사람을 보셨습니까?
b *No. I need a police *report for my *insurance.|아니요. 보험 때문에 경찰 신고서가 필요해요.
a *Certainly. Please fill out this *form.|알겠습니다. 이 양식을 써 주세요.
W emergency=응급 상황=🚨;ambulance=구급차=🚑;police=경찰=🚓;fire=불, 화재=🔥;accident=사고=💥;location=위치=📍;bleed=피가 나다=🩸;unconscious=의식이 없는=😵;hurt=다친, 아프다=🤕;rescue=구조하다=🛟;steal=훔치다=🦹;thief=도둑=🦹;report=신고하다, 보고서=📝;hurry=서두르다=🏃;calm=침착한=😌;first aid=응급 처치=⛑️
G 방금 일어난 일: has fallen, has happened|사람 / 일 + has + 과거분사|방금 일어나서 지금도 영향이 있는 일은 has + 과거분사로 말합니다. 신고할 때 자주 씁니다.
X There have been an accident.|There has been an accident.
E There has been an *accident.|사고가 났어요.
E Someone has *fallen on the *stairs.|누가 계단에서 넘어졌어요.
E My *friend has *fainted.|친구가 기절했어요.
E A *fire has *started in the kitchen.|부엌에 불이 났어요.
g 당했어요: was stolen, was hit|당한 것 + was / were + 과거분사|누가 했는지 모르거나 중요하지 않을 때 씁니다. 도둑맞은 물건이 주어가 됩니다.
x I was stolen my bag.|My bag was stolen.
e My *wallet was *stolen.|지갑을 도둑맞았어요.
e He was *hit by a *bike.|그는 자전거에 치였어요.
e The *window was *broken.|창문이 깨져 있었어요.
e *Nobody was *hurt.|다친 사람은 없어요.
# gym|2취미|I'd Like to Sign Up|헬스장 등록하기|트레이너|동네 헬스장 트레이너|운동을 시작하려고 헬스장에 왔습니다.|3
A *Welcome! Have you been to a *gym before?|어서 오세요! 헬스장에 다녀 보신 적 있으세요?
B *Not really. I'd like to sign *up, but I'm a *beginner.|별로요. 등록하고 싶은데 초보예요.
A No *problem. How *often do you want to come?|괜찮아요. 얼마나 자주 오고 싶으세요?
B About *three times a *week, after work.|일주일에 세 번쯤, 퇴근하고요.
A Then the *monthly membership is *best.|그럼 월 회원권이 가장 좋아요.
B Is there a *joining fee?|가입비가 있나요?
A *Not this month. And the first *lesson is free.|이번 달은 없어요. 첫 수업도 무료예요.
B *Perfect. Can I start *today?|잘됐네요. 오늘 시작해도 되나요?
T "일주일에 세 번"은 three times a week입니다. a가 "~마다"라는 뜻을 합니다.
D 기구 쓰는 법 묻기|처음 보는 운동 기구 앞에서 트레이너를 불렀습니다.
b Could you show me *how to use this *machine?|이 기구 쓰는 법 좀 보여 주시겠어요?
a *Sure. Sit *down and keep your back *straight.|그럼요. 앉아서 허리를 곧게 펴세요.
b Like *this? It feels a bit *heavy.|이렇게요? 조금 무거운 것 같아요.
a Let's *lower the weight. *Breathe out as you push.|무게를 줄이죠. 밀면서 숨을 내쉬세요.
b *Much better. How many should I *do?|훨씬 낫네요. 몇 번 해야 해요?
a *Three sets of *ten. Don't forget to *stretch after.|열 번씩 세 세트요. 끝나고 스트레칭하는 것 잊지 마세요.
W membership=회원권=💳;beginner=초보자=🔰;trainer=트레이너=🧑‍🏫;locker=사물함=🔐;treadmill=러닝머신=🏃;weight=무게, 체중=🏋️;muscle=근육=💪;stretch=스트레칭하다=🧘;warm up=준비 운동을 하다=🔥;push-up=팔 굽혀 펴기=🤸;sweat=땀, 땀 흘리다=💦;towel=수건=🧻;joining fee=가입비=💵;set=세트, 묶음=🔢;straight=곧은, 똑바로=📏;sore=근육이 아픈=😣
G 하려고 해요, 잊지 마세요: try to, forget to|try to / forget to / decide to + 동사원형|노력, 결심, 깜빡한 일을 말하는 동사 뒤에는 to + 동사를 씁니다. 안 하려고 할 때는 try not to입니다.
X Don't forget stretch after.|Don't forget to stretch after.
E I try to *walk every *day.|매일 걸으려고 해요.
E Don't forget to drink *water.|물 마시는 것 잊지 마세요.
E I *decided to *start today.|오늘 시작하기로 했어요.
E I'm trying not to eat *late at night.|밤늦게 안 먹으려고 하고 있어요.
g 하는 법 묻기: how to ~|show me / know / learn + how to + 동사원형|방법을 묻거나 배울 때 씁니다. how to 뒤에는 동사를 그대로 둡니다.
x Show me how use this.|Show me how to use this.
e Do you know how to *use it?|이거 쓰는 법 아세요?
e I'm learning how to *swim.|수영하는 법을 배우고 있어요.
e Can you show me how to *stretch?|스트레칭하는 법을 보여 주실래요?
e I don't know how to *cancel.|취소하는 법을 모르겠어요.
# school|3일상|How Is She Doing in Class?|아이 학교 상담하기|선생님|아이의 담임 선생님|외국 학교에 다니는 딸의 학부모 상담 날입니다.|4
A *Thank you for coming. Please, have a *seat.|와 주셔서 감사합니다. 앉으세요.
B Thank you for your *time. How is she *doing in class?|시간 내 주셔서 감사합니다. 수업 시간에 어떻게 지내나요?
A She's *bright, and she gets *along with everyone.|똑똑하고 모두와 잘 지내요.
B I'm *glad to hear that. Is she having *trouble with anything?|다행이네요. 힘들어하는 것은 없나요?
A She seems *nervous about speaking in front of the *class.|반 친구들 앞에서 말하는 것을 긴장하는 것 같아요.
B I *see. Is there anything we can do at *home?|그렇군요. 집에서 할 수 있는 일이 있을까요?
A *Yes. Let her read *aloud for ten minutes a day.|네. 하루 10분씩 소리 내어 읽게 해 주세요.
B We'll *start tonight. Thank you for the *advice.|오늘 밤부터 해 볼게요. 조언 감사합니다.
T 걱정을 말할 때 seem을 쓰면 단정하지 않아 부드럽습니다. "She is nervous"보다 "She seems nervous"가 조심스러운 말입니다.
D 결석 알리기|아이가 아파서 학교에 전화했습니다.
b *Hello, this is *Mina's mother. She won't be in school *today.|안녕하세요, 미나 엄마예요. 미나가 오늘 학교에 못 가요.
a I'm *sorry to hear that. Is she *ill?|안타깝네요. 아픈가요?
b *Yes, she has a *fever. She might be out *tomorrow as well.|네, 열이 나요. 내일도 못 갈 수 있어요.
a *Understood. Do you need her *homework?|알겠습니다. 숙제가 필요하세요?
b *Please. I don't want her to fall *behind.|부탁드려요. 뒤처지지 않았으면 해서요.
a I'll *email it this afternoon. I hope she feels *better soon.|오늘 오후에 이메일로 보낼게요. 빨리 낫기를 바랍니다.
W grade=성적, 학년=💯;behavior=행동, 태도=🙋;classmate=반 친구=👫;attendance=출석=✅;absent=결석한=🛏️;report card=성적표=📄;strength=강점=💪;weakness=약점=🩹;shy=수줍은=🙈;encourage=격려하다=📣;improve=나아지다=📈;concentrate=집중하다=🧠;field trip=현장 학습=🚌;permission slip=동의서=📝;bully=괴롭히다=😠;fall behind=뒤처지다=🐢
G 하게 해 주다, 돕다: let, help|let + 사람 + 동사원형   ·   help + 사람 + 동사원형|let은 하게 해 주는 것, help는 도와주는 것입니다. 사람 뒤에 오는 동사에는 to나 -s를 붙이지 않습니다.
X Let her to read aloud.|Let her read aloud.
E Let him *try it by *himself.|그 애가 혼자 해 보게 두세요.
E I help my son *do his *homework.|아들이 숙제하는 것을 도와줘요.
E We don't let her use her *phone at *dinner.|저녁 먹을 때는 휴대전화를 못 쓰게 해요.
E Reading *helps children *learn new words.|읽기는 아이들이 새 단어를 배우는 데 도움이 돼요.
g 어려워하고 있어요: have trouble -ing|have trouble + -ing   ·   have trouble with + 명사|하기 힘든 일을 말할 때 씁니다. 동사는 -ing로, 과목이나 물건은 with로 잇습니다.
x He has trouble to make friends.|He has trouble making friends.
e He has trouble making *friends.|그 애는 친구 사귀는 것을 힘들어해요.
e I'm having trouble *sleeping.|잠을 잘 못 자고 있어요.
e She has trouble with *math.|그 애는 수학을 어려워해요.
e Did you have trouble *finding us?|찾아오시기 힘들었나요?
# noise|3일상|Would You Mind Turning It Down?|이웃과 소음 문제 풀기|이웃|윗집에 사는 이웃|밤마다 들리는 음악 소리 때문에 윗집 문을 두드렸습니다.|4
A *Hi. Can I *help you?|안녕하세요. 무슨 일이세요?
B *Hi, I live *downstairs. I'm sorry to *bother you.|안녕하세요, 아래층에 살아요. 귀찮게 해서 죄송해요.
A *Not at all. Is something *wrong?|아니에요. 무슨 문제가 있나요?
B I can hear your *music in my *bedroom at night.|밤에 제 침실까지 음악 소리가 들려요.
A Oh, I'm *so sorry. I had no *idea.|아, 정말 죄송해요. 전혀 몰랐어요.
B Would you mind turning it *down after *ten?|10시 이후에는 소리를 줄여 주시겠어요?
A *Of course not. I'll use *headphones from now on.|그럼요. 이제부터 헤드폰을 쓸게요.
B I really *appreciate it. Have a good *night.|정말 고맙습니다. 안녕히 주무세요.
T Would you mind는 "꺼리시나요?"라는 뜻이라서, 들어줄 때는 "No, not at all." 또는 "Of course not."이라고 답합니다.
D 내가 사과하는 쪽일 때|이웃이 우리 집 아이 소리 때문에 찾아왔습니다.
a I *hate to complain, but it's been quite *loud upstairs.|불평하고 싶지 않지만 위층이 꽤 시끄러웠어요.
b I'm really *sorry. My kids were *running around.|정말 죄송해요. 아이들이 뛰어다녔어요.
a I *understand. It's just that I work *nights.|이해해요. 다만 제가 밤에 일을 해서요.
b I didn't *realize. We'll put down a thick *rug.|몰랐어요. 두꺼운 깔개를 깔게요.
a That would be *great. Thanks for being so *understanding.|그러면 좋겠네요. 이해해 주셔서 고마워요.
b Please let me *know if it happens *again.|또 그러면 꼭 알려 주세요.
W neighbor=이웃=🏘️;upstairs=위층에=⬆️;downstairs=아래층에=⬇️;loud=시끄러운=🔊;complain=불평하다=😤;bother=귀찮게 하다=🙄;thin wall=얇은 벽=🧱;turn down=줄이다, 거절하다=🔉;headphones=헤드폰=🎧;apologize=사과하다=🙇;rug=깔개=🟫;landlord=집주인=🧑‍💼;quiet hours=조용히 해야 하는 시간=🌙;renovation=집수리=🔨;considerate=배려하는=🤝;bark=짖다=🐕
G 미안하다고 말하기: sorry to, for, about|sorry to + 동사   ·   sorry for + -ing   ·   sorry about + 명사|지금 하려는 일은 to, 이미 한 일은 for + -ing, 문제가 된 일은 about으로 잇습니다.
X I'm sorry for make noise.|I'm sorry for making noise.
E I'm sorry to *bother you.|귀찮게 해서 죄송해요.
E I'm sorry for calling so *late.|너무 늦게 전화해서 죄송해요.
E *Sorry about the *noise last night.|어젯밤 시끄러웠던 것 죄송해요.
E I'm sorry to hear *that.|그 말을 들으니 안타깝네요.
g 소리가 들려요: hear + 사람 + -ing|can hear / see + 누구 + -ing|지금 하고 있는 일이 들리거나 보일 때 씁니다. 사람 뒤에 -ing를 그대로 붙입니다.
x I can hear them to talk.|I can hear them talking.
e I can hear them *talking all *night.|그 사람들이 밤새 이야기하는 소리가 들려요.
e I heard your *dog *barking.|그 집 개가 짖는 소리를 들었어요.
e I saw someone *knocking on your *door.|누가 그 집 문을 두드리는 걸 봤어요.
e Can you hear the *baby *crying?|아기 우는 소리 들려요?
! toa|0|t|끊어 읽기와 억양|1|준비 시간에는 쉼표와 마침표마다 끊을 자리를 눈으로 정하세요. 빨리 읽는 것보다 또렷하게 끝까지 읽는 편이 낫습니다.
W welcome to=~에 오신 것을 환영합니다=👋;attention=주목, 안내 말씀=📢;customer=손님, 고객=🧑;available=이용할 수 있는=✅;located=위치한=📍;special=특별한=⭐;opening hours=영업시간=🕘;during=~ 동안=⏳;throughout=~ 내내=🔁;enjoy=즐기다=😊
G 쉼표와 마침표에서 끊기|말 덩어리 / 말 덩어리 / 마침표에서 내리기|쉼표에서는 짧게, 마침표에서는 길게 쉽니다. 문장 끝은 소리를 내리고, 뜻이 이어지는 말은 한 번에 읽습니다.
X Welcome to / our store we are / open daily.|Welcome to our store. / We are open daily.
E *Welcome to the *city *museum.|시립 박물관에 오신 것을 환영합니다.
E Our *store / is *open / until *nine *tonight.|저희 매장은 오늘 밤 9시까지 엽니다.
E *Attention, / *passengers. / The *train is *late.|승객 여러분께 알립니다. 열차가 늦어지고 있습니다.
E If you *need *help, / please *ask our *staff.|도움이 필요하시면 직원에게 말씀하세요.
g 중요한 말에 힘주기|이름, 숫자, 동사, 형용사는 세게   ·   a, the, of, to는 약하게|모든 단어를 똑같이 읽으면 기계처럼 들립니다. 뜻을 전하는 단어만 길고 세게 읽습니다.
x *The store *is *on *the corner.|The *store is on the *corner.
e We have *fresh *bread / every *morning.|매일 아침 신선한 빵이 있습니다.
e The *sale / ends on *Sunday.|할인은 일요일에 끝납니다.
e *Call us / for *more *information.|자세한 내용은 전화 주세요.
e *Tickets / are *ten *dollars each.|표는 한 장에 10달러입니다.
! tob|0|t|사진 묘사의 첫 문장|2|장소, 가장 눈에 띄는 사람, 그 사람의 행동과 옷 순서로 말하세요. 순서를 정해 두면 준비 시간이 남습니다.
W picture=사진=🖼️;indoors=실내에서=🏠;outdoors=실외에서=🌳;in the middle=가운데에=⏺️;on the left=왼쪽에=⬅️;on the right=오른쪽에=➡️;hold=들고 있다=🤲;wear=입고 있다=👕;stand=서 있다=🧍;striped shirt=줄무늬 셔츠=👕
G 장소부터 말하기|This picture was taken in / at ~   ·   This is a picture of ~|첫 문장은 늘 같은 틀로 시작하세요. 장소를 모르면 indoors나 outdoors로 말해도 됩니다.
X This picture is taken park.|This picture was taken in a park.
E This *picture / was *taken in a *kitchen.|이 사진은 부엌에서 찍었습니다.
E This *picture / was *taken *outdoors.|이 사진은 실외에서 찍었습니다.
E This is a *picture / of a *busy *street.|이것은 붐비는 거리 사진입니다.
E I can *see / *three *people in the picture.|사진에 세 사람이 보입니다.
g 사람의 행동과 옷: is -ing|A man / woman is + -ing   ·   He / She is wearing ~|사진 속 행동은 현재진행형으로 말합니다. 옷은 wearing을 쓰고, 한 사람에 두 문장이면 충분합니다.
x The woman hold a cup.|The woman is holding a cup.
e A *man / is *talking on the *phone.|한 남자가 전화를 하고 있습니다.
e She's *wearing / a *red *jacket.|그녀는 빨간 재킷을 입고 있습니다.
e *Two *people / are *sitting at a *table.|두 사람이 탁자에 앉아 있습니다.
e On the *right, / a *boy is *eating *ice *cream.|오른쪽에서 남자아이가 아이스크림을 먹고 있습니다.
! toc|0|t|15초 질문에 바로 답하기|3|준비 시간이 짧으므로 질문의 말을 그대로 되받아 첫 문장을 만드세요. 그다음 짧은 정보를 하나만 더합니다.
W usually=보통=🔁;how often=얼마나 자주=❓;once a week=일주일에 한 번=1️⃣;twice a month=한 달에 두 번=2️⃣;favorite=가장 좋아하는=❤️;near my house=집 근처에서=🏠;by myself=혼자서=🧍;with my family=가족과 함께=👨‍👩‍👧;the last time=마지막으로 ~한 때=⏮️;for about an hour=한 시간쯤=⏱️
G 질문을 되받아 답하기|Where do you ~? → I ~ at / in ~|질문의 동사를 그대로 가져와 you를 I로 바꿉니다. 새 문장을 짓는 시간을 아낄 수 있습니다.
X (When did you last go shopping?) I go shopping yesterday.|I last went shopping yesterday.
E I *usually *eat *lunch / with my *coworkers.|보통 동료들과 점심을 먹어요.
E I *last went to a *café / *two *days ago.|마지막으로 카페에 간 건 이틀 전이에요.
E I *go to the *gym / *twice a *week.|일주일에 두 번 체육관에 가요.
E My *favorite *place / is the *park near my *house.|가장 좋아하는 곳은 집 근처 공원이에요.
g 한 가지 더 붙이기: because, and, so|답 + because / and / so + 짧은 문장|답만 하고 멈추면 시간이 남습니다. 이유나 덧붙일 말을 한 문장만 이어 주세요.
x I like tea. Because taste.|I like tea because it tastes good.
e I *go there *often / because it's *quiet.|조용해서 자주 가요.
e I take the *bus, / and it *takes *twenty *minutes.|버스를 타고 20분 걸려요.
e I *work *late, / so I *shop *online.|늦게까지 일해서 온라인으로 사요.
e I *like *fall / because the *weather is *cool.|날씨가 시원해서 가을을 좋아해요.
! tod|0|t|표에서 시간과 장소 찾기|4|표를 읽는 시간에는 제목, 날짜, 장소를 먼저 보고 취소되거나 바뀐 항목에 표시해 두세요.
W schedule=일정표=🗓️;session=순서, 시간=🕐;speaker=연사=🎤;registration=등록=📝;held=열리는=🏛️;begin=시작하다=▶️;cost=비용이 들다=💵;lunch break=점심시간=🍱;canceled=취소된=❌;location=장소=📍
G 시간, 장소, 비용 말하기|It starts at ~   ·   It will be held in / at ~   ·   It costs ~|표에는 단어만 있으므로 완전한 문장으로 바꿔 말해야 합니다. 시각은 at, 날짜는 on, 방은 in을 씁니다.
X The meeting will held on room 3.|The meeting will be held in Room 3.
E The *workshop *starts / at *nine *thirty.|워크숍은 9시 30분에 시작합니다.
E It will be *held / in the *main *hall.|본관 홀에서 열립니다.
E It *costs / *forty *dollars per *person.|한 사람에 40달러입니다.
E The *event is / on *Friday, *May *tenth.|행사는 5월 10일 금요일입니다.
g 누가 무엇을 하는지: led by, given by|There is ~ at + 시각   ·   ~ will be led by + 사람|표의 한 줄을 시각, 내용, 사람 순서로 읽어 줍니다. there is로 시작하면 쉽습니다.
x At 10 is a speech Mr. Lee.|At ten, there is a speech by Mr. Lee.
e At *ten, / there's a *talk by *Dr. *Kim.|10시에 김 박사의 강연이 있습니다.
e The *class / will be *led by *Anna *Lopez.|수업은 애나 로페즈가 진행합니다.
e After *lunch, / there's a *group *discussion.|점심 뒤에 그룹 토론이 있습니다.
e The *last *session / *ends at *five.|마지막 순서는 5시에 끝납니다.
! toe|1|t|광고와 안내 방송 읽기|1|세 가지를 나열하는 문장이 거의 늘 나옵니다. 앞의 두 개는 올리고 마지막 하나는 내려 읽으세요.
W advertisement=광고=📺;selection=고를 수 있는 종류=🛍️;discount=할인=🏷️;up to=최대 ~까지=⬆️;limited time=한정된 기간=⏰;refreshments=다과=🍪;proceed to=~로 이동하다=🚶;passenger=승객=🧳;announcement=안내 방송=📢;visit our website=웹사이트를 방문하다=💻
G 나열할 때의 억양: A, B, and C|A (올림) / B (올림) / and C (내림)|쉼표로 이어진 말은 올려서 더 있다는 느낌을 주고, and 뒤의 마지막 말은 내려서 끝났음을 알립니다.
X We sell / books and / magazines and toys.|We sell *books, / *magazines, / and *toys.
E We *offer *coffee, / *tea, / and *fresh *juice.|커피, 차, 신선한 주스를 제공합니다.
E Our *rooms are *clean, / *quiet, / and *comfortable.|객실은 깨끗하고 조용하며 편안합니다.
E Please *bring a *pen, / a *notebook, / and your *ID.|펜, 공책, 신분증을 가져오세요.
E You can *swim, / *hike, / or *simply *relax.|수영하거나 등산하거나 그냥 쉬어도 됩니다.
g 긴 주어와 조건문 끊기|If / When / For + 말 덩어리 / 본문|If, When, For로 시작하는 말 뒤에서 한 번 쉬고 본문을 읽습니다. 숫자와 이름은 천천히 또박또박 읽습니다.
x For more / information please / call us today.|For more information, / please call us today.
e For a *limited *time *only, / *everything is *half *price.|한정 기간 모든 제품이 반값입니다.
e If you're *looking for a *gift, / *visit our *second *floor.|선물을 찾으신다면 2층을 방문하세요.
e When the *doors *open, / please *watch your *step.|문이 열리면 발밑을 조심하세요.
e *Passengers on *Flight *two-*oh-*six / should *proceed to *Gate *twelve.|206편 승객께서는 12번 탑승구로 이동해 주세요.
! tof|1|t|배경과 분위기까지 묘사하기|2|사람을 다 말했으면 배경의 물건 두 가지와 전체 느낌 한 문장으로 마무리하세요. 침묵보다 짧은 문장이 낫습니다.
W in the background=배경에=🏞️;in the foreground=앞쪽에=🔎;next to each other=나란히=👫;be surrounded by=~에 둘러싸여 있다=⭕;be parked=주차되어 있다=🚗;be displayed=진열되어 있다=🏪;reach for=~로 손을 뻗다=🫴;lean against=~에 기대다=🧱;crowded=붐비는=👥;peaceful=평화로운=🕊️
G 배경 말하기: there is, can be seen|In the background, there is / are ~   ·   ~ can be seen|배경에는 움직이지 않는 물건이 많아 there is나 수동태가 편합니다. 여러 개면 are를 씁니다.
X In the background, there is some trees.|In the background, there are some trees.
E In the *background, / there are *tall *buildings.|배경에 높은 건물들이 있습니다.
E *Several *cars / are *parked along the *street.|차 여러 대가 길을 따라 주차되어 있습니다.
E *Fruit and *vegetables / are *displayed on the *table.|과일과 채소가 탁자 위에 진열되어 있습니다.
E *Mountains can be *seen / in the *distance.|멀리 산이 보입니다.
g 짐작과 느낌: seems, looks like|It looks like ~   ·   They seem to be ~   ·   Overall, ~|보이는 것에서 짐작한 내용을 덧붙이면 답이 길어집니다. 단정하지 말고 seem이나 look like로 말합니다.
x They look like happy.|They look happy.
e It *looks like / they're *having a *meeting.|회의를 하는 것처럼 보입니다.
e The *man *seems / to be in a *hurry.|남자는 서두르는 것 같습니다.
e They're *probably / *waiting for a *bus.|아마 버스를 기다리는 것 같습니다.
e *Overall, / the *atmosphere *looks *relaxed.|전체적으로 분위기가 편안해 보입니다.
! tog|1|t|30초 답변 채우기|3|세 번째 질문은 답, 이유, 예, 마무리의 네 문장 틀로 말하세요. 30초면 다섯 문장 안팎입니다.
W prefer=더 좋아하다=👍;reason=이유=💡;first of all=무엇보다 먼저=1️⃣;for example=예를 들면=📌;save money=돈을 아끼다=💰;save time=시간을 아끼다=⏳;convenient=편리한=👌;reliable=믿을 만한=🤝;that's why=그래서 ~이다=➡️;depend on=~에 달려 있다=⚖️
G 고르고 이유 말하기: I'd prefer A because|I prefer A to B because ~   ·   The main reason is that ~|둘 중 하나를 첫 문장에서 분명히 고릅니다. 둘 다 좋다고 하면 이유를 대기가 어려워집니다.
X I prefer online shopping than stores.|I prefer online shopping to stores.
E I *prefer *trains to *buses / because they're more *reliable.|더 믿을 만해서 버스보다 기차를 선호합니다.
E The *main *reason is / that it *saves *time.|주된 이유는 시간을 아낄 수 있어서입니다.
E For *me, / *price is more *important than *design.|저에게는 디자인보다 가격이 중요합니다.
E I'd *rather *stay *home / than *go to a *crowded *place.|붐비는 곳에 가느니 집에 있겠습니다.
g 예를 붙이고 마무리하기|For example, 짧은 경험.   ·   That's why ~|예는 최근에 있었던 일 하나면 됩니다. 마지막 문장은 첫 답을 다시 말하며 끝냅니다.
x For example, easy to buy.|For example, I can buy things easily.
e For *example, / I *bought a *coat *last *week / in *five *minutes.|예를 들어 지난주에 5분 만에 코트를 샀어요.
e *Last *month, / I *saved *thirty *dollars that way.|지난달에 그렇게 30달러를 아꼈어요.
e *That's *why / I *always *read *reviews first.|그래서 늘 후기를 먼저 읽어요.
e So for *me, / *location *matters the *most.|그래서 저에게는 위치가 가장 중요해요.
! toh|1|t|틀린 정보 바로잡고 요약하기|4|두 번째 질문에는 표와 다른 내용이 섞여 나오기 쉽습니다. 아니라고 먼저 말한 다음 맞는 정보를 주세요.
W actually=사실은=☝️;I'm sorry, but=죄송하지만=🙇;according to=~에 따르면=📄;instead=대신=🔄;be moved to=~로 옮겨지다=📦;be included=포함되어 있다=➕;be required to=~해야 한다=❗;in advance=미리=⏪;there are two=두 가지가 있습니다=2️⃣;conference=회의, 학회=🏛️
G 정중하게 바로잡기|Actually, no. ~   ·   I'm sorry, but ~ has been + 과거분사|상대가 잘못 알고 있으면 첫마디에서 바로잡고, 바로 맞는 시각이나 장소를 말합니다.
X No, it's wrong. It canceled.|Actually, it has been canceled.
E *Actually, / the *class has been *moved to *Tuesday.|사실 수업은 화요일로 옮겨졌습니다.
E I'm *sorry, / but *lunch is *not *included.|죄송하지만 점심은 포함되지 않습니다.
E *No, / you *don't *need to *register in *advance.|아니요, 미리 등록하지 않아도 됩니다.
E The *schedule *says *three, / not *four.|일정표에는 4시가 아니라 3시로 되어 있습니다.
g 여러 항목을 차례로: There are two ~|There are two ~. First, ~. The second one is ~.|마지막 질문은 항목 두세 개를 모두 말하라는 것입니다. 개수를 먼저 말하면 듣는 사람이 따라오기 쉽습니다.
x Have two sessions.|There are two sessions.
e There are *two *sessions / in the *afternoon.|오후에는 두 순서가 있습니다.
e The *first *one / is a *talk on *marketing at *one.|첫 번째는 1시의 마케팅 강연입니다.
e *After *that, / there's a *workshop *led by *Mr. *Hall.|그다음 홀 씨가 진행하는 워크숍이 있습니다.
e The *last *one is / from *three to *four / in *Room *B.|마지막은 3시부터 4시까지 B실입니다.
! toi|2|t|의견 말하기의 뼈대|5|준비 시간 45초에는 문장을 쓰지 말고 찬성인지 반대인지, 이유 두 개, 예 한 개만 낱말로 적으세요.
W strongly agree=강하게 동의하다=💯;disagree=동의하지 않다=🙅;statement=진술, 주장=💬;in my opinion=제 생각에는=🧠;to begin with=우선=1️⃣;in addition=게다가=➕;essential=꼭 필요한=❗;beneficial=이로운=🌱;effective=효과적인=🎯;performance=성과=📈
G 첫 문장에서 입장 밝히기|I strongly agree that ~   ·   In my opinion, ~|질문의 문장을 그대로 가져와 that 뒤에 붙이면 첫 문장이 완성됩니다.
X I'm agree with this statement.|I agree with this statement.
E I *strongly *agree / that *teamwork is *essential at *work.|직장에서 팀워크가 꼭 필요하다는 데 강하게 동의합니다.
E I *disagree / with the *idea that *money *brings *happiness.|돈이 행복을 준다는 생각에 동의하지 않습니다.
E In my *opinion, / *experience *matters *more than *grades.|제 생각에는 성적보다 경험이 중요합니다.
E There are *two *reasons / *why I *think *so.|그렇게 생각하는 이유는 두 가지입니다.
g 이유 이어 가기: To begin with, In addition|To begin with, ~   ·   In addition, ~   ·   As a result, ~|이유마다 신호가 되는 말로 시작하고, 그 결과가 무엇인지 한 문장을 더합니다.
x In addition to, it is cheap.|In addition, it is cheap.
e To *begin with, / it *saves *companies a *lot of *money.|우선 회사가 많은 돈을 아낍니다.
e In *addition, / *employees *feel more *motivated.|게다가 직원들의 의욕이 높아집니다.
e As a *result, / they *finish their *work *faster.|그 결과 일을 더 빨리 끝냅니다.
e *Without *that, / *people would *lose *interest *quickly.|그것이 없으면 사람들은 금방 흥미를 잃을 것입니다.
! toj|2|t|경험으로 설득하기|5|예시는 누가, 언제, 무엇을 했고 결과가 어땠는지 네 가지만 갖추면 됩니다. 꾸며 낸 이야기도 괜찮지만 간단해야 합니다.
W used to work=예전에 일했다=🕰️;coworker=동료=🧑‍💼;at first=처음에는=🌅;eventually=결국=🏁;improve=나아지다=📈;struggle=애먹다=😓;thanks to=~ 덕분에=🙏;opportunity=기회=🚪;realize=깨닫다=💡;confidence=자신감=💪
G 경험 시작하기: When I was ~|When I was ~, I + 과거형   ·   A friend of mine + 과거형|일반적인 말 뒤에 구체적인 사람 이야기를 붙입니다. 지난 일이므로 동사를 모두 과거로 맞추세요.
X When I was student, I work part-time.|When I was a student, I worked part-time.
E When I was in *college, / I *worked at a *bookstore.|대학 때 서점에서 일했습니다.
E A *friend of mine / *quit his *job *last *year.|제 친구 한 명이 작년에 회사를 그만뒀습니다.
E At my *previous *company, / we had a *meeting *every *day.|예전 회사에서는 매일 회의를 했습니다.
E At *first, / I *struggled with the *new *system.|처음에는 새 시스템에 애를 먹었습니다.
g 결과와 배운 점 말하기|Eventually, ~   ·   Thanks to that, ~   ·   This shows that ~|이야기로 끝내지 말고 그 일이 내 의견을 어떻게 뒷받침하는지 한 문장으로 이어 주세요.
x This experience show that it's true.|This experience shows that it's true.
e *Eventually, / our *sales *went *up by *twenty *percent.|결국 매출이 20퍼센트 올랐습니다.
e Thanks to *that, / I *gained a *lot of *confidence.|그 덕분에 자신감을 많이 얻었습니다.
e *That *experience *taught me / how *important *planning is.|그 경험으로 계획이 얼마나 중요한지 배웠습니다.
e This *shows / that *small *changes can make a *big *difference.|이는 작은 변화가 큰 차이를 만든다는 것을 보여 줍니다.
! tok|2|t|반대 의견을 다루고 끝맺기|5|반대 의견을 한 문장만 인정하고 바로 되받으세요. 길게 말하면 입장이 흐려집니다.
W some people say=어떤 사람들은 말한다=🗣️;however=하지만=↪️;on the other hand=반면에=✋;admit=인정하다=🙋;outweigh=~보다 더 크다=⚖️;drawback=단점=👎;advantage=장점=👍;in the long run=길게 보면=🛣️;for these reasons=이런 이유로=📌;overall=전반적으로=🌐
G 반대쪽 인정하기: Some people say ~. However,|Some people say ~. However, ~   ·   It's true that ~, but ~|상대의 생각을 먼저 말하면 깊이 있게 들립니다. however 뒤에는 쉼표를 두고 잠깐 쉽니다.
X However it is expensive, but I like it.|It's true that it is expensive, but I like it.
E *Some *people *say it's a *waste of *time. / *However, I *disagree.|시간 낭비라는 사람도 있습니다. 하지만 저는 동의하지 않습니다.
E It's *true that it *costs *more, / but the *quality is *better.|비용이 더 드는 것은 사실이지만 품질이 낫습니다.
E I *admit / there are *some *drawbacks.|단점도 있다는 것은 인정합니다.
E The *advantages / *outweigh the *disadvantages.|장점이 단점보다 큽니다.
g 마무리 한 문장|For these reasons, I believe that ~   ·   In the long run, ~|시간이 10초 남으면 하던 말을 짧게 끝내고 바로 마무리 문장으로 갑니다.
x For this reasons, I think so.|For these reasons, I think so.
e For *these *reasons, / I *believe *schools should *teach *cooking.|이런 이유로 학교에서 요리를 가르쳐야 한다고 믿습니다.
e In the *long *run, / it's *better for *everyone.|길게 보면 모두에게 더 좋습니다.
e *That's *why / I *support this *idea.|그래서 이 생각을 지지합니다.
e *Overall, / the *benefits are *clear.|전반적으로 이점이 분명합니다.
! tol|2|t|막혔을 때 이어 가기|3|말이 막히면 멈추지 말고 쉬운 말로 바꿔 말하세요. 틀린 말은 그 부분만 한 번 짧게 고치고 이어 가세요.
W what I mean is=제 말은=💬;in other words=다시 말해=🔁;something like=~ 같은 것=〰️;let me think=생각해 볼게요=🤔;to be honest=솔직히=😌;as far as I know=제가 알기로는=📚;not exactly=꼭 그렇지는 않은=🤏;kind of=약간, 좀=🌗;correct myself=고쳐 말하다=✏️;run out of time=시간이 다 되다=⌛
G 시간 벌기와 바꿔 말하기|That's a good question.   ·   Let me think.   ·   What I mean is ~|짧은 말로 2~3초를 벌고, 어려운 단어가 안 떠오르면 쉬운 설명으로 바꿉니다.
X I don't know word. Stop.|It's something like a big spoon.
E *Let me *think *for a *second.|잠깐 생각해 볼게요.
E What I *mean is, / it's *easier to *use.|제 말은 쓰기가 더 쉽다는 뜻이에요.
E It's *something like / a *small *oven.|작은 오븐 같은 것이에요.
E In *other *words, / *people *want to *feel *safe.|다시 말해 사람들은 안전하다고 느끼고 싶어 합니다.
g 틀린 말 고치기|I mean, ~   ·   Sorry, 맞는 말.|틀렸으면 I mean을 붙이고 그 부분만 다시 말합니다. 문장 전체를 되풀이할 필요는 없습니다.
x I go yesterday, sorry sorry, one more.|I go, I mean, I went there yesterday.
e He *go, / I *mean, he *went *home *early.|그는 가, 제 말은, 일찍 집에 갔어요.
e It was on *Monday, / *sorry, on *Tuesday.|월요일, 아니 화요일이었어요.
e It's *kind of *hard to *explain, / but I'll *try.|설명하기가 좀 어렵지만 해 볼게요.
e *Anyway, / the *point is that it *worked.|아무튼 중요한 건 효과가 있었다는 거예요.
! opa|0|o|자기소개 준비하기|I|첫 질문은 거의 늘 자기소개입니다. 이름, 하는 일, 사는 곳, 좋아하는 것 네 가지를 30초쯤으로 준비하되 외운 티가 나지 않게 말하세요.
W introduce=소개하다=🙋;name=이름=🏷️;live with=~와 함께 살다=🏠;work for=~에서 일하다=🏢;in my free time=한가할 때=🛋️;outgoing=활발한=🎉;quiet=조용한=🤫;hardworking=성실한=🐝;hometown=고향=🏡;be from=~ 출신이다=🗺️
G 나에 대해 네 문장|My name is ~. I live in ~. I work for ~. I like ~.|짧은 문장 네 개면 첫 대답으로 충분합니다. 직업은 회사보다 하는 일을 말하는 편이 쉽습니다.
X I'm live in Seoul.|I live in Seoul.
E My *name is *Jun, / and I'm *from *Busan.|제 이름은 준이고 부산 출신이에요.
E I *live with my *wife / and *two *kids.|아내와 두 아이와 함께 살아요.
E I *work for a *small *company.|작은 회사에서 일해요.
E I'm an *engineer, / and I *test *materials.|엔지니어이고 재료를 시험해요.
g 성격과 좋아하는 것|I'm + 성격   ·   In my free time, I like -ing|성격 하나와 취미 하나를 붙이면 다음 질문으로 이어지기 쉽습니다.
x In my free time, I like watch movies.|In my free time, I like watching movies.
e I'm a *little *quiet, / but I *like *people.|좀 조용하지만 사람을 좋아해요.
e In my *free *time, / I *like *cooking.|한가할 때 요리하는 걸 좋아해요.
e *People *say / I'm *hardworking.|사람들이 저보고 성실하다고 해요.
e On *weekends, / I *go *hiking with my *friends.|주말에는 친구들과 등산을 가요.
! opb|0|o|집과 장소 묘사하기|S|문을 열고 들어가며 보이는 순서대로 말하세요. 물건 이름을 나열하기보다 두세 가지에 형용사를 붙입니다.
W cozy=아늑한=🧸;spacious=넓은=📐;on the second floor=2층에=2️⃣;when you walk in=들어가면=🚪;a lot of light=많은 빛=☀️;comfortable=편안한=🛋️;decorate=꾸미다=🎨;favorite room=가장 좋아하는 방=❤️;across from=맞은편에=↔️;neighborhood=동네=🏘️
G 보이는 순서대로: When you walk in|When you walk in, you can see ~   ·   Next to ~, there is ~|듣는 사람이 걸어 들어가는 것처럼 말하면 순서를 잊지 않습니다.
X When you walk in, there have a sofa.|When you walk in, there is a sofa.
E When you *walk *in, / you can *see the *kitchen.|들어가면 부엌이 보여요.
E *Next to the *kitchen, / there's a *small *table.|부엌 옆에 작은 탁자가 있어요.
E My *room has / a *big *window.|제 방에는 큰 창문이 있어요.
E It's on the *third *floor, / so it's *bright.|3층이라 밝아요.
g 좋아하는 이유 붙이기|My favorite room is ~ because ~   ·   It makes me feel ~|묘사 끝에 느낌을 한 문장 더하면 단순한 나열로 들리지 않습니다.
x My favorite room is bedroom.|My favorite room is the bedroom.
e My *favorite *room / is the *living room / because it's *cozy.|아늑해서 거실을 가장 좋아해요.
e It makes me *feel *relaxed.|마음이 편안해져요.
e I *spend *most of my *time *there.|대부분의 시간을 거기서 보내요.
e My *neighborhood is *quiet, / and I *love *that.|동네가 조용해서 정말 좋아요.
! opc|0|o|평소 습관 말하기|S|언제, 얼마나 자주, 누구와, 무엇을 순서로 말하세요. 현재형을 끝까지 지키는 것이 이 문제의 핵심입니다.
W normally=보통은=🔁;first thing in the morning=아침에 가장 먼저=🌅;after that=그다음에=➡️;every other day=하루걸러=📅;on weekdays=평일에=💼;on weekends=주말에=🎈;as soon as=~하자마자=⚡;before bed=자기 전에=🛏️;most of the time=대부분=📊;take a break=쉬다=☕
G 현재형으로 순서 말하기|First, I ~. Then, I ~. After that, I ~.|늘 하는 일은 현재형입니다. 어제 이야기로 빠지지 않도록 usually나 normally로 시작하세요.
X I usually went to the gym.|I usually go to the gym.
E *First, / I *change into *comfortable *clothes.|먼저 편한 옷으로 갈아입어요.
E *Then, / I *stretch for *five *minutes.|그다음 5분 동안 스트레칭을 해요.
E After *that, / I *take a *shower.|그다음에 샤워를 해요.
E I *normally *go *there / with my *sister.|보통 언니와 함께 가요.
g 때 붙이기: as soon as, before, after|As soon as I get home, I ~   ·   Before bed, I ~|시간을 나타내는 말을 앞에 두면 문장이 길어지고 자연스럽습니다.
x As soon as I will get home, I eat.|As soon as I get home, I eat.
e As *soon as I get *home, / I *feed my *cat.|집에 오자마자 고양이 밥을 줘요.
e *Before *bed, / I *listen to *music.|자기 전에 음악을 들어요.
e On *weekends, / I *get *up *late.|주말에는 늦게 일어나요.
e I *exercise / every *other *day.|하루걸러 운동해요.
! opd|0|o|롤플레이에서 질문하기|R|상황을 한 문장으로 밝히고 질문을 세 개 하세요. 질문 사이에 상대의 대답을 들은 듯 "I see."나 "Great."를 넣으면 자연스럽습니다.
W I'm calling about=~ 때문에 전화했어요=📞;I'd like to know=알고 싶어요=❓;how much=얼마=💵;what time=몇 시=🕐;is there=~가 있나요=🔎;do I need to=~해야 하나요=❗;one more question=질문 하나 더=☝️;anything else=그 밖에 다른 것=➕;I see=그렇군요=👌;thank you for your help=도와주셔서 감사합니다=🙏
G 전화 시작하기: I'm calling about ~|Hi, I'm calling about ~   ·   I have a few questions.|누구인지보다 왜 전화했는지가 먼저입니다. 이 두 문장이면 시작이 매끄럽습니다.
X Hi, I call you for question.|Hi, I'm calling to ask a question.
E *Hi, / I'm *calling about your *swimming *class.|안녕하세요, 수영 수업 때문에 전화했어요.
E I have a *few *questions.|몇 가지 질문이 있어요.
E I'm *interested in / *renting a *bike.|자전거를 빌리는 데 관심이 있어요.
E I *saw your *ad *online.|온라인에서 광고를 봤어요.
g 질문 세 개 만들기|What time ~?   ·   How much ~?   ·   Do I need to ~?|시간, 가격, 준비물 세 가지는 어떤 상황에서도 쓸 수 있습니다.
x How much it is?|How much is it?
e What *time do you *open?|몇 시에 여나요?
e How *much is it / for *two *people?|두 명에 얼마인가요?
e Do I *need to *bring *anything?|뭘 가져가야 하나요?
e Is there a *discount / for *students?|학생 할인이 있나요?
! ope|1|o|지난 경험을 순서대로|S|언제 누구와 어디에 갔는지로 시작해 일어난 일 세 가지, 느낌으로 끝내세요. 과거형을 놓치지 않는 것이 중요합니다.
W a few years ago=몇 년 전에=🕰️;one day=어느 날=📅;at that time=그때=⌚;suddenly=갑자기=⚡;in the end=마침내, 결국=🏁;unforgettable=잊을 수 없는=💎;it turned out=알고 보니=🔍;luckily=다행히=🍀;share a story=이야기를 나누다=📖;memory=추억=💭
G 이야기 시작과 진행|A few years ago, I ~. At first, ~. Then, suddenly, ~.|때, 장소, 사람을 첫 두 문장에 담습니다. 그 뒤로는 일어난 순서대로 과거형을 씁니다.
X Last year, I go to Jeju and eat fish.|Last year, I went to Jeju and ate fish.
E A *few *years *ago, / I *went *camping with my *dad.|몇 년 전 아버지와 캠핑을 갔어요.
E At *first, / *everything was *fine.|처음에는 모두 괜찮았어요.
E *Then, *suddenly, / it *started to *rain.|그러다 갑자기 비가 오기 시작했어요.
E *Luckily, / a *kind *man *helped us.|다행히 친절한 분이 도와주셨어요.
g 그때 하던 일: was -ing when|I was -ing when + 과거형   ·   It turned out that ~|배경은 was -ing, 갑자기 일어난 일은 과거형으로 말하면 장면이 살아납니다.
x I walked when I was seeing her.|I was walking when I saw her.
e I was *waiting for the *bus / when I *met him.|버스를 기다리다가 그를 만났어요.
e We were *having *dinner / when the *lights *went *out.|저녁을 먹는데 불이 나갔어요.
e It *turned *out / that she was my *neighbor.|알고 보니 제 이웃이었어요.
e In the *end, / we *laughed about it.|결국 웃어넘겼어요.
! opf|1|o|예상 못 한 주제에 답하기|U|설문에 없던 주제도 나옵니다. 잘 모르는 주제면 우리나라 사람들은 보통 어떻게 하는지부터 말하세요.
W in my country=우리나라에서는=🗺️;most people=대부분의 사람=👥;these days=요즘=📱;generally=일반적으로=🌐;it depends=상황에 따라 달라요=⚖️;nowadays=오늘날=🕐;recycling=재활용=♻️;public transportation=대중교통=🚌;holiday=명절, 공휴일=🎊;not an expert=전문가가 아닌=🤷
G 일반적인 사실로 시작하기|In my country, most people ~   ·   These days, ~|내 경험이 없으면 사람들 이야기로 시작하고, 그다음 내 이야기를 한 문장 붙입니다.
X In my country, most of people use bus.|In my country, most people use buses.
E In my *country, / *most *people *live in *apartments.|우리나라에서는 대부분 아파트에 살아요.
E These *days, / *everyone *pays by *phone.|요즘은 모두 휴대폰으로 결제해요.
E *Generally, / *banks *close at *four.|일반적으로 은행은 4시에 닫아요.
E As for *me, / I *use the *subway *every *day.|저는 매일 지하철을 타요.
g 모를 때 솔직하게 시작하기|I'm not an expert, but ~   ·   I've never thought about it, but ~|모른다고 끝내지 말고 but으로 이어 아는 만큼 말하면 됩니다.
x I don't know it. Finish.|I don't know much about it, but I'll try.
e I'm *not an *expert, / but I *think it's *important.|전문가는 아니지만 중요하다고 생각해요.
e I've *never *thought about it, / but *here's my *idea.|생각해 본 적은 없지만 제 생각은 이래요.
e I *don't *know *much about *fashion, / but I *like *simple *clothes.|패션은 잘 모르지만 단순한 옷을 좋아해요.
e It *depends / on the *season.|계절에 따라 달라요.
! opg|1|o|문제 설명하고 대안 내기|R|사과나 안타까움, 문제, 대안 두 가지 순서로 말하세요. 대안은 시간 바꾸기와 방법 바꾸기가 가장 쓰기 쉽습니다.
W something came up=일이 생겼어요=⚠️;I'm afraid=유감이지만=😟;make it=갈 수 있다, 도착하다=🏃;instead=대신=🔄;reschedule=일정을 다시 잡다=📅;another option=다른 방법=🔀;exchange=교환하다=🔁;refund=환불=💸;would it be possible=가능할까요=🙏;work for you=당신에게 괜찮다=👌
G 나쁜 소식 전하기|I'm afraid (that) ~   ·   I'm sorry, but something came up.|바로 거절하지 말고 I'm afraid로 시작하면 부드럽습니다. 이유는 한 문장이면 됩니다.
X I can't go. Bye.|I'm afraid I can't make it tonight.
E I'm *afraid / I *can't *make it on *Friday.|금요일에는 갈 수 없을 것 같아요.
E I'm *so *sorry, / but *something *came *up at *work.|정말 미안한데 회사에 일이 생겼어요.
E The *shoes I *bought / are the *wrong *size.|산 신발의 치수가 달라요.
E *Unfortunately, / the *tickets are *sold *out.|안타깝게도 표가 매진이에요.
g 대안 두 가지: Why don't we ~? Or ~|Why don't we ~?   ·   Or we could ~   ·   Would it be possible to ~?|대안을 두 개 주고 고르게 하면 대화를 이끄는 느낌을 줍니다.
x Why don't we going tomorrow?|Why don't we go tomorrow?
e *Why don't we *meet on *Sunday *instead?|대신 일요일에 만나면 어때요?
e *Or we could / *have a *video *call.|아니면 영상 통화를 할 수도 있어요.
e Would it be *possible / to *get a *refund?|환불이 가능할까요?
e *Which *one / *works *better for *you?|어느 쪽이 더 괜찮으세요?
! oph|1|o|느낌과 세부로 늘리기|S|사실 한 문장마다 느낌이나 감각을 한 문장 붙이면 답의 길이가 두 배가 됩니다.
W excited=신난=🤩;disappointed=실망한=😞;nervous=긴장한=😰;relieved=안도한=😮‍💨;what I like most=가장 좋아하는 점=❤️;especially=특히=⭐;smell like=~ 같은 냄새가 나다=👃;such a=정말 ~한=❗;so that=그래서, ~하도록=➡️;detail=세부=🔬
G 무척 ~했다: so, such a|so + 형용사   ·   such a + 형용사 + 명사|very만 되풀이하지 말고 so와 such a를 섞어 씁니다. 뒤에 명사가 있으면 such a입니다.
X It was so beautiful day.|It was such a beautiful day.
E It was *such a *beautiful *day.|정말 아름다운 날이었어요.
E I was *so *nervous / that I *couldn't *eat.|너무 긴장해서 먹을 수가 없었어요.
E The *view was *so *amazing.|경치가 정말 굉장했어요.
E She's *such a *good *listener.|그녀는 이야기를 정말 잘 들어 줘요.
g 가장 좋은 점 짚기: What I like most is ~|What I like most about ~ is ~   ·   The best part was ~|여러 가지를 늘어놓기보다 하나를 짚어 자세히 말하는 편이 듣기 좋습니다.
x What I like most is quiet.|What I like most is that it's quiet.
e What I *like *most about it / is the *people.|그곳에서 가장 좋은 점은 사람들이에요.
e The *best *part / was the *food.|가장 좋았던 건 음식이에요.
e I *especially *like / the *smell of *coffee.|특히 커피 향을 좋아해요.
e It *sounds *simple, / but it *makes me *happy.|별것 아닌 것 같지만 행복해져요.
! opi|2|o|과거와 현재 비교하기|V|예전 모습, 지금 모습, 달라진 이유, 내 생각의 네 덩어리로 말하세요. 시제를 분명히 바꾸는 것이 중요합니다.
W in the past=과거에는=🕰️;compared to=~와 비교해서=⚖️;whereas=반면에=↔️;no longer=더 이상 ~ 않다=🚫;gradually=점차=📈;significant=상당한=❗;become more common=더 흔해지다=🌍;the main difference=가장 큰 차이=🔍;convenience=편리함=👌;generation=세대=👨‍👩‍👧
G 예전과 지금: used to, no longer|People used to ~, but now ~   ·   ~ no longer ~|used to로 예전을 말하고 now나 these days로 지금을 말하면 시제가 저절로 나뉩니다.
X People use to write letters.|People used to write letters.
E *People *used to *write *letters, / but *now they *send *texts.|예전에는 편지를 썼지만 지금은 문자를 보내요.
E We *no *longer / *need to *carry *cash.|이제 현금을 가지고 다닐 필요가 없어요.
E *Ten *years *ago, / *hardly *anyone *worked from *home.|10년 전에는 재택근무하는 사람이 거의 없었어요.
E It has *gradually become / more *common.|점차 더 흔해졌어요.
g 차이와 이유 짚기|The main difference is that ~   ·   This is largely because ~|차이를 하나로 정리한 다음 이유를 붙입니다. whereas로 두 가지를 한 문장에 담을 수도 있습니다.
x The main difference is phones are smart.|The main difference is that phones are smart.
e The *main *difference is / that *everything is *faster.|가장 큰 차이는 모든 것이 빨라졌다는 점이에요.
e This is *largely because / of the *Internet.|이건 주로 인터넷 때문이에요.
e My *parents *saved, / whereas my *friends *spend.|부모님은 저축하셨던 반면 친구들은 써요.
e Compared to the *past, / we have *more *choices.|과거에 비해 선택이 많아졌어요.
! opj|2|o|사회 문제에 의견 내기|V|문제, 영향받는 사람, 해결 방법, 내 생각 순서로 말하세요. 통계를 몰라도 주변 사례로 충분합니다.
W issue=문제, 쟁점=📰;affect=영향을 주다=💥;be concerned about=~을 걱정하다=😟;solution=해결책=💡;government=정부=🏛️;take action=행동에 나서다=🏃;raise awareness=관심을 높이다=📣;responsibility=책임=🎒;the elderly=노인들=👵;controversial=논란이 많은=🔥
G 문제 꺼내기: One issue is that ~|One issue people talk about is ~   ·   It affects ~|무엇이 문제이고 누가 영향을 받는지 두 문장으로 정리합니다.
X This issue effects young people.|This issue affects young people.
E *One *issue *people *talk about / is *housing *prices.|사람들이 이야기하는 문제 하나는 집값이에요.
E It *mainly *affects / *young *people.|주로 젊은 사람들에게 영향을 줘요.
E *Many *parents are *concerned / about *screen *time.|많은 부모가 화면 보는 시간을 걱정해요.
E It's a *controversial *topic / in my *country.|우리나라에서 논란이 많은 주제예요.
g 해결책 제안하기: should, could|The government should ~   ·   One solution could be ~|should는 강한 주장, could는 가능한 방법입니다. 둘을 섞으면 지나치게 단정적으로 들리지 않습니다.
x The government should to help.|The government should help.
e The *government should / *build more *public *housing.|정부가 공공 주택을 더 지어야 해요.
e *One *solution could be / to *teach it at *school.|한 가지 해결책은 학교에서 가르치는 것일 수 있어요.
e *Individuals / have a *responsibility *too.|개인에게도 책임이 있어요.
e If we *don't *act *now, / it will *only get *worse.|지금 나서지 않으면 나빠지기만 할 거예요.
! opk|2|o|이야기를 생생하게|S|반전이 되는 순간을 천천히 말하고 마지막에 그 일이 나에게 남긴 것을 한 문장으로 말하세요.
W out of nowhere=난데없이=💥;to my surprise=놀랍게도=😲;embarrassing=창피한=😳;panic=당황하다=😱;burst out laughing=웃음을 터뜨리다=😂;looking back=돌이켜 보면=🔙;lesson=교훈=📘;ever since=그 뒤로 줄곧=⏩;end up=결국 ~하게 되다=🔚;can't help but=~하지 않을 수 없다=🤭
G 놀라운 순간 말하기|To my surprise, ~   ·   Before I knew it, ~   ·   had + 과거분사|그 전에 이미 일어난 일은 had + 과거분사로 말합니다. 앞뒤 순서가 분명해집니다.
X When I arrived, the train already left.|When I arrived, the train had already left.
E To my *surprise, / he had *kept my *letter.|놀랍게도 그는 제 편지를 간직하고 있었어요.
E When I *got *there, / *everyone had *gone *home.|도착했을 때는 모두 집에 간 뒤였어요.
E *Before I *knew it, / I was *crying.|어느새 저는 울고 있었어요.
E *Out of *nowhere, / a *dog *jumped on me.|난데없이 개가 저에게 뛰어올랐어요.
g 돌이켜 보며 끝맺기|Looking back, ~   ·   Ever since, I've + 과거분사   ·   I ended up -ing|이야기를 그냥 멈추지 말고 지금의 나와 이어 주면 완결된 느낌이 납니다.
x Ever since, I never forgot my key.|Ever since, I've never forgotten my key.
e *Looking *back, / it was a *good *lesson.|돌이켜 보면 좋은 교훈이었어요.
e *Ever *since, / I've *checked *twice.|그 뒤로 줄곧 두 번씩 확인해요.
e We *ended *up / *becoming *friends.|우리는 결국 친구가 됐어요.
e I *can't *help but *smile / when I *think about it.|생각하면 웃지 않을 수 없어요.
! opl|2|o|자연스럽게 시간 벌기|U|생각할 시간을 벌 때 "um"을 되풀이하지 말고 짧은 영어 문장을 쓰세요. 질문을 한 번 더 들을 수 있으니 다시 듣기도 전략입니다.
W let me see=어디 보자=🤔;well=글쎄요, 음=💭;that's a tough one=어려운 질문이네요=😅;it's been a while=오래됐네요=🕰️;off the top of my head=얼핏 떠오르는 대로=🧠;come to think of it=생각해 보니=💡;as I said=말했듯이=🗣️;speaking of=~ 이야기가 나와서 말인데=🔗;basically=기본적으로=🧱;that's about it=이 정도예요=👐
G 생각할 시간 벌기|Let me see.   ·   That's a tough one.   ·   It's been a while, but ~|질문에 반응하는 말로 시작하면 사람과 대화하는 것처럼 들리고 3초쯤 벌 수 있습니다.
X Um... um... wait.|Let me see. That's a tough one.
E *Well, / that's a *tough *one.|음, 어려운 질문이네요.
E It's been a *while, / but I *remember it *well.|오래됐지만 잘 기억해요.
E *Off the *top of my *head, / I'd say *twice a *year.|얼핏 생각하면 1년에 두 번쯤이요.
E *Let me *see. / *Where should I *start?|어디 보자. 어디서부터 시작할까요?
g 이어 가고 끝내기|Come to think of it, ~   ·   Speaking of ~, ~   ·   That's about it.|말이 끊겼을 때는 새 이야기를 이어 붙이고, 할 말이 없으면 끝났음을 알리고 다음 문제로 넘어갑니다.
x Speaking of about food, I love noodles.|Speaking of food, I love noodles.
e Come to *think of it, / I *went *there *twice.|생각해 보니 거기 두 번 갔어요.
e *Speaking of *food, / I *love *spicy *noodles.|음식 이야기가 나와서 말인데 매운 면을 정말 좋아해요.
e As I *said, / I'm *not a *morning *person.|말했듯이 저는 아침형 인간이 아니에요.
e So *yeah, / that's *about it.|네, 이 정도예요.
+ hello
W driver=운전사=🚕;farmer=농부=🧑‍🌾;dancer=춤추는 사람, 무용수=💃;hi=안녕=👋;fine=좋은, 괜찮은=👌;great=아주 좋은=👍;Canada=캐나다=🇨🇦;America=미국=🇺🇸
E I'm a *dancer.|저는 무용수예요.
e Are you from *Canada? *Yes, I am.|캐나다에서 왔어요? 네.
+ family
W uncle=삼촌=👨;aunt=이모, 고모=👩;cousin=사촌=🧒;children=아이들=👧;short=키가 작은=📏;young=젊은, 어린=🌱;funny=재미있는=😂;puppy=강아지=🐶
E She's very *funny.|그녀는 아주 재미있어요.
e His *uncle is a *farmer.|그의 삼촌은 농부예요.
+ thing
W chair=의자=🪑;umbrella=우산=☂️;toy=장난감=🧸;spoon=숟가락=🥄;scissors=가위=✂️;notebook=공책=📓;color=색=🎨;heavy=무거운=🏋️
E It's a *notebook.|그건 공책이에요.
e Those *toys are *new.|저 장난감들은 새것이에요.
+ where
W floor=바닥=🟫;shelf=선반=📚;drawer=서랍=🗄️;lamp=램프=💡;between=~ 사이에=↔️;above=~ 위쪽에=⬆️;door=문=🚪;living room=거실=🛋️
E The *keys are in the *drawer.|열쇠는 서랍 안에 있어요.
e The *lamp is *next to the *bed.|램프는 침대 옆에 있어요.
+ time
W January=1월=📅;February=2월=📅;April=4월=📅;summer=여름=☀️;Sunday=일요일=📅;midnight=자정=🌙;quarter=15분, 4분의 1=🕒;minute=분=⏱️
E The *store closes at *nine.|가게는 9시에 닫아요.
e My *class is in *April.|제 수업은 4월에 있어요.
+ routine
W wash my face=세수하다=🧼;get dressed=옷을 입다=👕;go to work=출근하다=💼;come home=집에 오다=🏠;read the news=뉴스를 읽다=📰;exercise=운동하다=🏃;take a nap=낮잠을 자다=😴;drink water=물을 마시다=🥤
E I *come home at *seven.|저는 7시에 집에 와요.
e She *never *eats *breakfast.|그녀는 아침을 절대 안 먹어요.
+ like
W meat=고기=🥩;fruit=과일=🍎;noodles=면, 국수=🍜;soup=수프, 국=🍲;cheese=치즈=🧀;sour=신=🍋;bitter=쓴=☕;favorite=가장 좋아하는=❤️
E I don't *like *cheese.|저는 치즈를 안 좋아해요.
e These *noodles are *good. I *like them.|이 국수 맛있네요. 마음에 들어요.
+ she
W lawyer=변호사=⚖️;chef=요리사=👨‍🍳;firefighter=소방관=🧑‍🚒;pilot=조종사=🧑‍✈️;bakery=빵집=🥖;wake up=일어나다=⏰;Chinese=중국어=🇨🇳;café=카페=☕
E He *speaks *Chinese *well.|그는 중국어를 잘해요.
e Does she *work at a *bakery?|그녀는 빵집에서 일해요?
+ cost
W cent=센트=🪙;thousand=천=🔢;pair=한 켤레, 한 쌍=👟;bag=봉지, 가방=🛍️;potato=감자=🥔;onion=양파=🧅;strawberry=딸기=🍓;carrot=당근=🥕
E How *much are these *bags?|이 가방들은 얼마예요?
e I need some *potatoes.|감자가 좀 필요해요.
+ there
W hospital=병원=🏥;gym=체육관=🏋️;market=시장=🛒;hotel=호텔=🏨;parking lot=주차장=🅿️;river=강=🏞️;noisy=시끄러운=📢;around here=이 근처에=📍
E There are *two *hotels near the *river.|강 근처에 호텔이 두 개 있어요.
e Is there a *gym around *here?|이 근처에 체육관이 있나요?
+ can
W ride a horse=말을 타다=🐎;draw=그리다=✏️;skate=스케이트를 타다=⛸️;drive a car=차를 운전하다=🚗;speak Spanish=스페인어를 하다=🇪🇸;climb=오르다=🧗;a little=조금=🤏;borrow=빌리다=🤲
E She can *draw very *well.|그녀는 그림을 아주 잘 그려요.
e Can I *borrow your *towel?|수건 좀 빌려도 돼요?
+ now
W cook dinner=저녁을 만들다=🍳;clean the house=집을 청소하다=🧹;play a game=게임을 하다=🎮;drive=운전하다=🚗;eat lunch=점심을 먹다=🍱;take a break=쉬다=☕;smile=미소 짓다=😊;laugh=웃다=😂
E The *kids are *laughing.|아이들이 웃고 있어요.
e I *drive every *day, but I'm *walking now.|매일 운전하지만 지금은 걷고 있어요.
+ past
W came=왔다=🚶;made=만들었다=🛠️;took=가져갔다, 찍었다=📸;slept=잤다=😴;read a book=책을 읽었다=📖;watched=봤다=📺;this morning=오늘 아침=🌅;two days ago=이틀 전=📅
E I *slept for *ten hours.|열 시간을 잤어요.
e Did you *come by *bus?|버스로 왔어요?
+ future
W fly=비행기로 가다=✈️;pack=짐을 싸다=🧳;save=아끼다, 저축하다=🐖;learn=배우다=📖;meet friends=친구를 만나다=👭;next month=다음 달=🗓️;this weekend=이번 주말=📅;soon=곧=⏳
E We're going to *fly to *Jeju.|우리는 비행기로 제주에 갈 거예요.
e I'll *pack my *bag now.|지금 가방을 쌀게요.
+ weather
W storm=폭풍=⛈️;lightning=번개=⚡;rainbow=무지개=🌈;gloves=장갑=🧤;boots=장화, 부츠=👢;dry=건조한=🏜️;wet=젖은=💧;degrees=도(온도)=🌡️
E It's *twenty *degrees today.|오늘은 20도예요.
e It's getting *dry.|건조해지고 있어요.
+ sick
W cough=기침하다=😷;runny nose=콧물=🤧;throat=목구멍=🗣️;ear=귀=👂;leg=다리=🦵;pill=알약=💊;sleep well=푹 자다=😴;drink tea=차를 마시다=🍵
E You should *try some *hot *tea.|따뜻한 차를 드셔 보세요.
e My *leg is *too *tired.|다리가 너무 피곤해요.
+ meet
W first floor=1층=1️⃣;roommate=룸메이트=👥;single=미혼의=🧍;hobby=취미=🎨;Nice to meet you.=만나서 반가워요.=🤝;last week=지난주=📅;hallway=복도=🚪;key=열쇠=🔑
E Who is your *roommate?|룸메이트가 누구예요?
e We were at the *park last *week.|우리는 지난주에 공원에 있었어요.
+ cafe
W hot chocolate=코코아=🍫;cream=크림=🍦;muffin=머핀=🧁;cookie=쿠키=🍪;refill=다시 채움, 리필=🔁;counter=계산대=🧾;syrup=시럽=🍯;cup sleeve=컵 홀더=☕
E Can I get a *blueberry *muffin?|블루베리 머핀 하나 주시겠어요?
e A *latte with *less *syrup, please.|시럽을 적게 넣은 라떼 주세요.
+ shop
W basket=장바구니=🧺;milk=우유=🥛;butter=버터=🧈;cereal=시리얼=🥣;toothpaste=치약=🪥;tissue=휴지=🧻;cashier=계산원=🧑‍💼;open late=늦게까지 여는=🌙
E Would you *like a *basket?|장바구니 드릴까요?
e The *red ones are *cheaper.|빨간 것이 더 싸요.
+ way
W block=블록, 구역=🧱;straight ahead=똑바로 앞에=⬆️;cross=건너다=🚸;pass=지나가다=➡️;square=광장=⛲;tower=탑=🗼;south=남쪽=⬇️;ask=묻다=❓
E *Cross the street at the *lights.|신호등에서 길을 건너세요.
e Walk *through the *park.|공원을 가로질러 걸어가세요.
+ train
W get on=타다=🚇;get off=내리다=🚶;fare=요금=💵;tram=전차=🚋;direction=방향=🧭;next stop=다음 역=⏭️;escalator=에스컬레이터=🛗;ticket office=매표소=🎫
E Which *exit is *closer?|어느 출구가 더 가까워요?
e I *go to work by *train.|저는 기차로 출근해요.
+ clothes
W skirt=치마=👗;sweater=스웨터=🧶;jeans=청바지=👖;belt=벨트=👔;sleeve=소매=👕;long=긴=📏;comfortable=편한=☁️;match=어울리다=🎨
E These *jeans are *more *comfortable.|이 청바지가 더 편해요.
e This one is *as *long *as that one.|이건 저것만큼 길어요.
+ promise
W appointment=약속, 예약=📅;pick=고르다=👉;place=장소=📍;dinner=저녁 식사=🍽️;be late=늦다=⏰;Sure=물론이죠=👍;maybe later=나중에요=🕐;another day=다른 날=🗓️
E *Let's *pick a *place first.|먼저 장소를 정해요.
e I'm *having *dinner with *Lucy.|루시와 저녁을 먹기로 했어요.
+ hobby
W read comics=만화를 보다=📚;bake=굽다=🧁;knit=뜨개질하다=🧶;photography=사진=📷;puzzle=퍼즐=🧩;drum=드럼=🥁;exciting=신나는=🤩;try something new=새로운 것을 해 보다=✨
E I *like *baking on *weekends.|주말에 빵 굽는 걸 좋아해요.
e I'd *like to *try *photography.|사진을 해 보고 싶어요.
+ sports
W run a marathon=마라톤을 뛰다=🏃;baseball=야구=⚾;volleyball=배구=🏐;table tennis=탁구=🏓;coach=코치=🧢;warm up=준비 운동을 하다=🔥;rule=규칙=📏;score=점수=🔢
E I've *played *volleyball *before.|배구를 해 본 적이 있어요.
e Have you ever *run a *marathon?|마라톤을 뛰어 본 적 있어요?
+ card
W title=직함=🏷️;be based in=~에 근무지를 두다=📍;intern=인턴=🧑‍🎓;boss=상사=👔;headquarters=본사=🏢;branch=지점=🏬;marketing=마케팅=📣;expert=전문가=🎓
E *Thank you for the *invitation.|초대해 주셔서 감사합니다.
e He's in *charge of *marketing.|그는 마케팅을 맡고 있어요.
+ office
W stapler=스테이플러=📎;scanner=스캐너=🖨️;drawer=서랍=🗄️;leave early=일찍 퇴근하다=🚪;day off=쉬는 날=🏖️;attach=첨부하다=📎;urgent=급한=🚨;help out=도와주다=🤝
E Could you *help me *out?|좀 도와주시겠어요?
e *Show me the *schedule, please.|일정표를 보여 주세요.
+ clean
W tray=쟁반, 트레이=🍽️;tweezers=집게, 핀셋=🥢;turn on=켜다=🔛;turn off=끄다=📴;bake=굽다, 베이크하다=🔥;rinse=헹구다=🚿;dust=먼지=🌫️;careful with=~을 조심하는=⚠️
E I'll *turn *off the machine.|제가 장비를 끌게요.
e *First, *rinse the wafer. *Then, *dry it.|먼저 웨이퍼를 헹구고, 그다음 말리세요.
+ safety
W apron=앞치마=🦺;mask=마스크=😷;breathe in=들이마시다=🌬️;alarm=경보=🚨;first aid kit=구급상자=🩹;throw away=버리다=🗑️;sink=싱크대=🚰;report=보고하다=📢
E You have to *report every *spill.|흘린 것은 모두 보고해야 합니다.
e *Close the *bottle after *taking a *sample.|샘플을 뜬 뒤에 병을 닫으세요.
+ chat
W get together=모이다=👥;fall asleep=잠들다=😴;rest=쉬다=🛋️;funny story=재미있는 이야기=😂;by the way=그런데=💬;playground=놀이터=🛝;elementary school=초등학교=🏫;miss=그리워하다=💭
E I *fell *asleep on the *sofa.|소파에서 잠들었어요.
e We used to *play at this *playground.|우리는 이 놀이터에서 놀곤 했어요.
+ dine
W appetizer=전채=🥗;main course=주요리=🍽️;medium rare=미디엄 레어=🥩;dressing=드레싱=🥫;side dish=곁들임 요리=🥔;order=주문하다=📝;split the bill=나눠 내다=💳;leftovers=남은 음식=🥡
E This *bread is *full of *nuts.|이 빵에는 견과류가 가득해요.
e Do you have *anything *light?|가벼운 음식 있나요?
+ hotel
W front desk=프런트=🛎️;double room=더블룸=🛏️;extra towel=추가 수건=🧺;bathtub=욕조=🛁;safe=금고=🔐;floor plan=평면도=🗺️;stay=묵다, 숙박=🏨;checkout time=퇴실 시각=🕛
E Extra *towels are *provided for *free.|추가 수건은 무료로 제공됩니다.
e Do you *know when the *pool *opens?|수영장이 언제 여는지 아세요?
+ drug
W allergy=알레르기=🤧;rash=발진=🔴;side effect=부작용=⚠️;cream=연고=🧴;swallow=삼키다=💊;painkiller=진통제=💊;dose=복용량=🥄;insect bite=벌레 물린 곳=🦟
E I've had this *rash since *Monday.|월요일부터 이 발진이 있었어요.
e Take *one *pill every *eight hours.|여덟 시간마다 한 알씩 드세요.
+ repair
W heater=난방기=♨️;outlet=콘센트=🔌;doorbell=초인종=🔔;lock=자물쇠=🔒;tool=연장=🧰;replace=교체하다=🔄;stuck=꽉 끼인=🧱;drip=뚝뚝 떨어지다=💧
E The *door *won't *open.|문이 안 열려요.
e I need to *have the *lock *changed.|자물쇠를 바꿔 달아야 해요.
+ electro
W storage=저장 공간=💾;waterproof=방수의=💧;model=모델, 기종=🏷️;brand=상표=™️;microwave=전자레인지=📡;plug in=플러그를 꽂다=🔌;quality=품질=🏅;worth=~의 가치가 있는=💎
E This is the *lightest *model.|이것이 가장 가벼운 기종이에요.
e The *new one is *much *quieter.|새것이 훨씬 조용해요.
+ refund
W original=원래의=🏷️;within 30 days=30일 안에=📅;store credit=매장 적립금=💳;torn=찢어진=✂️;proof=증거=📄;full price=정가=💵;try on=입어 보다=👚;wrong color=다른 색=🎨
E I'd *prefer a *larger *size.|더 큰 치수가 좋겠어요.
e The *shirt you *sold me is *torn.|파신 셔츠가 찢어져 있어요.
+ taxi
W fare=요금=💵;back seat=뒷자리=🚕;pull over=차를 세우다=🛑;avoid=피하다=↪️;destination=목적지=📍;keep the change=잔돈은 가지세요=🪙;hurry up=서두르다=🏃;detour=우회로=🚧
E It takes about *half an *hour.|30분쯤 걸려요.
e Would you mind *pulling *over *here?|여기 세워 주시겠어요?
+ transfer
W fall asleep=잠들다=😴;across the platform=승강장 맞은편=↔️;route=노선=🗺️;transfer gate=환승 통로=🚪;get on=타다=🚇;direct train=직행열차=🚄;seat=자리=💺;on schedule=예정대로=🕐
E If the *train is *late, *call me.|기차가 늦으면 전화 주세요.
e *Don't get *off unless I *tell you.|제가 말하기 전에는 내리지 마세요.
+ club
W hobbyist=취미로 하는 사람=🎨;meetup=모임=👥;edit photos=사진을 편집하다=🖥️;sunrise=일출=🌅;black and white=흑백=⚫;take turns=번갈아 하다=🔁;sign up=신청하다=📝;share=공유하다=📤
E I've been *using this *camera for a *year.|이 카메라를 1년째 쓰고 있어요.
e It's *hard to take photos at *night.|밤에는 사진 찍기가 어려워요.
+ phone
W transfer a call=전화를 돌려주다=🔀;out of the office=자리를 비운=🚪;speak up=크게 말하다=📢;cut off=끊긴=✂️;leave a message=메시지를 남기다=📝;reach=연락이 닿다=📞;mobile number=휴대전화 번호=📱;on another line=통화 중인=☎️
E Please *tell her to *email the *report.|그녀에게 보고서를 이메일로 보내 달라고 전해 주세요.
e He said he was on *another *line.|그는 통화 중이라고 했어요.
+ plan
W attend=참석하다=🙋;time slot=시간대=🕐;time zone=시간대(지역)=🌍;move up=앞당기다=⏪;push back=미루다=⏩;minutes=회의록=📝;double-check=다시 확인하다=✅;works for everyone=모두에게 괜찮다=👌
E Please *reply by *noon.|정오까지 답해 주세요.
e Why don't we *move it *up an *hour?|한 시간 앞당기면 어떨까요?
+ party
W snack=안주, 간식=🥜;pour=따르다=🫗;non-alcoholic=무알코올의=🚫;coworker=동료=🧑‍💼;celebrate=축하하다=🎉;next round=다음 차례(술자리)=🍻;taxi home=집에 가는 택시=🚕;have fun=즐기다=🥳
E *Everyone has *gone to *bed.|모두 자러 갔어요.
e I *love this *place. *So do *I.|여기 정말 좋아요. 저도요.
+ sample
W gallon=갤런=🪣;leak-proof=새지 않는=💧;carton=상자=📦;invoice=송장, 청구서=🧾;batch=한 번에 만든 분량=🧪;store=보관하다=❄️;light-sensitive=빛에 민감한=💡;arrival=도착=🛬
E We don't have much *dry *ice left.|드라이아이스가 얼마 안 남았습니다.
e The *invoice will be *emailed *today.|송장은 오늘 이메일로 보내질 것입니다.
+ spec
W maximum=최대=⬆️;minimum=최소=⬇️;tolerance=허용 오차=↔️;version=버전=🔢;revise=수정하다=✏️;solid content=고형분=🧂;appearance=외관=👀;attach=첨부하다=📎
E It failed because the *water content was *high.|수분이 높아서 불합격했습니다.
e The *value should be *at *least *five.|값은 최소 5여야 합니다.
+ report
W drop=떨어지다=📉;double=두 배가 되다=✌️;remain=그대로이다=➖;average value=평균값=➗;outlier=이상치, 튀는 값=❗;trend=추세=📈;percent=퍼센트=💯;conclusion=결론=🏁
E The *defects went *down by *half.|결함이 절반만큼 줄었습니다.
e The *result was *better than *last *time.|결과가 지난번보다 좋았습니다.
+ opinion
W face to face=얼굴을 맞대고=👥;boundary=경계=🚧;trust=신뢰=🤝;save time=시간을 아끼다=⏳;communication=의사소통=💬;concentrate=집중하다=🎯;in person=직접 만나서=🧑;argue=주장하다, 다투다=🗣️
E What's *more, it *saves *money.|게다가 돈도 아껴요.
e The *less I *commute, the *happier I am.|출퇴근을 덜 할수록 더 행복해요.
+ comfort
W cheer up=기운을 내다=🌞;blame=탓하다=👉;give up=포기하다=🏳️;move on=털고 나아가다=🚶;calm down=진정하다=🧘;feel left out=소외감을 느끼다=😔;take your time=천천히 하다=🐢;second chance=두 번째 기회=🔁
E If I were *you, I'd *take a *break.|저라면 좀 쉬겠어요.
e You should have *told me *sooner.|더 일찍 말해 주지 그랬어요.
+ film
W twist=반전=🌀;subtitle=자막=💬;sequel=속편=2️⃣;based on a true story=실화를 바탕으로 한=📖;moving=감동적인=😢;predictable=뻔한=🥱;spoiler=스포일러=🤐;main character=주인공=🦸
E *Everyone was *shocked by the *ending.|모두 결말에 충격을 받았어요.
e That *sounds like a *fun *movie.|재미있는 영화 같네요.
+ camp
W set up=설치하다=⛺;firewood=장작=🪵;stove=휴대용 가스레인지=🍳;trail=산길=🥾;mosquito=모기=🦟;lantern=손전등, 랜턴=🏮;campsite=야영지=🏕️;starry=별이 가득한=🌌
E I'd *rather *cook over a *fire.|차라리 모닥불에 요리하겠어요.
e Take a *lantern in case the *power goes *out.|전기가 나갈 경우를 대비해 랜턴을 가져가요.
+ delivery
W ship=발송하다=🚢;estimate=예상하다=🔮;out for delivery=배달 중인=🚚;crushed=찌그러진=📦;signature=서명=✍️;inconvenience=불편=😣;resend=다시 보내다=🔁;claim number=접수 번호=🔢
E It was *supposed to be *here *yesterday.|어제 도착했어야 해요.
e The box *still hasn't *arrived.|상자가 아직도 안 왔어요.
+ market
W secondhand=중고의=♻️;silver=은=🥈;leather=가죽=👜;lamp shade=전등갓=💡;original box=원래 상자=📦;lower=낮추다=⬇️;stall=노점=🎪;cash only=현금만 받는=💵
E It's a *little *too *big for my *room.|제 방에는 조금 너무 커요.
e It's *made of *leather.|이건 가죽으로 만들었어요.
+ delay
W standby=대기=🧍;connecting flight=연결 항공편=🔗;departure=출발=🛫;on board=탑승한=✈️;lounge=라운지=🛋️;compensation=보상=💵;overnight=하룻밤 동안=🌙;claim tag=수하물표=🏷️
E Your *bag has just been *found.|손님 가방을 방금 찾았습니다.
e *Both the *lounge and the *hotel are *free.|라운지와 호텔 둘 다 무료입니다.
+ guide
W traffic circle=원형 교차로=🔄;uphill=오르막으로=⛰️;on the corner=모퉁이에=📐;keep going=계속 가다=➡️;across the street=길 건너에=🚸;slow down=속도를 줄이다=🐢;you can't miss it=금방 찾을 거예요=👀;wave=손을 흔들다=👋
E Walk *uphill until you *see the *church.|교회가 보일 때까지 오르막으로 걸으세요.
e *Stop *walking when you see the *fountain.|분수가 보이면 걸음을 멈추세요.
+ inn
W host=주인=🧑‍🍳;vacancy=빈방=🚪;courtyard=안뜰=⛲;late arrival=늦은 도착=🌙;bunk bed=이층 침대=🛏️;recommendation=추천=👍;garden view=정원 전망=🌷;homemade=집에서 만든=🏠
E Would it be *possible to *arrive *late?|늦게 도착해도 괜찮을까요?
e I *wish the *room had a *bathtub.|방에 욕조가 있으면 좋겠어요.
+ claim
W traceability=이력 추적=🔗;batch record=제조 기록=📒;recur=다시 일어나다=🔁;containment=확산 방지 조치=🧱;on-site=현장에서=🏭;dispatch=보내다, 파견하다=🚚;reassure=안심시키다=😌;verify=확인하다, 검증하다=✔️
E The *filter must be *damaged.|필터가 손상된 것이 틀림없습니다.
e We *may have *used the *wrong *filter.|저희가 필터를 잘못 썼을 수도 있습니다.
+ due
W lead time=조달 기간=⏳;expedite=빨리 처리하다=⚡;shortage=부족=📉;buffer stock=여유 재고=📦;commit=약속하다=🤞;feasible=실행 가능한=✅;extension=연장=📅;backlog=밀린 일=🗂️
E *If we start *today, we could finish by *Friday.|오늘 시작하면 금요일까지 끝낼 수 있습니다.
e That's *fine as long as you *tell us *early.|일찍 알려 주신다면 괜찮습니다.
+ price
W markup=가격 인상분=📈;bulk order=대량 주문=📦;counteroffer=수정 제안=↩️;margin=이윤=💹;long-term=장기의=🛣️;valid until=~까지 유효한=📅;match a price=가격을 맞추다=🟰;walk away=협상을 접다=🚶
E Your *offer is *five *percent *lower.|제안 가격이 5퍼센트 더 낮습니다.
e If you *pay in *advance, we can *match that *price.|선불로 내시면 그 가격에 맞추겠습니다.
+ change
W phase out=단계적으로 없애다=🌒;alternative=대안=🔀;side-by-side=나란히 비교한=👯;regulation=규정=📜;impact=영향=💥;transition period=전환 기간=⏳;feedback=의견, 반응=💬;trial lot=시험 생산 로트=🧪
E We need *data that *proves it's *safe.|안전을 입증하는 자료가 필요합니다.
e We're *sending *samples so that you can *test them.|시험하실 수 있도록 샘플을 보냅니다.
+ cd
W overlay=오버레이, 층 사이 정렬=🎯;calibrate=교정하다=⚖️;wafer map=웨이퍼 지도=🗺️;edge bead=가장자리 뭉침=⭕;offset=보정값=➕;tool-to-tool=장비 사이의=🔧;humidity=습도=💧;control limit=관리 한계=🚦
E The *shift was *caused by *humidity.|변동은 습도 때문에 생겼습니다.
e *Check *whether the *tool was *calibrated.|장비가 교정됐는지 확인하세요.
+ defect
W bridge=브리지, 패턴이 붙은 결함=🌉;scum=찌꺼기 막=🧼;pinhole=바늘구멍 결함=📍;killer defect=치명 결함=💀;inspect=검사하다=🔎;source=원인, 출처=🌱;collapse=무너지다=🏚️;density=밀도=🔢
E It's *likely to *happen *again.|다시 일어날 가능성이 높습니다.
e *Each *wafer was *inspected *twice.|웨이퍼마다 두 번씩 검사했습니다.
+ window
W under-dose=노광량 부족=🌑;over-dose=노광량 과다=🌕;nominal=기준의=📌;contour=등고선=🗺️;usable=쓸 수 있는=✅;isolated line=고립 라인=➖;dense line=밀집 라인=📶;shrink=줄어들다=🤏
E The *curve *drops here, which means the *focus is *off.|여기서 곡선이 떨어지는데, 이는 초점이 어긋났다는 뜻입니다.
e As this *map *shows, the *center is *safe.|이 지도에서 보듯 중앙은 안전합니다.
+ lwr
W line edge=라인 가장자리=📏;diffusion=확산=🌫️;sensitivity=감도=⚡;blur=흐려짐=🌁;etch=식각하다=🪓;additive=첨가제=🧂;compromise=절충하다=🤝;noise=잡음=📻
E *Although the *noise is *lower, the *dose is *higher.|잡음은 낮아졌지만 노광량은 높아졌습니다.
e *Despite the *cost, it's *worth *trying.|비용이 들지만 해 볼 만합니다.
`;
// 시험 학습 단계. 챕터처럼 단어·문법 단계를 밟고, 마지막에 같은 종류의 문제를 실제로 풀어 본다
const XSTEP = [];
{
  const by = Object.fromEntries(LESSONS.map(l => [l.id, l])), fresh = []; let l, L;
  const words = t => t.split(";").map(x => { const [en, ko, pic = ""] = x.split("="); return { en, ko, pic }; });
  for (const raw of PLUS.trim().split("\n")) {
    const k = raw[0], t = raw.slice(2), f = t.split("|");
    if (k === "#") {
      l = L = { id: f[0], st: +f[1][0], cat: f[1].slice(1), en: f[2], ko: f[3], who: f[4], role: f[5], sit: f[6], part: +f[7], lines: [], words: [], tip: "", g: { ex: [] }, g2: { ex: [] } };
      fresh.push(l);
    } else if (k === "!") {
      const lv = +f[1], i = XSTEP.filter(x => x.x === f[2]).length;
      l = { id: f[0], x: f[2], lv, st: lv + 1, part: lv + 1, no: i + 1, ko: f[3], en: "", prac: f[4], tip: f[5], lines: [], words: [], g: { ex: [] }, g2: { ex: [] }, two: { lines: [] } };
      XSTEP.push(l);
    } else if (k === "+") l = by[t];
    else if (k === "W") l.words.push(...words(t));
    else if (k === "G" || k === "g") Object.assign(k === "G" ? l.g : l.g2, { title: f[0], form: f[1], desc: f[2] });
    else if (k === "X" || k === "x") [(k === "X" ? l.g : l.g2).bad, (k === "X" ? l.g : l.g2).good] = f;
    else if (k === "E" || k === "e") (k === "E" ? l.g : l.g2).ex.push({ en: f[0], ko: f[1] });
    else if (k === "T") l.tip = t;
    else if (k === "D") l.two = { ...l, id: l.id + "+", main: l, ko: f[0], sit: f[1], lines: [] };
    else if (k === "A" || k === "B") l.lines.push({ me: k === "B", en: f[0], ko: f[1] });
    else if (k === "a" || k === "b") l.two.lines.push({ me: k === "b", en: f[0], ko: f[1] });
  }
  for (const x of fresh) { PARTS5[x.part].list.push(x); x.base = 8; Object.assign(x.two, { part: x.part, words: x.words, g: x.g, g2: x.g2, tip: x.g2.desc }); }
  // 챕터 번호는 단계 순서대로 다시 매긴다. 어린이 코스는 따로 센다
  LESSONS.length = 0; let n = 0;
  for (const p of PARTS5) p.list.forEach((x, i) => { x.no = p.no === "어린이" ? i + 1 : ++n; x.two.no = x.no; LESSONS.push(x); });
}
