// 챕터마다 더한 내용: 그림 있는 단어, 두 번째 문법, 응용 대화. 챕터 순서는 chapters.js를 따른다
// @ id   W 단어=뜻=그림(없으면 비움); ...   E 첫 문법의 추가 예문|뜻
// G 두 번째 문법 제목|틀|설명   X 틀린 문장|맞는 문장   F 두 번째 문법 예문|뜻
// D 응용 대화 제목|상황   A 상대 대사|뜻   B 내 대사|뜻
// 단어와 대사는 복습 카드가 순서로 찾으므로, 나중에 더할 때는 각 줄의 끝에만 붙인다
const MORE = `
@ hello
W doctor=의사=👩‍⚕️;cook=요리사=👨‍🍳;artist=화가, 예술가=👩‍🎨;singer=가수=👩‍🎤;classmate=반 친구=🧑‍🤝‍🧑;country=나라=🗺️;Korea=한국=🇰🇷;goodbye=안녕히 가세요=👋
E We're *friends.|우리는 친구예요.
E You're very *kind.|당신은 아주 친절하시네요.
G 짧게 대답하기: Yes, I am|Yes, I am.   /   No, I'm not.|Are you ~?로 물으면 Yes, I am. / No, I'm not.으로 답합니다. 그렇다고 할 때는 I'm으로 줄이지 않습니다.
X Yes, I'm.|Yes, I am.
F Are you a *doctor? *Yes, I *am.|의사세요? 네, 맞아요.
F Are you *busy? *No, I'm *not.|바쁘세요? 아니요.
F Are you from *Korea? *Yes, we *are.|한국에서 오셨어요? 네, 그래요.
D 어느 나라에서 왔는지 말하기|쉬는 시간에 에이미와 조금 더 이야기합니다.
A Are you from *Seoul, Jun?|준, 서울에서 왔어요?
B *No, I'm *not. I'm from *Busan.|아니요. 저는 부산에서 왔어요.
A *Oh, nice! I'm from *Canada.|오, 좋네요! 저는 캐나다에서 왔어요.
B Are you a *teacher?|선생님이세요?
A *Yes, I *am. I'm an *art teacher.|네. 미술 선생님이에요.
B *Great. See you *tomorrow, Amy.|멋지네요. 내일 봐요, 에이미.
@ family
W grandmother=할머니=👵;grandfather=할아버지=👴;son=아들=👦;daughter=딸=👧;baby=아기=👶;husband=남편=🤵;wife=아내=👰;dog=개=🐕;cute=귀여운=🐰
E He's my *grandfather.|그분은 저희 할아버지예요.
E We're a *big family.|우리는 대가족이에요.
G 나의, 그의, 그녀의: my, his, her|my / your / his / her / our / their + 명사|누구의 것인지 말할 때 명사 앞에 씁니다. 남자면 his, 여자면 her입니다. a나 the와 함께 쓰지 않습니다.
X She is he wife.|She is his wife.
F *Her name is *Mina.|그녀의 이름은 미나예요.
F This is *our *dog.|이 아이는 우리 개예요.
F *His wife is a *doctor.|그의 아내는 의사예요.
D 반려견 소개하기|에이미가 휴대폰의 다른 사진을 가리킵니다.
A *Aw, so *cute! Is this *your dog?|어머, 귀여워라! 당신 개예요?
B *Yes. *His name is *Coco.|네. 이름은 코코예요.
A How *old is he?|몇 살이에요?
B He's *three. He's my *son's best friend.|세 살이에요. 제 아들의 단짝이에요.
A And *who is this?|그리고 이분은 누구예요?
B That's my *wife, *Mina.|제 아내 미나예요.
@ thing
W cup=컵=☕;book=책=📖;pen=펜=🖊️;glasses=안경=👓;watch=손목시계=⌚;gift=선물=🎁;flower=꽃=💐;small=작은=🐜;big=큰=🐘
E It's an *old *clock.|그건 오래된 시계예요.
E That's a *nice *watch.|저건 멋진 손목시계네요.
G 여러 개일 때: these, those, -s|These are ~s (가까이)   /   Those are ~s (멀리)|여러 개면 this는 these, that은 those가 되고 명사 끝에 -s를 붙입니다. box처럼 x, s, ch로 끝나면 -es를 붙입니다.
X These is my book.|These are my books.
F *These are my *glasses.|이것은 제 안경이에요.
F *Those are *boxes.|저것들은 상자예요.
F Are *these your *pens?|이것들이 당신 펜이에요?
D 선물 고르기|벼룩시장 가게에서 꽃병 옆의 물건을 봅니다.
A *Hi! Are you looking for a *gift?|안녕하세요! 선물을 찾으세요?
B *Yes. What are *those?|네. 저것들은 뭐예요?
A *These? They're *cups from Italy.|이거요? 이탈리아에서 온 컵이에요.
B They're *beautiful. Is this an *old one?|예쁘네요. 이건 오래된 거예요?
A *No, it's *new.|아니요, 새 거예요.
B *Good. This one, *please.|좋아요. 이걸로 주세요.
@ where
W sofa=소파=🛋️;desk=책상=🗄️;kitchen=부엌=🍳;wallet=지갑=👛;window=창문=🪟;behind=~ 뒤에=🙈;laptop=노트북 컴퓨터=💻;remote=리모컨=📺
E My *bag is on the *chair.|제 가방은 의자 위에 있어요.
E The *shoes are *under the bed.|신발은 침대 아래에 있어요.
G 더 자세한 위치: behind, next to, in front of|behind 뒤에   ·   next to 옆에   ·   in front of 앞에|여러 낱말이 모여 한 전치사가 되기도 합니다. next to에는 to, in front of에는 of가 꼭 들어갑니다.
X The bag is next the sofa.|The bag is next to the sofa.
F The *cup is *next to the laptop.|컵은 노트북 옆에 있어요.
F It's *behind the *door.|그건 문 뒤에 있어요.
F The *car is in *front of the house.|차는 집 앞에 있어요.
D 지갑 찾기|나가려는데 지갑이 보이지 않습니다.
A What's *wrong?|왜 그래요?
B *Where's my *wallet?|제 지갑이 어디 있죠?
A Is it on the *desk?|책상 위에 있어요?
B *No, it's *not there.|아니요, 거기 없어요.
A *Look! It's *behind the sofa.|보세요! 소파 뒤에 있어요.
B *Oh, *thank you!|아, 고마워요!
@ time
W clock=시계=🕐;half=반, 절반=🌗;noon=정오=🕛;calendar=달력=📅;birthday=생일=🎂;March=3월=🌱;Friday=금요일=🎉;early=이른, 일찍=🌅;late=늦은, 늦게=🏃
E It's *ten to *six.|6시 10분 전이에요.
E The *meeting is at *two.|회의는 2시예요.
G 시각, 요일, 달: at, on, in|at + 시각   ·   on + 요일·날짜   ·   in + 달·계절·해|짧은 시각은 at, 하루는 on, 더 긴 기간은 in을 씁니다. 아침·오후·저녁은 in the morning처럼 말하고 밤은 at night입니다.
X My class is in Friday.|My class is on Friday.
F My *birthday is in *March.|제 생일은 3월이에요.
F The *class is on *Friday.|수업은 금요일이에요.
F I'm *home at *night.|저는 밤에는 집에 있어요.
D 생일 묻기|달력을 보며 이야기합니다.
A *When is your *birthday?|생일이 언제예요?
B It's in *March. It's on a *Friday this year.|3월이에요. 올해는 금요일이에요.
A Is there a *party?|파티가 있어요?
B *Yes, at *seven in the evening.|네, 저녁 7시예요.
A *Great! Is it too *late to buy a gift?|좋아요! 선물을 사기엔 너무 늦었나요?
B *No, it's still *early!|아니요, 아직 일러요!
@ routine
W wake up=잠에서 깨다=⏰;take a shower=샤워하다=🚿;brush my teeth=이를 닦다=🪥;lunch=점심 식사=🍱;go to bed=잠자리에 들다=🛌;bus=버스=🚌;watch TV=TV를 보다=📺;morning=아침=🌅;night=밤=🌙
E I *take the *bus to work.|저는 버스를 타고 출근해요.
E We *eat *lunch at twelve.|우리는 12시에 점심을 먹어요.
G 얼마나 자주: always, usually, never|always 늘 > usually 보통 > sometimes 가끔 > never 전혀|얼마나 자주 하는지는 일반동사 앞에 넣습니다. be동사와 쓸 때는 be동사 뒤로 갑니다: I'm always busy.
X I go always to bed at ten.|I always go to bed at ten.
F I *usually *cook dinner.|저는 보통 저녁을 요리해요.
F I *never *watch TV in the morning.|저는 아침에는 TV를 전혀 보지 않아요.
F She's *always *busy.|그녀는 늘 바빠요.
D 잠자리에 드는 시간 말하기|에이미가 저녁 생활을 묻습니다.
A What do you do at *night?|밤에는 뭐 해요?
B I *usually *watch *TV. Then I *read.|보통 TV를 봐요. 그다음 책을 읽어요.
A When do you *go to *bed?|언제 자요?
B I *always go to bed at *eleven.|늘 11시에 자요.
A Do you *wake up *early?|일찍 일어나요?
B *Yes. I wake up at *six.|네. 6시에 깨요.
@ like
W pizza=피자=🍕;chicken=닭고기=🍗;rice=밥, 쌀=🍚;bread=빵=🍞;tea=차=🍵;vegetables=채소=🥦;fish=생선=🐟;salty=짠=🧂;hate=아주 싫어하다=🙅
E Do you *like *fish?|생선 좋아하세요?
E We don't *eat *bread at night.|우리는 밤에 빵을 먹지 않아요.
G 그것을, 그를: it, them, him, her|동사 + me / you / him / her / it / us / them|앞에 나온 것을 다시 말할 때는 짧은 말로 바꿉니다. 하나면 it, 여러 개면 them입니다. 한국어처럼 빼 버리면 안 됩니다.
X I like pizza. Do you like?|I like pizza. Do you like it?
F This *tea is good. I *like it.|이 차 맛있네요. 마음에 들어요.
F *Vegetables? I *love them.|채소요? 정말 좋아해요.
F That's *Mina. Do you *know her?|저 사람은 미나예요. 아세요?
D 점심 메뉴 고르기|에이미와 점심을 정합니다.
A Do you *like *pizza?|피자 좋아해요?
B *Yes, I *love it. Do *you?|네, 정말 좋아해요. 당신은요?
A I do, but I don't *eat it *often. I like *fish.|좋아하지만 자주 먹지는 않아요. 저는 생선을 좋아해요.
B *Hmm, I don't *like fish.|음, 저는 생선을 안 좋아해요.
A How about *chicken?|닭고기는 어때요?
B *Good idea. I *want some chicken.|좋은 생각이에요. 닭고기 먹고 싶어요.
@ she
W office worker=회사원=🧑‍💼;police officer=경찰관=👮;scientist=과학자=🧑‍🔬;job=직업, 일자리=💼;Saturday=토요일=🗓️;English=영어=🔤;smart=똑똑한=🧠;have=가지다 (he·she는 has)=🤲;after work=퇴근 후에=🌆
E He *drives a *bus.|그는 버스를 운전해요.
E My son *goes to *school.|제 아들은 학교에 다녀요.
G 그녀는 ~해요?: does, doesn't|Does she + 동사원형?   /   She doesn't + 동사원형|he, she, it으로 묻거나 아니라고 할 때는 does를 씁니다. does가 -s를 가져갔으므로 뒤의 동사에는 -s를 붙이지 않습니다.
X Does she works here?|Does she work here?
F *Does he *like *music?|그는 음악을 좋아하나요?
F She *doesn't work on *Saturday.|그녀는 토요일에 일하지 않아요.
F *Where does she *live?|그녀는 어디에 살아요?
D 친구의 남편 이야기|에이미가 사진 속 다른 사람을 묻습니다.
A Is this your sister's *husband?|이분이 여동생 남편이에요?
B *Yes. He's a *police officer.|네. 경찰관이에요.
A *Wow. Does he work at *night?|와. 밤에도 일해요?
B *Sometimes. But he doesn't work on *Saturday.|가끔요. 하지만 토요일에는 일하지 않아요.
A Does he speak *English?|영어를 하나요?
B *Yes. He *studies every day after work.|네. 퇴근하고 매일 공부해요.
@ cost
W orange=오렌지=🍊;banana=바나나=🍌;egg=달걀=🥚;tomato=토마토=🍅;bottle=병=🍾;money=돈=💰;hundred=백, 100=💯;sell=팔다=🏪;count=세다=🧮
E How *many *bottles do you need?|병이 몇 개 필요하세요?
E How *many *eggs do you want?|달걀 몇 개 드릴까요?
G 조금, 몇 개: some, any|some (있다·주세요)   /   any (없다·있나요?)|정확한 수를 말하지 않을 때 씁니다. 보통 긍정문에는 some, 부정문과 질문에는 any를 씁니다. 부탁하거나 권할 때는 질문에도 some을 씁니다.
X I don't have some money.|I don't have any money.
F I want some *bananas.|바나나를 좀 사고 싶어요.
F Do you have any *eggs?|달걀 있나요?
F We don't have any *oranges today.|오늘은 오렌지가 없어요.
D 시장에서 달걀 사기|과일 가게 옆 달걀 가게입니다.
A *Hello! What do you *need?|안녕하세요! 뭐가 필요하세요?
B Do you have any *eggs?|달걀 있나요?
A *Yes. How *many?|네. 몇 개요?
B *Ten, please. How *much is that?|열 개 주세요. 얼마예요?
A That's *four dollars.|4달러입니다.
B *Here you are. And some *tomatoes, please.|여기 있어요. 그리고 토마토도 좀 주세요.
@ there
W school=학교=🏫;library=도서관=📚;bakery=빵집=🥐;supermarket=슈퍼마켓=🛒;bus stop=버스 정류장=🚏;bridge=다리=🌉;town=마을, 시내=🏘️;quiet=조용한=🤫;far=먼=🔭
E There are two *bakeries on this *street.|이 거리에 빵집이 두 곳 있어요.
E There's a *bus stop *next to the school.|학교 옆에 버스 정류장이 있어요.
G ~이 있나요?: Is there ~?|Is there a ~?   /   Are there any ~s?   /   There isn't ~|there is의 순서를 바꾸면 질문이 됩니다. 답은 Yes, there is. / No, there isn't.입니다. 여러 개를 물을 때는 Are there any를 씁니다.
X Is a library near here?|Is there a library near here?
F *Is there a *library in this town?|이 마을에 도서관이 있나요?
F *Are there any *cafés near here?|이 근처에 카페가 있나요?
F There *isn't a *supermarket here.|여기에는 슈퍼마켓이 없어요.
D 동네 소개하기|새로 이사 온 이웃이 동네를 묻습니다.
A Is there a *library near here?|이 근처에 도서관이 있나요?
B *Yes, there *is. It's next to the *school.|네, 있어요. 학교 옆이에요.
A Is it *far?|먼가요?
B *No. There's a *bus stop over there.|아니요. 저기 버스 정류장이 있어요.
A And are there any *bakeries?|빵집도 있나요?
B *Yes, two. This town is *small but *nice.|네, 두 곳이요. 작지만 좋은 동네예요.
@ can
W dance=춤추다=💃;sing=노래하다=🎤;run=달리다=🏃;piano=피아노=🎹;bike=자전거=🚲;pool=수영장=🏊;open=열다=📂;jump=뛰다, 점프하다=🤸;well=잘=👍
E She can *play the *piano.|그녀는 피아노를 칠 수 있어요.
E I can't *run *fast.|저는 빨리 달리지 못해요.
G 해도 되나요? 해 줄래요?: Can I, Can you|Can I ~? (허락)   /   Can you ~? (부탁)|Can I는 내가 해도 되는지, Can you는 상대에게 해 달라고 부탁할 때 씁니다. 뒤에는 동사원형이 옵니다.
X Can I to sit here?|Can I sit here?
F Can I *open the *window?|창문 열어도 돼요?
F Can you *hold this, please?|이것 좀 들어 주실래요?
F Can I *use your *bike?|당신 자전거 좀 써도 돼요?
D 수영장에서 부탁하기|수영장에 처음 온 날입니다.
A *Hi! Can I *help you?|안녕하세요! 도와드릴까요?
B *Yes. Can I *swim here today?|네. 오늘 여기서 수영할 수 있나요?
A *Sure. Can you swim *well?|그럼요. 수영은 잘하세요?
B *No, I *can't. Can you *teach me?|아니요, 못해요. 가르쳐 주실 수 있어요?
A *Yes. Class starts at *ten.|네. 수업은 10시에 시작해요.
B *Great. Can I have a *towel?|좋아요. 수건 하나 주실래요?
@ now
W talk=이야기하다=🗣️;wash=씻다=🧼;sleep=자다=😴;write=쓰다=✍️;look for=~을 찾다=🔍;sit=앉다=🪑;wear=입고 있다=👕;picture=사진, 그림=🖼️;right now=바로 지금=👇
E She's *talking on the *phone.|그녀는 통화하고 있어요.
E We're *making *dinner.|우리는 저녁을 만들고 있어요.
G 늘 하는 일과 지금 하는 일|I work here. (평소)   /   I'm working now. (지금)|습관이나 사실은 기본형, 말하는 순간의 일은 be + -ing로 말합니다. like, want, know 같은 마음의 동사는 -ing로 쓰지 않습니다.
X I am wanting some water.|I want some water.
F I *usually *cook, but he's cooking *now.|보통은 제가 요리하는데 지금은 그가 하고 있어요.
F She *works at a *bank.|그녀는 은행에서 일해요.
F What are you *looking *for?|무엇을 찾고 있어요?
D 전화로 지금 상황 말하기|집에 있는 동생에게 전화합니다.
A *Hello? Are you *busy?|여보세요? 바빠?
B *No, I'm *watching *TV. What are *you doing?|아니, TV 보고 있어. 너는 뭐 해?
A I'm *looking for a *gift for Mom.|엄마 선물을 찾고 있어.
B *Oh, good. She *likes *flowers.|아, 좋다. 엄마는 꽃을 좋아해.
A Is she *home now?|엄마 지금 집에 있어?
B *Yes, she's *sleeping right now.|응, 지금 주무시고 있어.
@ past
W saw=봤다 (see의 과거)=👀;bought=샀다 (buy의 과거)=🛍️;met=만났다 (meet의 과거)=🤝;played=놀았다, (운동·연주를) 했다=🎮;stayed=머물렀다=🏠;picnic=소풍=🧺;movie theater=영화관=🎦;boring=지루한=🥱;great=아주 좋은=👍
E We *saw a *movie.|우리는 영화를 봤어요.
E I *met my *friend last night.|어젯밤에 친구를 만났어요.
G 했어요? 안 했어요: did, didn't|Did you + 동사원형?   /   I didn't + 동사원형|지난 일을 묻거나 아니라고 할 때는 did를 씁니다. did가 이미 과거를 나타내므로 뒤에는 원래 모양의 동사가 옵니다.
X Did you went to the beach?|Did you go to the beach?
F *Did you *see the movie?|그 영화 봤어요?
F I *didn't *buy anything.|아무것도 안 샀어요.
F *What did you *do yesterday?|어제 뭐 했어요?
D 어젯밤 영화 이야기|월요일 아침, 동료와 이야기합니다.
A Did you *stay home last night?|어젯밤에 집에 있었어요?
B *No, I *didn't. I went to the *movie theater.|아니요. 영화관에 갔어요.
A *Oh, what did you *see?|오, 뭐 봤어요?
B I saw an *old movie with my *son.|아들이랑 오래된 영화를 봤어요.
A Did he *like it?|아들이 좋아했어요?
B *No, he *didn't. It was *boring for him.|아니요. 아들한테는 지루했어요.
@ future
W trip=여행=🧳;museum=박물관=🏛️;train=기차=🚆;garden=정원=🌷;laundry=빨래=🧺;call=전화하다=📞;relax=편히 쉬다=🧘;next week=다음 주=📆;maybe=아마, 어쩌면=🤔
E She's going to *call me *tomorrow.|그녀가 내일 저에게 전화할 거예요.
E Are you going to *visit the *museum?|박물관에 갈 거예요?
G 지금 정했어요: I'll|I'll + 동사원형 (지금 결정)   /   I'm going to (이미 계획)|미리 정해 둔 계획은 going to, 말하는 순간 마음먹은 일이나 돕겠다는 말은 I'll을 씁니다.
X I will to help you.|I'll help you.
F I'll *help you with the *laundry.|빨래 도와줄게요.
F The phone's *ringing. I'll *get it.|전화가 울리네요. 제가 받을게요.
F *Maybe I'll *stay home.|아마 집에 있을 것 같아요.
D 다음 주 여행 계획|동료가 휴가 계획을 묻습니다.
A Are you going to *work next week?|다음 주에 일해요?
B *No. I'm going to take a *trip.|아니요. 여행을 갈 거예요.
A *Nice! Where are you going to *go?|좋겠다! 어디로 가요?
B To *Busan, by *train. I'm going to *relax.|기차로 부산에요. 푹 쉴 거예요.
A I have a *good *book for the train.|기차에서 읽기 좋은 책이 있어요.
B *Really? I'll *take it. *Thanks!|정말요? 가져갈게요. 고마워요!
@ weather
W sunny=화창한=☀️;rainy=비 오는=🌧️;spring=봄=🌸;summer=여름=🏖️;fall=가을=🍁;cool=시원한=🍃;foggy=안개 낀=🌫️;scarf=목도리=🧣;season=계절=🔄
E It was *sunny *yesterday.|어제는 화창했어요.
E It's going to *snow *tonight.|오늘 밤에 눈이 올 거예요.
G 점점 ~해져요: get + 형용사|It's getting + 형용사   /   I got + 형용사|상태가 바뀔 때는 get을 씁니다. It's cold는 지금 추운 것이고, It's getting cold는 추워지고 있다는 말입니다.
X It's getting to cold.|It's getting cold.
F It's getting *dark.|어두워지고 있어요.
F It gets *hot in *summer.|여름에는 더워져요.
F *Wear a scarf. You'll get *cold.|목도리 하세요. 추워질 거예요.
D 좋아하는 계절 말하기|공원을 걸으며 이야기합니다.
A It's getting *cool these days.|요즘 시원해지고 있네요.
B *Yes, I like *fall. It's *sunny and dry.|네, 저는 가을이 좋아요. 화창하고 건조해서요.
A What's the weather like in *summer here?|여기 여름 날씨는 어때요?
B It's *hot and *rainy.|덥고 비가 많이 와요.
A Does it *snow in winter?|겨울에는 눈이 와요?
B *Yes, a *lot. You'll need a *scarf.|네, 많이요. 목도리가 필요할 거예요.
@ sick
W stomachache=복통=🤢;tooth=이, 치아=🦷;back=등, 허리=🧍;hurt=아프다, 다치다=🤕;see a doctor=진찰받다=🧑‍⚕️;thermometer=체온계=🌡️;soup=수프, 국=🍲;better=나아진, 더 좋은=📈;stay in bed=누워서 쉬다=🛌
E You *shouldn't *drink coffee.|커피는 마시지 않는 게 좋아요.
E Do you *have a *stomachache?|배가 아프세요?
G 너무, 아주: too, very|very + 형용사 (아주)   /   too + 형용사 (지나치게)|very는 정도가 큰 것이고, too는 지나쳐서 문제가 된다는 뜻입니다. too tired to work는 너무 피곤해서 일할 수 없다는 말입니다.
X I'm too happy to meet you.|I'm very happy to meet you.
F I'm *too *tired to cook.|너무 피곤해서 요리를 못 하겠어요.
F This *soup is *very good.|이 수프 아주 맛있어요.
F The *medicine is *too bitter.|약이 너무 써요.
D 조퇴하겠다고 말하기|회사에서 몸이 더 나빠졌습니다.
A You don't look *good. Are you *okay?|안색이 안 좋아요. 괜찮아요?
B *No. My *back hurts, and I feel *cold.|아니요. 허리가 아프고 추워요.
A Do you have a *fever?|열이 있어요?
B I *think so. I'm too *sick to work.|그런 것 같아요. 너무 아파서 일을 못 하겠어요.
A You should go *home and see a *doctor.|집에 가고 병원에도 가 보세요.
B *Thank you. I'll *call you tomorrow.|고마워요. 내일 전화할게요.
@ meet
W apartment=아파트=🏢;elevator=엘리베이터=🛗;trash=쓰레기=🗑️;from=~에서 온, ~부터=📍;married=결혼한=💍;nationality=국적=🛂;be from=~ 출신이다=🌏;move=이사하다=🚚;quiet neighborhood=조용한 동네=🏡
E *Who do you live *with?|누구와 함께 사세요?
E *When did you *move in?|언제 이사 오셨어요?
G ~였어요: was, were|I / he / she / it was ~   ·   you / we / they were ~|am, is의 과거는 was, are의 과거는 were입니다. 아니라고 할 때는 wasn't, weren't, 물을 때는 Were you ~?로 시작합니다.
X I were a teacher last year.|I was a teacher last year.
F I *was *busy last week.|지난주에는 바빴어요.
F *Were you *born in Seoul?|서울에서 태어나셨어요?
F The *neighbors were very *kind.|이웃들이 아주 친절했어요.
D 엘리베이터에서 다시 만나기|며칠 뒤 엘리베이터에서 그 이웃을 만났습니다.
A Oh, *hi again! How's the new *apartment?|아, 또 뵙네요! 새 아파트는 어때요?
B It's *great. It's very *quiet.|아주 좋아요. 정말 조용하네요.
A *Where did you live *before?|전에는 어디 사셨어요?
B I was in *Daejeon. I worked for a *chemical company.|대전에 있었어요. 화학 회사에서 일했어요.
A *Oh, my *husband is from Daejeon!|어머, 제 남편이 대전 출신이에요!
B *Really? What a small *world!|정말요? 세상 참 좁네요!
B By the way, *when is *trash day?|그런데 쓰레기 버리는 날이 언제예요?
A It's *Tuesday and *Friday.|화요일이랑 금요일이에요.
@ cafe
W latte=라떼=☕;tea=차=🍵;cake=케이크=🍰;sandwich=샌드위치=🥪;straw=빨대=🥤;ice=얼음=🧊;sugar=설탕=🍬;large=큰 (사이즈)=🔝;decaf=카페인 없는 커피=☕;napkin=냅킨=🧻
E Can I get some *ice, please?|얼음 좀 주시겠어요?
E Can we get *two *sandwiches, please?|샌드위치 두 개 주시겠어요?
G ~을 넣어서, 빼고: with, without|with + 명사 (넣어서)   /   without + 명사 (빼고)|음료나 음식에 무엇을 넣거나 뺄 때 씁니다. 말로 줄여서 No sugar, please.라고도 합니다.
X I'd like coffee no with sugar.|I'd like coffee without sugar.
F I'd like *tea with *milk.|우유 넣은 차로 주세요.
F A latte *without *ice, please.|얼음 없이 라떼 주세요.
F Does it come with a *napkin?|냅킨도 같이 주나요?
D 잘못 나온 음료 바꾸기|받은 음료가 주문과 다릅니다.
A Here's your hot *latte.|따뜻한 라떼 나왔습니다.
B *Sorry, I ordered an *iced latte.|죄송한데, 저는 아이스 라떼를 시켰어요.
A *Oh, I'm so *sorry. I'll make a *new one.|아, 정말 죄송합니다. 새로 만들어 드릴게요.
B *Thank you. And *without *sugar, please.|감사합니다. 그리고 설탕은 빼 주세요.
A Of *course. Would you like a *cookie? It's on *us.|물론이죠. 쿠키 드릴까요? 서비스예요.
B *Oh, that's very *nice of you.|아, 정말 친절하시네요.
@ shop
W cart=(쇼핑) 카트=🛒;shelf=선반, 진열대=🗄️;meat=고기=🥩;snack=간식=🍿;plastic bag=비닐봉지=🛍️;price=가격=🏷️;line=줄=🧍‍♂️;coupon=쿠폰=🎟️;aisle=통로 (s는 소리 나지 않음)=🛤️;frozen=냉동된=🧊
E Would you like to *pay by *card?|카드로 계산하시겠어요?
E *Yes, *please. I'd like a *receipt.|네, 영수증 주세요.
G ~ 것: one, ones|this one · the red one   /   the ones on the shelf|앞에 나온 물건을 다시 말할 때 이름 대신 one을 씁니다. 여러 개면 ones입니다. 물·고기처럼 셀 수 없는 것에는 쓰지 않습니다.
X I like the red.|I like the red one.
F Which *one is *cheaper?|어느 게 더 싸요?
F I'll take the *small ones.|작은 것들로 할게요.
F Do you have a *bigger *one?|더 큰 거 있어요?
D 물건 위치 묻기|마트에서 찾는 물건이 보이지 않습니다.
A Can I help you *find something?|찾으시는 거 있으세요?
B *Yes, where are the *eggs?|네, 달걀은 어디 있어요?
A They're in aisle *five, next to the *milk.|5번 통로, 우유 옆에 있어요.
B *Thanks. Are these *snacks on sale?|고맙습니다. 이 과자 할인하나요?
A The *big ones are. They're *two for *one.|큰 것들이요. 하나 사면 하나 더 드려요.
B *Great. I'll take *two.|좋네요. 두 개 살게요.
@ way
W map=지도=🗺️;crosswalk=횡단보도=🚸;building=건물=🏢;church=교회=⛪;museum=박물관=🏛️;north=북쪽=🧭;entrance=입구=🚪;landmark=눈에 띄는 건물, 명소=🗼;minute=분=⏱️
E *Cross at the *crosswalk.|횡단보도에서 건너세요.
E *Don't turn *left here.|여기서 왼쪽으로 돌지 마세요.
G 움직이는 방향: along, across, past, through|along ~을 따라 · across ~을 건너 · past ~을 지나 · through ~을 통과해|길을 안내할 때 go나 walk 뒤에 붙여 어떻게 움직이는지 말합니다. past에는 to를 붙이지 않습니다.
X Go past to the church.|Go past the church.
F Walk *along the *river.|강을 따라 걸으세요.
F Go *past the *bank and turn right.|은행을 지나서 오른쪽으로 도세요.
F The path goes *through the *park.|그 길은 공원을 통과해요.
D 길을 알려 주기|이번에는 관광객이 나에게 길을 묻습니다.
A *Excuse me. Is the *museum near here?|실례합니다. 박물관이 이 근처인가요?
B *Yes, it's about *ten minutes on foot.|네, 걸어서 10분쯤이에요.
A *How do I *get there?|어떻게 가나요?
B Go *past the *church and cross the *bridge.|교회를 지나서 다리를 건너세요.
A Past the church, across the *bridge. *Then?|교회를 지나고 다리를 건너고. 그다음은요?
B It's on your *right. You can't *miss it.|오른쪽에 있어요. 바로 보일 거예요.
@ train
W ticket=표=🎫;seat=자리=💺;exit=출구=🚪;crowded=붐비는=👥;ticket gate=개찰구=🚧;bus=버스=🚌;ferry=여객선=⛴️;taxi=택시=🚕;on time=제시간에=✅
E *Which *exit should I take?|몇 번 출구로 나가야 해요?
E *How *often does the train come?|열차는 얼마나 자주 와요?
G 타고 가기: by bus, take the bus|by + bus / train / taxi   /   take the + bus / train|by 뒤에는 a나 the를 쓰지 않습니다. 걸어서는 on foot입니다. 동사로 말할 때는 take the bus처럼 the가 들어갑니다.
X I go to work by the bus.|I go to work by bus.
F I came here by *subway.|지하철로 왔어요.
F Let's *take the *ferry.|배를 타고 가요.
F It's *faster by *train.|기차로 가면 더 빨라요.
D 내릴 역 확인하기|열차 안에서 옆 사람에게 묻습니다.
A *Sorry, is this seat *taken?|실례지만 이 자리 있나요?
B *No, go *ahead.|아니요, 앉으세요.
B *Excuse me, does this train go to *City Hall?|저기, 이 열차가 시청에 가나요?
A *Yes. It's *three stops from here.|네. 여기서 세 정거장이에요.
B *Great. Which *exit is near the *museum?|좋네요. 박물관은 몇 번 출구가 가까워요?
A *Exit four. It's always *crowded, so be *careful.|4번 출구요. 늘 붐비니까 조심하세요.
B *Thanks for your *help.|도와주셔서 고맙습니다.
@ clothes
W pants=바지=👖;dress=원피스, 드레스=👗;jacket=재킷=🧥;socks=양말=🧦;sneakers=운동화=👟;tie=넥타이=👔;mirror=거울=🪞;tight=꽉 끼는=😣;loose=헐렁한=👚;black=검은=⚫
E These *pants are *longer than those.|이 바지가 저 바지보다 길어요.
E This *jacket is *warmer than my *coat.|이 재킷이 제 코트보다 따뜻해요.
G ~만큼: as ~ as|as + 형용사 + as   /   not as + 형용사 + as|둘이 비슷하면 as ~ as, 하나가 못 미치면 not as ~ as를 씁니다. as 사이에는 -er를 붙이지 않은 원래 모양을 넣습니다.
X This is as bigger as that one.|This is as big as that one.
F It's as *warm as a *coat.|코트만큼 따뜻해요.
F This one *isn't as *tight as the other.|이건 다른 것만큼 끼지 않아요.
F The *black one isn't as *expensive.|검은색이 덜 비싸요.
D 색과 크기 고르기|재킷을 두 벌 놓고 고민합니다.
A How does the *jacket fit?|재킷은 잘 맞으세요?
B It's a little *tight. Do you have a *larger one?|조금 껴요. 더 큰 거 있나요?
A *Yes, but only in *black.|네, 그런데 검은색만 있어요.
B *Hmm. It's not as *bright as this one.|음. 이것만큼 밝지는 않네요.
A Black goes with *everything. And it's *on sale.|검은색은 어디에나 어울려요. 게다가 할인 중이에요.
B *Okay, I'll *try it on. Where's the *mirror?|좋아요, 입어 볼게요. 거울은 어디 있어요?
@ promise
W calendar=달력=📅;tonight=오늘 밤=🌃;concert=콘서트=🎫;join=함께하다=🙌;busy=바쁜=📚;see a movie=영화를 보다=🎬;text=문자를 보내다=💬;cancel=취소하다=❌;half past=~시 반=🕧
E *Let's *see a *movie tonight.|오늘 밤에 영화 봐요.
E *How about *meeting at the *station?|역에서 만나는 건 어때요?
G 잡힌 약속: I'm meeting ~|I'm + 동사-ing + 때|시간과 상대가 이미 정해진 약속은 be + -ing로 말합니다. 앞날을 뜻하도록 tomorrow, on Saturday 같은 말을 함께 씁니다.
X I meet Tom tomorrow at six.|I'm meeting Tom tomorrow at six.
F I'm *having *dinner with Amy tonight.|오늘 밤 에이미랑 저녁 먹기로 했어요.
F Are you *doing anything on *Sunday?|일요일에 약속 있어요?
F We're *leaving at *noon.|우리는 정오에 출발해요.
D 약속 시간 바꾸기|약속 전날 친구에게 전화합니다.
A *Hey! Are we still *meeting tomorrow?|안녕! 우리 내일 만나는 거 맞지?
B *Yes, but can we *meet a little *later?|응, 그런데 조금 늦게 만나도 돼?
A *Sure. What time is *good for you?|그럼. 몇 시가 좋아?
B How about *half past *one?|1시 반 어때?
A *Perfect. I'm seeing my *sister in the morning *anyway.|딱 좋아. 어차피 아침에 동생을 만나거든.
B *Great. I'll *text you when I get there.|좋아. 도착하면 문자할게.
@ hobby
W camera=카메라=📷;painting=그림 그리기=🎨;fishing=낚시=🎣;gardening=정원 가꾸기=🪴;chess=체스=♟️;game=게임=🎮;band=밴드=🎸;collect=모으다=🗃️;relaxing=마음이 편해지는=🧘
E She likes *taking *photos.|그녀는 사진 찍는 걸 좋아해요.
E I *enjoy *fishing with my dad.|저는 아버지와 낚시하는 걸 즐겨요.
G ~하고 싶다: want to, would like to|want to + 동사원형   /   I'd like to + 동사원형|앞으로 하고 싶은 일은 to를 씁니다. I'd like to가 더 정중합니다. 평소에 좋아하는 일은 like + -ing입니다.
X I want learn the guitar.|I want to learn the guitar.
F I *want to *learn the *piano.|피아노를 배우고 싶어요.
F I'd *like to *travel more.|여행을 더 하고 싶어요.
F *What do you want to *do this weekend?|이번 주말에 뭐 하고 싶어요?
D 새 취미 추천받기|쉬는 시간에 동료와 취미 이야기를 이어 갑니다.
A I need a new *hobby. Any *ideas?|새 취미가 필요해요. 추천할 거 있어요?
B How about *gardening? It's very *relaxing.|정원 가꾸기는 어때요? 마음이 정말 편해져요.
A I don't have a *garden.|저는 정원이 없어요.
B You only need a *window. I *grow *tomatoes at home.|창문만 있으면 돼요. 저는 집에서 토마토를 길러요.
A *Really? I'd *like to *try that.|정말요? 저도 해 보고 싶어요.
B I'll *bring you a *small one tomorrow.|내일 작은 거 하나 가져다줄게요.
@ sports
W tennis=테니스=🎾;soccer=축구=⚽;yoga=요가=🧘;basketball=농구=🏀;golf=골프=⛳;ski=스키를 타다=⛷️;team=팀=🏆;win=이기다=🥇;lose=지다=😞;stretch=몸을 풀다=🤸
E I've *played *golf twice.|골프를 두 번 쳐 봤어요.
E She's *never *tried yoga.|그녀는 요가를 해 본 적이 없어요.
G 해 본 적 있어요?: Have you ever ~?|Have you ever + 과거분사?   ·   Yes, I have. / No, I haven't.|경험을 물을 때 ever를 넣습니다. 정확히 언제였는지 말할 때는 과거형으로 바꿉니다: I skied last year.
X Have you ever play tennis?|Have you ever played tennis?
F *Have you ever *been to a *soccer game?|축구 경기에 가 본 적 있어요?
F *No, I *haven't. I've never *skied.|아니요. 스키를 타 본 적이 없어요.
F *Yes, I *have. I *went last year.|네. 작년에 갔어요.
D 처음 배우는 운동|테니스장에서 친구를 기다리던 코치와 이야기합니다.
A Have you ever *played *tennis?|테니스 쳐 본 적 있어요?
B *Once. I *played with my brother last *summer.|한 번요. 작년 여름에 형이랑 쳤어요.
A Did you *win?|이겼어요?
B *No, I *lost *every game!|아니요, 모든 게임을 졌어요!
A *Ha! Let's *stretch first and then *practice.|하하! 먼저 몸을 풀고 연습해요.
B *Sounds good. Please go *easy on me.|좋아요. 살살 해 주세요.
@ card
W sales=영업, 판매=📈;engineer=엔지니어=👷;team leader=팀장=🧑‍💼;department=부서=🏢;email=이메일=📧;handshake=악수=🤝;office=사무실=🖥️;factory=공장=🏭;introduce=소개하다=🙋
E *Thanks for *answering my *email.|제 이메일에 답해 주셔서 감사합니다.
E *Thanks for *meeting with us.|만나 주셔서 감사합니다.
G 맡은 일 말하기: in charge of|I'm in charge of + 일   /   I work in + 부서|무슨 일을 맡고 있는지 말할 때 씁니다. 회사는 work for, 부서는 work in, 담당은 be in charge of입니다.
X I'm charge of sales.|I'm in charge of sales.
F I'm in *charge of the *samples.|저는 샘플을 담당합니다.
F She *works in the *quality department.|그녀는 품질 부서에서 일해요.
F *Who is in charge of this *project?|이 프로젝트 담당자는 누구예요?
D 팀원 소개하기|회의실에 들어가 함께 온 동료를 소개합니다.
B Let me *introduce my *team leader, Ms. *Han.|저희 팀장 한 선생님을 소개하겠습니다.
A *Nice to meet you, Ms. Han. Please, have a *seat.|반갑습니다, 한 팀장님. 앉으세요.
B She's in *charge of *product development.|제품 개발을 담당하고 계십니다.
A *Great. And what do *you do, Mr. Kim?|좋습니다. 김 선생님은 무슨 일을 하세요?
B I work in the *sales department.|저는 영업부에서 일합니다.
A *Wonderful. Would you like some *coffee before we start?|좋네요. 시작하기 전에 커피 드릴까요?
@ office
W printer=프린터=🖨️;desk=책상=🗄️;laptop=노트북 컴퓨터=💻;folder=폴더=📁;coworker=동료=🧑‍🤝‍🧑;lunch break=점심시간=🍱;overtime=야근, 초과 근무=🌙;password=비밀번호=🔑;sign=서명하다=✍️;paper=종이=📄
E Can you *sign this *paper?|이 서류에 서명해 주실래요?
E Could you *open the *folder for me?|그 폴더 좀 열어 주시겠어요?
G ~에게 ~을: send me the file|동사 + 사람 + 물건   =   동사 + 물건 + to 사람|send, give, show, tell은 바로 뒤에 사람을 둘 수 있습니다. 물건을 먼저 말하면 사람 앞에 to를 붙입니다.
X Please send to me the file.|Please send me the file.
F I'll *give you the *password.|비밀번호 알려 드릴게요.
F I *gave it to *Mina.|그거 미나에게 줬어요.
F Could you *show me the *schedule?|일정표 좀 보여 주시겠어요?
D 프린터가 고장 났을 때|회의 10분 전, 프린터가 멈췄습니다.
A You look *busy. What's *up?|바빠 보이네요. 무슨 일이에요?
B The *printer isn't working, and I have a *meeting in ten minutes.|프린터가 안 되는데 10분 뒤에 회의가 있어요.
A *Send me the *file. I'll use the one *upstairs.|파일 보내 주세요. 위층 프린터로 할게요.
B *Really? You're a *lifesaver!|정말요? 덕분에 살았어요!
A How many *copies do you *need?|몇 부 필요해요?
B *Five, please. I'll *buy you a *coffee later.|다섯 부요. 나중에 커피 살게요.
@ clean
W mask=마스크=😷;suit=방진복=🥼;button=버튼=🔘;screen=화면=🖥️;sample=샘플, 시료=🧪;temperature=온도=🌡️;speed=속도=💨;thickness=두께=📏;spin=회전하다=🌀;check=확인하다=✅
E The *screen is *off. I'll turn it *on.|화면이 꺼졌네요. 제가 켤게요.
E I'll *load the next *wafer.|다음 웨이퍼를 넣을게요.
G 순서대로 말하기: first, then, after that|First, ~   ·   Then ~   ·   After that, ~   ·   Finally, ~|작업 순서를 말할 때 문장 앞에 붙입니다. 시키는 말이면 뒤에 동사원형을 바로 씁니다.
X First, to load the wafer.|First, load the wafer.
F *First, put on your *mask.|먼저 마스크를 쓰세요.
F *Then press the *green *button.|그다음 초록 버튼을 누르세요.
F After *that, *measure the thickness.|그 후에 두께를 측정하세요.
D 장비 사용 순서 배우기|새로 들어온 코터의 사용법을 배웁니다.
A Have you used this *coater before?|이 코터 써 본 적 있어요?
B *No. Could you *show me how?|아니요. 어떻게 하는지 보여 주시겠어요?
A *First, load the wafer. *Then choose the *recipe.|먼저 웨이퍼를 넣고, 그다음 레시피를 고르세요.
B *This one? Spin speed, *1500?|이거요? 회전 속도 1500이요?
A *Right. After that, press *start.|맞아요. 그 후에 시작을 누르세요.
B *Got it. I'll *write that down.|알겠습니다. 적어 둘게요.
@ safety
W fire=불=🔥;emergency exit=비상구=🚨;eyes=눈=👀;hands=손=🖐️;toxic=독성이 있는=☠️;label=라벨, 표시=🏷️;solvent=용제=🧪;wash=씻다=🧼;extinguisher=소화기=🧯;touch=만지다=👆
E You *have to *read the *label.|라벨을 읽어야 합니다.
E You *mustn't *eat in here.|여기서 먹으면 안 됩니다.
G ~하기 전에, ~한 뒤에: before -ing, after -ing|before + 동사-ing   /   after + 동사-ing|before와 after 뒤에 동작을 바로 붙일 때는 -ing를 씁니다. 주어가 들어가면 before you leave처럼 말합니다.
X Wash your hands before eat.|Wash your hands before eating.
F Put on *gloves *before *opening the bottle.|병을 열기 전에 장갑을 끼세요.
F *Wash your hands *after *using solvents.|용제를 쓴 뒤에 손을 씻으세요.
F *Before you *start, check the *label.|시작하기 전에 라벨을 확인하세요.
D 눈에 튀었을 때|동료가 실험 중에 소리를 지릅니다.
A *Ow! Some *solvent got in my *eye!|아야! 용제가 눈에 들어갔어요!
B *Don't *rub it! Come to the *eyewash, quickly.|비비지 마세요! 빨리 세안기로 오세요.
A It *hurts. How *long do I have to *wash it?|아파요. 얼마나 씻어야 해요?
B At least *fifteen minutes. I'll *call the safety team.|적어도 15분이요. 제가 안전팀에 전화할게요.
A Should I see a *doctor?|병원에 가야 할까요?
B *Yes, you *must. I'll bring the *safety data sheet.|네, 꼭 가야 해요. 제가 안전보건자료를 챙길게요.
@ chat
W lake=호수=🏞️;barbecue=바비큐=🍖;friend's wedding=친구 결혼식=💒;photo=사진=📸;tiring=피곤하게 하는=🥵;sunset=해 질 녘, 노을=🌇;nap=낮잠=😪;traffic jam=교통 체증=🚗;fun=재미있는=🎉
E We had a *barbecue by the *lake.|우리는 호숫가에서 바비큐를 했어요.
E The *sunset was *beautiful, so we stayed *late.|노을이 아름다워서 늦게까지 있었어요.
G 예전에는 ~했어요: used to|used to + 동사원형|지금은 하지 않는 옛 습관이나 상태를 말합니다. 물을 때와 아니라고 할 때는 did가 들어가므로 use to로 적습니다: Did you use to ~?
X I use to live in Busan.|I used to live in Busan.
F I *used to go *hiking every week.|예전에는 매주 등산을 갔어요.
F She *used to *live by the *sea.|그녀는 예전에 바닷가에 살았어요.
F We *didn't use to have a *car.|우리는 예전에 차가 없었어요.
D 어릴 때 이야기 나누기|점심시간, 동료가 옛날 사진을 보여 줍니다.
A Is that *you? You look so *different!|이게 당신이에요? 정말 달라 보여요!
B *Yes, I was *ten. I *used to have *long hair.|네, 열 살 때요. 예전에는 머리가 길었어요.
A Where was this *photo taken?|이 사진은 어디서 찍었어요?
B At my *grandparents' house. We used to *swim in the *lake there.|할아버지 댁이요. 거기 호수에서 수영하곤 했어요.
A Do you still *go there?|아직도 거기 가요?
B *Not very *often. But it was so much *fun.|그렇게 자주는 아니에요. 그래도 정말 재미있었어요.
@ dine
W steak=스테이크=🥩;salad=샐러드=🥗;shrimp=새우=🦐;nuts=견과류=🥜;dessert=디저트=🍮;wine=와인=🍷;fork=포크=🍴;waiter=종업원=🤵;bill=계산서=🧾;vegetarian=채식주의자=🥬
E I'm *tired of *salad.|샐러드는 이제 질렸어요.
E This dish is *famous for its *sauce.|이 요리는 소스로 유명해요.
G 특별한 것, 안 매운 것: something + 형용사|something / anything / nothing + 형용사|-thing으로 끝나는 말은 형용사가 뒤에 옵니다. 보통 긍정문과 권할 때는 something, 부정문과 질문에는 anything입니다.
X I'd like spicy something.|I'd like something spicy.
F I'd like something *light.|가벼운 걸로 먹고 싶어요.
F Is there *anything without *nuts?|견과류가 안 들어간 것 있나요?
F We didn't order *anything *sweet.|저희는 단것은 시키지 않았어요.
D 계산하기 전에|식사가 끝나 갈 때 직원이 다가옵니다.
A How was *everything?|식사는 어떠셨어요?
B *Delicious, thank you. The *salmon was *perfect.|맛있었어요, 감사합니다. 연어가 완벽했어요.
A Would you like *something *sweet? Some *dessert?|달콤한 것 좀 드릴까요? 디저트요?
B *No, thanks. I'm *full. Could we have the *bill?|아니요, 배불러요. 계산서 주시겠어요?
A Of *course. *Together or *separate?|물론이죠. 함께 하실까요, 따로 하실까요?
B *Together, please. I *think there's a *mistake here, though.|함께요. 그런데 여기 잘못된 게 있는 것 같아요.
A *Oh, you're right. We *charged you for an extra *wine. I'll *fix it.|아, 맞네요. 와인이 한 잔 더 계산됐어요. 고쳐 드릴게요.
@ hotel
W room key=객실 열쇠=🔑;single room=1인실=🛏️;lobby=로비=🛎️;swimming pool=수영장=🏊;pillow=베개=🛌;hair dryer=헤어드라이어=💇;elevator=엘리베이터=🛗;wake-up call=모닝콜=📞;view=전망=🌆;quiet=조용한=🤫
E The *pool is *closed for *cleaning.|수영장은 청소 때문에 닫혀 있습니다.
E *Towels are *provided.|수건이 제공됩니다.
G 돌려 묻기: Could you tell me where ~ is?|Could you tell me + 의문사 + 주어 + 동사?|정중하게 물을 때 질문을 문장 속에 넣습니다. 이때 순서는 보통 문장처럼 '누가 + 동사'입니다.
X Could you tell me where is the pool?|Could you tell me where the pool is?
F Could you tell me where the *elevator is?|엘리베이터가 어디 있는지 알려 주시겠어요?
F Do you know what *time *breakfast starts?|아침 식사가 몇 시에 시작하는지 아세요?
F I'd like to know how *much it *costs.|얼마인지 알고 싶어요.
D 방에 문제가 있을 때|객실에서 프런트에 전화합니다.
A *Front desk. How may I *help you?|프런트입니다. 무엇을 도와드릴까요?
B *Hi, this is room *512. The *hair dryer doesn't work.|안녕하세요, 512호인데요. 헤어드라이어가 안 돼요.
A I'm *sorry about that. I'll send a *new one right away.|죄송합니다. 바로 새것을 보내 드리겠습니다.
B *Thank you. Could you tell me when the *pool closes?|감사합니다. 수영장이 언제 닫는지 알려 주시겠어요?
A It closes at *ten. Anything *else?|10시에 닫습니다. 더 필요하신 것 있으세요?
B *Yes, could I have a *wake-up call at *six thirty?|네, 6시 반에 모닝콜 부탁드려요.
@ drug
W bandage=붕대, 반창고=🩹;stomach=배, 위=🍽️;eye drops=안약=💧;vitamin=비타민=💊;prescription=처방전=📝;sneeze=재채기하다=🤧;itchy=가려운=🐜;burn=화상, 데다=🔥;empty stomach=빈속=🍽️
E I've had a *headache since *yesterday.|어제부터 머리가 아파요.
E She's been *sick for *three days.|그녀는 사흘째 아파요.
G 하루 세 번, 여섯 시간마다: times a day, every|once / twice / three times a day   ·   every + 시간|약을 얼마나 자주 먹는지 말할 때 씁니다. 두 번은 twice라고 합니다. 여섯 시간마다는 every six hours입니다.
X Take this three time a day.|Take this three times a day.
F Take *one *tablet twice a *day.|하루 두 번 한 알씩 드세요.
F Use these *every *four hours.|네 시간마다 쓰세요.
F *How *often should I take it?|얼마나 자주 먹어야 하나요?
D 손을 데었을 때|요리하다가 손을 데어 약국에 왔습니다.
A What can I *do for you?|무엇을 도와드릴까요?
B I *burned my *hand this morning.|오늘 아침에 손을 데었어요.
A Let me *see. Did you put it in *cool water?|어디 볼게요. 시원한 물에 담갔어요?
B *Yes, for *ten minutes. But it still *hurts.|네, 10분이요. 그런데 아직 아파요.
A *Try this *cream, three times a *day. Keep it *clean.|이 연고를 하루 세 번 발라 보세요. 깨끗하게 유지하시고요.
B Do I need a *bandage?|붕대를 감아야 하나요?
A *Yes, a *loose one. If it gets *worse, see a *doctor.|네, 느슨하게요. 더 심해지면 병원에 가세요.
@ repair
W faucet=수도꼭지=🚰;light bulb=전구=💡;toilet=변기=🚽;washing machine=세탁기=🧺;pipe=배관, 관=🔧;screwdriver=드라이버=🪛;plug=플러그=🔌;ceiling=천장=🏠;wet=젖은=💦;dark=어두운=🌑
E The *washing machine isn't *working.|세탁기가 안 돼요.
E The *light won't turn *on.|불이 켜지지 않아요.
G 맡겨서 하다: have it fixed|have / get + 물건 + 과거분사|내가 직접 하지 않고 다른 사람에게 맡길 때 씁니다. I fixed my car는 내가 고친 것, I had my car fixed는 맡겨서 고친 것입니다.
X I had fixed my car at the shop.|I had my car fixed at the shop.
F I need to *have the *pipe fixed.|배관 수리를 맡겨야 해요.
F We got the *bulb *changed.|전구를 교체했어요 (맡겨서).
F Where can I *have my *laptop repaired?|노트북 수리를 어디에 맡길 수 있나요?
D 물이 샐 때|밤에 욕실에서 물이 새기 시작했습니다.
A *Building manager. What's the *problem?|관리실입니다. 무슨 문제인가요?
B *Water is coming from the *ceiling in my bathroom!|욕실 천장에서 물이 떨어져요!
A *Oh no. How *bad is it?|저런. 얼마나 심해요?
B The *floor is all *wet. Can you *come right now?|바닥이 다 젖었어요. 지금 바로 와 주실 수 있어요?
A I'm on my *way. Please turn off the *lights in there.|가고 있습니다. 그쪽 전등은 꺼 주세요.
B *Okay, I *will. I'm in unit *804.|네, 그럴게요. 804호예요.
@ electro
W headphones=헤드폰=🎧;speaker=스피커=🔊;screen=화면=🖥️;keyboard=키보드=⌨️;refrigerator=냉장고=🧊;vacuum cleaner=청소기=🧹;light=가벼운=🪶;heavy=무거운=🏋️;button=버튼=🔘;discount=할인=🏷️
E It's the *lightest one in the *store.|매장에서 가장 가벼운 거예요.
E Which has the *best *sound?|어느 게 소리가 제일 좋아요?
G 훨씬 더: much, a lot + 비교|much / a lot / a little + 비교급   ·   less + 형용사 (덜)|비교하는 말 앞에 얼마나 차이 나는지 붙입니다. very는 비교급 앞에 쓸 수 없습니다.
X This is very lighter than that.|This is much lighter than that.
F This one is *much *lighter.|이게 훨씬 가벼워요.
F It's a *little more *expensive.|조금 더 비싸요.
F The old one is *less *noisy.|예전 것이 덜 시끄러워요.
D 청소기 고르기|무선 청소기 두 대를 비교합니다.
A Are you looking for a *vacuum cleaner?|청소기 찾으세요?
B *Yes. Which one is *better for a *small apartment?|네. 작은 아파트에는 어느 게 나아요?
A *This one. It's *much *lighter than the others.|이거요. 다른 것보다 훨씬 가벼워요.
B How *long does the *battery last?|배터리가 얼마나 가나요?
A About *forty minutes. The *big one lasts *longer, but it's *heavy.|40분 정도요. 큰 건 더 오래가지만 무거워요.
B Forty minutes is *enough. Is there a *discount?|40분이면 충분해요. 할인되나요?
A *Ten percent this *week.|이번 주에 10퍼센트요.
@ refund
W scratch=긁힌 자국=💢;size=크기, 치수=📏;box=상자=📦;gift receipt=선물용 영수증=🎁;shoes=신발=👟;zipper=지퍼=🤐;stain=얼룩=☕;wrong=잘못된=❌;bag=가방=👜;policy=규정=📜
E I'd *like to *return these *shoes.|이 신발을 반품하고 싶어요.
E I'd *prefer a *refund.|환불받는 게 좋겠어요.
G 내가 산 ~: the bag I bought|명사 + (that) + 주어 + 동사|무엇인지 설명할 때 명사 뒤에 문장을 바로 붙입니다. 사이의 that은 자주 빠집니다. 뒤에 it을 또 쓰지 않습니다.
X The bag I bought it is broken.|The bag I bought is broken.
F The *shoes I *bought are too *small.|제가 산 신발이 너무 작아요.
F This *isn't the *color I *ordered.|이건 제가 주문한 색이 아니에요.
F The *man I *talked to was very kind.|제가 이야기한 분은 아주 친절했어요.
D 영수증이 없을 때|선물로 받은 가방에 문제가 있습니다.
A How can I *help?|무엇을 도와드릴까요?
B The *zipper on this bag is *broken. It was a *gift.|이 가방 지퍼가 고장 났어요. 선물 받은 거예요.
A Do you have the *receipt?|영수증 있으세요?
B *No, I *don't. I only have the *box.|아니요. 상자만 있어요.
A Without a *receipt, we can only *exchange it.|영수증이 없으면 교환만 가능합니다.
B That's *fine. I'd like the *same one in *black.|괜찮아요. 같은 걸로 검은색이 좋겠어요.
@ taxi
W driver=운전기사=👨‍✈️;trunk=트렁크=🧳;seat belt=안전벨트=💺;bridge=다리=🌉;tunnel=터널=🚇;map app=지도 앱=📱;tip=팁=💵;shortcut=지름길=↗️;rush hour=출퇴근 시간대=🚦;address=주소=📍
E It *takes *ten minutes on foot.|걸어서 10분 걸려요.
E How *long does it *take by *taxi?|택시로 얼마나 걸려요?
G 해 주시겠어요?: Would you mind ~ing?|Would you mind + 동사-ing?   ·   Not at all. / No problem.|mind는 '꺼리다'라는 뜻이라, 괜찮다고 할 때 Not at all.(전혀요)로 답합니다. Yes라고 하면 싫다는 말이 됩니다.
X Would you mind to open the trunk?|Would you mind opening the trunk?
F Would you mind *opening the *trunk?|트렁크 좀 열어 주시겠어요?
F Would you mind *waiting a *minute?|잠깐 기다려 주시겠어요?
F *Not at *all.|그럼요, 괜찮아요.
D 급하게 공항 가기|비행기 시간이 얼마 남지 않았습니다.
A Where *to?|어디로 모실까요?
B The *airport, please. Would you mind *opening the *trunk?|공항이요. 트렁크 좀 열어 주시겠어요?
A Not at *all. What time is your *flight?|그럼요. 비행기가 몇 시예요?
B At *six. Is there a *shortcut? It's *rush hour.|6시요. 지름길이 있나요? 막히는 시간이라서요.
A We can take the *tunnel. It takes about *forty minutes.|터널로 가면 돼요. 40분쯤 걸려요.
B *Perfect. Let's do *that.|좋아요. 그렇게 해 주세요.
@ transfer
W timetable=시간표=🗓️;announcement=안내 방송=📢;local train=완행열차=🚃;last stop=종점=🏁;transfer station=환승역=🔄;wait=기다리다=⏳;platform=승강장=🚉;wrong way=반대 방향, 잘못된 길=↩️;delay=지연=⌛
E If it *rains, we'll take the *bus.|비가 오면 버스를 탈 거예요.
E If it's *crowded, we can *wait for the next one.|붐비면 다음 걸 기다려도 돼요.
G ~할 때, ~하지 않으면: when, unless|when + 현재형, ~ will   ·   unless = if ~ not|앞날의 일이라도 when, if, unless 뒤에는 현재형을 씁니다. will은 다른 쪽 문장에만 넣습니다.
X I'll call you when I will arrive.|I'll call you when I arrive.
F I'll *text you when I *get there.|도착하면 문자할게요.
F We'll be *late *unless we *run.|뛰지 않으면 늦을 거예요.
F *When you see the *river, get *off.|강이 보이면 내리세요.
D 반대 방향으로 탔을 때|창밖 풍경이 이상해서 옆 사람에게 묻습니다.
B *Excuse me, is this train going to the *airport?|실례합니다, 이 열차 공항 가나요?
A *No, this one goes *downtown. You're going the *wrong way.|아니요, 이건 시내로 가요. 반대로 가고 계세요.
B *Oh no. What should I *do?|이런. 어떻게 해야 하죠?
A Get *off at the next station and *cross to platform *two.|다음 역에서 내려서 2번 승강장으로 건너가세요.
B Will I *make it by *nine?|9시까지 갈 수 있을까요?
A *Yes, unless you *miss the next *express.|네, 다음 급행을 놓치지 않는다면요.
@ club
W lens=렌즈=🔍;portrait=인물 사진=🧑;landscape=풍경=🏞️;exhibition=전시회=🖼️;member=회원=🙋;fee=회비, 요금=💳;weekend trip=주말여행=🚐;tripod=삼각대=📐;light=빛=💡;shy=수줍은=😳
E I've been *learning *English for two years.|영어를 2년째 배우고 있어요.
E How *long have you been *waiting?|얼마나 기다리셨어요?
G ~하는 것은 쉽다: It's easy to ~|It's + 형용사 + to + 동사원형|'~하는 것'이 길면 뒤로 보내고 앞에 It을 세웁니다. 누구에게 그런지는 for me처럼 중간에 넣습니다.
X Is difficult to take good photos.|It's difficult to take good photos.
F It's *easy to *join.|가입하기 쉬워요.
F It's *hard for *me to speak in *public.|저는 사람들 앞에서 말하는 게 어려워요.
F It's *important to *practice.|연습하는 것이 중요해요.
D 첫 출사 나가기|동호회 첫 모임 날, 공원에서 사진을 찍습니다.
A Is this your *first time out with us?|저희랑 나온 건 처음이죠?
B *Yes. I'm a little *shy, to be honest.|네. 솔직히 조금 쑥스러워요.
A Don't *worry, everyone's *friendly. What do you *like to shoot?|걱정 마요, 다들 친절해요. 뭐 찍는 걸 좋아해요?
B Mostly *landscapes. It's *hard to take *portraits.|주로 풍경이요. 인물 사진은 찍기 어려워요.
A The *trick is the *light. *Try standing by the *tree.|비결은 빛이에요. 나무 옆에 서 보세요.
B *Oh, wow. That looks *much better!|와. 훨씬 좋아 보여요!
@ phone
W voicemail=음성 메시지=📼;extension=내선 번호=☎️;hold on=끊지 않고 기다리다=✋;noisy=시끄러운=📢;spell=철자를 말하다=🔤;company name=회사 이름=🏢;wrong number=잘못 건 전화=🚫;busy line=통화 중인 전화=📵;notepad=메모장=🗒️
E *Ask him to *send the *file.|그에게 파일을 보내 달라고 해 주세요.
E I'll *tell her to *call you.|그녀에게 전화하라고 전할게요.
G 들은 말 전하기: She said (that) ~|She said (that) + 문장   /   She told me (that) + 문장|들은 말을 옮길 때 씁니다. said 뒤에는 사람을 바로 쓰지 않고, told 뒤에는 사람이 꼭 옵니다.
X He said me that he was busy.|He told me that he was busy.
F She *said she was in a *meeting.|그녀는 회의 중이라고 했어요.
F He *told me the *sample was *late.|그가 샘플이 늦는다고 했어요.
F They said they would call *back.|그들이 다시 전화하겠다고 했어요.
D 들은 내용을 팀장에게 전하기|전화를 끊고 팀장에게 보고합니다.
A Did anyone *call while I was *out?|나간 사이에 전화 온 데 있어요?
B *Yes, Ms. *Lee called from the *customer's office.|네, 고객사의 이 선생님이 전화하셨어요.
A What did she *say?|뭐라고 하던가요?
B She *said the *delivery hasn't *arrived yet.|납품이 아직 도착하지 않았다고 하셨어요.
A Did she leave her *number?|번호 남기셨어요?
B *Yes. She asked you to call her *before *five.|네. 5시 전에 전화해 달라고 하셨어요.
@ plan
W deadline=마감=⏰;afternoon=오후=🌇;reschedule=일정을 다시 잡다=🔁;video call=화상 회의=🎥;participant=참석자=👥;conference room=회의실=🪑;slide=슬라이드=📊;remind=알려 주다, 상기시키다=🔔;available=시간이 되는=✅
E Please *finish it by *Friday.|금요일까지 끝내 주세요.
E I'll *be here until *six.|6시까지 여기 있을 거예요.
G 제안하기: Why don't we ~?|Why don't we + 동사원형?   /   Why don't you + 동사원형?|이유를 묻는 말이 아니라 제안입니다. 함께 하자면 we, 상대에게 권하면 you를 씁니다.
X Why don't we to meet on Monday?|Why don't we meet on Monday?
F *Why don't we have a *video call?|화상 회의를 하는 게 어때요?
F *Why don't you send the *slides first?|슬라이드를 먼저 보내시는 게 어때요?
F *That works for *me.|저는 괜찮아요.
D 회의를 미뤄야 할 때|회의 당일 아침, 급한 일이 생겼습니다.
B *Hi, I'm really *sorry, but can we *reschedule today's meeting?|안녕하세요, 정말 죄송한데 오늘 회의를 다시 잡을 수 있을까요?
A *Sure. What *happened?|그럼요. 무슨 일이에요?
B We have an *urgent issue at the *factory.|공장에 급한 문제가 생겼어요.
A I *see. Why don't we meet *tomorrow *afternoon?|그렇군요. 내일 오후에 만나는 게 어때요?
B *Three o'clock works for me. I'll *update the *invite.|저는 3시가 좋습니다. 초대를 수정할게요.
A *Good. Please *remind the other participants, too.|좋아요. 다른 참석자들에게도 알려 주세요.
@ party
W beer=맥주=🍺;juice=주스=🧃;spicy soup=매운탕, 매운 국=🍲;joke=농담=😂;karaoke=노래방=🎤;toast=건배, 건배사=🥂;hometown=고향=🏡;guest=손님=🙇;full=배부른=😋
E I've *been to *Jeju twice.|제주도에 두 번 가 봤어요.
E *Where has he *gone?|그는 어디 갔어요?
G 저도요: So do I, Me neither|So do I. / Me too. (저도 그래요)   ·   Me neither. (저도 안 그래요)|상대의 긍정문에는 So do I, 부정문에는 Me neither로 맞장구칩니다. be동사면 So am I, can이면 So can I가 됩니다.
X A: I don't drink. B: Me too.|A: I don't drink. B: Me neither.
F I *love *seafood. *So do *I.|저는 해산물을 좋아해요. 저도요.
F I can't *sing. Me *neither.|저는 노래를 못해요. 저도요.
F I'm from *Busan. *So am *I!|저는 부산 출신이에요. 저도요!
D 술을 사양하고 이야기 잇기|옆자리 동료가 잔을 권합니다.
A Would you like some *beer?|맥주 드실래요?
B *No, thanks. I don't *drink. I'll have *juice.|아니요, 저는 술을 안 마셔요. 주스로 할게요.
A *Me *neither, actually. This is *ginger ale!|사실 저도 안 마셔요. 이거 진저에일이에요!
B *Ha! So, where's your *hometown?|하하! 그런데 고향이 어디예요?
A *Jeju. I miss the *seafood there.|제주도요. 거기 해산물이 그리워요.
B *So do *I! I go there every *summer.|저도요! 저는 매년 여름에 가요.
@ sample
W box=상자=📦;dry ice=드라이아이스=🧊;label=라벨=🏷️;truck=트럭=🚚;liter=리터=🧴;tracking number=운송장 번호=🔢;fragile=깨지기 쉬운=🥚;customs=세관=🛃;expiration date=유효 기한=📅
E We need *two *bottles of resist.|레지스트 두 병이 필요합니다.
E There's too *much *information on this *page.|이 페이지에는 정보가 너무 많습니다.
G 보내질 것입니다: will be sent|will be + 과거분사|누가 하는지보다 무엇이 처리되는지가 중요할 때 씁니다. 업무 메일에서 일정 안내에 자주 나옵니다.
X The sample will send tomorrow.|The sample will be sent tomorrow.
F The *bottles will be *shipped on *Monday.|병은 월요일에 발송됩니다.
F The *box will be *kept cold.|상자는 저온으로 보관됩니다.
F You'll be *given a *tracking number.|운송장 번호를 받으실 거예요.
D 샘플이 세관에 걸렸을 때|도착 예정일이 지났는데 샘플이 오지 않았습니다.
A Hi, the *sample still hasn't *arrived.|안녕하세요, 샘플이 아직 도착하지 않았어요.
B I'm *sorry. Let me *check the *tracking number.|죄송합니다. 운송장 번호를 확인해 보겠습니다.
B It's being *held at *customs.|세관에 묶여 있네요.
A Will it stay *cold? It has *dry ice, right?|저온이 유지될까요? 드라이아이스가 들어 있죠?
B *Yes, but only until *Thursday. I'll *send the missing *documents today.|네, 그런데 목요일까지만요. 빠진 서류를 오늘 보내겠습니다.
A *Thanks. If it gets *warm, we'll need a *new one.|고마워요. 온도가 올라가면 새 샘플이 필요해요.
B *Understood. A *backup will be *prepared today.|알겠습니다. 예비 샘플을 오늘 준비하겠습니다.
@ spec
W number=숫자=🔢;table=표=📊;limit=한계, 기준=🚧;metal=금속=🔩;water=물=💧;unit=단위=📏;purity=순도=✨;density=밀도=⚖️;signature=서명=✍️
E It's *late *because the *data isn't ready.|데이터가 준비되지 않아서 늦어졌어요.
E The *value is *high, so we'll *check it again.|값이 높아서 다시 확인하겠습니다.
G 범위 말하기: between, at least, up to|between A and B   ·   at least (최소)   ·   up to (최대)|사양의 범위를 말할 때 씁니다. between은 and와 짝이고 to와 섞어 쓰지 않습니다. from을 쓰면 from A to B입니다.
X It should be between 5 to 7.|It should be between 5 and 7.
F It's *between *four and *six.|4에서 6 사이입니다.
F We need at *least *three bottles.|최소 세 병이 필요합니다.
F It's stable for up to *six months.|최대 여섯 달까지 안정적입니다.
D 숫자가 서로 다를 때|받은 성적서와 사양서의 값이 다릅니다.
A Is *something *wrong with the certificate?|성적서에 문제가 있나요?
B *Yes. The *water content is *0.5 percent here.|네. 여기 수분 함량이 0.5퍼센트입니다.
A And what's the *limit?|기준은 얼마인가요?
B It should be *up to *0.3 percent.|최대 0.3퍼센트여야 합니다.
A *Hmm, it may be a *typing mistake. I'll *check the original data.|음, 입력 실수일 수도 있어요. 원본 데이터를 확인하겠습니다.
B *Thank you. We can't *use this lot until it's *confirmed.|감사합니다. 확인될 때까지 이 로트는 쓸 수 없습니다.
@ report
W graph=그래프=📈;average=평균=➗;increase=증가, 증가하다=📈;decrease=감소, 감소하다=📉;lot=로트 (생산 묶음)=📦;center=중심=🎯;compare=비교하다=⚖️;summary=요약=📝;stable=안정적인=🪨
E *Defects *dropped by *20 percent.|결함이 20퍼센트 줄었습니다.
E The *value rose from *2 to *3.|값이 2에서 3으로 올랐습니다.
G ~와 비교해서, 예상보다: compared with, than expected|compared with + 비교 대상   ·   비교급 + than expected|결과를 보고할 때 기준을 함께 말하면 뜻이 분명해집니다. than expected는 비교급 뒤에 붙입니다.
X The result is good than expected.|The result is better than expected.
F It's *lower compared with the *last lot.|지난 로트와 비교해 더 낮습니다.
F The *result was *better than *expected.|결과가 예상보다 좋았습니다.
F It took *longer than *planned.|계획보다 오래 걸렸습니다.
D 나쁜 결과 보고하기|두 번째 평가 결과가 기대에 미치지 못했습니다.
A How did the *second test *go?|두 번째 시험은 어땠나요?
B Not as *well as we *hoped. The *defects increased.|기대만큼 좋지 않았습니다. 결함이 늘었어요.
A By *how much?|얼마나요?
B By about *15 percent, compared with the *first lot.|첫 로트와 비교해 15퍼센트 정도입니다.
A Do we know *why?|이유를 아나요?
B *Not yet. Most of them are at the *edge, so we're checking the *coating first.|아직입니다. 대부분 가장자리에 있어서 도포부터 확인하고 있습니다.
A *Good. Send me a short *summary by *tomorrow.|좋아요. 내일까지 짧은 요약을 보내 주세요.
@ opinion
W pros and cons=장단점=⚖️;teamwork=협동=🤝;distraction=집중을 방해하는 것=📱;flexible=유연한=🤸;productive=생산적인=📈;lonely=외로운=😔;balance=균형=🧘;hybrid=섞은 방식의=🔀;convince=설득하다=🗣️
E That's *true, *but it depends on the job.|맞는 말이지만 일에 따라 달라요.
E I *see your *point. Still, we need to meet.|무슨 말인지 알겠어요. 그래도 만나긴 해야 해요.
G ~할수록 더 ~하다: the more, the more|The + 비교급 ~, the + 비교급 ~|두 가지가 함께 변할 때 씁니다. 양쪽 모두 the로 시작하고, 비교하는 말을 맨 앞에 둡니다.
X More I work at home, more I focus.|The more I work at home, the more I focus.
F The *more we *talk, the *better we work.|이야기를 많이 할수록 일이 더 잘돼요.
F The *longer the *commute, the more *tired I get.|통근이 길수록 더 피곤해져요.
F The *sooner, the *better.|빠를수록 좋아요.
D 절충안 찾기|이야기가 길어지자 동료가 중간안을 꺼냅니다.
A So you want everyone back in the *office?|그러니까 모두 사무실로 돌아오길 바라는 거예요?
B Not *every day. I'd say *two or *three days a week.|매일은 아니고요. 일주일에 이삼일 정도요.
A A *hybrid schedule. What would the *office days be for?|섞어서 하자는 거네요. 출근하는 날엔 뭘 하고요?
B For *teamwork. The more we *meet, the *faster we solve problems.|협업이요. 자주 만날수록 문제를 더 빨리 풀거든요.
A *Hmm, you almost *convinced me. But who picks the *days?|음, 거의 설득됐어요. 그런데 요일은 누가 정하죠?
B Each *team should. That keeps it *flexible.|팀마다 정하면 돼요. 그래야 유연하죠.
@ comfort
W worry=걱정하다=😟;advice=조언=💡;salary=급여=💵;courage=용기=🦁;tear=눈물=😢;hug=안아 주다, 포옹=🤗;future=미래=🔮;stress=스트레스=😫;choice=선택=🔀
E If my *boss were *nicer, I'd *stay.|상사가 더 친절하면 계속 다닐 텐데요.
E If I *knew the *answer, I'd *tell you.|답을 안다면 말해 줄 텐데요.
G 그때 ~했더라면: should have + 과거분사|I should have + 과거분사   /   I shouldn't have + 과거분사|하지 않은 일을 뒤늦게 아쉬워할 때 씁니다. 말할 때는 should've로 줄입니다. 상대에게 쓰면 나무라는 말이 되니 조심하세요.
X I should told you earlier.|I should have told you earlier.
F I should have *called you *sooner.|더 일찍 전화했어야 했는데.
F I *shouldn't have *said that.|그 말은 하지 말았어야 했어요.
F We should've *asked for *help.|도움을 청했어야 했어요.
D 실수한 친구 위로하기|친구가 발표를 망쳤다며 풀이 죽어 있습니다.
A I *froze in front of everyone. I should have *practiced more.|모두 앞에서 얼어 버렸어. 연습을 더 했어야 했는데.
B That sounds *awful. But it *happens to everyone.|정말 힘들었겠다. 그래도 누구나 겪는 일이야.
A My *boss must think I'm *useless.|상사가 나를 쓸모없다고 생각할 거야.
B I *doubt it. One bad *talk doesn't *change all your good work.|그렇지 않을걸. 발표 한 번으로 그동안 잘한 게 바뀌진 않아.
A *Maybe. I just keep *thinking about it.|그럴까. 자꾸 그 생각만 나.
B Let's go for a *walk. You can *tell me everything.|산책하러 가자. 나한테 다 얘기해.
@ film
W actor=배우=🎭;director=감독=🎬;plot=줄거리=📖;comedy=코미디=😂;horror movie=공포 영화=👻;soundtrack=영화 음악=🎵;review=평, 후기=⭐;character=등장인물=🦸;touching=감동적인=💗;popcorn=팝콘=🍿
E I was *confused by the *story.|저는 이야기가 헷갈렸어요.
E The *kids were *bored.|아이들은 지루해했어요.
G ~인 것 같다: seem, look like, sound like|seem + 형용사   ·   look / sound like + 명사|확실하지 않은 느낌을 말할 때 씁니다. 형용사 앞에는 like를 넣지 않습니다.
X It looks like interesting.|It looks interesting.
F The *director seems *angry about something.|감독이 무언가에 화가 난 것 같아요.
F It *sounds like a *sad story.|슬픈 이야기 같네요.
F You look *tired. Was it too *long?|피곤해 보여요. 너무 길었어요?
D 볼 영화 고르기|주말에 볼 영화를 함께 고릅니다.
A How about this *horror movie? The *reviews are great.|이 공포 영화 어때? 평이 아주 좋아.
B *No way. I get *scared too easily.|안 돼. 나 너무 쉽게 무서워해.
A Then this *comedy? It looks *fun.|그럼 이 코미디? 재미있어 보여.
B The *plot sounds a bit *boring, but I like the *actor.|줄거리는 좀 지루할 것 같은데 배우는 좋아.
A So, is that a *yes?|그럼 좋다는 거지?
B *Fine, but *you're buying the *popcorn.|좋아, 대신 팝콘은 네가 사.
@ camp
W campfire=모닥불=🔥;sleeping bag=침낭=🛌;flashlight=손전등=🔦;bug spray=벌레 쫓는 약=🦟;cooler=아이스박스=🧊;forest=숲=🌲;star=별=⭐;backpack=배낭=🎒;raincoat=비옷=🧥
E I'd rather *stay in a *cabin.|차라리 오두막에서 잘래요.
E I'd rather *not *drive at night.|밤에는 운전하지 않는 편이 좋겠어요.
G ~할 경우를 대비해서: in case|in case + 주어 + 현재형|일어날지 모르는 일에 미리 준비할 때 씁니다. if는 일이 생기면 그때 한다는 뜻이라 서로 다릅니다.
X Take a raincoat in case it will rain.|Take a raincoat in case it rains.
F Bring a *flashlight in *case it gets dark.|어두워질 때를 대비해 손전등을 가져오세요.
F I packed *extra *socks, just in *case.|혹시 몰라 양말을 더 챙겼어요.
F *Save my number in case you get *lost.|길을 잃을 때를 대비해 제 번호를 저장해 두세요.
D 준비물 나누기|출발 전날 전화로 준비물을 확인합니다.
A Okay, I have the *tent. Who's bringing the *cooler?|좋아, 텐트는 나한테 있어. 아이스박스는 누가 가져와?
B *I am. I've already packed the *meat and *drinks.|내가. 고기랑 음료는 벌써 쌌어.
A Should we bring *raincoats?|비옷을 챙겨야 할까?
B *Yes, in case the *forecast is wrong *again.|응, 예보가 또 틀릴 경우를 대비해서.
A Good *thinking. And *bug spray?|좋은 생각이야. 벌레 쫓는 약은?
B I'd rather forget the *food than *that! Last time was a *nightmare.|그걸 잊느니 차라리 음식을 잊겠어! 지난번은 악몽이었어.
@ delivery
W truck=트럭=🚚;doorstep=문 앞=🚪;tracking=배송 조회=📍;damaged=손상된=💥;missing=없어진, 빠진=❓;complaint=불만, 항의=😤;refund=환불=💸;address=주소=🏠;courier=배송 기사=🛵
E You were supposed to *call me *first.|먼저 전화해 주시기로 했잖아요.
E It was supposed to be *free.|무료여야 하는 거였어요.
G 아직, 벌써, 여전히: yet, already, still|still + 동사   ·   already + 동사   ·   ~ yet (문장 끝)|still은 계속되고 있을 때, already는 예상보다 먼저 끝났을 때, yet은 부정문과 질문의 끝에 씁니다.
X It already hasn't arrived.|It hasn't arrived yet.
F My *order hasn't *arrived yet.|주문한 게 아직 안 왔어요.
F I'm *still *waiting for a refund.|아직도 환불을 기다리고 있어요.
F I've *already *paid for it.|벌써 돈을 냈어요.
D 부서진 채 도착했을 때|드디어 도착한 상자를 열었는데 문제가 있습니다.
A Thanks for *calling. What's the *issue?|전화 주셔서 감사합니다. 어떤 문제인가요?
B The *table arrived, but one *leg is *broken.|탁자가 왔는데 다리 하나가 부러져 있어요.
A I'm *sorry to hear that. Could you send us a *photo?|유감입니다. 사진을 보내 주시겠어요?
B I've *already sent it. I haven't *heard back yet.|벌써 보냈어요. 아직 답을 못 받았고요.
A Let me *check… Yes, I see it *now. We'll send a *new one tomorrow.|확인해 볼게요… 네, 지금 보입니다. 내일 새것을 보내 드리겠습니다.
B And what about the *damaged one? I *can't carry it myself.|부서진 건 어떻게 하나요? 제가 혼자 못 옮겨요.
A Our *driver will pick it up at the *same time.|기사님이 같은 시간에 가져가실 거예요.
@ market
W vase=꽃병=🏺;ring=반지=💍;painting=그림=🖼️;carpet=양탄자=🧶;coin=동전=🪙;handmade=손으로 만든=🧵;antique=골동품=🕰️;scratch=긁힌 자국=💢;bargain=싸게 산 물건, 흥정하다=🤑
E This one is *pretty *cheap.|이건 꽤 싸네요.
E It's *too *big for my table.|제 탁자에 놓기에는 너무 커요.
G ~로 만든, ~라고 불리는: made of, called|명사 + 과거분사 ~|'~된'이라는 설명은 명사 뒤에 과거분사로 붙입니다. 재료는 made of, 만든 곳은 made in, 만든 사람은 made by입니다.
X It's a ring made in silver.|It's a ring made of silver.
F It's a *box made of *wood.|나무로 만든 상자예요.
F This is a *cup made in *Korea.|한국에서 만든 컵이에요.
F Do you have *anything *made by local artists?|이 지역 작가들이 만든 것도 있나요?
D 물건의 사연 묻기|다른 가게에서 오래된 반지를 발견합니다.
A You have a good *eye. That ring is *antique.|보는 눈이 있으시네요. 그 반지는 골동품이에요.
B Is it made of *real silver?|진짜 은으로 만든 거예요?
A *Yes, made in the *1950s. It belonged to my *aunt.|네, 1950년대에 만들었어요. 제 이모 것이었죠.
B It's *lovely, but it's a bit *big for me.|예쁜데 저한테는 좀 커요.
A Any *jeweler can make it *smaller.|보석 가게 어디서든 줄일 수 있어요.
B That would cost *extra. Could you do *fifty?|그럼 돈이 더 들잖아요. 50달러에 안 될까요?
A *Sixty, and I'll throw in the *box.|60달러요, 상자도 그냥 드릴게요.
@ delay
W boarding pass=탑승권=🎫;gate=탑승구=🛫;suitcase=여행 가방=🧳;airline=항공사=✈️;voucher=이용권=🎟️;aisle seat=통로 쪽 좌석=💺;window seat=창가 좌석=🪟;landing=착륙=🛬;customs=세관=🛃;stuck=꼼짝 못 하는=😩
E My *flight has been *canceled.|제 항공편이 결항됐어요.
E The *gate has been *changed.|탑승구가 바뀌었어요.
G 둘 중 하나, 둘 다: either A or B, both A and B|either A or B   ·   both A and B   ·   neither A nor B|선택지를 말할 때 짝으로 씁니다. either는 or, both는 and, neither는 nor와 짝입니다.
X You can take either the bus and the train.|You can take either the bus or the train.
F You can fly *either tonight *or tomorrow.|오늘 밤이나 내일 중에 타실 수 있어요.
F *Both flights are *full.|두 항공편 모두 만석이에요.
F I have *neither a hotel *nor my bags.|저는 호텔도 짐도 없어요.
D 짐이 도착하지 않았을 때|다음 날 도착했지만 짐이 나오지 않습니다.
B *Excuse me. My *suitcase didn't come out.|실례합니다. 제 가방이 안 나왔어요.
A I'm *sorry. May I see your *boarding pass?|죄송합니다. 탑승권을 볼 수 있을까요?
B *Here. I was moved to this *flight yesterday.|여기요. 어제 이 항공편으로 옮겨졌어요.
A I see. Your bag is *still in *Chicago. It'll arrive *tonight.|그렇군요. 가방이 아직 시카고에 있네요. 오늘 밤에 도착합니다.
B Can you *deliver it to my *hotel?|호텔로 보내 주실 수 있나요?
A Of *course. You can choose *either tonight or *tomorrow morning.|물론입니다. 오늘 밤이나 내일 아침 중에 고르실 수 있어요.
B *Tonight, please. My *medicine is in it.|오늘 밤이요. 약이 그 안에 있어서요.
@ guide
W roundabout=회전 교차로=🔄;parking lot=주차장=🅿️;sign=표지판=🪧;bridge=다리=🌉;dead end=막다른 길=⛔;intersection=교차로=🚦;tall building=높은 건물=🏙️;app=앱=📱;opposite=반대편의=↔️
E *Wait there *until I come.|제가 갈 때까지 거기서 기다리세요.
E *Call me *while you're walking.|걸으면서 전화하세요.
G 계속 ~하다, 그만 ~하다: keep -ing, stop -ing|keep / stop / finish + 동사-ing|이 동사들 뒤에는 to가 아니라 -ing를 씁니다. stop to call은 전화하려고 멈춘다는 다른 뜻이 됩니다.
X Keep to walk until the bridge.|Keep walking until the bridge.
F *Keep *going for two more blocks.|두 블록 더 계속 가세요.
F *Stop *walking and look around.|그만 걷고 주위를 보세요.
F *Finish *parking, then call me.|주차를 마치고 나서 전화하세요.
D 주차할 곳 알려 주기|차를 몰고 온 친구가 다시 전화합니다.
A I'm *back with the *car. Where can I *park?|차 가지고 다시 왔어. 어디에 세우면 돼?
B There's a *parking lot behind the *building. Where *are you now?|건물 뒤에 주차장이 있어. 지금 어디야?
A At the big *intersection, by the *gas station.|큰 교차로, 주유소 옆이야.
B *Keep *going until you see a blue *sign, then turn *left.|파란 표지판이 보일 때까지 계속 가다가 좌회전해.
A Oh, I think I *missed it. This is a *dead end.|아, 놓친 것 같아. 여기 막다른 길이야.
B *No problem. Turn *around. I'll come *out and wave.|괜찮아. 차를 돌려. 내가 나가서 손 흔들게.
@ inn
W breakfast tray=아침 식사 쟁반=🍳;fireplace=벽난로=🔥;blanket=담요=🧣;heater=난방기=♨️;balcony=발코니=🌅;candle=양초=🕯️;complain=불평하다=😠;extra=추가의=➕;cozy=아늑한=🏡
E Would it be *possible to *change rooms?|방을 바꾸는 게 가능할까요?
E I was *wondering if you had a *quieter room.|더 조용한 방이 있을지 궁금해요.
G ~했으면 좋겠어요: I wish|I wish + 과거형|지금 사실과 다른 것을 바랄 때 과거형으로 말합니다. 이루어질 수 있는 바람은 I hope를 씁니다.
X I wish I have a bigger room.|I wish I had a bigger room.
F I *wish we could *stay longer.|더 머물 수 있으면 좋을 텐데요.
F I *wish the *room were warmer.|방이 더 따뜻하면 좋겠어요.
F I *hope you *enjoy your stay.|즐겁게 지내시길 바랍니다.
D 체크아웃하며 인사하기|마지막 날 아침, 주인과 이야기합니다.
A I hope everything was *comfortable.|편히 지내셨길 바라요.
B It was *wonderful. The *fireplace was so *cozy.|정말 좋았어요. 벽난로가 아주 아늑했고요.
A I'm *glad. Was the *room warm enough?|다행이네요. 방은 충분히 따뜻했나요?
B To be *honest, it got a little *cold at night.|솔직히 밤에는 조금 추웠어요.
A *Oh, I wish you had *told me! I have extra *blankets.|아, 말씀해 주셨으면 좋았을 텐데요! 담요가 더 있거든요.
B It was *fine, really. We'd *love to come back next *fall.|정말 괜찮았어요. 내년 가을에 다시 오고 싶어요.
@ claim
W investigate=조사하다=🔍;lot number=로트 번호=🔢;contamination=오염=🦠;photo evidence=사진 증거=📸;microscope=현미경=🔬;corrective action=시정 조치=🛠️;deadline=마감=⏰;responsible=책임이 있는=🙋;prevent=막다, 예방하다=🛡️
E It *must be the new *bottle.|새 병 때문인 게 틀림없습니다.
E The *results should be *ready by Friday.|결과는 금요일까지 나올 겁니다.
G ~했을 수도 있다: may have, must have + 과거분사|may have / must have / can't have + 과거분사|지난 일을 추측할 때 씁니다. may have는 그럴 수도 있다, must have는 분명 그랬다, can't have는 그럴 리 없다는 뜻입니다.
X The filter may has failed.|The filter may have failed.
F The *bottle must have been *opened.|병이 열렸던 게 틀림없습니다.
F It *may have *happened during shipping.|운송 중에 생겼을 수도 있습니다.
F It *can't have come from *this lot.|이 로트에서 나왔을 리는 없습니다.
D 원인 보고하기|사흘 뒤 조사 결과를 들고 고객에게 다시 전화합니다.
B I'm calling with the *results of our *investigation.|조사 결과를 말씀드리려고 전화했습니다.
A *Good. What did you *find?|좋습니다. 무엇을 찾으셨나요?
B The *particles came from a worn *seal. It must have been *damaged in May.|이물은 닳은 밀봉재에서 나왔습니다. 5월에 손상된 것이 틀림없습니다.
A Are *other lots *affected?|다른 로트도 영향이 있나요?
B *Two more, and we've already put them on *hold.|두 개 더 있고, 벌써 보류해 두었습니다.
A How will you *prevent this from happening *again?|재발은 어떻게 막으실 건가요?
B We'll replace the *seal every *month and add a *filter check.|밀봉재를 매달 바꾸고 필터 점검을 추가하겠습니다.
@ due
W warehouse=창고=🏬;calendar=달력=📅;air freight=항공 운송=🛩️;partial=일부의=🧩;capacity=생산 능력=🏭;overtime=초과 근무=🌙;priority=우선순위=🥇;penalty=위약금, 벌칙=💸;on schedule=예정대로=✅
E We *could do it *if you *paid for air freight.|항공 운임을 내 주신다면 할 수 있습니다.
E *What if we *shipped half first?|절반을 먼저 보내면 어떨까요?
G ~하는 한, ~라는 조건으로: as long as|as long as + 주어 + 현재형   ·   on the condition that ~|조건을 분명히 걸고 받아들일 때 씁니다. if보다 조건이 강하게 들립니다. 뒤에는 현재형이 옵니다.
X It's fine as long as you will confirm today.|It's fine as long as you confirm today.
F We can *do that as *long as you order by *Friday.|금요일까지 주문해 주시면 가능합니다.
F *Fine, as long as the *quality is the *same.|품질이 같다면 좋습니다.
F I can *wait as long as it's *not too late.|너무 늦지만 않으면 기다릴 수 있어요.
D 약속한 날짜를 지키지 못할 때|원료가 늦어져 공급사가 먼저 연락합니다.
A I'm afraid the *second shipment will be *two days late.|두 번째 출하가 이틀 늦어질 것 같습니다.
B *Two days? We have *no stock left for next week.|이틀이요? 다음 주 재고가 전혀 없는데요.
A What if we sent part of it by *air freight?|일부를 항공으로 보내면 어떨까요?
B That would *help, as *long as it arrives by *Monday.|월요일까지 도착한다면 도움이 되겠네요.
A We can do *two hundred bottles. The *rest will follow on *Wednesday.|200병은 가능합니다. 나머지는 수요일에 갑니다.
B All *right. But we can't *cover the extra cost.|좋습니다. 하지만 추가 비용은 저희가 낼 수 없습니다.
A *Understood. That's on *us.|알겠습니다. 저희가 부담하겠습니다.
@ price
W graph=그래프=📊;offer=제안, 제안하다=🤲;budget=예산=💰;profit=이익=📈;annual=해마다의=🗓️;payment terms=지불 조건=💳;handshake=악수, 합의=🤝;calculator=계산기=🧮;cost down=원가 절감 (한국식 표현, 영어로는 cost reduction)=📉
E Your price is *10 percent *higher than theirs.|귀사의 가격이 그쪽보다 10퍼센트 높습니다.
E That's *twice as *much as last year.|작년의 두 배입니다.
G ~한다면 ~하겠습니다: If you ~, we can ~|If you + 현재형, we can / will + 동사원형|협상에서 주고받을 것을 함께 말하는 틀입니다. 조건을 먼저 말하면 그냥 깎아 주는 것처럼 들리지 않습니다.
X If you will increase the volume, we can lower the price.|If you increase the volume, we can lower the price.
F If you *order more, we can *lower the price.|더 주문하시면 가격을 낮출 수 있습니다.
F If we *sign today, will you *include shipping?|오늘 계약하면 운송비를 포함해 주시나요?
F We can *agree *only if the quality stays the same.|품질이 그대로일 때만 동의할 수 있습니다.
D 마지막 조건 맞추기|이틀 뒤, 상사와 상의하고 다시 만났습니다.
A Did you have a chance to *talk to your *manager?|상사분과 이야기해 보셨나요?
B *Yes. We can go *down *five percent, but not eight.|네. 5퍼센트까지는 낮출 수 있지만 8은 안 됩니다.
A *Hmm. Our *budget is very tight this *year.|음. 올해 예산이 아주 빠듯합니다.
B If you *sign for *two years, we can offer *six.|2년 계약을 하시면 6퍼센트를 드릴 수 있습니다.
A And the *payment terms?|지불 조건은요?
B *Sixty days instead of *thirty.|30일 대신 60일로 하겠습니다.
A That's *reasonable. Let's *put it in writing.|합리적이네요. 문서로 정리합시다.
@ change
W material=재료, 원료=🧱;document=문서=📄;test result=시험 결과=🧪;sample=샘플=🧴;risk=위험=⚠️;schedule=일정=📅;meet=충족하다 (기준을)=✅;supplier=공급사=🚛;qualification=적합성 평가, 인증=📋
E The *supplier that makes it is *closing.|그것을 만드는 공급사가 문을 닫습니다.
E This is the *data which *supports our request.|이것이 저희 요청을 뒷받침하는 데이터입니다.
G ~하도록, ~하기 위해: so that, in order to|so that + 주어 + can ~   ·   (in order) to + 동사원형|목적을 말할 때 씁니다. for 뒤에 동사원형을 바로 쓰지 않습니다.
X We sent samples for test them.|We sent samples to test them.
F We sent the *data so that you can *review it.|검토하실 수 있도록 데이터를 보냈습니다.
F We need *approval in order to *ship.|출하하려면 승인이 필요합니다.
F I'm calling to *ask about the *schedule.|일정을 여쭤보려고 전화했습니다.
D 고객의 걱정에 답하기|고객이 자료를 읽고 질문을 보내왔습니다.
A I've read your *report. I'm worried about the *long-term *stability.|보고서를 읽었습니다. 장기 안정성이 걱정되네요.
B I *understand. We have *six months of data so far.|이해합니다. 지금까지 여섯 달치 데이터가 있습니다.
A Our standard requires *twelve.|저희 기준은 열두 달입니다.
B We'll *keep testing and send updates every *month so that you can *follow it.|계속 시험하면서 보실 수 있도록 매달 결과를 보내겠습니다.
A And if something goes *wrong?|문제가 생기면요?
B We still have *one year of the *old material in stock, as a *backup.|예비로 기존 원료를 1년치 보유하고 있습니다.
A *Good. That makes the *risk much *smaller.|좋습니다. 그러면 위험이 훨씬 줄어드네요.
@ cd
W line width=선폭=📏;thermometer=온도계=🌡️;hot plate=핫플레이트 (가열판)=🍳;scanner=스캐너 (노광 장비)=📷;developer=현상액=🧴;log=기록=📒;drift=서서히 벗어나다=🌊;gauge=측정기=⏲️;repeat=반복하다=🔁
E The *error was caused by *heat.|그 오차는 열 때문에 생겼습니다.
E High *dose can lead to *smaller lines.|노광량이 높으면 선이 가늘어질 수 있습니다.
G 혹시 ~인지: if, whether|check / see / ask + if 또는 whether + 문장|확인하려는 내용을 문장 속에 넣을 때 씁니다. 뒤에는 질문 순서가 아니라 보통 문장 순서가 옵니다.
X Let's check is the plate hot.|Let's check whether the plate is hot.
F Let's *check if the *temperature changed.|온도가 바뀌었는지 확인합시다.
F I'm *not sure *whether it's the tool.|장비 때문인지 확실하지 않습니다.
F Can you *see if the *log has any errors?|기록에 오류가 있는지 봐 주시겠어요?
D 점검 결과 공유하기|오후에 점검을 마치고 다시 모였습니다.
A So, was it the *metrology tool?|그래서 계측기가 문제였나요?
B *No, the *reference wafer was fine. We *ruled that out.|아니요, 기준 웨이퍼는 정상이었습니다. 그건 제외했습니다.
A What about the *hot plate?|핫플레이트는요?
B *Zone three was *one degree lower than the others.|3번 구역이 다른 곳보다 1도 낮았습니다.
A Could *one degree make such a *difference?|1도가 그렇게 큰 차이를 만들 수 있나요?
B For this *resist, *yes. It's very *sensitive to the bake.|이 레지스트는 그렇습니다. 베이크에 아주 민감하거든요.
A Then let's *fix the plate and *repeat the test.|그럼 플레이트를 고치고 시험을 반복합시다.
@ defect
W image=이미지, 사진=🖼️;bubble=기포=🛁;dust=먼지=🌫️;nozzle=노즐=🚿;cluster=무리, 뭉침=🍇;drain=배수하다, 배출구=🕳️;dry=마른, 말리다=🌬️;surface=표면=🪞;review=(결함을) 확인하다=🔬
E It's *unlikely to be the *mask.|마스크 때문일 가능성은 낮습니다.
E *Bubbles are the most *likely cause.|기포가 가장 유력한 원인입니다.
G 하나씩, 번갈아: one at a time, each|one at a time   ·   one by one   ·   each + 단수 명사|변수를 하나씩 바꾼다고 말할 때 씁니다. each 뒤에는 단수 명사가 오고 동사에도 -s가 붙습니다.
X Each wafers have a number.|Each wafer has a number.
F Change *one thing at a *time.|한 번에 하나씩 바꾸세요.
F *Each *lot was tested *twice.|로트마다 두 번씩 시험했습니다.
F Check the *images one by *one.|이미지를 하나씩 확인하세요.
D 실험 결과로 원인 좁히기|린스 시간을 바꾼 실험 결과가 나왔습니다.
A How did the *longer rinse work?|린스를 늘린 건 어땠어요?
B The *bridges dropped by *half, but they didn't *disappear.|브리지가 절반으로 줄었지만 없어지지는 않았습니다.
A So *residue is only *part of it.|그럼 잔사는 일부 원인일 뿐이네요.
B *Right. The rest are in *clusters, so *bubbles are likely.|맞습니다. 나머지는 뭉쳐 있어서 기포일 가능성이 큽니다.
A Where would *bubbles come *from?|기포가 어디서 나올까요?
B *Probably the *nozzle. Let's check *each one before the next run.|아마 노즐일 겁니다. 다음 진행 전에 하나씩 확인합시다.
@ window
W lens=렌즈=🔍;dot=점=⚫;slope=기울기=📐;grid=격자=#️⃣;best focus=최적 초점=🎯;margin=여유=↔️;overlap=겹침, 겹치다=⭕;limit=한계=🚧;narrow=좁은=🤏;wide=넓은=👐
E The *window is *narrow, which makes it *risky.|윈도가 좁아서 위험이 있습니다.
E The *dose is high, which makes the *lines thin.|노광량이 높아서 선이 가늘어집니다.
G 가리키며 설명하기: As you can see|As you can see, ~   ·   The x-axis shows ~   ·   This means ~|그래프를 보여 줄 때 쓰는 틀입니다. as 앞뒤로 like를 겹쳐 쓰지 않습니다. 먼저 축을, 그다음 모양을, 마지막에 뜻을 말합니다.
X Like as you can see, it's flat.|As you can see, it's flat.
F As you can *see, the *center is stable.|보시다시피 가운데가 안정적입니다.
F The *x-axis shows the *focus.|x축은 초점을 나타냅니다.
F *This means we have *more margin.|이는 여유가 더 있다는 뜻입니다.
D 두 레지스트 비교하기|같은 회의에서 기존 제품과 비교하는 질문이 나옵니다.
A How does it *compare with the *current resist?|현재 레지스트와 비교하면 어떤가요?
B As you can *see here, the *window is about *20 percent wider.|여기 보시다시피 윈도가 20퍼센트쯤 넓습니다.
A In *dose or in *focus?|노광량이요, 초점이요?
B Mostly in *focus. The *dose margin is almost the *same.|주로 초점입니다. 노광량 여유는 거의 같습니다.
A Is that *enough for *production?|양산에 충분한가요?
B I think *so, but these are from *one lot, which means we need to *repeat it.|그렇게 생각하지만 한 로트의 결과라서 반복 확인이 필요합니다.
@ lwr
W rough=거친=🪨;smooth=매끄러운=🧈;edge=가장자리, 모서리=🔪;molecule=분자=⚛️;acid=산=🍋;photon=광자 (빛 알갱이)=💡;formula=배합, 화학식=🧪;trial=시험, 시도=🔁;balance=균형을 맞추다=⚖️
E *Although it's *slower, the lines are *smoother.|더 느리지만 선은 더 매끄럽습니다.
E It's *fast. *However, it's *expensive.|빠릅니다. 하지만 비쌉니다.
G ~에도 불구하고: despite|despite + 명사 / 동사-ing   ·   although + 문장|뜻은 although와 비슷하지만 뒤에 명사가 옵니다. despite of라고 쓰지 않습니다.
X Despite of the cost, we chose it.|Despite the cost, we chose it.
F *Despite the higher *dose, we prefer this one.|노광량이 더 높아도 이것이 낫습니다.
F *Despite being *slow, it's very stable.|느린데도 아주 안정적입니다.
F *Although it *costs more, it lasts longer.|더 비싸지만 오래갑니다.
D 제안에 대한 반론 다루기|생산팀이 처리량을 걱정합니다.
A Your *idea lowers the *roughness, but what about the *throughput?|거칠기는 줄겠지만 처리량은요?
B It would *drop by about *eight percent.|8퍼센트쯤 떨어질 겁니다.
A *Production won't like that.|생산팀이 좋아하지 않을 텐데요.
B I *know. However, *despite the lower speed, we'd have *fewer defects.|압니다. 하지만 속도가 낮아져도 결함은 줄어듭니다.
A Do you have *numbers to *show that?|보여 줄 수치가 있나요?
B *Not yet. I'd like to *propose a small *trial with *three lots first.|아직 없습니다. 먼저 로트 세 개로 작은 시험을 제안하고 싶습니다.
A *Three lots is *fair. Let's *do it.|세 개면 적당하네요. 합시다.
@ kidhi
W boy=남자아이=👦;girl=여자아이=👧;cat=고양이=🐱;dog=강아지, 개=🐶;school=학교=🏫;bag=가방=🎒;eight=여덟, 8=8️⃣;bye=잘 가=👋
E I'm *eight.|나는 여덟 살이야.
E I'm a *girl.|나는 여자아이야.
G 얘는 내 친구야: This is ~|This is + 이름.|옆에 있는 친구나 물건을 알려 줄 때 This is라고 해요.
X This Mina.|This is Mina.
F This is *Mina.|얘는 미나야.
F This is my *cat.|얘는 내 고양이야.
F This is my *bag.|이건 내 가방이야.
D 우리 강아지 소개하기|친구가 우리 강아지를 봐요.
A *Wow, a *dog!|와, 강아지다!
B *Yes! This is *Coco.|응! 얘는 코코야.
A *Hi, Coco! How *old is he?|안녕, 코코! 몇 살이야?
B He's *two.|두 살이야.
A He's so *cute!|정말 귀엽다!
@ kidcolor
W orange=주황색=🟠;purple=보라색=🟣;black=검은색=⚫;white=하얀색=⚪;brown=갈색=🟤;pink=분홍색=🌸;star=별=⭐;sun=해=☀️;rainbow=무지개=🌈
E I like *pink.|나는 분홍색이 좋아.
E I like *stars.|나는 별이 좋아.
G 이건 무슨 색이야?: It's ~|What color is it?   ·   It's + 색.|색을 말할 때 It's 뒤에 색 이름을 말해요.
X It red.|It's red.
F It's *red.|빨간색이야.
F It's *black and *white.|검은색이랑 하얀색이야.
F What *color is it?|무슨 색이야?
D 무지개 그리기|선생님과 무지개를 그려요.
A Let's draw a *rainbow!|무지개를 그리자!
B *Yay! I have a *red crayon.|야호! 저 빨간 크레용 있어요.
A *Good. What's *next?|좋아. 다음은?
B *Orange! And *yellow.|주황색이요! 그리고 노란색이요.
A *Great job!|참 잘했어요!
@ kidice
W strawberry=딸기=🍓;banana=바나나=🍌;cookie=쿠키=🍪;candy=사탕=🍬;cake=케이크=🍰;cup=컵=🥤;three=셋, 3=3️⃣;big=큰=🐘;cold=차가운=🧊
E *Water, please.|물 주세요.
E *Three *cookies, please.|쿠키 세 개 주세요.
G 이거 먹어도 돼요?: Can I have ~?|Can I have + 먹고 싶은 것, please?|먹고 싶은 것이 있을 때 물어봐요. 끝에 please를 붙이면 더 예뻐요.
X I can have cake, please?|Can I have cake, please?
F Can I have a *cookie, please?|쿠키 먹어도 돼요?
F Can I have some *cake?|케이크 먹어도 돼요?
F Can I have the *big one?|큰 거 먹어도 돼요?
D 간식 시간|할머니 집에서 간식을 먹어요.
A Are you *hungry?|배고프니?
B *Yes! Can I have a *cookie, please?|네! 쿠키 먹어도 돼요?
A *Sure. One or *two?|그럼. 하나, 두 개?
B *Two, please!|두 개 주세요!
A *Here you go.|여기 있어.
B *Thank you, *Grandma!|고마워요, 할머니!
@ kidlost
W grandma=할머니=👵;grandpa=할아버지=👴;brother=형, 오빠, 남동생=👦;sister=누나, 언니, 여동생=👧;phone=전화기=📱;cry=울다=😭;police officer=경찰관=👮;look=보다=👀;hand=손=✋
E I can't *see my *brother.|동생이 안 보여요.
E I can't *read this.|이거 못 읽겠어요.
G 나는 할 수 있어: I can ~|I can + 동작.|할 수 있는 것은 can, 못 하는 것은 can't라고 해요.
X I can to swim.|I can swim.
F I can *see *Mom!|엄마가 보여요!
F I can *help you.|내가 도와줄 수 있어.
F I can *say my *name.|내 이름을 말할 수 있어요.
D 엄마를 찾았어요|경찰관 아저씨가 도와줘요.
A What's your mom's *name?|엄마 이름이 뭐니?
B *Jiyeon *Kim.|김지연이요.
A *Good. Can you *see her?|좋아. 엄마가 보이니?
B *No… *Oh! I can *see her! *Mom!|아니요… 어! 보여요! 엄마!
A *Great! Hold her *hand.|잘됐다! 엄마 손을 꼭 잡으렴.
B *Thank you!|고맙습니다!
@ kidlunch
W apple=사과=🍎;egg=달걀=🥚;bread=빵=🍞;pizza=피자=🍕;spoon=숟가락=🥄;fork=포크=🍴;carrot=당근=🥕;juice=주스=🧃;hot=뜨거운=🔥
E I'm *so *hungry!|배가 너무 고파요!
E I'm *done.|다 먹었어요.
G 나는 싫어해: I don't like ~|I don't like + 싫어하는 것.|좋아하지 않을 때는 like 앞에 don't를 넣어요.
X I no like carrots.|I don't like carrots.
F I don't like *carrots.|당근은 안 좋아해요.
F I don't like *hot *soup.|뜨거운 국은 안 좋아해요.
F I *like *eggs.|달걀 좋아해요.
D 아침 먹기|아빠가 아침을 차려 줘요.
A Good *morning! *Egg or *bread?|좋은 아침! 달걀, 아니면 빵?
B *Egg, please.|달걀 주세요.
A And some *carrots?|당근도 줄까?
B *No, thank you. I don't like *carrots.|아니요, 괜찮아요. 당근은 안 좋아해요.
A How about an *apple?|사과는 어때?
B *Yes! I *love apples.|네! 사과 정말 좋아해요.
@ kidzoo
W bear=곰=🐻;rabbit=토끼=🐰;tiger=호랑이=🐯;penguin=펭귄=🐧;bird=새=🐦;fish=물고기=🐟;snake=뱀=🐍;tall=키가 큰=🦒;fast=빠른=🐆
E I see a *bear.|곰이 보여요.
E I see two *birds.|새 두 마리가 보여요.
G 크다, 작다: It's big|It's + 크기나 모습.|동물이 어떤지 말할 때 It's 뒤에 big, small, fast 같은 말을 붙여요.
X Is big.|It's big.
F It's *big.|커요.
F It's very *fast.|아주 빨라요.
F It's *small and *cute.|작고 귀여워요.
D 무슨 동물일까?|엄마와 동물 맞히기를 해요.
A It's *black and *white. It can *swim.|검은색이랑 하얀색이야. 수영할 수 있어.
B Is it a *fish?|물고기예요?
A *No. It's a *bird.|아니. 새야.
B A *penguin!|펭귄이요!
A *Yes! *Good job!|맞아! 잘했어!
@ kidfeel
W scared=무서운=😱;sick=아픈=🤒;surprised=놀란=😲;smile=웃다=😄;hug=안아 주다=🤗;friend=친구=👫;rain=비=🌧️;night=밤=🌙;sorry=미안해=🙏
E I'm *scared.|무서워요.
E I'm *sick today.|오늘 아파요.
G 너 괜찮아?: Are you ~?|Are you + 기분?|친구 기분을 물을 때 Are you로 시작해요.
X You are sad?|Are you sad?
F Are you *okay?|괜찮아?
F Are you *sad?|슬퍼?
F Are you *happy now?|이제 기뻐?
D 친구 달래 주기|친구가 넘어졌어요.
B Are you *okay?|괜찮아?
A *No. My *hand hurts.|아니. 손이 아파.
B Oh, I'm *sorry. Let's tell the *teacher.|저런, 어떡해. 선생님께 말하자.
A *Okay. *Thank you.|응. 고마워.
B *Smile! I have some *candy for you.|웃어 봐! 너 줄 사탕이 있어.
@ kidtoy
W train=기차=🚂;bike=자전거=🚲;teddy bear=곰 인형=🧸;balloon=풍선=🎈;puzzle=퍼즐=🧩;book=책=📖;kite=연=🪁;drum=북=🥁;ten=열, 10=🔟
E I want a *kite.|연을 갖고 싶어요.
E I want that *train.|저 기차 갖고 싶어요.
G 나한테 있어: I have a ~|I have a + 가지고 있는 것.|내가 가진 것을 말할 때 I have라고 해요.
X I have robot.|I have a robot.
F I have a *robot.|나 로봇 있어.
F I have a *red *bike.|나 빨간 자전거 있어.
F I have *ten *cars.|나 자동차 열 대 있어.
D 장난감 나눠 놀기|친구가 집에 놀러 왔어요.
A *Wow! You have a *train!|와! 너 기차 있구나!
B *Yes! Do you want to *play?|응! 같이 놀래?
A *Yes, please! I have a *puzzle.|응, 좋아! 나는 퍼즐 있어.
B *Cool! Let's play *together.|멋지다! 같이 놀자.
A You're a good *friend.|넌 좋은 친구야.
@ kidwc
W bed=침대=🛏️;kitchen=부엌=🍳;soap=비누=🧼;toothbrush=칫솔=🪥;towel=수건=🧻;window=창문=🪟;table=식탁, 탁자=🍽️;box=상자=📦;under=~ 아래에=⬇️
E Where is my *toothbrush?|제 칫솔 어디 있어요?
E It's in the *box.|상자 안에 있어요.
G 해도 돼요?: Can I ~?|Can I + 동작?|하고 싶은 일을 해도 되는지 물어볼 때 Can I로 시작해요.
X I can go to the bathroom?|Can I go to the bathroom?
F Can I go to the *bathroom?|화장실 가도 돼요?
F Can I *wash my *hands?|손 씻어도 돼요?
F Can I open the *window?|창문 열어도 돼요?
D 손 씻기|밥 먹기 전에 손을 씻어요.
A Time to *eat! *Wash your hands.|밥 먹을 시간이야! 손 씻으렴.
B *Okay. Where is the *soap?|네. 비누 어디 있어요?
A It's *next to the *window.|창문 옆에 있어.
B I'm *done! Can I have a *towel?|다 했어요! 수건 주세요.
A *Here you go. *Clean hands!|여기 있어. 깨끗한 손이네!
`;
// 이미 있던 단어의 그림. 뜻이 떠오르는 그림을 골랐고, 그림으로 나타내기 어려운 말은 비워 둔다
// 같은 말이 챕터마다 뜻이 다르면 "챕터:단어"로 그 챕터의 그림을 따로 적는다
const PICW = `hello=👋;name=📛;student=🧑‍🎓;teacher=🧑‍🏫;engineer=👷;friend=👫;busy=🏃;nice=😊
mother=👩;father=👨;brother=👦;sister=👧;parents=👨‍👩‍👧;tall=🦒;kind=🤗;happy=😊
this=👇;that=👉;candle=🕯️;box=📦;clock=🕰️;old=🏚️;new=✨;beautiful=🌷
phone=📱;bag=👜;key=🔑;table=🍽️;chair=🪑;bed=🛏️;bathroom=🛁;under=⬇️
time=⏳;o'clock=🕒;movie=🎬;class=🏫;second=2️⃣;floor=🏢;Monday=📅;today=📆
get up=🌅;eat=🍽️;breakfast=🍳;work=💼;start=▶️;cook=👨‍🍳;dinner=🍲;evening=🌇
like=💙;drink=🥤;want=🙏;coffee=☕;spicy=🌶️;sweet=🍬;delicious=😋;every morning=☀️
live=🏠;speak=🗣️;study=📚;nurse=👩‍⚕️;hospital=🏥;bank=🏦;drive=🚗;near here=📍
apple=🍎;dollar=💵;each=1️⃣;fruit=🍇;hat=👒;ticket=🎫;people=👥;buy=🛍️
post office=🏤;restaurant=🍴;park=🌳;street=🛣️;next to=👫;across from=↔️;between=🥪;both=✌️
swim=🏊;teach=👩‍🏫;need=❗;fast=💨;towel=🧻;guitar=🎸;help=🤝;Sunday=🗓️
make=🛠️;wait=⏳;listen=👂;read=📖;home=🏡;umbrella=☂️;rain=🌧️;soon=🔜
yesterday=⬅️;last night=🌃;went=🚶;ate=🍽️;had=🍱;beach=🏖️;walk=🚶;warm=🌤️
tomorrow=➡️;plan=📝;clean=🧹;room=🛋️;visit=🚪;all day=🌞;weekend=🏕️;together=👭
weather=🌦️;cold=🥶;hot=🥵;windy=🌬️;cloudy=☁️;snow=❄️;coat=🧥;winter=⛄
headache=🤕;fever=🤒;a cold=🤧;medicine=💊;rest=🛌;tired=😩;feel=💭;water=💧
move in=📦;next door=🏘️;Let me know=💬;neighbor=👋;welcome=🎉;company=🏢;work for=💼;interesting=🤩
to go=🥡;for here=🍽️;That's all=✋;iced=🧊;size=📏;medium=🥤;pay=💳;anything else=➕
total=🧾;tap=📲;receipt=🧾;cash=💵;own=🙋;change=🪙;find=🔎;cheap=🏷️
go straight=⬆️;on foot=🚶;traffic lights=🚦;station=🚉;turn=↪️;left=⬅️;right=➡️;corner=📐
line=〰️;platform=🚉;stop=🚏;subway=🚇;stairs=🪜;machine=🎰;downtown=🏙️;airport=🛫
try on=👗;fitting room=🚪;on sale=🏷️;shirt=👕;larger=🐘;fit=👌;expensive=💎;color=🎨
free=🆓;noon=🕛;in front of=🧍;Saturday=🗓️;have lunch=🍱;meet=🤝;leave=🛫;sound good=👍
for fun=😄;what kind of=❓;practice=🔁;hobby=🎨;music=🎵;often=📆;sometimes=🌓;travel=✈️
three times a week=🗓️;I've never tried it=🙅;Not really=😕;gym=🏋️;once a week=1️⃣;try=🤞;difficult=🧗;exercise=🏃
purchasing=🛒;a pleasure=😊;Thank you for having us=🙇;business card=📇;flight=✈️;invitation=💌;customer=🧑‍💼;meeting room=🪑
Do you have a minute?=⏱️;copy=📄;right over=🏃;print=🖨️;meeting=👥;send=📤;file=📁;bring=🤲
film thickness=📏;increase=📈;write down=✍️;wafer=💿;coater=🌀;measure=📐;thick=📚;thin=📄
put on=🧤;fume hood=🌬️;spill=💦;gloves=🧤;goggles=🥽;waste=🗑️;container=🛢️;careful=⚠️
steep=🧗;be worth it=💯;catch up on sleep=😴;hiking=🥾;mountain=⛰️;view=🌄;amazing=🤩;stay home=🏠
under the name=📛;be allergic to=🤧;make sure=✅;reservation=📖;menu=📋;recommend=👍;grilled=🍢;dish=🍛
luggage=🧳;check out=👋;be served=🛎️;passport=🛂;credit card=💳;password=🔐;included=➕;closed=⛔
sore throat=😷;runny nose=🤧;medication=💊;pharmacy=⚕️;cough=😮‍💨;tablet=💊;meal=🍽️;sleepy=😴
unit=🚪;take a look=👀;make a noise=🔊;air conditioner=❄️;repair=🔧;strange=🤨;blow=🌬️;leak=💧
battery life=🔋;warranty=📜;in stock=📦;wireless=📶;difference=🆚;charge=🔌;last=⏳;popular=🔥
exchange=🔄;refund=💸;sold out=🚫;return=↩️;manager=🧑‍💼;broken=💔;same=👯;customer service=🎧
traffic=🚗;toll=🛣️;drop off=🧍;entrance=🚪;highway=🛣️;in front=⬆️;late=⏰
change (trains)=🔄;make it=🏁;just in case=☂️;last train=🌙;hurry=🏃;miss=💨;express=🚄;get lost=🧭
beginner=🐣;mostly=🔝;get better at=📈;online=🌐;group=👥;take photos=📸;join=🙌;river=🏞️
I'm afraid=🙇;available=✅;pass on=📨;message=✉️;call back=📞;delivery=🚚;number=🔢;in a meeting=🤐
be tied up=🪢;agenda=📋;beforehand=⏪;schedule=🗓️;link=🔗;invite=💌;morning=🌅;plan:work for=🆗
I'm good, thanks=🙅;especially=⭐;treat=💳;cheers=🥂;another=➕;seafood=🦐;early=🐓;fall=🍂
evaluate=📝;ship=🚢;refrigerated=🧊;bake conditions=♨️;resist=🧪;bottle=🧴;target=🎯;include=📥;condition=⚙️
viscosity=🍯;based on=🧱;certificate (of analysis)=📜;get back to=↩️;range=↔️;percent=💯;stable=🪨;process=⚙️;add=➕
overall=🌐;CD uniformity=📏;look into=🔍;update=🆕;result=📊;improve=📈;defect=❌;edge=💿;cause=💥
slack off=🦥;Fair enough=🤷;What's the point of ~?=🤔;remote work=🏡;focus=🎯;commute=🚇;management=🧑‍💼;agree=👍
hold ~ back=⛓️;start from scratch=🌱;I've got your back=🛡️;job offer=📩;decide=✅;scary=😨;regret=😞;probably=🤔
catch ~ off guard=😲;deliberate=🎯;loose ends=🧶;ending=🔚;scene=🎞️;expect=🔮;frustrating=😤;empty=🕳️
postpone=⏭️;deposit=💰;I'm on it=💪;forecast=🌦️;tent=⛺;rent=🔑;cabin=🛖;confirm=✅
be supposed to=📅;held up=🐌;guarantee=🛡️;order=📝;arrive=📍;package=📦;apologize=🙇;cancel=❌
have in mind=💭;chip=☕;drive a hard bargain=😼;rare=🦄;charm=✨;pair=👯;wrap=🎁;deal=🤝
due to=➡️;rebook=🔁;checked bag=🧳;storm=⛈️;seat=💺;option=🔀;transfer=🔄
on my way=🚶;turn around=↩️;take the second right=➡️;lost=😵;block=🏘️;gas station=⛽;lobby=🛎️
I was wondering if=💭;swap=🔄;dietary requirements=🥗;booking=📖;guest=🙋;upstairs=⬆️;anniversary=💞;salty=🧂
on hold=⏸️;quarantine=🚧;root cause=🌱;preliminary=📝;particle=🔬;inspection=🔎;urgent=🚨;replacement=🔄;report=📑
bottleneck=🍾;split the shipment=✂️;PO (purchase order)=📄;make the case=🗣️;double=✌️;quantity=🔢;supplier=🚛;raw material=🧱;production=🏭
quote=💬;commit to=🤞;be prepared to=🙆;run ~ by=👀;competitor=🥊;reduction=📉;volume=📦;contract=✍️;flexibility=🤸
in advance=⏪;discontinue=🛑;equivalent=⚖️;statistically significant=📊;approval=✅;notify=🔔;compare=🆚;evaluation=📝;provide=🤲
point to=👉;rule out=🚫;metrology=📏;reference wafer=💿;dose=💡;temperature=🌡️;uniform=🔳;suspect=🕵️;recalibrate=⚙️
residue=🧽;tell apart=🔎;variable=🎛️;rinse=🚿;random=🎲;pattern=🔳;filter=☕;development=🧴;count=🧮
walk ~ through=🧑‍🏫;exposure latitude=💡;depth of focus=🔍;chart=📊;axis=📐;curve=〰️;flat=➖;sensitive=🌡️
quencher=🧯;trade-off=⚖️;throughput=🏭;shelf life=🗓️;resolution=🔬;approach=🧭;absorption=🧽;downside=👎;verify=✔️
Hi=👋;How old are you?=🎂;Let's play=🤸;play=🤸;six=6️⃣;seven=7️⃣
draw=✏️;crayon=🖍️;red=🔴;blue=🔵;yellow=🟡;green=🟢;whale=🐳
flavor=👅;please=🙏;Here you go=🤲;ice cream=🍦;chocolate=🍫;milk=🥛;one=1️⃣;two=2️⃣
I can't find=🔎;Don't worry=😌;mom=👩;dad=👨
hungry=🍽️;noodles=🍜;Can I have more?=🍚;rice=🍚;thirsty=🥵;full=😌;yummy=😋
animal=🐾;elephant=🐘;gray=🐭;lion=🦁;monkey=🐵;giraffe=🦒;big=🐋;small=🐜
birthday=🎂;sad=😢;angry=😠
I want=🤩;over there=👉;How much?=💰;toy=🪀;robot=🤖;ball=⚽;doll=🪆;car=🚗
Excuse me=🙋;door=🚪;shoe=👟;where=❓;here=👇;go=🚶`;
// 어린이 그림 고르기에 쓰지 않는 말: 그림만 보고는 다른 말과 헷갈린다
const NOPIC = "Hi;name;How old are you?;Let's play;bag;school;bye;draw;color;flavor;please;Here you go;big;cold;I can't find;Don't worry;together;help;wait;find;look;hand;hungry;Can I have more?;thirsty;full;yummy;hot;cup;animal;gray;small;tall;fast;today;morning;night;friend;smile;hug;sorry;rain;sick;surprised;scared;I want;over there;How much?;toy;ten;Excuse me;next to;where;here;go;under;table;boy;girl;brother;sister".split(";");
{
  const P = Object.fromEntries(PICW.split(/[;\n]/).map(x => { const i = x.lastIndexOf("="); return [x.slice(0, i), x.slice(i + 1)]; }));
  const by = Object.fromEntries(LESSONS.map(l => [l.id, l])); let l, n = 0;
  for (const x of LESSONS) { x.base = x.words.length; for (const w of x.words) w.pic = P[x.id + ":" + w.en] || P[w.en] || ""; }
  for (const raw of MORE.trim().split("\n")) {
    const k = raw[0], t = raw.slice(2), f = t.split("|");
    if (k === "@") l = by[t];
    else if (k === "W") for (const x of t.split(";")) { const [en, ko, pic = ""] = x.split("="); l.words.push({ en, ko, pic }); }
    else if (k === "E") l.g.ex.push({ en: f[0], ko: f[1] });
    else if (k === "G") l.g2 = { title: f[0], form: f[1], desc: f[2], ex: [] };
    else if (k === "X") [l.g2.bad, l.g2.good] = f;
    else if (k === "F") l.g2.ex.push({ en: f[0], ko: f[1] });
    // 응용 대화: 첫 대화와 같은 상대역, 다른 상황
    else if (k === "D") { l.two = { ...l, id: l.id + "+", main: l, ko: f[0], sit: f[1], lines: [] }; n++; }
    else if (k === "A" || k === "B") l.two.lines.push({ me: k === "B", en: f[0], ko: f[1] });
  }
  if (n !== LESSONS.length) throw Error("more.js: 챕터 수가 맞지 않습니다");
  for (const x of LESSONS) Object.assign(x.two, { words: x.words, g: x.g, tip: x.g2.desc });
}
