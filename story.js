// 짧은 이야기: 끝에 반전이 있는 이야기를 소리로 듣고, 문제 셋을 풀고, 글로 다시 읽는다. 하나에 3분 안팎
// 더하려면 아래에 한 편을 붙인다. 기록이 st.steps["p:id"]에 남으므로 id를 바꾸지 않는다. 문장 길이는 초급 6, 중급 9, 고급 12낱말 안팎으로 맞춘다
// # 수준|id|그림|제목|영어 제목   K 미리 볼 말=뜻; ...   S 문장|뜻   Q 질문|맞는 답|틀린 답|틀린 답|답이 나온 문장 번호(1부터)
const STORY = [];
for (const raw of `
# 초급|sycat|🐈|고양이의 아침|Coco's Morning
K wake up=깨우다;give=주다;anymore=더는
S *Tom has a *cat.|톰은 고양이를 키워요.
S Her *name is *Coco.|이름은 코코예요.
S Every *morning, Coco *wakes Tom up at *six.|매일 아침 코코는 6시에 톰을 깨워요.
S Tom *gives her *breakfast.|톰은 코코에게 아침밥을 줘요.
S Then Coco goes *back to *bed.|그러면 코코는 다시 자러 가요.
S Tom *can't sleep *anymore.|톰은 더는 잠이 오지 않아요.
S He drinks *coffee and *looks at Coco.|커피를 마시며 코코를 봐요.
S She is *sleeping in *his bed.|코코는 톰의 침대에서 자고 있어요.
Q 코코는 몇 시에 톰을 깨우나요?|6시|7시|8시|3
Q 코코는 아침을 먹고 무엇을 하나요?|다시 자러 간다|밖에 나간다|톰과 논다|5
Q 마지막에 코코는 어디에 있나요?|톰의 침대|부엌|소파|8
# 초급|syrain|☔|우산 세 개|Three Umbrellas
K umbrella=우산;leave=두고 오다;hers=그녀의 것
S It is *raining.|비가 와요.
S *Mina takes her *umbrella to *work.|미나는 우산을 들고 출근해요.
S In the *evening, the rain *stops.|저녁에 비가 그쳐요.
S She *leaves the umbrella at the *office.|미나는 우산을 사무실에 두고 와요.
S The *next day, it is raining *again.|다음 날 또 비가 와요.
S Now she has *no umbrella at *home.|이제 집에는 우산이 없어요.
S She *runs to the office in the *rain.|미나는 비를 맞으며 사무실로 뛰어가요.
S There are *three umbrellas under her *desk.|책상 밑에 우산이 세 개 있어요.
S They are *all *hers.|모두 미나의 것이에요.
Q 미나는 왜 우산을 두고 왔나요?|비가 그쳐서|우산이 고장 나서|친구에게 빌려줘서|3
Q 다음 날 미나는 어떻게 출근했나요?|비를 맞고 뛰어갔다|택시를 탔다|새 우산을 샀다|7
Q 책상 밑의 우산은 누구 것인가요?|모두 미나의 것|동료들의 것|상사의 것|9
# 초급|sypizza|🍕|여섯 조각, 여덟 조각|Six or Eight?
K order=주문하다;piece=조각;cut=자르다
S *Ben is very *hungry.|벤은 배가 많이 고파요.
S He *orders a large *pizza.|큰 피자를 주문해요.
S The *man at the shop *asks him a question.|가게 사람이 벤에게 물어봐요.
S "Do you want *six pieces or *eight?"|"여섯 조각으로 드릴까요, 여덟 조각으로 드릴까요?"
S Ben *thinks for a *minute.|벤은 잠깐 생각해요.
S "Please cut it into *six," he says.|"여섯 조각으로 잘라 주세요." 벤이 말해요.
S "I *can't eat *eight pieces."|"여덟 조각은 다 못 먹어요."
Q 벤은 무엇을 주문했나요?|큰 피자|작은 피자|샌드위치|2
Q 가게 사람은 무엇을 물었나요?|몇 조각으로 자를지|음료를 마실지|어디에 사는지|4
Q 벤의 말이 왜 우스운가요?|조각 수가 달라도 양은 같아서|피자를 싫어해서|돈이 없어서|7
# 초급|syglass|👓|안경을 찾아라|Where Are My Glasses?
K look for=찾다;take a picture=사진을 찍다;grandson=손자
S *Grandma is looking for her *glasses.|할머니가 안경을 찾고 있어요.
S They are *not on the *table.|탁자 위에 없어요.
S They are *not in her *bag.|가방 안에도 없어요.
S She *asks her *grandson for *help.|할머니는 손자에게 도와 달라고 해요.
S He *smiles and takes a *picture of her.|손자는 웃으며 할머니 사진을 찍어요.
S "*Look at this, Grandma."|"할머니, 이것 좀 보세요."
S "I *can't see it," she says.|"안 보이는구나." 할머니가 말해요.
S "I *need my *glasses!"|"안경이 있어야지!"
S The glasses are on her *head.|안경은 할머니 머리 위에 있어요.
Q 할머니는 무엇을 찾고 있나요?|안경|가방|휴대전화|1
Q 손자는 무엇을 했나요?|사진을 찍었다|새 안경을 샀다|가방을 열었다|5
Q 안경은 어디에 있었나요?|머리 위|탁자 위|가방 안|9
# 초급|sybus|🚌|잘못 탄 버스|The Wrong Bus
K fall asleep=잠들다;wrong=잘못된;laugh=웃다
S *Jin gets on the *bus at *eight.|진은 8시에 버스를 타요.
S He sits *down and falls *asleep.|자리에 앉아 잠이 들어요.
S He wakes *up and looks out the *window.|잠에서 깨어 창밖을 봐요.
S He sees the *sea.|바다가 보여요.
S His *office is *not near the sea.|진의 사무실은 바다 근처가 아니에요.
S He *calls his *boss.|상사에게 전화해요.
S "I'm *sorry. I'm on the *wrong bus."|"죄송합니다. 버스를 잘못 탔어요."
S His boss *laughs.|상사가 웃어요.
S "That's *okay. Today is *Sunday."|"괜찮아요. 오늘은 일요일이에요."
Q 진은 창밖으로 무엇을 봤나요?|바다|산|사무실|4
Q 진은 누구에게 전화했나요?|상사|아내|버스 회사|6
Q 상사는 왜 괜찮다고 했나요?|일요일이라서|시간이 일러서|사무실이 가까워서|9
# 중급|sygym|💪|1년짜리 결심|A One-Year Plan
K join=가입하다;whole=전체의;move=이사하다, 옮기다;bakery=빵집
S Last *January, *Dana joined a *gym near her house.|지난 1월에 다나는 집 근처 헬스장에 등록했어요.
S She *paid for the *whole year.|1년 치를 한꺼번에 냈어요.
S In the *first week, she went there *every day.|첫 주에는 매일 갔어요.
S In *February, she went only *twice.|2월에는 두 번만 갔어요.
S Then she got *busy and *forgot about it.|그러다 바빠져서 잊어버렸어요.
S In *December, she felt *bad about the money.|12월이 되자 돈이 아까웠어요.
S So she put on her *new shoes and *walked there.|그래서 새 운동화를 신고 걸어갔어요.
S But the gym was *gone, and there was a *bakery.|그런데 헬스장은 없어지고 빵집이 있었어요.
S The gym had *moved *six months ago.|헬스장은 여섯 달 전에 옮긴 것이었어요.
S Dana bought some *bread and went *home.|다나는 빵을 사서 집으로 돌아갔어요.
Q 다나는 2월에 헬스장에 몇 번 갔나요?|두 번|매일|한 번도 안 갔다|4
Q 12월에 다나는 왜 헬스장에 갔나요?|돈이 아까워서|친구를 만나려고|전화를 받아서|6
Q 헬스장이 있던 자리에는 무엇이 있었나요?|빵집|신발 가게|은행|8
# 중급|sywallet|👛|지갑은 어디에|The Wallet
K pocket=주머니;brought=가져왔다(bring의 과거);dessert=후식;remote=리모컨
S *Paul took his *wife to a nice *restaurant.|폴은 아내를 좋은 식당에 데려갔어요.
S They ordered *steak and a bottle of *wine.|두 사람은 스테이크와 와인 한 병을 시켰어요.
S After *dinner, he put his hand in his *pocket.|식사가 끝나고 폴은 주머니에 손을 넣었어요.
S His *wallet wasn't *there.|지갑이 없었어요.
S He *told his wife, and she started to *laugh.|아내에게 말했더니 아내가 웃기 시작했어요.
S "You *left it on the kitchen table, so I *brought it."|"당신이 식탁에 두고 나와서 내가 가져왔어."
S Paul was so *happy that he ordered *dessert.|폴은 너무 기뻐서 후식까지 시켰어요.
S Then she *opened her bag and stopped *laughing.|그런데 아내가 가방을 열더니 웃음을 멈췄어요.
S It was *not his *wallet.|그것은 지갑이 아니었어요.
S She had brought the *TV *remote.|텔레비전 리모컨을 가져온 것이었어요.
Q 아내는 왜 웃었나요?|지갑을 챙겨 온 줄 알아서|음식이 맛있어서|폴이 넘어져서|6
Q 폴은 기뻐서 무엇을 했나요?|후식을 시켰다|와인을 더 시켰다|먼저 집에 갔다|7
Q 아내가 가져온 것은 무엇인가요?|리모컨|휴대전화|폴의 지갑|10
# 중급|sytaxi|🚕|택시의 첫날|First Day on the Job
K shoulder=어깨;scream=비명을 지르다;fault=잘못;ghost=유령
S A woman got into a *taxi at the *airport.|한 여자가 공항에서 택시를 탔어요.
S She was *tired and didn't *talk at all.|피곤해서 한마디도 하지 않았어요.
S After twenty *minutes, she wanted to ask a *question.|20분 뒤 여자는 물어볼 것이 생겼어요.
S She *touched the driver on the *shoulder.|여자는 기사의 어깨를 건드렸어요.
S The driver *screamed and almost hit a *bus.|기사는 비명을 지르며 버스를 들이받을 뻔했어요.
S "I'm so *sorry," she said.|"정말 죄송해요." 여자가 말했어요.
S "It's not your *fault," he *answered.|"손님 잘못이 아니에요." 기사가 대답했어요.
S "Today is my *first day as a *taxi driver."|"오늘이 택시 기사로 일하는 첫날이거든요."
S "For ten *years, I drove a *ghost train at a theme park."|"10년 동안 놀이공원에서 유령 열차를 몰았어요."
Q 여자는 왜 기사의 어깨를 건드렸나요?|물어볼 것이 있어서|내리려고|돈을 내려고|3
Q 기사는 어떻게 했나요?|비명을 질렀다|웃었다|차를 세우고 내렸다|5
Q 기사는 전에 무슨 일을 했나요?|유령 열차를 몰았다|버스를 몰았다|비행기를 몰았다|9
# 중급|syparrot|🦜|초인종 앵무새|The Doorbell Parrot
K parrot=앵무새;doorbell=초인종;fool=속이다;note=쪽지
S Mr. *Lee bought a *parrot because he lived *alone.|이 씨는 혼자 살아서 앵무새를 샀어요.
S He *taught it to say "*Good morning."|"좋은 아침"이라는 말을 가르쳤어요.
S One day, the parrot learned a *new *sound.|어느 날 앵무새가 새 소리를 배웠어요.
S It was the sound of his *doorbell.|바로 초인종 소리였어요.
S Mr. Lee *ran to the door, but *nobody was there.|이 씨가 문으로 달려갔지만 아무도 없었어요.
S It happened *five times that *day.|그날 그런 일이 다섯 번이나 있었어요.
S In the evening, he heard the bell *again and didn't get *up.|저녁에 또 초인종 소리가 났지만 이 씨는 일어나지 않았어요.
S "You *can't *fool me anymore," he said.|"이제는 안 속는다." 이 씨가 말했어요.
S The next *morning, he found a *note on his door.|다음 날 아침, 문에서 쪽지를 발견했어요.
S "We came with your *birthday cake, but you weren't *home."|"생일 케이크를 들고 왔는데 안 계시네요."
Q 앵무새는 어떤 소리를 배웠나요?|초인종 소리|전화벨 소리|고양이 소리|4
Q 저녁에 이 씨는 왜 일어나지 않았나요?|앵무새인 줄 알아서|몸이 아파서|잠이 들어서|8
Q 저녁에 온 사람은 무엇을 가져왔나요?|생일 케이크|새 앵무새|편지|10
# 고급|syinter|🛗|면접 가는 길|On the Way to the Interview
K run late=늦다;carry=나르다;apologize=사과하다;founder=창립자
S On the day of her job *interview, *Sora was running *late.|면접 날, 소라는 늦고 있었어요.
S When the *elevator opened, she saw an old man with too many *boxes.|승강기가 열리자 상자를 너무 많이 든 노인이 보였어요.
S Although she had only *three minutes left, she helped him *carry them upstairs.|3분밖에 남지 않았지만 소라는 상자를 위층까지 함께 날랐어요.
S By the time she *reached the interview room, she was ten minutes *late.|면접실에 도착했을 때는 10분이나 늦은 뒤였어요.
S She *apologized and explained what had *happened.|소라는 사과하고 무슨 일이 있었는지 설명했어요.
S The *interviewer looked at his notes and didn't say a *word.|면접관은 서류만 보며 아무 말도 하지 않았어요.
S Then the *door opened, and the *old man walked in.|그때 문이 열리더니 그 노인이 들어왔어요.
S "She's the *only person who *stopped to help me this morning," he said.|"오늘 아침에 멈춰 서서 나를 도와준 사람은 이분뿐이었네." 노인이 말했어요.
S He turned *out to be the *founder of the company.|알고 보니 노인은 그 회사의 창립자였어요.
Q 소라는 왜 면접에 늦었나요?|노인의 상자를 날라 주어서|승강기가 고장 나서|길을 잃어서|3
Q 면접관은 소라의 설명을 듣고 어떻게 했나요?|아무 말도 하지 않았다|화를 냈다|바로 합격시켰다|6
Q 노인은 누구였나요?|회사의 창립자|청소하는 사람|다른 지원자|9
# 고급|sycoffee|☕|월요일 커피의 비밀|The Monday Coffee Mystery
K cause=원인;temperature=온도;pour=붓다;heat up=데우다
S An *office had a strange *problem with its coffee machine.|한 사무실의 커피 기계에 이상한 문제가 있었어요.
S Every *Monday, the coffee tasted much *worse than on other days.|월요일마다 커피가 다른 날보다 훨씬 맛이 없었어요.
S The *manager asked three *engineers to find the cause.|관리자는 엔지니어 세 명에게 원인을 찾아 달라고 했어요.
S They checked the *water, the *beans, and even the room *temperature.|엔지니어들은 물과 원두, 실내 온도까지 확인했어요.
S After two *weeks, they still couldn't *explain it.|2주가 지나도 여전히 이유를 설명할 수 없었어요.
S Finally, they decided to stay *late on a *Friday and watch the machine.|결국 금요일 밤늦게까지 남아 기계를 지켜보기로 했어요.
S At *nine o'clock, a security guard came in with a bowl of *soup.|9시가 되자 경비원이 수프 한 그릇을 들고 들어왔어요.
S He *poured it into the coffee machine to *heat it up.|경비원은 수프를 데우려고 커피 기계에 부었어요.
S The next *week, the office bought him a *microwave.|다음 주에 사무실은 경비원에게 전자레인지를 사 주었어요.
Q 커피는 언제 맛이 없었나요?|월요일|금요일|매일|2
Q 엔지니어들은 원인을 찾으려고 결국 무엇을 했나요?|밤늦게까지 기계를 지켜봤다|새 기계를 샀다|원두를 바꿨다|6
Q 커피 맛이 나빠진 까닭은 무엇인가요?|기계에 수프를 데워서|물이 오래되어서|실내가 너무 더워서|8
# 고급|syhotel|🍪|별 다섯 개 호텔|The Five-Star Hotel
K review=후기;book=예약하다;complain=불평하다;bite=한 입
S *Mark never chose a *hotel without reading the *reviews.|마크는 후기를 읽지 않고는 호텔을 고르지 않았어요.
S One small hotel had a *perfect score, so he *booked it right away.|한 작은 호텔이 만점이어서 바로 예약했어요.
S When he *arrived, the room was *smaller than he had expected.|도착해 보니 방이 생각보다 작았어요.
S To make things *worse, the *shower didn't work.|설상가상으로 샤워기도 고장이었어요.
S "That's *strange," the owner said. "*Nobody has ever complained before."|"이상하네요. 지금까지 불평한 분이 없었는데요." 주인이 말했어요.
S That *night, Mark wrote an *honest review and gave the hotel one star.|그날 밤 마크는 솔직한 후기를 쓰고 별 하나를 주었어요.
S As soon as he *posted it, someone *knocked on his door.|후기를 올리자마자 누군가 문을 두드렸어요.
S It was the *owner, holding a plate of warm *cookies.|주인이 따뜻한 쿠키 한 접시를 들고 있었어요.
S Mark took one *bite and finally *understood the perfect score.|마크는 한 입 먹고 나서야 만점의 이유를 알았어요.
Q 마크는 왜 이 호텔을 골랐나요?|후기 점수가 만점이라서|값이 싸서|친구가 추천해서|2
Q 방에는 어떤 문제가 있었나요?|샤워기가 고장이었다|너무 추웠다|시끄러웠다|4
Q 호텔이 만점을 받은 까닭은 무엇인가요?|주인의 쿠키가 맛있어서|방이 넓어서|후기를 쓴 사람이 없어서|9
# 어린이|sydog|🐶|내 신발 어디 있지?|Where Is My Shoe?
K dog=강아지;shoe=신발;run=달리다
S I have a *dog.|나는 강아지가 있어.
S His *name is *Max.|이름은 맥스야.
S *Max is *big.|맥스는 커.
S Where is my *shoe?|내 신발 어디 있지?
S *Max has it!|맥스가 가지고 있어!
S *Stop, Max!|멈춰, 맥스!
S Max *runs and *runs.|맥스는 달리고 또 달려.
Q 강아지 이름은 뭐예요?|맥스|코코|톰|2
Q 무엇이 없어졌나요?|신발|모자|공|4
Q 누가 가지고 있었나요?|맥스|엄마|친구|5
# 어린이|syduck|🦆|배고픈 오리|The Hungry Duck
K duck=오리;hungry=배고픈;fish=물고기
S I see a *duck.|오리가 보여.
S The duck is *hungry.|오리는 배가 고파.
S I have an *apple.|나한테 사과가 있어.
S "*No, thank you."|"아니, 괜찮아."
S I have a *banana.|나한테 바나나가 있어.
S "*No, thank you."|"아니, 괜찮아."
S I have a *fish.|나한테 물고기가 있어.
S "*Yes, *please!"|"응, 주세요!"
Q 오리는 기분이 어때요?|배고파요|졸려요|추워요|2
Q 처음에 무엇을 주었나요?|사과|빵|우유|3
Q 오리는 무엇을 좋아했나요?|물고기|바나나|사과|7
# 어린이|sybear|🐻|잠이 안 오는 곰|Good Night, Little Bear
K bear=곰;milk=우유;mom=엄마
S It is *night.|밤이에요.
S The little *bear is in *bed.|아기 곰이 침대에 있어요.
S "I *can't *sleep."|"잠이 안 와."
S He wants some *milk.|우유가 먹고 싶어요.
S He wants a *book.|책이 보고 싶어요.
S He wants his *mom.|엄마가 보고 싶어요.
S Mom is *here.|엄마가 왔어요.
S *Good night, little bear.|잘 자, 아기 곰아.
Q 아기 곰은 어디에 있나요?|침대|학교|숲|2
Q 무엇을 마시고 싶었나요?|우유|물|주스|4
Q 마지막에 누가 왔나요?|엄마|아빠|친구|7
`.trim().split("\n")) {
  const k = raw[0], f = raw.slice(2).split("|"), c = STORY.at(-1);
  if (k === "#") STORY.push({ g: "story", lv: f[0], id: f[1], pic: f[2], t: f[3], en: f[4], k: [], s: [], q: [] });
  else if (k === "K") c.k = raw.slice(2).split(";").map(x => x.split("="));
  else if (k === "S") c.s.push({ en: f[0], ko: f[1] });
  else if (k === "Q") c.q.push({ t: f[0], a: f.slice(1, 4), at: +f[4] - 1 });
}
DRILL.push(["story", "짧은 이야기", "소리로 듣고, 문제 셋을 풀고, 글로 확인합니다. 한 편에 3분쯤 걸리고 끝에는 반전이 있습니다."]);
