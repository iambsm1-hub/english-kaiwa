// 발음 연습. 한국 사람이 헷갈리기 쉬운 소리부터 짧은 말의 이어지는 소리까지 쉬운 순서로 둔다. 기록은 st.steps["p:id"].p에 마친 단계 수로 남으므로 id를 바꾸지 않는다
// # id|제목|한 줄 설명   1·2 소리|입 모양(짝 소리 묶음)   P 단어=뜻=짝 단어=뜻; ...   S 문장|뜻
// L 말|들리는 소리|뜻|헷갈리는 말|헷갈리는 말   이어지는 소리 묶음은 P와 S 대신 L만 쓴다
const PRON = [];
for (const raw of `
# fp|f와 p|둘 다 ‘ㅍ’으로 적지만 다른 소리입니다.
1 f|윗니를 아랫입술에 살짝 대고 바람을 길게 내보냅니다. 입술을 붙이지 않습니다.
2 p|두 입술을 꼭 붙였다가 터뜨립니다.
P fan=선풍기=pan=프라이팬;fast=빠른=past=지난;fine=좋은=pine=소나무;face=얼굴=pace=속도;full=가득 찬=pull=당기다;fork=포크=pork=돼지고기;leaf=나뭇잎=leap=뛰어오르다;wife=아내=wipe=닦다;feel=느끼다=peel=껍질을 벗기다;coffee=커피=copy=복사
S My *father has a *full *coffee cup.|아버지 커피 잔이 가득 차 있어요.
S *Put the *fork by the *plate.|포크를 접시 옆에 놓으세요.
S I *feel *fine on *Fridays.|금요일에는 기분이 좋아요.
S Please *pull the *paper *off.|종이를 당겨서 떼세요.
S We need *five *pans and a *fan.|프라이팬 다섯 개와 선풍기 하나가 필요해요.
# bv|b와 v|둘 다 ‘ㅂ’으로 적지만 다른 소리입니다.
1 b|두 입술을 붙였다가 떼면서 소리 냅니다.
2 v|윗니를 아랫입술에 대고 목을 울리며 길게 냅니다. 입술이 간지러우면 맞습니다.
P berry=산딸기=very=아주;boat=배=vote=투표하다;ban=금지하다=van=승합차;best=가장 좋은=vest=조끼;bet=내기하다=vet=수의사;base=바탕=vase=꽃병;curb=길가 턱=curve=곡선;marble=대리석=marvel=놀라운 일;bent=굽은=vent=통풍구;bolt=볼트=volt=볼트(전압)
S This is a *very good *berry.|이거 정말 맛있는 산딸기예요.
S The *van is *behind the *boat.|승합차는 배 뒤에 있어요.
S My *brother *loves this *vest.|형이 이 조끼를 정말 좋아해요.
S We *have a *big *vase.|우리는 큰 꽃병이 있어요.
S *Seven people *voted for *Bob.|일곱 명이 밥에게 투표했어요.
# rl|r과 l|둘 다 ‘ㄹ’로 적지만 혀의 자리가 다릅니다.
1 r|혀끝을 입천장에 대지 않습니다. 입술을 둥글게 모으고 시작합니다.
2 l|혀끝을 윗니 바로 뒤에 꼭 댑니다.
P right=맞는=light=불빛;rice=쌀=lice=이(벌레);road=길=load=짐;rock=바위=lock=자물쇠;red=빨간=led=이끌었다;river=강=liver=간;pray=기도하다=play=놀다;fry=튀기다=fly=날다;grass=풀=glass=유리;wrong=틀린=long=긴;correct=고치다=collect=모으다
S *Turn *right at the *light.|신호등에서 우회전하세요.
S The *river is *really *long.|그 강은 정말 길어요.
S I'd *like some *fried *rice.|볶음밥으로 할게요.
S *Leave the *red *glass here.|빨간 유리잔은 여기 두세요.
S *Lily *lost her *library card.|릴리가 도서관 카드를 잃어버렸어요.
# th|th와 s|think의 th입니다. ‘ㅆ’이 아닙니다.
1 th|혀끝을 윗니와 아랫니 사이에 살짝 내밀고 바람만 내보냅니다.
2 s|혀를 이 안쪽에 두고 ‘스’ 하고 냅니다.
P think=생각하다=sink=가라앉다;thick=두꺼운=sick=아픈;thing=물건=sing=노래하다;thumb=엄지=sum=합계;thank=감사하다=sank=가라앉았다;mouth=입=mouse=쥐;path=길=pass=지나가다;math=수학=mass=덩어리;worth=가치가 있는=worse=더 나쁜;theme=주제=seem=~인 것 같다
S I *think it's *worth *something.|그건 값어치가 있는 것 같아요.
S *Thank you for *both *things.|두 가지 다 고마워요.
S The *math *test is on *Thursday.|수학 시험은 목요일이에요.
S *Three *months is a long *time.|석 달은 긴 시간이에요.
S Open your *mouth and show your *teeth.|입을 벌리고 이를 보여 주세요.
# dh|th와 d|this, they의 th입니다. ‘ㄷ’이 아닙니다.
1 th|혀끝을 이 사이에 살짝 내밀고 목을 울립니다.
2 d|혀끝을 윗니 뒤에 붙였다가 뗍니다.
P they=그들=day=날;then=그때=den=굴;though=그렇지만=dough=반죽;those=저것들=doze=졸다;there=거기=dare=감히 하다;than=~보다=Dan=댄(이름);breathe=숨 쉬다=breed=기르다;worthy=가치 있는=wordy=말이 많은;loathe=몹시 싫어하다=load=짐;lather=비누 거품=ladder=사다리
S *They were *there the other *day.|그들은 며칠 전에 거기 있었어요.
S *This one is *better than *that.|이것이 저것보다 나아요.
S My *mother and *father are *there.|어머니와 아버지가 거기 계세요.
S *Breathe *in, and then *out.|숨을 들이쉬고 내쉬세요.
S *Those *doors are for the *others.|저 문들은 다른 사람들 거예요.
# ee|sheep와 ship|길이만이 아니라 소리도 다릅니다.
1 ee|입꼬리를 옆으로 당기고 ‘이’를 길고 팽팽하게 냅니다.
2 i|입에 힘을 빼고 짧게 냅니다. ‘이’와 ‘에’의 중간쯤입니다.
P sheep=양=ship=배;leave=떠나다=live=살다;seat=자리=sit=앉다;feel=느끼다=fill=채우다;eat=먹다=it=그것;heat=열=hit=치다;reach=닿다=rich=부유한;sleep=자다=slip=미끄러지다;green=초록=grin=씩 웃다;cheap=싼=chip=조각
S Please *sit in this *seat.|이 자리에 앉으세요.
S I *live here, but I *leave on *Friday.|여기 살지만 금요일에 떠나요.
S These *green *chips are *cheap.|이 초록색 과자는 싸요.
S *Eat it while it's *hot.|뜨거울 때 드세요.
S He *slipped and fell *asleep.|그는 미끄러졌고, 그러다 잠들었어요.
# ae|bad와 bed|둘 다 ‘애, 에’로 적지만 입을 벌리는 크기가 다릅니다.
1 a|입을 아래로 크게 벌리고 조금 길게 냅니다.
2 e|입을 조금만 벌리고 짧게 냅니다.
P bad=나쁜=bed=침대;man=남자=men=남자들;pan=프라이팬=pen=펜;sad=슬픈=said=말했다;bag=가방=beg=빌다;had=가졌다=head=머리;land=땅=lend=빌려주다;sat=앉았다=set=놓다;dad=아빠=dead=죽은;gas=가스=guess=짐작하다
S My *dad *sat on the *bed.|아빠가 침대에 앉으셨어요.
S The *man has *ten *pens.|그 남자는 펜이 열 개 있어요.
S I *left my *black *bag at the *desk.|검은 가방을 책상에 두고 왔어요.
S *Dan *said he was *sad.|댄이 슬프다고 했어요.
S *Ten *men *had a *bad *day.|남자 열 명이 힘든 하루를 보냈어요.
# linka|이어 붙는 소리|앞 단어의 끝소리가 뒤 단어의 첫소리로 넘어갑니다.
L Pick it up.|피키럽|집어 드세요.|Pack it up.|Pick a cup.
L Check it out.|체키라웃|한번 보세요.|Check the route.|Take it out.
L Turn it off.|터니로프|그거 꺼 주세요.|Turn it on.|Turn it up.
L Not at all.|나래롤|전혀요.|Not a doll.|That's all.
L Come on in.|커마닌|어서 들어오세요.|Come again.|Come at nine.
L Hold on a minute.|홀도너미닛|잠깐만요.|Hold it a minute.|Wait a minute.
L Put it on.|푸리론|입어 보세요.|Put it in.|Pull it on.
L I need an apple.|아이니더내플|사과가 하나 필요해요.|I eat an apple.|I need a nap.
# linkb|빠르게 말할 때 바뀌는 소리|약하게 읽는 말은 작아지고, 만나는 소리는 섞입니다.
L What do you want?|와루유원트|뭘 원하세요?|What did you want?|Why do you want it?
L Did you eat?|디쥬잇|밥 먹었어요?|Do you eat?|Did he eat?
L Would you help me?|우쥬헬프미|도와주시겠어요?|Would he help me?|Will you help me?
L Nice to meet you.|나이스투미츄|만나서 반가워요.|Nice to see you.|Nice to beat you.
L I should have called.|아이슈러브콜드|전화했어야 했어요.|I should call him.|I shouldn't call.
L Tell him I said hi.|텔리마이세다이|안부 전해 주세요.|Tell them I said hi.|Tell her I said hi.
L A cup of coffee, please.|어커퍼커피 플리즈|커피 한 잔 주세요.|A copy of it, please.|A couple of coffees, please.
L I want to go home.|아이워너고홈|집에 가고 싶어요.|I won't go home.|I went home.
`.trim().split("\n")) {
  const k = raw[0], f = raw.slice(2).split("|"), c = PRON.at(-1);
  if (k === "#") PRON.push({ id: f[0], t: f[1], d: f[2], how: [], p: [], s: [], l: [] });
  else if (k === "1" || k === "2") c.how.push(f);
  else if (k === "P") c.p = raw.slice(2).split(";").map(x => { const [a, ak, b, bk] = x.split("="); return [{ en: a, ko: ak }, { en: b, ko: bk }]; });
  else if (k === "S") c.s.push({ en: f[0], ko: f[1] });
  else if (k === "L") c.l.push({ en: f[0], snd: f[1], ko: f[2], no: f.slice(3) });
}
