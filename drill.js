// 따로 연습: 발음 연습과 같은 틀(세 단계, 틀린 것 먼저)로 도는 다른 묶음. PRON 뒤에 이어 붙인다
// 새 연습을 더하려면 DRILL에 한 줄, 아래에 묶음을 더한다. 기록이 id로 남으므로 id와 묶음 안의 순서는 바꾸지 않는다
// [무리, 이름, 한 줄 설명, 세 단계 이름과 설명]   무리 ""는 pron.js의 발음 연습
const DRILL = [
  ["", "발음", "먼저 귀로 구별하고, 그다음 입으로 따라 합니다. 위에서부터 차례로 하면 됩니다."],
  ["verb", "불규칙 동사", "과거형이 -ed로 끝나지 않는 동사입니다. 모양이 비슷한 것끼리 묶었습니다.", [["과거형", "동사를 보고 과거형을 고릅니다"], ["따라 말하기", "과거 문장을 듣고 따라 말합니다"], ["떠올리기", "뜻만 보고 과거 문장을 말합니다"]]],
  ["num", "숫자 듣기", "값, 시각, 날짜, 번호를 듣고 바로 알아듣는 연습입니다.", [["듣기", "문장을 듣고 숫자를 고릅니다"], ["따라 말하기", "숫자가 든 문장을 따라 말합니다"], ["보고 말하기", "숫자를 보고 영어로 말합니다"]]]
];
// # 무리|id|제목|한 줄 설명
// V 동사|뜻|과거형|과거분사|틀린 꼴|틀린 꼴|과거 문장|뜻
// N 문장|숫자|뜻|헷갈리는 숫자|헷갈리는 숫자
for (const raw of `
# verb|verba|가장 많이 쓰는 여덟 개|매일 쓰는 말이라 규칙 없이 통째로 외웁니다.
V go|가다|went|gone|goed|gone|I *went home *early.|저는 집에 일찍 갔어요.
V have|가지다, 먹다|had|had|haved|has|We *had *pizza for *lunch.|우리는 점심으로 피자를 먹었어요.
V do|하다|did|done|doed|done|She *did her *homework.|그녀는 숙제를 했어요.
V get|받다, 얻다|got|gotten|getted|gets|I *got a *message from *Tom.|톰에게 메시지를 받았어요.
V make|만들다|made|made|maked|making|He *made *coffee for us.|그가 우리에게 커피를 만들어 줬어요.
V see|보다|saw|seen|seed|seen|I *saw your *sister *yesterday.|어제 당신 언니를 봤어요.
V come|오다|came|come|comed|coming|They *came by *bus.|그들은 버스로 왔어요.
V eat|먹다|ate|eaten|eated|eaten|We *ate *dinner at *seven.|우리는 7시에 저녁을 먹었어요.
# verb|verbb|bought, told처럼 바뀌는 것|-ought와 -aught는 둘 다 ‘오트’에 가깝게 읽습니다.
V buy|사다|bought|bought|buyed|brought|I *bought new *shoes.|새 신발을 샀어요.
V bring|가져오다|brought|brought|bringed|bought|She *brought her *umbrella.|그녀는 우산을 가져왔어요.
V think|생각하다|thought|thought|thinked|taught|I *thought it was *free.|무료인 줄 알았어요.
V catch|잡다|caught|caught|catched|cought|He *caught a *cold.|그는 감기에 걸렸어요.
V teach|가르치다|taught|taught|teached|thought|My *mother *taught me to *cook.|어머니가 저에게 요리를 가르쳐 주셨어요.
V tell|말해 주다|told|told|telled|tolded|I *told him the *truth.|그에게 사실을 말했어요.
V sell|팔다|sold|sold|selled|solded|We *sold our old *car.|우리는 오래된 차를 팔았어요.
V say|말하다|said|said|sayed|says|She *said *yes.|그녀는 좋다고 말했어요.
# verb|verbc|t나 d로 끝나는 것|끝소리가 짧아서 놓치기 쉽습니다.
V leave|떠나다, 두고 오다|left|left|leaved|leaves|I *left my *phone at *home.|휴대전화를 집에 두고 왔어요.
V feel|느끼다|felt|felt|feeled|fell|I *felt *tired *yesterday.|어제는 피곤했어요.
V keep|간직하다|kept|kept|keeped|keeps|He *kept the *receipt.|그는 영수증을 가지고 있었어요.
V sleep|자다|slept|slept|sleeped|slipped|I *slept for *ten *hours.|열 시간 잤어요.
V lose|잃어버리다|lost|lost|losed|loose|She *lost her *passport.|그녀는 여권을 잃어버렸어요.
V spend|쓰다, 보내다|spent|spent|spended|spends|We *spent a *week in *Jeju.|우리는 제주에서 일주일을 보냈어요.
V send|보내다|sent|sent|sended|sends|I *sent you an *email.|이메일을 보냈어요.
V build|짓다|built|built|builded|builds|They *built a new *school.|그들은 새 학교를 지었어요.
# verb|verbd|가운데 모음이 a로 바뀌는 것|drink, drank, drunk처럼 i, a, u로 바뀌는 것이 많습니다.
V drink|마시다|drank|drunk|drinked|drunk|I *drank too much *coffee.|커피를 너무 많이 마셨어요.
V swim|수영하다|swam|swum|swimmed|swum|We *swam in the *sea.|우리는 바다에서 수영했어요.
V sing|노래하다|sang|sung|singed|sung|She *sang a *song for us.|그녀가 우리에게 노래를 불러 줬어요.
V begin|시작하다|began|begun|beginned|begun|The *movie *began at *eight.|영화는 8시에 시작했어요.
V ring|울리다|rang|rung|ringed|rung|My *phone *rang all *day.|전화가 온종일 울렸어요.
V run|달리다|ran|run|runned|runs|He *ran to the *station.|그는 역까지 뛰어갔어요.
V sit|앉다|sat|sat|sitted|seat|We *sat by the *window.|우리는 창가에 앉았어요.
V give|주다|gave|given|gived|given|She *gave me a *book.|그녀가 저에게 책을 줬어요.
# verb|verbe|가운데 모음이 o로 바뀌는 것|took만 짧은 ‘우’이고, forgot은 ‘아’에 가깝습니다.
V take|타다, 가져가다|took|taken|taked|taken|I *took a *taxi.|택시를 탔어요.
V speak|말하다|spoke|spoken|speaked|spoken|He *spoke very *slowly.|그는 아주 천천히 말했어요.
V write|쓰다|wrote|written|writed|written|I *wrote a *letter.|편지를 썼어요.
V drive|운전하다|drove|driven|drived|driven|She *drove to *work.|그녀는 차로 출근했어요.
V break|깨뜨리다|broke|broken|breaked|broken|I *broke my *glasses.|안경을 깨뜨렸어요.
V forget|잊다|forgot|forgotten|forgetted|forgotten|He *forgot my *name.|그는 제 이름을 잊어버렸어요.
V choose|고르다|chose|chosen|choosed|chosen|We *chose the *blue one.|우리는 파란 것을 골랐어요.
V wake|깨다|woke|woken|waked up|woken|I *woke up at *six.|6시에 깼어요.
# verb|verbf|현재와 과거가 같은 것|글자가 그대로입니다. read만 과거에 ‘레드’로 읽습니다.
V put|놓다|put|put|putted|pat|I *put the *keys on the *table.|열쇠를 탁자 위에 뒀어요.
V cut|자르다|cut|cut|cutted|cat|She *cut her *hair *yesterday.|그녀는 어제 머리를 잘랐어요.
V hurt|다치다|hurt|hurt|hurted|heart|He *hurt his *knee *last week.|그는 지난주에 무릎을 다쳤어요.
V cost|값이 들다|cost|cost|costed|coast|The *ticket *cost *ten *dollars.|표는 10달러였어요.
V read|읽다|read|read|readed|ride|I *read the *whole book *last night.|어젯밤에 책 한 권을 다 읽었어요.
V let|하게 두다|let|let|letted|late|My *boss *let me go *early.|상사가 일찍 가게 해 줬어요.
V set|맞추다, 놓다|set|set|setted|sat|I *set the *alarm for *five.|알람을 5시로 맞췄어요.
V hit|치다|hit|hit|hitted|hat|The *ball *hit the *window.|공이 창문을 쳤어요.
# verb|verbg|ew, ore, 그 밖의 것|know, knew처럼 ‘우’ 소리로 바뀌는 것이 많습니다.
V know|알다|knew|known|knowed|known|I *knew the *answer.|저는 답을 알고 있었어요.
V grow|자라다|grew|grown|growed|grown|He *grew up in *Busan.|그는 부산에서 자랐어요.
V fly|날다, 비행기를 타다|flew|flown|flied|flown|We *flew to *London.|우리는 비행기로 런던에 갔어요.
V throw|던지다|threw|thrown|throwed|thrown|She *threw the *ball to me.|그녀가 저에게 공을 던졌어요.
V wear|입다|wore|worn|weared|worn|I *wore a *suit *today.|오늘 정장을 입었어요.
V meet|만나다|met|met|meeted|meat|We *met at *school.|우리는 학교에서 만났어요.
V pay|돈을 내다|paid|paid|payed|pays|He *paid in *cash.|그는 현금으로 냈어요.
V find|찾다|found|found|finded|fond|I *found my *wallet.|지갑을 찾았어요.
# num|numa|13과 30|-teen은 뒤를 길고 세게, -ty는 앞을 세게 읽습니다.
N It's *thirteen *dollars.|$13|13달러예요.|$30|$3
N *Thirty people are *coming.|30명|30명이 와요.|13명|33명
N I need *fourteen *chairs.|14개|의자 14개가 필요해요.|40개|4개
N The *bus leaves in *forty *minutes.|40분|버스는 40분 뒤에 떠나요.|14분|45분
N Turn to *page *fifteen.|15쪽|15쪽을 펴세요.|50쪽|16쪽
N My *father is *sixty.|60세|아버지는 60세예요.|16세|70세
N We have *seventeen *students.|17명|학생이 17명이에요.|70명|7명
N The *speed limit is *eighty.|80|제한 속도는 80이에요.|18|88
# num|numb|물건값|달러와 센트는 말하지 않고 숫자만 이어 읽을 때가 많습니다.
N That's *four *fifty.|$4.50|4달러 50센트입니다.|$4.15|$5.40
N It's *twelve *ninety-nine.|$12.99|12달러 99센트예요.|$12.19|$20.99
N The *total is *twenty-three *sixty.|$23.60|모두 23달러 60센트입니다.|$23.16|$32.60
N That'll be *seven *oh *five.|$7.05|7달러 5센트입니다.|$7.50|$5.07
N *Tickets are *fifteen dollars *each.|$15|표는 한 장에 15달러예요.|$50|$5
N The *shoes are *eighty-nine *dollars.|$89|신발은 89달러예요.|$98|$19
N I *paid *six *hundred dollars for my *phone.|$600|휴대전화를 600달러 주고 샀어요.|$60|$6,000
N The *rent is *twelve *hundred a *month.|$1,200|월세는 1,200달러예요.|$1,250|$12,000
# num|numc|시각|past는 지난 것, to는 남은 것입니다. ten to five는 5시 10분 전입니다.
N It's *two *thirty.|2:30|2시 30분이에요.|2:13|3:20
N The *train leaves at *six *fifteen.|6:15|기차는 6시 15분에 떠나요.|6:50|5:16
N I get *up at *seven *oh *five.|7:05|저는 7시 5분에 일어나요.|7:50|7:15
N It's a *quarter past *nine.|9:15|9시 15분이에요.|9:45|9:04
N Let's *meet at a *quarter to *eight.|7:45|7시 45분에 만나요.|8:15|8:45
N It's *half past *ten.|10:30|10시 30분이에요.|10:15|9:30
N It's *ten to *five.|4:50|4시 50분이에요.|5:10|10:05
N The *meeting starts at *eleven *forty.|11:40|회의는 11시 40분에 시작해요.|11:14|12:40
# num|numd|날짜와 연도|날짜는 first, second처럼 순서로, 연도는 두 자리씩 끊어 읽습니다.
N My *birthday is *March *third.|3월 3일|제 생일은 3월 3일이에요.|3월 30일|5월 3일
N The *party is on *May *thirtieth.|5월 30일|파티는 5월 30일이에요.|5월 13일|3월 30일
N We *open on *July *twenty-first.|7월 21일|우리는 7월 21일에 문을 열어요.|7월 27일|6월 21일
N *Class starts on *September *twelfth.|9월 12일|수업은 9월 12일에 시작해요.|9월 20일|12월 9일
N *Today is the *fifth.|5일|오늘은 5일이에요.|15일|4일
N I was *born in *nineteen *ninety-eight.|1998년|저는 1998년에 태어났어요.|1989년|1988년
N We got *married in *twenty *sixteen.|2016년|우리는 2016년에 결혼했어요.|2006년|2015년
N It was *built in *eighteen *eighty.|1880년|그것은 1880년에 지어졌어요.|1818년|1918년
# num|nume|전화번호와 호수|한 자리씩 또는 두 자리씩 읽고, 0은 oh라고 읽습니다.
N My *number is *five five five, *oh one two *three.|555-0123|제 번호는 555-0123이에요.|555-0132|555-1023
N I'm in *room *three *twelve.|312호|저는 312호에 있어요.|320호|302호
N Take *bus *one *oh *six.|106번|106번 버스를 타세요.|160번|116번
N We're at *gate *twenty-two.|22번|우리는 22번 탑승구에 있어요.|32번|20번
N *Flight *seven *fifteen is *boarding.|715편|715편이 탑승 중입니다.|750편|751편
N The *code is *four four *seven *nine.|4479|비밀번호는 4479예요.|4497|4779
N I *live at *forty-two *Pine Street.|42번지|저는 파인가 42번지에 살아요.|24번지|40번지
N Your *order number is *eighty-one.|81번|주문 번호는 81번입니다.|18번|80번
# num|numf|큰 수와 비율|영어는 세 자리마다 이름이 바뀝니다. 1만은 ten thousand, 100만은 one million입니다.
N *Two *hundred and *fifty people *came.|250명|250명이 왔어요.|215명|205명
N It *costs about *three *thousand *won.|3,000원|3천 원쯤 해요.|30,000원|300원
N *Ten *thousand people *live here.|10,000명|여기에는 1만 명이 살아요.|1,000명|100,000명
N The *house costs *five hundred *thousand *dollars.|$500,000|그 집은 50만 달러예요.|$50,000|$5,000,000
N *One *million people *watched it.|1,000,000명|100만 명이 봤어요.|100,000명|10,000,000명
N It's *twenty percent *off.|20%|20% 할인이에요.|12%|25%
N *Half of the *class is *sick.|1/2|반 학생의 절반이 아파요.|1/4|1/3
N I *drank *one and a *half *liters of *water.|1.5리터|물을 1.5리터 마셨어요.|1리터|2.5리터
`.trim().split("\n")) {
  const k = raw[0], f = raw.slice(2).split("|"), c = PRON.at(-1);
  if (k === "#") PRON.push({ g: f[0], id: f[1], t: f[2], d: f[3], how: [], p: [], s: [], l: [] });
  else if (k === "V") c.l.push({ vb: f[0], vk: f[1], pt: f[2], pp: f[3], no: [f[4], f[5]], en: f[6], ko: f[7] });
  else if (k === "N") c.l.push({ en: f[0], num: f[1], ko: f[2], no: [f[3], f[4]] });
}
