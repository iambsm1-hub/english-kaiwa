// 회화 대본. *단어 = 문장 강세(세게 읽는 말), " / " = 끊어 읽는 자리
// # id|난이도(1~3)+주제|역 이름|한국어 제목|상대 이름|상대 역할|상황
// A 상대 대사|뜻   B 내 대사|뜻   V 단어|뜻   T 포인트
const STAGES = [
  ["초급", "짧은 문장으로 인사하고 묻고 부탁하기", "A1~A2"],
  ["중급", "상황을 설명하고 조율하기", "A2~B1"],
  ["고급", "의견·협상·돌발 상황에 대응하기", "B2~C1"],
  ["어린이", "7살 아이가 쉬운 낱말로 짧게 주고받기", "Pre-A1"]
];
const CATS = ["일상", "쇼핑", "길찾기", "취미", "여행·음식", "비즈니스", "반도체 PR"];
const SCRIPT = `
# hello|1일상|Hello!|인사하고 이름 말하기|에이미|영어 교실 옆자리 학생|영어 교실 첫날, 옆자리 사람과 인사합니다.
A *Hello! I'm *Amy.|안녕하세요! 저는 에이미예요.
B *Hi, Amy. I'm *Jun.|안녕하세요, 에이미. 저는 준이에요.
A Are you a *student?|학생이세요?
B *No, I'm *not. I'm an *engineer.|아니요. 저는 엔지니어예요.
A *Nice to meet you, Jun.|만나서 반가워요, 준.
B Nice to meet *you, too.|저도 만나서 반가워요.
T 처음 만나면 "Nice to meet you.", 이미 아는 사이면 "Good to see you."라고 합니다.
# family|1일상|This Is My Family|가족 소개하기|에이미|영어 교실 친구|휴대폰 속 가족사진을 보여 줍니다.
A *Who is this?|이분은 누구예요?
B This is my *mother. She's a *teacher.|저희 어머니예요. 선생님이세요.
A She looks *kind. And is *he your *brother?|친절해 보이세요. 그리고 이분은 형제예요?
B *Yes, he is. He's *twenty *years old.|네. 스무 살이에요.
A Is he *tall?|키가 커요?
B Yes, he's *very tall. We're a *happy family.|네, 아주 커요. 우리는 화목한 가족이에요.
T brother는 형, 오빠, 남동생을 모두 뜻합니다. 굳이 나눌 때만 older brother, younger brother라고 합니다.
# thing|1쇼핑|What's This?|물건 이름 묻기|주인|기념품 가게 주인|기념품 가게에서 처음 보는 물건을 발견했습니다.
B Excuse me. *What's *this?|실례합니다. 이건 뭐예요?
A It's a *candle. It smells like an *orange.|양초예요. 오렌지 향이 나요.
B Oh, *nice. And what's *that?|오, 좋네요. 그럼 저건 뭐예요?
A *That's a *music box.|저건 오르골이에요.
B Is it *old?|오래된 거예요?
A *No, it's *new.|아니요, 새 거예요.
B It's *beautiful. *Thank you.|예쁘네요. 감사합니다.
T 가까운 것은 this, 떨어져 있는 것은 that입니다. 대답할 때는 둘 다 It's로 시작할 수 있습니다.
# where|1일상|Where Is My Phone?|물건 위치 말하기|샘|함께 사는 룸메이트|나가기 직전, 휴대폰이 보이지 않습니다.
B *Where is my *phone?|내 휴대폰 어디 있지?
A Is it in your *bag?|가방 안에 있어?
B *No, it isn't.|아니, 없어.
A Is it on the *table?|테이블 위에 있어?
B No. My *keys are on the table, / but my phone *isn't.|아니. 열쇠는 테이블 위에 있는데 휴대폰은 없어.
A *Look! It's *under the *chair.|봐! 의자 아래에 있어.
B Oh, *there it is. *Thanks, Sam!|아, 저기 있네. 고마워, 샘!
T 찾던 물건을 발견하면 "There it is!"라고 합니다. 여러 개면 "There they are!"입니다.
# time|1일상|What Time Is It?|시간 묻고 답하기|직원|영화관 매표소 직원|영화 시작 시간을 확인합니다.
B Excuse me. What *time is it?|실례합니다. 지금 몇 시예요?
A It's *two *thirty.|2시 30분이에요.
B What time is the *movie?|영화는 몇 시예요?
A It's at *three o'clock.|3시예요.
B Is it on the *second floor?|2층에서 하나요?
A *Yes, it is. In room *five.|네. 5관이에요.
B *Great. *Thank you.|좋네요. 감사합니다.
T 시각은 시와 분을 차례로 읽으면 됩니다. 2:30은 two thirty, 7:05는 seven oh five입니다.
# routine|1일상|My Day|하루 일과 말하기|에이미|영어 교실 친구|서로의 하루에 대해 이야기합니다.
A What time do you *get *up?|몇 시에 일어나요?
B I get up at *six. I eat *breakfast at *seven.|6시에 일어나요. 7시에 아침을 먹어요.
A That's *early! *How do you go to *work?|일찍이네요! 출근은 어떻게 해요?
B I take the *bus. I start work at *nine.|버스를 타요. 9시에 일을 시작해요.
A What do you do in the *evening?|저녁에는 뭐 해요?
B I *cook dinner / and study *English.|저녁을 요리하고 영어를 공부해요.
T at은 시각(at six), in은 하루의 부분(in the evening), on은 요일(on Monday)과 함께 씁니다. 밤만 at night입니다.
# like|1여행·음식|Do You Like Coffee?|좋아하는 음식 말하기|에이미|영어 교실 친구|쉬는 시간에 간식을 고릅니다.
A Do you like *coffee?|커피 좋아해요?
B *Yes, I *do. I drink it every *morning.|네, 좋아해요. 매일 아침 마셔요.
A Do you like *spicy food?|매운 음식 좋아해요?
B *No, I *don't. I like *sweet food.|아니요. 단 음식을 좋아해요.
A *Me, too! Do you want some *cake?|저도요! 케이크 좀 먹을래요?
B *Yes, please. It looks *delicious.|네, 주세요. 맛있어 보여요.
T "저도요"는 "Me, too."입니다. 상대가 "I don't like ~"라고 했을 때는 "Me, neither."로 답합니다.
# she|1일상|What Does She Do?|다른 사람에 대해 말하기|샘|함께 사는 룸메이트|룸메이트가 내 친구에 대해 묻습니다.
A Who's your friend *Mina? What does she *do?|친구 미나가 누구야? 무슨 일을 해?
B She's a *nurse. She works at a *hospital.|간호사야. 병원에서 일해.
A Does she *live near *here?|이 근처에 살아?
B *No, she *doesn't. She lives in *Busan.|아니. 부산에 살아.
A Does she speak *English?|영어 해?
B *Yes, she *does. She studies *every day.|응, 해. 매일 공부하거든.
T "What does she do?"는 직업을 묻는 말입니다. 답은 "She's a nurse."나 "She works at ~."으로 합니다.
# cost|1쇼핑|How Much Is It?|가격과 개수 말하기|상인|과일 가게 상인|시장에서 과일을 삽니다.
B Hi. How *much are these *apples?|안녕하세요. 이 사과 얼마예요?
A They're one *dollar *each.|한 개에 1달러예요.
B And how much is this *melon?|이 멜론은 얼마예요?
A It's *six dollars. How *many apples do you *want?|6달러예요. 사과는 몇 개 드릴까요?
B *Five apples, please. And *one melon.|사과 다섯 개 주세요. 멜론도 하나요.
A That's *eleven dollars.|11달러입니다.
B *Here you are.|여기 있습니다.
T 물건을 건네며 "여기 있습니다"는 "Here you are." 또는 "Here you go."입니다.
# there|1길찾기|Is There a Bank Near Here?|주변 장소 묻기|주민|산책 중인 동네 주민|낯선 동네에서 은행을 찾습니다.
B Excuse me. *Is there a *bank near here?|실례합니다. 이 근처에 은행이 있나요?
A *Yes, there *is. It's on *Main Street.|네, 있어요. 메인 스트리트에 있어요.
B Is it next to the *post office?|우체국 옆인가요?
A *No, it's *across from the post office.|아니요, 우체국 맞은편이에요.
B Are there any *restaurants there?|거기 식당도 있나요?
A Yes, there are *two. They're both *good.|네, 두 곳 있어요. 둘 다 좋아요.
B *Thank you very much.|정말 감사합니다.
T next to(옆), across from(맞은편), between A and B(사이) 세 개면 웬만한 위치는 설명됩니다.
# can|1취미|Can You Swim?|할 수 있는 것 말하기|에이미|영어 교실 친구|여름 계획을 이야기합니다.
A Can you *swim?|수영할 줄 알아요?
B *Yes, I *can. But I can't swim very *fast.|네. 하지만 아주 빨리는 못 해요.
A I *can't swim at *all. Can you *teach me?|저는 전혀 못 해요. 가르쳐 줄 수 있어요?
B *Sure! Can you come on *Sunday?|그럼요! 일요일에 올 수 있어요?
A *Yes, I can. What do I *need?|네. 뭐가 필요해요?
B You need a *swimsuit and a *towel.|수영복이랑 수건이 필요해요.
T can은 약하게 [컨], can't는 [캔트]로 세게 읽습니다. 헷갈리면 상대가 반대로 들을 수 있으니 can't를 분명히 강조하세요.
# now|1일상|What Are You Doing?|지금 하는 일 말하기|샘|함께 사는 룸메이트|밖에 있는 룸메이트에게서 전화가 왔습니다.
A Hi, Jun. What are you *doing?|안녕, 준. 뭐 하고 있어?
B I'm *cooking dinner. Where are *you?|저녁 요리하고 있어. 너는 어디야?
A I'm on the *bus. I'm coming *home.|버스 안이야. 집에 가는 중이야.
B *Good. I'm making *pasta.|잘됐다. 파스타 만들고 있어.
A *Great! Is it *raining there?|좋아! 거기 비 와?
B *Yes, it is. Do you have an *umbrella?|응, 와. 우산 있어?
A *No, but I'm *okay. See you *soon!|아니, 그래도 괜찮아. 이따 봐!
T 듣는 사람 쪽으로 가는 것은 come입니다. "지금 가요"는 "I'm going."이 아니라 "I'm coming."입니다.
# past|1일상|What Did You Do Yesterday?|어제 한 일 말하기|에이미|영어 교실 친구|어제 있었던 일을 이야기합니다.
A What did you do *yesterday?|어제 뭐 했어요?
B I went to the *beach with my *family.|가족이랑 바닷가에 갔어요.
A *Nice! Was it *cold?|좋네요! 추웠어요?
B *No, it wasn't. It was *warm and *sunny.|아니요. 따뜻하고 맑았어요.
A What did you *eat?|뭐 먹었어요?
B We ate *fish. It was *really good.|생선을 먹었어요. 정말 맛있었어요.
A Did you *swim?|수영했어요?
B *No, I didn't. I just *walked.|아니요. 그냥 걸었어요.
T 자주 쓰는 동사일수록 과거형이 불규칙합니다. go-went, eat-ate, have-had, see-saw, buy-bought부터 외우세요.
# future|1취미|Any Plans for Tomorrow?|내일 계획 말하기|샘|함께 사는 룸메이트|금요일 밤, 주말 계획을 이야기합니다.
A What are you going to do *tomorrow?|내일 뭐 할 거야?
B I'm going to clean my *room.|방 청소할 거야.
A *All *day?|하루 종일?
B *No, just in the *morning. Then I'm going to see a *movie.|아니, 오전에만. 그다음에 영화 볼 거야.
A Can I come *with you?|같이 가도 돼?
B Of *course! Let's meet at *two.|물론이지! 2시에 만나자.
T 말할 때 going to는 흔히 gonna[거나]처럼 들립니다. 들을 때 알아두고, 글로는 going to라고 쓰세요.
# weather|1일상|How's the Weather?|날씨 이야기하기|이웃|아파트 이웃|엘리베이터에서 이웃을 만났습니다.
A Good *morning! It's *cold today.|좋은 아침이에요! 오늘 춥네요.
B *Yes, it's *very cold. Is it *windy outside?|네, 아주 춥네요. 밖에 바람 불어요?
A *Yes, it is. You need a *coat.|네, 불어요. 코트가 필요해요.
B *Thanks. How's the weather *tomorrow?|고마워요. 내일 날씨는 어때요?
A It's going to *snow!|눈이 올 거래요!
B *Really? I *love snow.|정말요? 저는 눈을 정말 좋아해요.
A *Me, too. Have a nice *day!|저도요. 좋은 하루 보내세요!
T 날씨는 영어권에서 가장 무난한 대화 주제입니다. "It's cold today, isn't it?"처럼 말을 걸어 보세요.
# sick|1일상|I Don't Feel Well|아프다고 말하기|제이크|같은 팀 동료|출근했는데 몸이 좋지 않습니다.
A Are you *okay? You look *tired.|괜찮아요? 피곤해 보여요.
B I don't feel *well. I have a *headache.|몸이 안 좋아요. 두통이 있어요.
A Oh, *no. Do you have a *fever?|저런. 열은 있어요?
B *Yes, a *little.|네, 조금요.
A You should go *home and *rest.|집에 가서 쉬는 게 좋겠어요.
B You're *right. I need some *medicine.|맞아요. 약이 좀 필요해요.
A Take *care. *Feel better soon!|몸조심해요. 빨리 나아요!
T 아픈 사람에게는 "Feel better soon!"이나 "Take care."라고 합니다. "Are you okay?"는 걱정될 때 먼저 묻는 말입니다.
# meet|1일상|Nice to Meet You|처음 만나 인사하기|해나|이웃집에 사는 직장인|이사 온 날, 복도에서 이웃을 만났습니다.
A Hi there! I don't think we've *met. I'm *Hannah, from next *door.|안녕하세요! 처음 뵙는 것 같네요. 옆집 사는 해나예요.
B Hi, I'm *Jun. Nice to *meet you.|안녕하세요, 준입니다. 만나서 반가워요.
A Nice to meet *you, too. Where are you *from?|저도 반가워요. 어디서 오셨어요?
B I'm from *Korea. I *just moved in / *yesterday.|한국에서 왔어요. 어제 막 이사 왔어요.
A Oh, *welcome! What do you *do?|아, 환영해요! 무슨 일 하세요?
B I work for a *semiconductor company.|반도체 회사에서 일해요.
A That sounds *interesting. Let me *know / if you need any *help.|재미있겠네요. 도움이 필요하면 말씀하세요.
B *Thank you. That's very *kind of you.|감사합니다. 정말 친절하시네요.
V move in|이사 들어오다
V next door|옆집, 옆집에
V Let me know|알려 주세요
T "What do you do?"는 "지금 뭐 해요?"가 아니라 직업을 묻는 말입니다. "I work for + 회사", "I work in + 분야"로 답합니다.
# cafe|1여행·음식|At the Café|카페에서 주문하기|점원|카페 점원|출근 전에 커피를 한 잔 사려고 합니다.
A Hi, what can I *get for you?|안녕하세요, 무엇을 드릴까요?
B Can I get an iced *Americano, please?|아이스 아메리카노 한 잔 주시겠어요?
A Sure. What *size would you like?|네. 사이즈는 어떻게 하시겠어요?
B *Medium, please.|미디엄으로 주세요.
A For *here / or to *go?|드시고 가세요, 가져가세요?
B To *go, please.|가져갈게요.
A Anything *else?|더 필요하신 건 없으세요?
B *No, that's *all. Can I pay by *card?|아니요, 그게 다예요. 카드로 계산해도 되나요?
V to go|포장으로
V for here|매장에서 먹고 가는
V That's all|그게 전부예요
T 주문은 "Can I get ~, please?" 하나면 충분합니다. "Give me ~"는 명령처럼 들릴 수 있습니다. 영국에서는 to go 대신 takeaway라고 합니다.
# way|1길찾기|Asking the Way|길 물어보기|행인|역 근처를 걷던 행인|처음 가는 동네에서 역을 찾고 있습니다.
B *Excuse me. How do I get to the *station?|실례합니다. 역에 어떻게 가나요?
A The station? Go *straight down this street.|역이요? 이 길로 쭉 가세요.
B Go *straight. Is it *far from here?|쭉이요. 여기서 먼가요?
A No, about five *minutes on *foot. Turn *right at the *traffic lights.|아니요, 걸어서 5분쯤이요. 신호등에서 오른쪽으로 도세요.
B Turn *right at the *lights. *Got it.|신호등에서 오른쪽이요. 알겠습니다.
A You'll see a big *bank. The station is *next to it.|큰 은행이 보일 거예요. 역은 바로 옆이에요.
B Thank you *so much for your help.|도와주셔서 정말 감사합니다.
V go straight|직진하다
V on foot|걸어서
V traffic lights|신호등
T 들은 말을 짧게 되풀이하면(Turn right at the lights.) 확인도 되고 생각할 시간도 생깁니다. 업무 회의에서도 그대로 쓰는 습관입니다.
# shop|1쇼핑|At the Checkout|마트에서 계산하기|점원|마트 계산원|퇴근길에 마트에서 저녁거리를 샀습니다.
A Hi, did you find everything *okay?|안녕하세요, 찾으시는 건 다 있으셨어요?
B *Yes, thank you.|네, 감사합니다.
A Do you need a *bag?|봉투 필요하세요?
B No, *thanks. I have my *own.|아니요, 괜찮아요. 제 것이 있어요.
A Your total is *eighteen *fifty.|총 18달러 50센트입니다.
B I'll pay by *card.|카드로 낼게요.
A Go ahead and *tap here. Would you like your *receipt?|여기에 대 주세요. 영수증 드릴까요?
B *Yes, please. Have a good *evening.|네, 주세요. 좋은 저녁 보내세요.
V total|합계
V tap|(카드를) 갖다 대다
V receipt|영수증 (p는 소리 나지 않음)
T 권유에는 "Yes, please." 또는 "No, thanks."로 답합니다. "Yes."만 말하면 무뚝뚝하게 들립니다. 18.50은 eighteen fifty로 읽습니다.
# dine|2여행·음식|Dinner Reservation|식당 예약하고 주문하기|점원|레스토랑 직원|동료와 저녁을 먹으러 왔습니다.
A Good evening. Do you have a *reservation?|안녕하세요. 예약하셨나요?
B Yes, a table for *two at *seven, / under the name *Kim.|네, 김이라는 이름으로 7시에 두 명 예약했습니다.
A Right this *way, please. Here are your *menus.|이쪽으로 오세요. 메뉴판 여기 있습니다.
B Thanks. What do you *recommend?|감사합니다. 추천하실 만한 게 있나요?
A Our grilled *salmon is very *popular tonight.|오늘은 연어구이가 아주 인기 있어요.
B I'll *have that, / and my colleague would like the *steak, / medium *rare.|저는 그걸로 하고, 동료는 스테이크를 미디엄 레어로 부탁해요.
A Excellent. Do you have any food *allergies?|좋습니다. 음식 알레르기가 있으신가요?
B Yes, I'm allergic to *shrimp. Could you make *sure / there's *none in my dish?|네, 새우 알레르기가 있어요. 제 음식에 안 들어가게 해 주시겠어요?
V under the name|~라는 이름으로
V be allergic to|~에 알레르기가 있다
V make sure|확실히 하다
T 주문할 때는 "I'll have ~"가 가장 자연스럽습니다. "Could you make sure ~?"는 업무에서 꼭 지켜야 할 일을 부탁할 때도 그대로 씁니다.
# hotel|2여행·음식|Hotel Check-in|호텔 체크인하기|프런트 직원|비즈니스호텔 프런트 직원|출장지 호텔에 도착했습니다.
A Welcome. Are you checking *in?|어서 오세요. 체크인하시나요?
B Yes, I have a reservation for *two *nights, / under *Kim.|네, 김으로 2박 예약했습니다.
A May I see your *passport / and a *credit card?|여권과 신용카드를 보여 주시겠어요?
B Here you *are. What time is *breakfast *served?|여기 있습니다. 조식은 몇 시에 나오나요?
A From six *thirty to *ten, / on the *first floor.|6시 반부터 10시까지, 1층에서요.
B Could I leave my *luggage here / *after I check *out?|체크아웃한 뒤에 짐을 맡겨도 될까요?
A Of *course. We can keep it until the *evening.|물론입니다. 저녁까지 맡아 드릴 수 있어요.
B That would be a *big *help. And what's the *Wi-Fi password?|큰 도움이 되겠네요. 그리고 와이파이 비밀번호가 뭔가요?
V luggage|짐 (셀 수 없는 명사)
V check out|체크아웃하다
V be served|(음식이) 제공되다
T luggage는 셀 수 없어 a luggage나 luggages라고 하지 않습니다. 개수를 말할 때는 two pieces of luggage입니다. 영국에서 1층은 ground floor입니다.
# drug|2일상|At the Pharmacy|약국에서 증상 설명하기|약사|동네 약국 약사|어제부터 몸이 좋지 않습니다.
A Hello. How can I *help you today?|안녕하세요. 어떻게 도와드릴까요?
B I've had a sore *throat since *yesterday, / and I have a slight *fever.|어제부터 목이 아프고 미열이 있어요.
A I'm sorry to *hear that. Do you have a *cough?|저런, 기침도 나세요?
B A *little, / but no *runny *nose.|조금요, 콧물은 안 나고요.
A Are you taking any other *medication?|복용 중인 다른 약이 있나요?
B *No, nothing. How *often should I *take this?|아니요, 없어요. 이건 얼마나 자주 먹어야 하나요?
A One tablet, *three times a *day, / after *meals.|한 알씩 하루 세 번, 식후에 드세요.
B Will it make me *sleepy? I have to *drive tomorrow.|먹으면 졸린가요? 내일 운전해야 해서요.
V sore throat|목 통증
V runny nose|콧물
V medication|약, 복용약
T 어제 시작해 지금도 계속되는 증상은 "I've had ~ since yesterday"로 말합니다. "I have ~ since yesterday"는 한국인이 자주 하는 실수입니다.
# card|1비즈니스|First Meeting|명함 교환과 첫인사|에밀리|고객사 구매 담당자|고객사 회의실에서 처음 만났습니다.
A Hello, I'm Emily *Carter / from *purchasing.|안녕하세요, 구매팀 에밀리 카터입니다.
B Hi, Emily. I'm Jun *Kim. It's a *pleasure to meet you.|안녕하세요, 에밀리. 김준입니다. 만나 뵙게 되어 반갑습니다.
A Thank you for *coming all this *way.|먼 길 와 주셔서 감사합니다.
B Thank you for *having us. Here's my *card.|초대해 주셔서 감사합니다. 제 명함입니다.
A Thanks. How was your *flight?|감사합니다. 비행은 어떠셨어요?
B It was *good, thank you. A little *long.|좋았습니다. 조금 길었지만요.
A Can I get you some *coffee?|커피 좀 드릴까요?
B Yes, *please. That would be *great.|네, 부탁드려요. 그럼 좋겠네요.
V purchasing|구매 (부서)
V a pleasure|기쁨, 반가운 일
V Thank you for having us|초대해 주셔서 감사합니다
T 영어권에서는 첫인사 뒤 대개 이름(first name)으로 부릅니다. 격식이 필요하면 Ms. Carter처럼 성에 Mr./Ms.를 붙이고, 이름에 붙여 Ms. Emily라고 하지는 않습니다.
# clean|1반도체 PR|In the Cleanroom|클린룸에서 작업 지시 주고받기|마크|현장 장비 담당자|현장에서 도포 평가를 함께 진행합니다.
A Is the *wafer ready?|웨이퍼 준비됐나요?
B *Yes, it's on the *coater.|네, 코터에 올려놨어요.
A Good. What's the *spin speed?|좋아요. 회전수는 얼마예요?
B It's fifteen *hundred rpm.|1,500rpm이에요.
A OK. Please *measure the film *thickness.|네. 막 두께를 측정해 주세요.
B The film is a little *thick. I'll *increase the speed.|막이 조금 두꺼워요. 회전수를 올릴게요.
A Good *idea. *Write it down, please.|좋은 생각이에요. 기록해 주세요.
B *Sure. I'll run *one more wafer.|네. 웨이퍼 한 장 더 돌려 볼게요.
V film thickness|막 두께
V increase|올리다, 늘리다
V write down|적어 두다
T 스핀 코팅은 회전수를 올리면 막이 얇아집니다. 지금 바로 하겠다고 말할 때는 "I'll + 동사"를 씁니다. 1500은 fifteen hundred로 읽으면 편합니다. 수치는 예시입니다.
# promise|1일상|Making Plans|친구와 약속 잡기|올리비아|같은 언어 교환 모임 친구|주말에 만날 약속을 잡습니다.
A Are you *free this *Saturday?|이번 토요일에 시간 있어?
B *Yes, I am. *Why?|응, 있어. 왜?
A Do you want to have *lunch together?|같이 점심 먹을래?
B *Sounds *good! What *time?|좋아! 몇 시에?
A How about *noon?|정오 어때?
B Noon is *fine. *Where should we *meet?|정오 좋아. 어디서 만날까?
A Let's meet in front of the *station.|역 앞에서 만나자.
B *Great. See you on *Saturday!|좋아. 토요일에 봐!
V free|시간이 있는
V noon|정오
V in front of|~ 앞에
T 제안은 "How about ~?", 수락은 "Sounds good!"이 기본입니다. promise는 "맹세"에 가까우니 만날 약속은 plans라고 합니다. (I have plans. 약속이 있어요.)
# clothes|1쇼핑|Trying On Clothes|옷 입어 보고 사기|점원|옷 가게 점원|마음에 드는 셔츠를 찾았습니다.
A Hi, are you *looking for anything?|안녕하세요, 찾으시는 거 있으세요?
B Can I try this *on?|이거 입어 봐도 되나요?
A Sure. The *fitting room is over *there.|네. 탈의실은 저쪽이에요.
B It's a little *small. Do you have a *larger size?|조금 작네요. 더 큰 사이즈 있나요?
A *Yes, here's a *large.|네, 여기 라지요.
B This one fits *well. How *much is it?|이건 잘 맞네요. 얼마예요?
A It's *thirty dollars. It's on *sale today.|30달러예요. 오늘 할인 중이에요.
B *Great. I'll *take it.|잘됐네요. 이걸로 할게요.
V try on|입어 보다
V fitting room|탈의실
V on sale|할인 중인
T 사겠다고 할 때는 "I'll take it."입니다. 구경만 할 때는 "I'm just looking, thanks."라고 하면 됩니다.
# train|1길찾기|On the Subway|지하철 타는 곳 묻기|역무원|지하철역 역무원|처음 가는 역에서 지하철을 타려고 합니다.
B Excuse me. Which line goes to *Central Park?|실례합니다. 센트럴 파크에 가는 노선이 뭐예요?
A Take the *blue line.|파란색 노선을 타세요.
B Which *platform is it?|몇 번 승강장이에요?
A *Platform *two. Go *down those *stairs.|2번 승강장이요. 저 계단으로 내려가세요.
B How many *stops is it?|몇 정거장이에요?
A It's *four stops.|네 정거장이에요.
B Where can I buy a *ticket?|표는 어디서 살 수 있나요?
A You can use the *machine / over *there.|저쪽에 있는 기계를 쓰시면 돼요.
V line|노선
V platform|승강장
V stop|정거장
T "Which line goes to ~?"만 알면 어느 도시에서든 통합니다. 대화 속 노선은 예시입니다. 미국은 subway, 런던은 the Tube라고 합니다.
# hobby|1취미|Talking about Hobbies|취미 묻고 답하기|벤|요리 교실에서 만난 사람|쉬는 시간에 서로의 취미를 이야기합니다.
A So, what do you do for *fun?|그럼, 취미로 뭐 하세요?
B I like listening to *music. How about *you?|음악 듣는 걸 좋아해요. 그쪽은요?
A I love *cooking. What *kind of music do you like?|저는 요리를 정말 좋아해요. 어떤 음악을 좋아하세요?
B I like *jazz. I *often listen to it at *night.|재즈를 좋아해요. 밤에 자주 들어요.
A *Nice. Do you *play anything?|멋지네요. 연주하는 악기도 있어요?
B I play the *piano a little, / but I'm not very *good.|피아노를 조금 치는데 잘하지는 못해요.
A I'd love to *hear you play *sometime.|언젠가 꼭 들어 보고 싶네요.
B *Maybe after some more *practice!|연습을 좀 더 하고 나서요!
V for fun|재미로, 취미로
V what kind of|어떤 종류의
V practice|연습
T 실제 대화에서는 "What's your hobby?"보다 "What do you do for fun?"을 많이 씁니다. 답은 "I like + 동사ing"로 하면 됩니다.
# sports|1취미|At the Gym|같이 운동하자고 하기|소피아|같은 헬스장에 다니는 사람|헬스장에서 자주 보는 사람과 이야기합니다.
A Hi! Do you come here *often?|안녕하세요! 여기 자주 오세요?
B Yes, *three times a *week.|네, 일주일에 세 번이요.
A *Wow. Do you play any *sports?|와. 하는 운동 있으세요?
B I play *tennis on *weekends.|주말에 테니스를 쳐요.
A Really? I've *never *tried it.|정말요? 저는 한 번도 안 해 봤어요.
B Do you want to *play with me *sometime?|언제 저랑 같이 쳐 보실래요?
A I'd *love to! Is it *difficult?|좋아요! 어려운가요?
B Not *really. I can *teach you.|별로요. 제가 가르쳐 드릴게요.
V three times a week|일주일에 세 번
V I've never tried it|해 본 적이 없다
V Not really|별로 그렇지 않다
T 구기 종목은 play(play tennis), 혼자 하는 운동은 do(do yoga), -ing 운동은 go(go swimming)와 함께 씁니다.
# office|1비즈니스|First Week at Work|출퇴근 인사와 간단한 부탁|제이크|같은 팀 선배|해외 사무실에서 보내는 첫 주입니다.
A Good *morning, Jun. How's it *going?|좋은 아침이에요, 준. 어때요?
B Good *morning. Pretty *good, thanks. And *you?|좋은 아침입니다. 좋아요, 고마워요. 선배님은요?
A *Not bad. Do you have a *minute?|나쁘지 않아요. 잠깐 시간 돼요?
B *Sure. What's *up?|그럼요. 무슨 일이세요?
A Could you *print this for the *meeting?|회의용으로 이것 좀 출력해 줄래요?
B No *problem. How many *copies do you need?|그럼요. 몇 부 필요하세요?
A *Five, please. *Thanks a lot.|다섯 부요. 정말 고마워요.
B You're *welcome. I'll bring them right *over.|천만에요. 바로 가져다드릴게요.
V Do you have a minute?|잠깐 시간 있어요?
V copy|(인쇄물) 부
V right over|바로 (그쪽으로)
T "How's it going?"은 가벼운 인사라 "Pretty good, thanks."면 됩니다. 퇴근할 때는 "See you tomorrow."라고 합니다. "수고하셨습니다"에 딱 맞는 영어 표현은 없습니다.
# safety|1반도체 PR|Chemical Safety|약품 취급 기본 확인하기|마크|현장 안전 담당자|레지스트를 다루기 전에 안전 규칙을 확인합니다.
A Before we *start, / please put on your *gloves.|시작하기 전에 장갑을 껴 주세요.
B *OK. Do I need *goggles, too?|네. 보안경도 필요한가요?
A *Yes, *always. *Never open the bottle / without them.|네, 항상이요. 보안경 없이는 절대 병을 열지 마세요.
B I *understand. *Where should I open it?|알겠습니다. 어디서 열어야 하나요?
A *Only under the *fume hood.|반드시 흄 후드 안에서만요.
B And where does the *waste go?|폐액은 어디에 버리나요?
A In the *red container. If you *spill anything, / *call me right away.|빨간 용기에요. 뭐든 쏟으면 바로 저를 부르세요.
B *Got it. I'll be *careful.|알겠습니다. 조심하겠습니다.
V put on|착용하다
V fume hood|흄 후드, 배기 후드
V spill|쏟다
T 안전 지시는 always, never, only처럼 분명한 말로 합니다. 용기 색은 예시이며, 실제 취급은 반드시 해당 제품의 SDS와 현장 규정을 따르세요.
# electro|2쇼핑|Comparing Electronics|가전 비교하고 사기|점원|전자제품 매장 점원|이어폰을 고르며 점원에게 설명을 듣습니다.
A Can I help you *find something?|찾으시는 거 도와드릴까요?
B Yes, I'm looking for wireless *earbuds. What's the *difference between these *two?|네, 무선 이어폰을 찾고 있어요. 이 둘은 뭐가 다른가요?
A *This one has better *noise canceling, / but *that one has a longer *battery life.|이쪽은 노이즈 캔슬링이 더 좋고, 저쪽은 배터리가 더 오래가요.
B How long does the battery *last?|배터리가 얼마나 가나요?
A About *ten hours / on a single *charge.|한 번 충전하면 열 시간쯤이요.
B That's *long enough for a *flight. Does it come with a *warranty?|비행기에서 쓰기에 충분하네요. 보증이 있나요?
A Yes, a one-year *warranty is *included.|네, 1년 보증이 포함돼 있어요.
B Then I'll *go with this one. Could you check if it's in *stock?|그럼 이걸로 할게요. 재고가 있는지 확인해 주시겠어요?
V battery life|배터리 사용 시간
V warranty|품질 보증
V in stock|재고가 있는
T last는 "지속되다"라는 동사입니다. 여러 개 중에서 고를 때는 "I'll go with this one."이 자연스럽습니다.
# transfer|2길찾기|Changing Trains|환승과 막차 확인하기|역무원|환승역 역무원|늦은 저녁, 숙소까지 갈 방법을 확인합니다.
B Excuse me, what's the *best way to get to the *airport hotel?|실례합니다, 공항 호텔까지 가는 가장 좋은 방법이 뭔가요?
A Take the *green line / and *change at *Union Station.|초록색 노선을 타고 유니언역에서 갈아타세요.
B Change at *Union Station. And *which line do I take from *there?|유니언역에서 갈아타고요. 거기서는 무슨 노선을 타나요?
A The airport *express. But the *last train leaves at *eleven *forty.|공항 급행이요. 그런데 막차가 11시 40분에 떠나요.
B Do you think I can still *make it?|아직 탈 수 있을까요?
A Yes, if you *hurry. You've got about *twenty minutes.|네, 서두르시면요. 20분쯤 남았어요.
B Just in *case I *miss it, / is there a *night bus?|혹시 놓칠 경우에 대비해서, 심야 버스가 있나요?
V change (trains)|갈아타다
V make it|시간 안에 가다, 해내다
V just in case|만약을 대비해
T "Can I make it?"은 시간에 맞출 수 있는지 묻는 말입니다. 회의 참석 여부도 "Can you make it?"으로 묻습니다. 대화 속 노선과 시각은 예시입니다.
# chat|2취미|Weekend Small Talk|주말 이야기 나누기|댄|옆자리 동료|월요일 아침, 동료가 말을 걸어옵니다.
A Morning! How was your *weekend?|좋은 아침! 주말 어땠어요?
B It was *great, thanks. I went *hiking with some *friends.|아주 좋았어요. 친구들이랑 등산 갔었어요.
A Oh, *nice! Where did you *go?|오, 좋네요! 어디로 갔어요?
B A mountain just *outside the city. The *view from the top was *amazing.|도시 바로 밖에 있는 산이요. 정상에서 본 경치가 굉장했어요.
A I haven't been hiking in *years. Was it *hard?|저는 등산 안 간 지 몇 년 됐어요. 힘들었어요?
B The *last part was pretty *steep, / but it was *worth it. How about *you?|마지막이 꽤 가팔랐는데 그럴 만한 가치가 있었어요. 댄은요?
A I just stayed *home / and caught up on *sleep.|그냥 집에서 밀린 잠을 잤어요.
B That sounds *nice, too. *Sometimes that's what you *need.|그것도 좋네요. 가끔은 그런 게 필요하죠.
V steep|가파른
V be worth it|그럴 만한 가치가 있다
V catch up on sleep|밀린 잠을 자다
T 대답 뒤에 정보를 하나 더 붙이고 "How about you?"로 되물으면 대화가 이어집니다. 스몰토크에서 가장 중요한 기술입니다.
# phone|2비즈니스|Answering the Phone|업무 전화 받기|그레이스|거래처 영업 담당자|담당자가 자리를 비운 사이 전화가 왔습니다.
A Hello, this is Grace *Miller from *Northfield. May I speak to Ms. *Park?|안녕하세요, 노스필드의 그레이스 밀러입니다. 박 선생님과 통화할 수 있을까요?
B I'm *afraid she's in a *meeting right now.|죄송하지만 지금 회의 중이십니다.
A I see. When will she be *available?|그렇군요. 언제 통화가 가능할까요?
B She should be back around *three. Would you like to leave a *message?|3시쯤 돌아오실 거예요. 메시지를 남기시겠어요?
A Yes, please. Could you ask her to *call me *back / about the *delivery date?|네. 납품 날짜 건으로 다시 전화해 달라고 전해 주시겠어요?
B *Certainly. Could I have your *number, please?|알겠습니다. 전화번호를 알려 주시겠어요?
A It's five five five, *zero one *two *three.|555-0123입니다.
B Let me *read that *back: / five five five, zero one two *three. I'll *pass on the message.|다시 읽어 드리겠습니다. 555-0123. 메시지 전해 드리겠습니다.
V I'm afraid|죄송하지만, 유감스럽게도
V available|시간이 되는
V pass on|전달하다
T 전화에서 자신을 밝힐 때는 "I am ~"이 아니라 "This is ~"입니다. 번호는 "Let me read that back."이라고 하고 되읽어 확인하세요.
# sample|2반도체 PR|Sample Request|레지스트 샘플 발송 조율|케빈|고객사 포토 공정 엔지니어|평가용 포토레지스트 샘플을 요청받았습니다.
A We'd like to *evaluate your new ArF *resist. Could you send us a *sample?|새 ArF 레지스트를 평가하고 싶습니다. 샘플을 보내 주실 수 있나요?
B *Certainly. How *much do you need, / and what's your target *thickness?|물론입니다. 얼마나 필요하시고, 목표 막 두께는 얼마인가요?
A *Two bottles should be *enough. We're targeting *one hundred *nanometers.|두 병이면 충분합니다. 목표는 100나노미터입니다.
B Understood. When do you need them *by?|알겠습니다. 언제까지 필요하신가요?
A By the *end of the *month, if possible.|가능하면 이달 말까지요.
B We can *ship them next *Wednesday. Please keep them *refrigerated / when they arrive.|다음 주 수요일에 발송할 수 있습니다. 도착하면 냉장 보관해 주세요.
A Will you include the *data sheet?|데이터 시트도 포함되나요?
B Yes, / along with the *SDS / and the recommended *bake conditions.|네, SDS와 권장 베이크 조건도 함께 보내 드리겠습니다.
V evaluate|평가하다
V ship|발송하다
V refrigerated|냉장된
V bake conditions|베이크 조건
T 수량, 막 두께, 납기, 보관 조건 네 가지를 확인하면 샘플 문의 대응이 거의 끝납니다. 실제 보관 온도는 제품 사양서를 따르세요.
# repair|2일상|Calling for Repairs|집 수리 요청하기|관리인|아파트 관리 사무소 직원|집 에어컨이 고장 나 관리 사무소에 전화했습니다.
A Building *management, how can I *help you?|관리 사무소입니다. 무엇을 도와드릴까요?
B Hi, this is Jun *Kim in unit *three oh *two. My *air conditioner isn't *working.|안녕하세요, 302호 김준입니다. 에어컨이 작동을 안 해요.
A What *exactly is the *problem?|정확히 어떤 문제인가요?
B It turns *on, / but it only blows *warm air. It's also making a *strange *noise.|켜지기는 하는데 따뜻한 바람만 나와요. 이상한 소리도 나고요.
A When did it *start?|언제부터 그랬나요?
B The night before *last. Could you send someone to take a *look?|그저께 밤부터요. 봐 주실 분을 보내 주시겠어요?
A We can send someone tomorrow between *two and *four.|내일 2시에서 4시 사이에 보내 드릴 수 있습니다.
B I'll be at *work then. Would it be possible to come after *six?|그때는 회사에 있어요. 6시 이후에 오실 수 있을까요?
V unit|(아파트) 호
V take a look|살펴보다
V make a noise|소리가 나다
T 고장은 "It turns on, but ~"처럼 되는 것과 안 되는 것을 함께 말하면 정확합니다. 부탁은 "Would it be possible to ~?"로 부드럽게 합니다.
# refund|2쇼핑|Returns and Refunds|교환과 환불 요청하기|점원|생활용품점 점원|어제 산 물건에 문제가 있어 매장에 갔습니다.
A Hi, how can I *help?|안녕하세요, 무엇을 도와드릴까요?
B I bought this *lamp yesterday, / but it doesn't turn *on. I'd like to *return it.|어제 이 램프를 샀는데 켜지지 않아요. 반품하고 싶어요.
A I'm *sorry about that. Do you have the *receipt?|죄송합니다. 영수증 있으세요?
B Yes, here it *is. I haven't really *used it.|네, 여기요. 거의 쓰지 않았어요.
A Would you like an *exchange / or a *refund?|교환과 환불 중 어느 쪽을 원하세요?
B I'd *prefer an *exchange, / if you have the *same one.|같은 게 있으면 교환이 좋겠어요.
A I'm afraid that color is sold *out.|죄송하지만 그 색은 품절이에요.
B In *that case, / I'd like a *refund, please. Will it go back on my *card?|그렇다면 환불해 주세요. 카드로 환불되나요?
V exchange|교환
V refund|환불
V sold out|품절된
T return은 물건을 돌려주는 것, refund는 돈을 돌려받는 것입니다. "In that case"는 상대의 답을 듣고 결정을 바꿀 때 유용합니다.
# taxi|2길찾기|Taking a Taxi|택시로 목적지 설명하기|기사|택시 기사|회의 시간에 늦을 것 같아 택시를 탔습니다.
A Where *to?|어디로 모실까요?
B The *Convention Center, please. The *north *entrance.|컨벤션 센터요. 북쪽 입구로 부탁드려요.
A Sure. There's a lot of *traffic downtown today.|네. 오늘 시내가 많이 막혀요.
B I have a meeting at *ten. Is there a *faster way?|10시에 회의가 있어요. 더 빠른 길이 있나요?
A We could take the *highway, / but there's a *toll.|고속도로로 가도 되는데 통행료가 있어요.
B That's *fine. How long will it *take?|괜찮아요. 얼마나 걸릴까요?
A About *fifteen minutes.|15분쯤이요.
B *Perfect. You can drop me off right in *front. And could I get a *receipt?|딱 좋네요. 바로 앞에 내려 주세요. 영수증도 주시겠어요?
V traffic|교통량 (셀 수 없음)
V toll|통행료
V drop off|내려 주다
T "차가 막힌다"는 "There's a lot of traffic."입니다. traffic jam보다 훨씬 자주 쓰고, many traffics라고 하지 않습니다.
# club|2취미|Joining a Photo Club|사진 동호회 가입하기|루카스|사진 동호회 운영자|관심 있던 사진 동호회에 처음 참가했습니다.
A Welcome! Is this your *first time here?|환영해요! 처음 오셨어요?
B Yes. I found your *group online / and thought it looked *fun.|네. 온라인에서 모임을 보고 재미있을 것 같았어요.
A Glad you *came. How long have you been taking *photos?|와 주셔서 기뻐요. 사진은 얼마나 찍으셨어요?
B For about *six *months. I'm *still a *beginner.|6개월쯤이요. 아직 초보예요.
A No *worries. What do you like to *shoot?|괜찮아요. 주로 뭘 찍으세요?
B Mostly *street scenes. I'd like to get *better at *night photography.|주로 거리 풍경이요. 야경 사진을 더 잘 찍고 싶어요.
A Then you should *join us next *Friday. We're shooting by the *river.|그럼 다음 주 금요일에 같이 가요. 강가에서 찍거든요.
B I'd *love to. Is there anything I should *bring?|좋아요. 가져가야 할 게 있나요?
V beginner|초보자
V mostly|주로
V get better at|~을 더 잘하게 되다
T 과거에 시작해 지금도 하는 일의 기간은 "How long have you been ~ing?"으로 묻고 "For six months."로 답합니다.
# plan|2비즈니스|Scheduling a Meeting|회의 일정 잡기|케빈|고객사 기술 담당자|다음 정례 회의 날짜를 정해야 합니다.
A Shall we set a date for our *next meeting?|다음 회의 날짜를 정할까요?
B *Yes. Does next *Tuesday work for you?|네. 다음 주 화요일 괜찮으세요?
A I'm afraid I'm *tied up on Tuesday. How about *Thursday?|화요일은 일정이 꽉 찼습니다. 목요일은 어떠세요?
B Thursday *works. Would *two p.m. your time be OK?|목요일 좋습니다. 그쪽 시간으로 오후 2시 괜찮을까요?
A *Perfect. Could you send me the *agenda beforehand?|좋습니다. 안건을 미리 보내 주시겠어요?
B Sure. I'll send it *by *Wednesday *morning.|네. 수요일 오전까지 보내겠습니다.
A Great. Should we meet *online?|좋아요. 온라인으로 할까요?
B Yes, I'll send you a *calendar *invite / with the *link.|네, 링크를 넣어 캘린더 초대를 보내겠습니다.
V be tied up|바빠서 시간이 없다
V agenda|안건
V beforehand|미리
T by Wednesday는 "수요일까지 (한 번 완료)", until Wednesday는 "수요일까지 (계속)"입니다. 마감은 항상 by입니다. 해외와는 your time / my time으로 시차를 분명히 하세요.
# spec|2반도체 PR|Checking the Spec|사양서 항목 확인하기|레이철|고객사 품질보증 담당자|제품 사양서의 관리 항목을 맞추고 있습니다.
A I have a few *questions about the *spec sheet.|사양서에 대해 몇 가지 질문이 있습니다.
B Of *course. Which *item would you like to *discuss?|네. 어느 항목을 논의하고 싶으신가요?
A The *viscosity range. Why is it plus or minus *two *percent?|점도 범위요. 왜 플러스마이너스 2퍼센트인가요?
B We set it based on data from the last *thirty *lots.|최근 30개 로트 데이터를 바탕으로 설정했습니다.
A I see. What was the *Cpk?|그렇군요. Cpk는 얼마였나요?
B It was one point *six, / so the process is quite *stable.|1.6이어서 공정이 꽤 안정적입니다.
A *Good. Could you add the *particle count / to the *certificate?|좋습니다. 성적서에 파티클 수를 추가해 주실 수 있나요?
B I'll *check with our QC team / and get *back to you by *Friday.|저희 QC 팀에 확인해서 금요일까지 회신드리겠습니다.
V viscosity|점도
V based on|~을 바탕으로
V certificate (of analysis)|(시험) 성적서, CoA
V get back to|~에게 다시 연락하다
T Cpk(공정 능력 지수)는 규격 안에서 공정이 얼마나 여유 있는지 나타내며, 흔히 1.33 이상이면 양호하게 봅니다. 1.6은 one point six로 읽습니다. 수치는 예시입니다.
# party|2비즈니스|Team Dinner|회식 자리에서 대화하기|톰|해외 지사 부장|출장 마지막 날 회식입니다.
A *Cheers, everyone! Thanks for all your hard *work this week.|다들 건배! 이번 주 고생 많았어요.
B *Cheers! Thank you for taking such good *care of us.|건배! 잘 챙겨 주셔서 감사합니다.
A Can I get you another *beer?|맥주 한 잔 더 하실래요?
B I'm *good, thanks. I have an *early *flight tomorrow.|저는 괜찮습니다. 내일 아침 일찍 비행기를 타서요.
A Ah, *right. So, how did you like the *food here?|아, 그렇죠. 여기 음식은 어떠셨어요?
B I *loved it, / *especially the *seafood. You'll have to let me *treat you in *Seoul.|정말 좋았어요, 특히 해산물이요. 서울에 오시면 제가 대접하겠습니다.
A I'd *love that. I've *never been to *Korea.|좋죠. 한국에는 가 본 적이 없어요.
B Then you should come in the *fall. The *weather is *beautiful.|그럼 가을에 오세요. 날씨가 정말 좋아요.
V I'm good, thanks|저는 괜찮아요 (사양)
V especially|특히
V treat|대접하다
T "I'm good, thanks."는 부드러운 사양입니다. "감사 → 이유 → 다른 화제" 순서로 말하면 분위기를 해치지 않습니다.
# report|2반도체 PR|Reporting Results|평가 결과 보고하기|케빈|고객사 포토 공정 엔지니어|샘플 평가 결과를 온라인으로 보고합니다.
A How did the *evaluation *go?|평가는 어떻게 됐나요?
B *Overall, / the results look *good. The *CD uniformity improved by *ten *percent.|전체적으로 결과가 좋습니다. CD 균일도가 10퍼센트 개선됐습니다.
A That's *great. Any *concerns?|좋네요. 우려되는 점은 없나요?
B *One. We saw a few more *defects near the wafer *edge.|하나 있습니다. 웨이퍼 에지 근처에서 결함이 조금 더 나왔습니다.
A Do you know what's *causing them?|원인을 알고 있나요?
B Not *yet. We're still *looking into it.|아직입니다. 계속 조사하고 있습니다.
A When can we expect an *update?|언제 업데이트를 받을 수 있을까요?
B I'll send you a *report / by next *Friday.|다음 주 금요일까지 보고서를 보내 드리겠습니다.
V overall|전체적으로
V CD uniformity|CD(선폭) 균일도
V look into|조사하다
V update|진행 상황, 최신 소식
T "좋은 결과 → 우려점 → 다음 보고 시점" 순서로 말하면 신뢰를 얻습니다. improved by 10%는 "10%만큼", improved to 10%는 "10%까지"이니 전치사에 주의하세요. 수치는 예시입니다.
# opinion|3일상|The Remote Work Debate|재택근무에 대한 의견 나누기|아만다|다른 회사에 다니는 지인|저녁 자리에서 근무 방식이 화제에 올랐습니다.
A My company wants everyone back in the office *full-time. What do *you think?|우리 회사는 모두 전면 출근하길 원해요. 어떻게 생각해요?
B *Personally, / I think a *mix works *best. Some tasks need *focus, / and others need *people.|개인적으로는 섞는 게 가장 좋다고 봐요. 집중이 필요한 일도 있고 사람이 필요한 일도 있으니까요.
A But don't you think people *slack off at home?|하지만 집에서는 게을러진다고 생각하지 않아요?
B I see your *point, / but that's more about *management than *location.|무슨 말인지 알지만, 그건 장소보다 관리의 문제예요.
A *Fair enough. Still, new hires *struggle / when no one's *around.|그건 그래요. 그래도 주변에 아무도 없으면 신입이 힘들어하죠.
B That's *true. *That's why I'd have the whole team come in / on the *same days.|맞아요. 그래서 저라면 팀 전체가 같은 날 출근하게 하겠어요.
A So people aren't just sitting in the office on *video calls.|사무실에서 화상 회의만 하고 앉아 있지 않게요.
B *Exactly. *Otherwise, / what's the *point of commuting?|바로 그거예요. 안 그러면 출근하는 의미가 없잖아요?
V slack off|게으름을 피우다
V Fair enough|그건 인정해요
V What's the point of ~?|~가 무슨 의미가 있나?
T 반론은 "I see your point, but ~"으로 먼저 받아 준 뒤 말합니다. "You're wrong."은 친한 사이에서도 강하게 들립니다.
# delivery|3쇼핑|Late Delivery Complaint|배송 문제 항의하기|상담원|온라인 쇼핑몰 고객센터 상담원|주문한 선물이 예정일이 지나도 오지 않습니다.
A Thank you for *calling. How may I *assist you?|전화 주셔서 감사합니다. 무엇을 도와드릴까요?
B I'm calling about an order that was *supposed to arrive on *Monday. It *still hasn't shown *up.|월요일에 도착했어야 할 주문 때문에 전화했어요. 아직도 안 왔습니다.
A I *apologize for the delay. It seems the package is *held up at our *warehouse.|지연되어 죄송합니다. 물류 창고에 묶여 있는 것 같습니다.
B I wish someone had *told me *earlier. It's a *birthday gift, / and the party is *tomorrow.|좀 더 일찍 알려 주셨으면 좋았을 텐데요. 생일 선물이고 파티가 내일이에요.
A I completely *understand. I could offer you a ten percent *discount.|충분히 이해합니다. 10퍼센트 할인을 제공해 드릴 수 있습니다.
B I *appreciate that, / but a discount doesn't solve the *problem. Can you *guarantee delivery by *noon tomorrow?|감사하지만 할인으로는 문제가 해결되지 않아요. 내일 정오까지 배송을 보장해 주실 수 있나요?
A I'm afraid I can't *guarantee it.|죄송하지만 보장해 드릴 수는 없습니다.
B Then I'd like to *cancel the order / and get a *full *refund. Could you *confirm that by *email?|그럼 주문을 취소하고 전액 환불받고 싶습니다. 이메일로 확인해 주시겠어요?
V be supposed to|~하기로 되어 있다
V held up|지연된, 묶인
V guarantee|보장하다
T "I wish someone had told me"(말해 줬더라면 좋았을 텐데)는 화내지 않고 불만을 분명히 전하는 표현입니다. 끝에는 원하는 해결책과 서면 확인을 요구하세요.
# guide|3길찾기|Guiding a Lost Visitor|전화로 길 안내해 주기|헤일리|회사를 처음 방문하는 손님|길을 잃은 손님에게서 전화가 왔습니다.
A Hi, I'm on my *way to your office, / but I think I'm *lost.|안녕하세요, 사무실로 가는 길인데 길을 잃은 것 같아요.
B No *problem. Can you tell me what you *see around you?|괜찮습니다. 주변에 무엇이 보이는지 말씀해 주시겠어요?
A There's a *pharmacy on the corner / and a big *park across the street.|모퉁이에 약국이 있고 길 건너에 큰 공원이 있어요.
B OK, you've gone *one block too *far. Turn *around / and walk with the park on your *left.|네, 한 블록 더 가셨어요. 뒤로 돌아서 공원을 왼쪽에 두고 걸어오세요.
A With the park on my *left. All *right, I'm walking.|공원을 왼쪽에 두고요. 네, 걷고 있어요.
B Keep *going until you come to a *gas station, / then take the *second right.|주유소가 나올 때까지 계속 오신 다음, 두 번째 골목에서 오른쪽으로 도세요.
A I can see the *gas station. Is your building the *glass one?|주유소가 보여요. 유리로 된 건물인가요?
B *That's the one. I'll come *down / and meet you in the *lobby.|바로 그 건물이에요. 제가 내려가서 로비에서 뵙겠습니다.
V on my way|가는 중인
V turn around|뒤로 돌다
V take the second right|두 번째에서 우회전하다
T "현재 위치 → 방향 → 기준점 → 다음 표지" 순서로 안내하면 상대가 헤매지 않습니다. with the park on your left처럼 기준을 주면 정확합니다.
# film|3취미|Discussing a Film|영화 감상 깊게 나누기|네이선|영화를 좋아하는 지인|함께 영화를 보고 나와 감상을 나눕니다.
A So, what did you *make of the *ending?|그래서, 결말 어떻게 봤어요?
B Honestly, it caught me off *guard. I was expecting them to get back *together.|솔직히 허를 찔렸어요. 둘이 다시 만날 줄 알았거든요.
A I found it a bit *frustrating. It left *so much *unanswered.|저는 좀 답답했어요. 풀리지 않은 게 너무 많아요.
B I can see *why, / but I think that was *deliberate. *Life doesn't tie up loose *ends either.|그럴 만해요. 하지만 의도적이었다고 봐요. 인생도 깔끔하게 마무리되지는 않잖아요.
A Hmm, I hadn't *thought of it that way.|음, 그렇게는 생각 못 했네요.
B Remember the *empty chair in the last scene? It was *there in the *opening, too.|마지막 장면의 빈 의자 기억나요? 첫 장면에도 있었어요.
A Oh, *right! So he'd been alone all *along.|아, 맞다! 그럼 그는 처음부터 줄곧 혼자였던 거네요.
B That's how *I read it. It makes me want to watch it *again.|저는 그렇게 해석했어요. 다시 보고 싶어지네요.
V catch ~ off guard|~의 허를 찌르다
V deliberate|의도적인
V loose ends|마무리되지 않은 부분
T "What did you make of ~?"는 해석을 묻는 말입니다. 다른 감상에는 "I can see why, but ~"으로 받은 다음 내 생각을 얹으세요.
# inn|3여행·음식|Changing a Booking|숙소 예약 변경 부탁하기|클레어|시골 숙소(B&B) 주인|부모님을 모시고 갈 숙소 예약을 바꿔야 합니다.
A Hello, Rosewood *Inn. This is *Claire.|안녕하세요, 로즈우드 인의 클레어입니다.
B Hello, I have a booking for the *twelfth, / and I was *wondering if I could *move it to the *nineteenth.|안녕하세요, 12일에 예약했는데 19일로 옮길 수 있을지 여쭙고 싶습니다.
A Let me check. We only have an *upstairs room left that night.|확인해 볼게요. 그날은 위층 방만 남아 있네요.
B I'm traveling with my *parents, / and my mother has trouble with *stairs. Is there *any chance of a *ground-floor room?|부모님과 함께 가는데 어머니가 계단을 힘들어하세요. 혹시 1층 방은 안 될까요?
A I could ask another guest to *swap, / but I can't *promise anything.|다른 손님께 바꿔 달라고 부탁해 볼 수는 있지만 장담은 못 드려요.
B I'd *really *appreciate it / if you could *ask. It's their fortieth *anniversary.|여쭤봐 주시면 정말 감사하겠습니다. 두 분의 결혼 40주년이거든요.
A Oh, how *lovely! I'll do my *best. Any *dietary requirements?|어머, 멋지네요! 최선을 다해 볼게요. 가리시는 음식은 있나요?
B My father can't have anything too *salty, / if that's not too much *trouble.|번거롭지 않으시다면, 아버지가 너무 짠 음식은 못 드십니다.
V I was wondering if|혹시 ~할 수 있을지
V swap|맞바꾸다
V dietary requirements|식이 제한, 가리는 음식
T "I was wondering if I could ~"는 과거형이지만 지금 하는 매우 정중한 부탁입니다. "I'd appreciate it if you could ~"는 업무 메일에도 그대로 씁니다.
# claim|3비즈니스|Quality Complaint|품질 클레임에 대응하기|레이철|고객사 품질보증 책임자|납품한 레지스트에서 이물 문제가 제기됐습니다.
A We've found *particles in the lot you delivered last *week.|지난주 납품하신 로트에서 이물이 발견됐습니다.
B I'm very *sorry to hear that. Could you share the *lot number / and the inspection *data?|정말 죄송합니다. 로트 번호와 검사 데이터를 공유해 주시겠습니까?
A I'll send them *over. Our line is *on *hold, / so this is *urgent.|보내 드리죠. 라인이 멈춰 있어서 급합니다.
B *Understood. *First, / please *quarantine any remaining bottles from that lot.|알겠습니다. 우선 해당 로트의 남은 병을 모두 격리해 주십시오.
A Already *done. What about *replacements?|이미 했습니다. 대체품은요?
B We'll ship a *different lot *today, / and it should reach you by *Thursday.|오늘 다른 로트를 발송하겠고, 목요일까지 도착할 예정입니다.
A And the *root cause?|근본 원인은요?
B It's too *early to say, / but we'll send a *preliminary report within *forty-eight hours.|아직 말씀드리기는 이르지만, 48시간 안에 1차 보고서를 보내 드리겠습니다.
V on hold|보류된, 중단된
V quarantine|격리하다
V root cause|근본 원인
V preliminary|예비의, 1차의
T 순서는 "사과 → 확산 차단 → 대체품 → 보고 일정"입니다. 원인 확인 전에는 "It's too early to say"로 단정을 피하세요. "I'm sorry to hear that"은 공감이며 책임 인정과는 다릅니다.
# cd|3반도체 PR|Why Is CD Increasing?|CD 증가 원인 논의하기|그레그|고객사 리소그래피 수석 엔지니어|포지티브 레지스트의 라인 CD가 커졌습니다.
A Our line CD has shifted *up by three *nanometers since Monday.|월요일부터 라인 CD가 3나노미터 커졌습니다.
B Is the shift *uniform across the wafer, / or is it worse at the *edge?|웨이퍼 전면에서 균일한가요, 아니면 에지가 더 심한가요?
A It's fairly *uniform. What would *you suspect?|꽤 균일합니다. 무엇을 의심하시나요?
B With a *positive resist, / wider lines often point to a lower effective *dose / or a lower *PEB temperature.|포지티브 레지스트에서 라인이 굵어지면, 흔히 유효 노광량이나 PEB 온도가 낮아진 것이 원인입니다.
A The *scanner dose hasn't *changed.|스캐너 노광량은 바뀌지 않았어요.
B Then I'd check the *hot plate *first. We should also rule out a *metrology offset.|그럼 핫플레이트부터 확인하겠습니다. 계측 오프셋도 배제해야 합니다.
A Good *point. We did *recalibrate the CD-SEM on *Monday.|좋은 지적입니다. 월요일에 CD-SEM을 재교정했거든요.
B That could *well be it. Let's *remeasure a *reference wafer / before we change the *process.|그게 원인일 가능성이 큽니다. 공정을 바꾸기 전에 기준 웨이퍼를 다시 측정해 봅시다.
V point to|~을 시사하다
V rule out|배제하다
V metrology|계측
V reference wafer|기준 웨이퍼
T 포지티브 레지스트의 라인은 노광량이나 PEB 온도가 낮으면 보통 굵어집니다(덜 녹아 많이 남음). 단정하지 않고 "often point to", "could well be"로 가설을 말하세요. 수치는 예시입니다.
# comfort|3일상|Comforting a Friend|고민 들어 주고 조언하기|미아|친한 친구|친구가 이직 문제로 고민하고 있습니다.
A I got a job *offer, / but I can't *decide. I haven't slept in *days.|일자리 제안을 받았는데 결정을 못 하겠어. 며칠째 잠도 못 잤어.
B That sounds *rough. What's *holding you *back?|힘들겠다. 뭐가 걸리는데?
A The pay's *better, / but I'd be starting from *scratch.|월급은 더 많은데 처음부터 다시 시작해야 하거든.
B Yeah, that's *scary. But *didn't you say you'd stopped *learning at your job?|응, 겁나지. 그런데 지금 일에서는 배우는 게 없다고 하지 않았어?
A I *did. But what if I *regret it?|그랬지. 근데 후회하면 어떡해?
B If I were *you, / I'd ask which one you'd regret *more: / *going or *staying.|내가 너라면, 가는 것과 남는 것 중 어느 쪽을 더 후회할지 생각해 볼 것 같아.
A Hm. *Staying, probably.|음. 아마 남는 쪽.
B Sounds like you *already *know, then. *Whatever you decide, / I've got your *back.|그럼 이미 답을 아는 것 같네. 어떤 결정을 하든 난 네 편이야.
V hold ~ back|~을 망설이게 하다
V start from scratch|처음부터 다시 시작하다
V I've got your back|난 네 편이야
T 조언하기 전에 "That sounds rough."로 먼저 공감합니다. "You should ~"보다 "If I were you, I'd ~"가 훨씬 부드럽습니다.
# market|3쇼핑|Bargaining at a Flea Market|벼룩시장에서 흥정하기|주인|벼룩시장 노점 주인|벼룩시장에서 마음에 드는 찻잔을 발견했습니다.
A You've got a good *eye. That teacup's from the nineteen *twenties.|안목이 좋으시네요. 그 찻잔은 1920년대 거예요.
B It's *lovely. How much are you *asking for it?|예쁘네요. 얼마에 파시나요?
A *Eighty. It's a rare *piece.|80이요. 귀한 물건이에요.
B Hmm, that's a bit *more than I had in *mind. There's a small *chip on the rim, too.|음, 생각했던 것보다 좀 비싸네요. 가장자리에 살짝 깨진 데도 있고요.
A That's part of its *charm! I could do *seventy.|그것도 매력이죠! 70에 드릴게요.
B Would you take *a hundred for the *pair?|두 개에 100은 어떠세요?
A You drive a hard *bargain. A hundred and *ten, / and I'll *wrap them for you.|흥정을 잘하시네요. 110에 포장까지 해 드리죠.
B *Deal. Do you take *cards, / or is it *cash only?|좋습니다. 카드 되나요, 아니면 현금만 되나요?
V have in mind|염두에 두다
V chip|이가 빠진 자국
V drive a hard bargain|흥정을 세게 하다
T "Can you give me a discount?"보다 흠을 짚고 "Would you take ~ for the pair?"처럼 구체적인 금액을 내는 편이 잘 통합니다.
# delay|3길찾기|Cancelled Flight|결항에 대처하기|직원|항공사 카운터 직원|폭풍으로 비행기가 결항되어 회의에 늦을 상황입니다.
A I'm sorry, but flight two *twenty has been *cancelled / due to the *storm.|죄송하지만 220편은 폭풍으로 결항되었습니다.
B I have to be in *Boston by tomorrow *morning. What are my *options?|내일 아침까지 보스턴에 가야 합니다. 어떤 방법이 있나요?
A The next *available seat is tomorrow at *noon.|가장 빨리 탈 수 있는 좌석은 내일 정오입니다.
B That's too *late, I'm afraid. Could you *rebook me through *another city?|그건 너무 늦습니다. 다른 도시를 경유해 다시 예약해 주실 수 있나요?
A Let me see. There's a flight to *New York at *nine tonight.|볼게요. 오늘 밤 9시에 뉴욕행이 있습니다.
B That could *work. I can take a *train from there. Is there a *seat *left?|그거면 되겠네요. 거기서 기차를 타면 되니까요. 자리 남았나요?
A *One. Shall I *book it?|하나 있습니다. 예약해 드릴까요?
B *Yes, please. And what about my *checked *bag? Will it be *transferred?|네, 부탁합니다. 부친 짐은요? 옮겨지나요?
V due to|~ 때문에
V rebook|다시 예약하다
V checked bag|부친 짐
T "What are my options?"는 문제가 생겼을 때 상대에게 해결책을 꺼내게 하는 질문입니다. 보상과 환불 조건은 항공사와 나라마다 다르니 현장에서 확인하세요.
# camp|3취미|Planning a Camping Trip|캠핑 계획 조율하기|라이언|캠핑 모임 리더|비 예보가 있는 주말 캠핑을 의논합니다.
A Have you seen the *forecast? They're calling for *heavy *rain on Saturday.|예보 봤어요? 토요일에 비가 많이 온대요.
B I *have. I'd *rather postpone / than spend the night in a *flooded *tent.|봤어요. 물에 잠긴 텐트에서 자느니 미루는 게 낫겠어요.
A But we'd *lose the *deposit on the campsite.|그러면 캠핑장 예약금을 날려요.
B What if we rented a *cabin *instead? They might apply the deposit *toward it.|대신 오두막을 빌리면 어때요? 예약금을 거기에 써 줄 수도 있잖아요.
A Not a *bad idea. It'd cost a bit *more, though.|나쁘지 않네요. 그래도 돈이 좀 더 들겠어요.
B *Split *six ways, / it's *hardly anything. And we could still *grill under the *porch.|여섯이 나누면 얼마 안 돼요. 현관 지붕 아래에서 고기도 구울 수 있고요.
A You've *sold me. Can you *call them?|설득됐어요. 전화해 줄래요?
B I'm *on it. I'll let everyone *know / as soon as it's *confirmed.|바로 할게요. 확정되는 대로 모두에게 알릴게요.
V postpone|연기하다
V deposit|예약금, 보증금
V I'm on it|제가 바로 할게요
T "I'd rather A than B"는 "B 하느니 A 하겠다"입니다. "What if we ~?"는 부담 없이 대안을 내는 표현으로, 회의에서도 그대로 씁니다.
# due|3비즈니스|Negotiating Lead Time|납기 조정 협상하기|에밀리|고객사 구매 과장|갑자기 발주량이 늘어 납기 협의가 필요합니다.
A We need to *double our order for next *month. Can you *manage that?|다음 달 주문량을 두 배로 늘려야 합니다. 가능하신가요?
B We'd like to *help, / but the full quantity by the *first would be very *difficult.|도와드리고 싶지만 1일까지 전량은 매우 어렵습니다.
A What's the *bottleneck?|병목이 무엇인가요?
B It's the *raw material. Our supplier needs *three *weeks.|원료입니다. 공급사가 3주를 필요로 합니다.
A We can't let the line go *down.|라인을 멈출 수는 없습니다.
B What if we *split the shipment? We could deliver *sixty percent on the *first / and the *rest by the *twentieth.|나눠서 출하하면 어떨까요? 1일에 60퍼센트, 나머지는 20일까지 납품할 수 있습니다.
A Make it the *fifteenth, / and we have a *deal.|15일로 해 주시면 받아들이죠.
B Let me *confirm with production. If you could send the *PO *today, / that would *help me make the case.|생산팀에 확인하겠습니다. 오늘 발주서를 보내 주시면 설득하는 데 도움이 됩니다.
V bottleneck|병목
V split the shipment|나누어 출하하다
V PO (purchase order)|발주서
V make the case|(근거를 들어) 설득하다
T "불가능하다"에서 끝내지 말고 "What if we ~?"로 대안을 붙이세요. 그 자리에서 약속하기 어려우면 "Let me confirm with ~"로 시간을 법니다.
# defect|3반도체 PR|Bridge Defect Analysis|브리지 결함 분석하기|나탈리|고객사 결함 분석 담당자|검사에서 브리지 결함이 늘었습니다.
A Bridge defects have *doubled since the last resist *lot.|지난 레지스트 로트부터 브리지 결함이 두 배가 됐습니다.
B Are they *random, / or do they show a *pattern on the wafer map?|무작위인가요, 아니면 웨이퍼 맵에 패턴이 보이나요?
A Mostly *random, / slightly more toward the *center.|대체로 무작위인데 중심 쪽이 약간 많습니다.
B Then it could be *particles in the resist / or *residue left after *development.|그렇다면 레지스트 안의 파티클이거나 현상 후 남은 잔사일 수 있습니다.
A How do we tell them *apart?|둘을 어떻게 구별하죠?
B Let's change *one variable at a *time. First, run the *old lot and the *new lot / on the *same track.|한 번에 변수 하나씩만 바꿉시다. 먼저 같은 트랙에서 이전 로트와 새 로트를 돌려 보죠.
A And if *both show the same count?|둘 다 같은 수가 나오면요?
B Then the resist is *unlikely to be the cause, / and we should look at the *filter and the *developer *rinse.|그러면 레지스트가 원인일 가능성은 낮으니, 필터와 현상 후 린스를 봐야 합니다.
V residue|잔사, 잔류물
V tell apart|구별하다
V variable|변수
V rinse|린스, 헹굼
T "one variable at a time(한 번에 하나씩)"은 원인 분석 회의의 핵심 표현입니다. 확정 전에는 could be, unlikely to be로 가능성의 정도를 나타내세요.
# price|3비즈니스|Price Negotiation|가격 협상하기|에밀리|고객사 구매 과장|연간 단가 협상 자리입니다.
A To be *frank, / your quote is *eight percent higher than your competitor's.|솔직히 말씀드리면, 견적이 경쟁사보다 8퍼센트 높습니다.
B I appreciate your being *open. May I ask if that's for the *same *spec?|솔직히 말씀해 주셔서 감사합니다. 같은 사양 기준인지 여쭤봐도 될까요?
A *Roughly. We're looking for a *five percent reduction.|대략요. 저희는 5퍼센트 인하를 원합니다.
B That would be *hard for us at the current *volume. However, there may be some *flexibility / if the volume *increases.|현재 물량으로는 어렵습니다. 다만 물량이 늘면 조정할 여지가 있을 수 있습니다.
A What did you have in *mind?|어떤 안을 생각하시나요?
B If you could commit to a *two-year contract, / we'd be prepared to offer *three percent.|2년 계약을 약속해 주신다면 3퍼센트를 제안드릴 수 있습니다.
A Three and a *half, / and I can take it to my *director.|3.5라면 이사님께 올려 보겠습니다.
B I'll need to *run that by my *team. Can I give you an *answer by *Friday?|팀과 상의해야 합니다. 금요일까지 답변드려도 될까요?
V quote|견적
V commit to|~을 약속하다
V be prepared to|~할 용의가 있다
V run ~ by|~에게 확인받다, 의견을 묻다
T "If you could ~, we'd be prepared to ~"는 조건부 양보의 기본형입니다. 그냥 깎아 주지 말고 물량, 기간 같은 조건과 교환하세요.
# window|3반도체 PR|Explaining the Process Window|FEM 결과로 공정 윈도 설명하기|그레그|고객사 리소그래피 수석 엔지니어|FEM(초점·노광량 매트릭스) 결과를 함께 봅니다.
A Can you walk me *through this chart?|이 차트를 설명해 주시겠어요?
B Sure. The *x-axis shows *focus, / and the *y-axis shows *CD. Each *curve is a different *dose.|네. x축은 초점, y축은 CD입니다. 각 곡선은 서로 다른 노광량입니다.
A Which one is the *new resist?|어느 쪽이 새 레지스트인가요?
B The *blue curves. They stay *flatter, / which means CD is *less sensitive to *defocus.|파란 곡선입니다. 더 평평한데, 초점이 벗어나도 CD가 덜 변한다는 뜻입니다.
A And the *exposure latitude?|노광 여유도는요?
B It's about the *same, / at *twelve percent. The *depth of focus, however, is *twenty percent wider.|12퍼센트로 거의 같습니다. 하지만 초점 심도는 20퍼센트 더 넓습니다.
A Is that based on a *single wafer?|웨이퍼 한 장 기준인가요?
B *Yes, so I'd treat it as *preliminary. We plan to *repeat it on *three more wafers.|네, 그래서 예비 결과로 보셔야 합니다. 웨이퍼 세 장으로 반복할 계획입니다.
V walk ~ through|~에게 차근차근 설명하다
V exposure latitude|노광 여유도 (EL)
V depth of focus|초점 심도 (DOF)
V preliminary|예비의
T 그래프는 "The x-axis shows ~, and the y-axis shows ~."로 축부터 설명하고, "which means ~"로 의미를 붙입니다. 초점에 따른 CD 곡선 묶음을 Bossung curve라고 합니다. 수치는 예시입니다.
# change|3비즈니스|Material Change Approval|원료 변경 승인 요청하기|레이철|고객사 품질보증 책임자|원료 공급처 변경을 사전에 통지합니다.
A I understand you're planning to change a raw material *supplier.|원료 공급사를 변경하실 계획이라고 들었습니다.
B *Yes. We'd like to notify you in *advance / and request your *approval.|네. 사전에 통지드리고 승인을 요청드리고자 합니다.
A Why is the change *necessary?|왜 변경이 필요한가요?
B Our current supplier is *discontinuing the grade / at the end of next *year.|현재 공급사가 내년 말에 해당 등급을 단종합니다.
A Have you verified that the performance is *equivalent?|성능이 동등한지 검증하셨나요?
B We compared *three lots of each. We found no statistically *significant *difference / in *sensitivity or *CD.|각각 세 로트씩 비교했습니다. 감도와 CD에서 통계적으로 유의한 차이는 발견되지 않았습니다.
A Three lots is rather *few. We'd want to run our *own evaluation.|세 로트는 좀 적네요. 저희도 자체 평가를 하고 싶습니다.
B *Absolutely. We'll provide *samples and the full *data package, / and we won't *switch until you *approve.|물론입니다. 샘플과 전체 데이터를 제공하고, 승인하실 때까지 전환하지 않겠습니다.
V in advance|미리
V discontinue|단종하다, 중단하다
V equivalent|동등한
V statistically significant|통계적으로 유의한
T "no significant difference"는 "차이가 없다"가 아니라 "차이가 통계적으로 확인되지 않았다"는 뜻입니다. 로트 수와 검정 방법을 함께 제시하고, 동등함을 주장하려면 동등성 검정을 검토하세요.
# lwr|3반도체 PR|Improving LWR|LWR 개선안 제안하기|올리버|고객사 재료 개발 책임자|EUV 레지스트의 LWR을 줄여야 합니다.
A The *resolution is fine, / but the *LWR is still too *high for us.|해상도는 괜찮은데 LWR이 아직 너무 높습니다.
B I *agree. We've been looking at *two approaches.|동의합니다. 두 가지 방법을 검토해 왔습니다.
A Go *ahead.|말씀하세요.
B *One is to add more *quencher, / which limits acid *diffusion. The *trade-off is a higher *dose.|하나는 퀜처를 늘려 산 확산을 억제하는 것입니다. 단점은 노광량이 올라간다는 점입니다.
A We can't afford to lose much *throughput.|처리량을 많이 잃을 수는 없습니다.
B *Right, which is why we *favor the second: / a resist with higher EUV *absorption. It captures more *photons at the *same dose.|네, 그래서 두 번째를 선호합니다. EUV 흡수율이 높은 레지스트로, 같은 노광량에서 더 많은 광자를 흡수합니다.
A That should reduce *shot noise. What's the *downside?|샷 노이즈가 줄겠군요. 단점은요?
B *Outgassing and *shelf life still need to be *verified. We could share *initial data next *month.|아웃개싱과 보관 수명은 아직 검증이 필요합니다. 다음 달에 초기 데이터를 공유할 수 있습니다.
V quencher|퀜처 (산을 중화하는 첨가제)
V trade-off|상충 관계, 대가
V throughput|(시간당) 처리량
V shelf life|보관 수명
T LWR(선폭 거칠기)은 감도, 해상도와 서로 맞물려 하나를 좋게 하면 다른 쪽이 나빠지기 쉽습니다(RLS trade-off). 단점을 먼저 밝히면 제안의 설득력이 커집니다.
# kidhi|4일상|Hello, Friend!|친구와 인사하기|미아|놀이터에서 만난 친구|놀이터에서 처음 보는 친구를 만났습니다.
A *Hi! I'm *Mia.|안녕! 나는 미아야.
B *Hi, Mia! I'm *Jun.|안녕, 미아! 나는 준이야.
A How *old are you?|너 몇 살이야?
B I'm *seven.|나는 일곱 살이야.
A *Me too! Let's *play!|나도! 같이 놀자!
B *Okay!|좋아!
V Hi|안녕
V How old are you?|몇 살이야?
V Let's play|같이 놀자
T 나이는 "I'm seven."처럼 숫자만 말하면 됩니다. 손가락으로 일곱을 함께 세며 말해 보세요.
# kidcolor|4취미|My Favorite Color|좋아하는 색 말하기|선생님|영어 학원 선생님|그림 그리기 시간에 크레용을 고릅니다.
A What's your favorite *color?|제일 좋아하는 색이 뭐니?
B I *like *blue.|파란색이 좋아요.
A *Nice! What do you want to *draw?|좋아! 뭘 그리고 싶니?
B A big *whale!|커다란 고래요!
A *Great idea! Here's a blue *crayon.|좋은 생각이야! 여기 파란 크레용.
B *Thank you!|고맙습니다!
V color|색
V draw|그리다
V crayon|크레용
T "I like ~."는 아이가 가장 먼저 익히기 좋은 문장입니다. red, yellow, green으로 바꿔 말해 보세요.
# kidice|4쇼핑|Ice Cream, Please|아이스크림 사기|점원|아이스크림 가게 점원|엄마와 아이스크림 가게에 왔습니다.
A *Hi! What *flavor would you like?|안녕! 무슨 맛으로 줄까?
B *Chocolate, *please.|초콜릿 주세요.
A *One scoop or *two?|한 숟갈, 두 숟갈?
B *One, please.|한 숟갈요.
A *Here you go!|여기 있어!
B *Thank you!|고맙습니다!
V flavor|맛
V please|~ 주세요 (부탁할 때)
V Here you go|여기 있어
T 원하는 것을 말한 뒤 please만 붙이면 예의 바른 부탁이 됩니다. 받을 때는 꼭 "Thank you!"라고 하게 해 주세요.
# kidlost|4길찾기|Where Is My Mom?|엄마를 잃어버렸을 때|직원|마트 안내 직원|마트에서 엄마가 보이지 않습니다.
A Are you *okay?|괜찮니?
B I can't find my *mom.|엄마를 못 찾겠어요.
A Don't *worry. What's your *name?|걱정하지 마. 이름이 뭐니?
B My name is *Jun.|제 이름은 준이에요.
A Let's *wait here *together.|여기서 같이 기다리자.
B *Okay. Thank you.|네. 고맙습니다.
V I can't find|못 찾겠어요
V Don't worry|걱정하지 마
V together|같이
T 길을 잃으면 가게 직원에게 가서 "I can't find my mom."이라고 말하도록 미리 연습해 두세요.
# kidlunch|4여행·음식|Lunch Time|밥 먹을 때 말하기|아빠|함께 사는 아빠|점심을 먹으려고 식탁에 앉았습니다.
A Are you *hungry?|배고프니?
B *Yes! I'm *very hungry.|네! 엄청 배고파요.
A Do you want *rice or *noodles?|밥 먹을래, 국수 먹을래?
B *Noodles, please!|국수 주세요!
A Here you *are. Is it *good?|여기 있어. 맛있니?
B *Yummy! Can I have *more?|맛있어요! 더 먹어도 돼요?
V hungry|배고픈
V noodles|국수, 면
V Can I have more?|더 먹어도 돼요?
T 둘 중 하나를 고르는 질문에는 고른 말에 please만 붙이면 됩니다. "Yummy!"는 아이들이 즐겨 쓰는 "맛있어!"입니다.
# kidzoo|4취미|At the Zoo|동물원에서 동물 말하기|사육사|동물원 사육사|동물원에서 사육사 선생님을 만났습니다.
A What *animal do you see?|무슨 동물이 보이니?
B I see an *elephant!|코끼리가 보여요!
A *Yes! It's *big. What *color is it?|맞아! 크지. 무슨 색이니?
B It's *gray.|회색이에요.
A What's your *favorite animal?|제일 좋아하는 동물은 뭐니?
B I *love *lions!|사자가 정말 좋아요!
V animal|동물
V elephant|코끼리 (an elephant)
V gray|회색
T 모음 소리로 시작하는 낱말 앞에는 a 대신 an을 씁니다(an elephant). 좋아하는 동물은 lions처럼 -s를 붙여 말합니다.
# kidfeel|4일상|How Do You Feel?|기분 말하기|선생님|유치원 영어 선생님|아침에 유치원에 도착했습니다.
A Good *morning! How are you *today?|좋은 아침! 오늘 기분 어떠니?
B I'm *happy!|기분 좋아요!
A *Why are you happy?|왜 기분이 좋니?
B It's my *birthday!|오늘 제 생일이에요!
A Happy *birthday! How *old are you now?|생일 축하해! 이제 몇 살이니?
B I'm *seven now!|이제 일곱 살이에요!
V happy|기쁜, 기분 좋은
V today|오늘
V birthday|생일
T 기분은 "I'm + 기분"으로 말합니다. sad(슬픈), tired(피곤한), hungry(배고픈)로 바꿔 연습해 보세요.
# kidtoy|4쇼핑|At the Toy Store|장난감 가게에서|점원|장난감 가게 점원|생일 선물을 고르러 장난감 가게에 왔습니다.
A *Hello! Can I *help you?|안녕! 도와줄까?
B I want a *robot.|로봇이 갖고 싶어요.
A The robots are *over there.|로봇은 저기 있어.
B *Wow! How *much is this one?|와! 이건 얼마예요?
A It's *ten dollars.|10달러야.
B I'll *take it!|이걸로 할게요!
V I want|갖고 싶어요
V over there|저기에
V How much?|얼마예요?
T "I want ~"는 쉽지만 어른에게는 "Can I have ~?"가 더 공손합니다. 가게 놀이로 역할을 바꿔 해 보세요.
# kidwc|4길찾기|Where Is the Bathroom?|화장실 묻기|직원|식당 직원|가족과 간 식당에서 화장실에 가고 싶습니다.
B *Excuse me. Where is the *bathroom?|실례합니다. 화장실이 어디예요?
A It's *over there, / next to the *door.|저기, 문 옆에 있어.
B Next to the *door?|문 옆이요?
A *Yes. Do you want me to *show you?|응. 데려다줄까?
B *No, thank you. I can *go.|아니요, 괜찮아요. 혼자 갈 수 있어요.
V Excuse me|실례합니다
V bathroom|화장실
V next to|~ 옆에
T 미국에서는 화장실을 bathroom 또는 restroom이라고 합니다. 말을 걸 때는 "Excuse me."로 시작하게 해 주세요.
`;
const LESSONS = [];
for (const raw of SCRIPT.trim().split("\n")) {
  const k = raw[0], f = raw.slice(2).split("|");
  if (k === "#") LESSONS.push({ id: f[0], st: +f[1][0], cat: f[1].slice(1), en: f[2], ko: f[3], who: f[4], role: f[5], sit: f[6], lines: [], words: [], tip: "" });
  else {
    const L = LESSONS[LESSONS.length - 1];
    if (k === "T") L.tip = raw.slice(2);
    else if (k === "V") L.words.push({ en: f[0], ko: f[1] });
    else L.lines.push({ me: k === "B", en: f[0], ko: f[1] });
  }
}
// 난이도 순, 같은 난이도에서는 주제가 번갈아 나오게 정렬한다
{
  const seen = {};
  for (const l of LESSONS) { const k = l.st + l.cat; l.o = (seen[k] = (seen[k] || 0) + 1) * 100 + CATS.indexOf(l.cat); }
  LESSONS.sort((a, b) => a.st - b.st || a.o - b.o);
}
