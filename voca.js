// 필수 단어 5,000: 영어에서 자주 쓰는 순서로 놓았다. 줄마다 단어|뜻|예문|예문 뜻
// 1~1500 초급, 1501~3200 중급, 3201~5000 고급. 열 개가 한 칸이다. 기록이 순서에 묶여 있으니 줄을 지우거나 순서를 바꾸지 않는다
// 순서는 공개 빈도 자료 wordfreq(CC BY-SA 4.0)를 참고했고, 뜻과 예문은 새로 썼다
const VOC=`
that|저것|That car is hers.|저 차는 그녀 거예요.
this|이것|Who is this?|이분은 누구예요?
have|가지다 (he·she는 has)|I have two sisters.|저는 자매가 두 명 있어요.
from|~에서 온, ~부터|I'm from Seoul.|저는 서울에서 왔어요.
one|하나, 1|I'd like one, please.|하나 주세요.
just|막, 그냥|I just got home.|저 막 집에 왔어요.
like|좋아하다|I like red.|나는 빨간색이 좋아.
more|더 많은|I need more time.|시간이 더 필요해요.
had|가졌다, 먹었다 (have의 과거)|We had lunch together.|우리는 함께 점심을 먹었습니다.
time|시간|What time do you open?|몇 시에 여나요?
get|얻다, 받다|Did you get my message?|제 메시지 받았어요?
new|새로운|No, it's new.|아니요, 새 거예요.
people|사람들|How many people are there?|몇 명 있나요?
some|조금, 몇몇|Can I have some water?|물 좀 주시겠어요?
now|지금|I'm busy now.|저는 지금 바빠요.
other|다른|Do you have other colors?|다른 색도 있나요?
good|좋은|That's a good idea.|좋은 생각이에요.
only|오직, ~만|I only have five minutes.|5분밖에 없어요.
first|첫 번째의, 먼저|You go first.|먼저 하세요.
know|알다|I don't know him.|저는 그를 몰라요.
see|보다|I can see the sea.|바다가 보여요.
two|둘, 2|I'll take two.|두 개 살게요.
make|만들다|I made a cake.|케이크를 만들었어요.
over|~ 위로, 끝난|The movie is over.|영화가 끝났어요.
think|생각하다|I think so, too.|저도 그렇게 생각해요.
any|어떤, 조금이라도|Do you have any questions?|질문 있나요?
then|그때, 그다음에|See you then.|그때 봐요.
want|원하다|I want a ball.|공이 갖고 싶어요.
back|등, 허리, 뒤로|My back hurts.|허리가 아파요.
well|잘|I didn't sleep well.|잠을 잘 못 잤습니다.
go|가다|Let's go!|가요!
way|길, 방법|Is this the right way?|이 길이 맞나요?
most|가장, 대부분의|Most people like music.|대부분의 사람은 음악을 좋아해요.
much|많은, 많이|How much is it?|얼마예요?
very|매우|It's very cold today.|오늘 아주 추워요.
where|어디|Where is Dad?|아빠 어디 있어요?
even|심지어, ~조차|Even children can do it.|아이들도 할 수 있어요.
need|필요하다|Do you need a bag?|봉투 필요하세요?
really|정말로|Are you really okay?|정말 괜찮아요?
here|여기|Come here.|이리 오세요.
work|일, 일하다|I go to work by bus.|저는 버스로 출근합니다.
year|해, 년|I moved here last year.|작년에 여기로 이사 왔어요.
right|오른쪽, 옳은|You're right.|맞아요.
day|날, 하루|Have a nice day.|좋은 하루 보내세요.
too|너무, ~도|This bag is too heavy.|이 가방은 너무 무거워요.
before|~ 전에|Wash your hands before lunch.|점심 전에 손을 씻으세요.
off|꺼진, 떨어져|Turn off the light, please.|불을 꺼 주세요.
why|왜|Why are you late?|왜 늦었어요?
made|만들었다|My mom made this.|엄마가 이걸 만드셨어요.
still|아직도|Are you still at work?|아직 회사예요?
take|가지고 가다, 타다|Take an umbrella with you.|우산을 가져가세요.
many|많은 (수)|How many people are coming?|몇 명이 오나요?
never|결코 ~ 않다|I never drink coffee.|저는 커피를 절대 안 마셔요.
say|말하다|What did you say?|뭐라고 했어요?
life|삶, 생활|Life is short.|인생은 짧아요.
world|세계|I want to travel the world.|세계를 여행하고 싶어요.
great|아주 좋은|Great. Thank you.|좋네요. 감사합니다.
down|아래로|Please sit down.|앉으세요.
through|~을 통해|We walked through the park.|우리는 공원을 가로질러 걸었어요.
while|~하는 동안|I listen to music while I cook.|요리하는 동안 음악을 들어요.
last|지난, 지속되다|I saw him last week.|지난주에 그를 봤어요.
best|최고의|You're my best friend.|넌 내 가장 친한 친구야.
such|그런, 정말 ~한|It was such a long day.|정말 긴 하루였어요.
love|사랑하다, 아주 좋아하다|I love this song.|이 노래 정말 좋아해요.
man|남자|Who is that man?|저 남자는 누구예요?
home|집, 집으로|Is she home now?|엄마 지금 집에 있어?
use|사용하다|Can I use your phone?|전화 좀 써도 될까요?
long|긴|How long does it take?|얼마나 걸려요?
look|보다, ~해 보이다|Look at this!|이것 좀 봐요!
same|같은|We have the same bag.|우리 가방이 똑같네요.
both|둘 다|I like both.|둘 다 좋아요.
every|모든, ~마다|I run every morning.|매일 아침 달려요.
come|오다|Come and see this.|와서 이것 좀 봐요.
part|부분|This is the best part.|여기가 가장 좋은 부분이에요.
state|상태, 주|My room is in a bad state.|제 방은 상태가 엉망이에요.
three|셋, 3|I have three cats.|저는 고양이가 세 마리 있어요.
between|~ 사이에|It's between four and six.|4에서 6 사이입니다.
around|~ 주위에, 약|I'll be there around six.|6시쯤 갈게요.
better|나아진, 더 좋은|I feel much better.|훨씬 나아졌어요.
find|찾다|I can't find my mom.|엄마를 못 찾겠어요.
always|항상|He's always on time.|그는 항상 제시간에 와요.
old|오래된|Is it old?|오래된 거예요?
help|돕다|How can I help?|무엇을 도와드릴까요?
high|높은|The price is too high.|가격이 너무 높아요.
little|작은, 조금|I speak a little English.|영어를 조금 해요.
own|자신의|No, thanks. I have my own.|아니요, 괜찮아요. 제 것이 있어요.
another|하나 더|Can I get you another beer?|맥주 한 잔 더 하실래요?
under|~ 아래에|It's under the bed.|침대 아래에 있어요.
game|경기, 게임|We lost the game.|우리는 경기에 졌어요.
thing|것, 물건|One more thing, please.|하나만 더요.
during|~ 동안|I slept during the movie.|영화 보는 동안 잤어요.
house|주택, 집|Do you live in a house?|주택에 살아요?
school|학교|Go past the school.|학교를 지나가세요.
give|주다|Give me a minute.|잠깐만 시간을 주세요.
place|장소|Let's pick a place first.|먼저 장소를 정해요.
again|다시|I'll do it again.|다시 하겠습니다.
next|다음의|Who's next?|다음은 누구예요?
each|각각, 한 개에|They're one dollar each.|한 개에 1달러예요.
found|찾았다|He found his card.|그는 카드를 찾았어요.
end|끝, 끝나다|Call me at the end of the day.|일과가 끝날 때 전화 주세요.
must|~해야 한다|You must wear a seat belt.|안전벨트를 꼭 매야 해요.
show|보여 주다|Show me the photo.|사진 보여 주세요.
big|큰|Is it big?|커요?
feel|느끼다|I feel better now.|이제 좀 나아졌어요.
Sure|물론이죠, 확신하는|Are you sure?|확실해요?
team|팀|Which team do you like?|어느 팀을 좋아하세요?
ever|지금까지, 언젠가|Have you ever been to Busan?|부산에 가 본 적 있어요?
family|가족|My family lives in Daegu.|제 가족은 대구에 살아요.
keep|계속하다, 간직하다|Keep the change.|잔돈은 가지세요.
might|~일지도 모른다|It might rain later.|나중에 비가 올지도 몰라요.
put|놓다|Put it on the table.|탁자 위에 놓으세요.
please|~ 주세요 (부탁할 때)|Water, please.|물 주세요.
money|돈|I'd like to send some money.|송금하고 싶습니다.
second|두 번째의|This is my second visit.|두 번째 방문이에요.
someone|누군가|Someone is at the door.|문 앞에 누가 있어요.
free|시간이 있는|Are you free this Saturday?|이번 토요일에 시간 있어?
away|떨어져, 멀리|Is it far away?|멀리 있나요?
left|왼쪽|It's on your left.|왼쪽에 있어요.
number|번호, 수|What's your phone number?|전화번호가 뭐예요?
name|이름|My name is Jun.|제 이름은 준이에요.
night|밤|I'm home at night.|저는 밤에는 집에 있어요.
city|도시|I live in a small city.|저는 작은 도시에 살아요.
lot|많음|I have a lot of work.|할 일이 많아요.
play|놀다|Me too! Let's play!|나도! 같이 놀자!
few|몇 안 되는|I have a few friends here.|여기 친구가 몇 명 있어요.
let|~하게 하다|Let me help you.|제가 도와드릴게요.
real|진짜의|Is this a real diamond?|이거 진짜 다이아몬드예요?
company|회사|I work for a small company.|작은 회사에서 일해요.
different|다른|We have different ideas.|우리는 생각이 달라요.
set|놓다, 맞추다|Set the alarm for six.|알람을 6시로 맞추세요.
thought|생각|That's a nice thought.|좋은 생각이네요.
however|하지만|It's fast. However, it's expensive.|빠릅니다. 하지만 비쌉니다.
god|신|Oh my god, it's huge!|세상에, 정말 커요!
public|공공의|I use public transportation.|저는 대중교통을 이용해요.
top|윗부분, 꼭대기|We reached the top.|우리는 꼭대기에 올랐어요.
group|모임, 무리|I joined a study group.|스터디 모임에 들었어요.
government|정부|The government raised taxes.|정부가 세금을 올렸어요.
start|시작하다|When do you start?|언제 시작해요?
week|주, 일주일|I was busy last week.|지난주에는 바빴어요.
business|사업, 업무|She runs a small business.|그녀는 작은 사업을 해요.
care|돌봄, 신경 쓰다|Take care of yourself.|몸조심하세요.
system|체계, 시스템|The system is down.|시스템이 멈췄어요.
today|오늘|It's hot today.|오늘 덥네요.
already|이미, 벌써|I already ate.|이미 먹었어요.
case|경우, 사건|In that case, I'll wait.|그렇다면 기다릴게요.
nothing|아무것도 ~ 아닌 것|There's nothing in the box.|상자 안에 아무것도 없어요.
person|사람|She's a kind person.|그녀는 친절한 사람이에요.
live|살다|Where do you live?|어디 사세요?
read|읽다|I can't read this.|이거 못 읽겠어요.
enough|충분한|Is this enough food?|음식이 이 정도면 충분해요?
point|요점, 가리키다|That's a good point.|좋은 지적이에요.
yet|아직|I'm not ready yet.|아직 준비가 안 됐어요.
change|거스름돈, 바꾸다|Keep the change.|거스름돈은 가지세요.
full|배부른, 가득 찬|I'm full, thank you.|배불러요, 고마워요.
tell|말해 주다|Tell me the truth.|사실대로 말해 주세요.
bad|나쁜|I had a bad dream.|나쁜 꿈을 꿨어요.
hard|어려운, 열심히|She works very hard.|그녀는 아주 열심히 일해요.
mean|의미하다|What does this word mean?|이 단어는 무슨 뜻이에요?
once|한 번|I've been there once.|거기 한 번 가 봤어요.
support|지지하다, 지원|Thank you for your support.|지지해 주셔서 감사합니다.
four|넷|We need a table for four.|네 명 자리가 필요해요.
water|물|Can I have some water?|물 마셔도 돼요?
power|힘, 전기|The power went out.|전기가 나갔어요.
stop|멈추다, 정거장|Please stop here.|여기서 세워 주세요.
music|음악|I listen to music every day.|저는 매일 음악을 들어요.
small|작은|It's small and cute.|작고 귀여워요.
took|가져갔다, 찍었다|I took a picture.|사진을 찍었어요.
call|전화하다|Call me if you get lost.|길을 잃으면 전화하세요.
believe|믿다|I can't believe it.|믿을 수가 없어요.
head|머리|My head hurts.|머리가 아파요.
national|국가의|Tomorrow is a national holiday.|내일은 공휴일이에요.
white|하얀색|It's black and white.|검은색이랑 하얀색이야.
job|직업, 일자리|I got a new job.|새 일자리를 구했어요.
far|먼|Is it far?|먼가요?
went|갔다 (go의 과거)|We went shopping on Sunday.|일요일에 쇼핑하러 갔어요.
came|왔다|I came here by subway.|지하철로 왔어요.
though|비록 ~지만|It's small, though I like it.|작지만 마음에 들어요.
yes|네|Yes, I'd love to.|네, 좋아요.
try|해 보다|Can I try this on?|이거 입어 봐도 되나요?
side|옆, 쪽|It's on the other side.|반대쪽에 있어요.
run|달리다|I can't run fast.|저는 빨리 달리지 못해요.
less|더 적은|I eat less sugar now.|이제 설탕을 덜 먹어요.
party|파티, 모임|Are you coming to the party?|파티에 올 거예요?
service|서비스|The service here is great.|여기 서비스가 좋아요.
later|나중에|I'll call you later.|나중에 전화할게요.
line|줄, 선|Are you in line?|줄 서신 거예요?
order|주문하다, 주문|Are you ready to order?|주문하시겠어요?
actually|사실은|Actually, I don't like coffee.|사실 저는 커피를 안 좋아해요.
country|나라|What country are you from?|어느 나라에서 오셨어요?
open|열다|I can't open it.|못 열겠어요.
season|계절|It depends on the season.|계절에 따라 달라요.
thank|감사하다|Thank you for coming.|와 주셔서 감사합니다.
children|아이들|The children are playing outside.|아이들이 밖에서 놀고 있어요.
general|일반적인|I have a general question.|일반적인 질문이 있어요.
together|함께|We had lunch together.|우리는 함께 점심을 먹었습니다.
area|지역, 구역|This is a quiet area.|여기는 조용한 지역이에요.
law|법|It's against the law.|그건 법에 어긋나요.
war|전쟁|My grandfather remembers the war.|할아버지는 전쟁을 기억하세요.
whole|전체의|I slept the whole day.|하루 종일 잤어요.
black|검은|It's black and white.|검은색이랑 하얀색이야.
kind|친절한|You're very kind.|당신은 아주 친절하시네요.
maybe|아마, 어쩌면|Maybe I'll stay home.|아마 집에 있을 것 같아요.
face|얼굴|Wash your face first.|먼저 세수하세요.
president|대통령, 사장|He met the company president.|그는 회사 사장을 만났어요.
story|이야기|Tell me a story.|이야기 하나 해 주세요.
five|다섯|I'll be back in five minutes.|5분 뒤에 돌아올게요.
car|자동차|That car is hers.|저 차는 그녀 거예요.
important|중요한|It's important to practice.|연습하는 것이 중요해요.
course|과정, 강좌|I'm taking an English course.|영어 강좌를 듣고 있어요.
health|건강|Health comes first.|건강이 먼저예요.
hope|희망하다|I hope you feel better.|빨리 낫기를 바라요.
least|가장 적은|It takes at least an hour.|적어도 한 시간은 걸려요.
news|소식, 뉴스|I have good news.|좋은 소식이 있어요.
within|~ 이내에|Reply within two days.|이틀 안에 답해 주세요.
young|젊은, 어린|You look young.|젊어 보이세요.
book|책|This is a book.|이것은 책입니다.
early|이른, 일찍|I got up early today.|오늘 일찍 일어났어요.
able|~할 수 있는|I won't be able to come.|저는 못 갈 것 같아요.
information|정보|Where can I get information?|어디서 정보를 얻을 수 있나요?
local|현지의, 지역의|Let's try the local food.|현지 음식을 먹어 봐요.
post|올리다, 우편|I posted a photo today.|오늘 사진을 올렸어요.
video|영상|Watch this short video.|이 짧은 영상을 보세요.
talk|이야기하다|Can we talk?|얘기 좀 할 수 있어요?
ago|~ 전에|I arrived an hour ago.|한 시간 전에 도착했어요.
social|사회적인|She's very social.|그녀는 아주 사교적이에요.
half|반, 절반|How about half past one?|1시 반 어때?
court|법정, 경기장|The tennis court is free.|테니스장이 비어 있어요.
fact|사실|In fact, I agree with you.|사실 저도 동의해요.
level|수준|What level is this class?|이 수업은 어느 수준이에요?
mind|마음, 꺼리다|Do you mind if I sit here?|여기 앉아도 될까요?
single|미혼의, 하나의|Are you single?|미혼이세요?
often|자주|Hi! Do you come here often?|안녕하세요! 여기 자주 오세요?
hand|손|No. My hand hurts.|아니. 손이 아파.
pay|지불하다|I'll pay in cash.|현금으로 낼게요.
office|사무실|The office is open until six.|사무실은 6시까지 엽니다.
guy|남자, 녀석|He's a nice guy.|그는 좋은 사람이에요.
become|~이 되다|She became a doctor.|그녀는 의사가 되었어요.
body|몸|My whole body aches.|온몸이 쑤셔요.
control|통제하다|I can't control the volume.|소리 조절이 안 돼요.
death|죽음|His death was a shock.|그의 죽음은 충격이었어요.
food|음식|The food was delicious.|음식이 맛있었어요.
problem|문제|No problem at all.|전혀 문제없어요.
true|사실인|Is that true?|그게 사실이에요?
south|남쪽|We drove south.|우리는 남쪽으로 달렸어요.
room|방|I need a room for two.|2인실이 필요해요.
lost|잃어버렸다, 길을 잃은|I lost my phone.|휴대폰을 잃어버렸어요.
almost|거의|I'm almost done.|거의 다 했어요.
history|역사|I like Korean history.|저는 한국사를 좋아해요.
research|연구|She does medical research.|그녀는 의학 연구를 해요.
several|몇몇의|I called you several times.|여러 번 전화했어요.
university|대학교|He studies at a university.|그는 대학교에서 공부해요.
large|큰 (사이즈)|A large coffee, please.|큰 커피 주세요.
win|이기다|Did you win?|이겼어요?
wrong|잘못된, 틀린|What's wrong?|무슨 일이에요?
along|~을 따라|We walked along the river.|우리는 강을 따라 걸었어요.
matter|문제, 중요하다|It doesn't matter.|상관없어요.
pretty|꽤, 예쁜|It's pretty good.|꽤 괜찮아요.
remember|기억하다|I don't remember his name.|그의 이름이 기억나지 않아요.
girl|여자아이|I'm a girl.|나는 여자아이야.
friend|친구|You're a good friend.|넌 좋은 친구야.
nice|좋은, 친절한|Everyone is so nice here.|여기 사람들은 다 정말 친절해요.
air|공기|I need some fresh air.|신선한 공기가 필요해요.
bit|조금|I'm a bit tired.|조금 피곤해요.
hit|치다|The ball hit the window.|공이 창문을 쳤어요.
understand|이해하다|I don't understand.|이해가 안 돼요.
yeah|응, 그래|Yeah, that's right.|응, 맞아.
probably|아마|He's probably sleeping.|그는 아마 자고 있을 거예요.
class|수업|My class is in April.|제 수업은 4월에 있어요.
close|닫다, 가까운|Please close the door.|문을 닫아 주세요.
idea|생각|I have no idea.|전혀 모르겠어요.
international|국제적인|It's an international airport.|그곳은 국제공항이에요.
past|과거, 지난|I was busy this past week.|지난 한 주는 바빴어요.
possible|가능한|Is it possible to change it?|바꿀 수 있나요?
happy|행복한|Are you happy now?|이제 기뻐?
wait|기다리다|You don't have to wait.|기다리지 않아도 돼요.
due|마감인, 예정된|The report is due Friday.|보고서는 금요일까지예요.
question|질문|Can I ask a question?|질문해도 될까요?
series|시리즈, 연속|I'm watching a new series.|새 시리즈를 보고 있어요.
woman|여자|The woman in red is my boss.|빨간 옷을 입은 여자가 제 상사예요.
move|이사하다, 움직이다|Don't move.|움직이지 마세요.
cause|원인, 일으키다|What caused the accident?|사고 원인이 뭐였어요?
human|인간|Making mistakes is human.|실수하는 게 인간이에요.
watch|손목시계, 보다|That's a nice watch.|멋진 시계네요.
late|늦은, 늦게|Don't be late.|늦지 마세요.
saw|봤다 (see의 과거)|We saw a movie.|우리는 영화를 봤어요.
leave|떠나다, 두고 오다|What time do you leave?|몇 시에 떠나요?
community|공동체, 지역 사회|We have a strong community.|우리는 끈끈한 공동체예요.
north|북쪽|Go north for two blocks.|북쪽으로 두 블록 가세요.
ask|묻다, 부탁하다|Can I ask you a question?|질문 하나 해도 돼요?
data|자료, 데이터|I'm out of data.|데이터를 다 썼어요.
special|특별한|Today is a special day.|오늘은 특별한 날이에요.
short|키가 작은, 짧은|I have short hair.|저는 머리가 짧아요.
morning|아침|Good morning! Egg or bread?|좋은 아침! 달걀, 아니면 빵?
stay|머무르다|How long are you staying?|얼마나 머무르세요?
either|둘 중 하나|Either day is fine.|어느 날이든 좋아요.
low|낮은|The battery is low.|배터리가 얼마 없어요.
million|백만|Three million people live here.|3백만 명이 여기 살아요.
police|경찰|Call the police!|경찰을 불러요!
light|빛, 가벼운|Turn off the light.|불을 끄세요.
future|미래|What are your plans for the future?|앞으로의 계획이 뭐예요?
buy|사다|I didn't buy anything.|아무것도 안 샀어요.
soon|곧|See you soon.|곧 봐요.
age|나이|We are the same age.|우리는 나이가 같아요.
rather|오히려, 꽤|I'd rather stay home.|차라리 집에 있을래요.
third|세 번째의|It's on the third floor.|3층에 있어요.
turn|돌다, 차례|Turn left at the corner.|모퉁이에서 왼쪽으로 도세요.
report|보고서, 보고하다|I finished the report.|보고서를 끝냈어요.
deal|거래|It's a deal!|그렇게 합시다!
red|빨간색|I like red.|나는 빨간색이 좋아.
reason|이유|There must be a reason.|틀림없이 이유가 있을 것입니다.
further|더 멀리, 더|I can't walk any further.|더는 못 걷겠어요.
heart|심장, 마음|She has a warm heart.|그녀는 마음이 따뜻해요.
check|확인하다|Let me check.|확인해 볼게요.
form|양식, 형태|Please fill out this form.|이 양식을 작성해 주세요.
minutes|분 (여럿), 회의록|I'll be there in ten minutes.|10분 뒤에 도착해요.
development|개발, 발전|She works in product development.|그녀는 제품 개발 일을 해요.
phone|휴대폰|Where is my phone?|내 휴대폰 어디 있지?
fun|재미|It was tiring, but fun.|피곤했지만 재미있었어요.
act|행동하다|Don't act like a child.|아이처럼 굴지 마세요.
child|아이|The child is sleeping.|아이가 자고 있어요.
fire|불|The house is on fire!|집에 불이 났어요!
major|전공|What was your major?|전공이 뭐였어요?
behind|~ 뒤에|It's behind the door.|그건 문 뒤에 있어요.
market|시장|I bought it at the market.|시장에서 샀어요.
plan|계획|What's your plan?|계획이 뭐예요?
art|미술, 예술|I love modern art.|저는 현대 미술을 좋아해요.
easy|쉬운|It's easy to use.|사용하기 쉬워요.
near|~ 가까이|Is there a bank near here?|이 근처에 은행이 있나요?
political|정치적인|Let's avoid political topics.|정치 이야기는 피합시다.
quite|꽤|It's quite expensive.|꽤 비싸요.
building|건물|It's that tall building.|저 높은 건물이에요.
six|여섯, 6|It's ten to six.|6시 10분 전이에요.
son|아들|My son goes to school.|제 아들은 학교에 다녀요.
street|거리|Don't cross the street.|길을 건너지 마세요.
ready|준비된|Are you ready?|준비됐어요?
according|~에 따르면|According to the news, it'll snow.|뉴스에 따르면 눈이 올 거래요.
education|교육|Education is important.|교육은 중요해요.
final|마지막의|This is the final step.|이것이 마지막 단계예요.
former|이전의|He's my former boss.|그는 제 예전 상사예요.
front|앞|Meet me in front of the bank.|은행 앞에서 만나요.
list|목록|Make a shopping list.|장보기 목록을 만드세요.
sometimes|가끔|Sometimes. But he doesn't work on Saturday.|가끔요. 하지만 토요일에는 일하지 않아요.
available|시간이 되는, 이용 가능한|Are you available tomorrow?|내일 시간 되세요?
bring|가져오다|Can I bring something?|뭘 좀 가져갈까요?
college|대학|We met in college.|우리는 대학에서 만났어요.
current|현재의|What's your current address?|현재 주소가 어떻게 되세요?
example|예|Can you give me an example?|예를 들어 주시겠어요?
program|프로그램|Did you install the program?|프로그램을 설치했어요?
type|종류, 입력하다|What type of music do you like?|어떤 종류의 음악을 좋아해요?
meet|만나다|Nice to meet you, Jun.|만나서 반가워요, 준.
experience|경험, 경력|Do you have any experience?|경험이 있으세요?
father|아버지|This is my father.|이분은 저희 아버지입니다.
baby|아기|The baby is crying.|아기가 울고 있어요.
March|3월|My birthday is in March.|제 생일은 3월이에요.
study|공부하다|I study English every day.|저는 매일 영어를 공부해요.
chance|기회, 가능성|Give me one more chance.|한 번만 더 기회를 주세요.
song|노래|This is my favorite song.|제가 가장 좋아하는 노래예요.
word|단어, 말|How do you spell that word?|그 단어는 철자가 어떻게 돼요?
process|과정|Learning is a slow process.|배움은 느린 과정이에요.
month|달, 월|I moved here last month.|지난달에 여기로 이사 왔어요.
across|~ 건너편에|The bank is across the street.|은행은 길 건너편에 있어요.
action|행동|We need to take action.|우리는 행동해야 해요.
clear|분명한, 맑은|The instructions are clear.|설명이 분명해요.
outside|밖에|Let's eat outside.|밖에서 먹어요.
self|자기 자신|Be your true self.|진짜 네 모습대로 해.
mother|어머니|She visits her mother on Sundays.|그녀는 일요일마다 어머니를 찾아가요.
town|마을, 시내|It's a small town.|작은 마을이에요.
board|판, 탑승하다|We can board the plane now.|이제 비행기에 탈 수 있어요.
cut|자르다|I cut my finger.|손가락을 베었어요.
field|들판, 분야|He works in the medical field.|그는 의료 분야에서 일해요.
main|주된|What's the main reason?|주된 이유가 뭐예요?
moment|순간, 잠시|One moment, please.|잠시만요.
road|도로|The road is closed.|도로가 막혔어요.
held|열리는, 잡았다|The party was held outside.|파티는 야외에서 열렸어요.
cost|비용이 들다, 비용|How much does it cost?|얼마예요?
instead|대신|Let's walk instead.|대신 걸어가요.
fine|좋은, 괜찮은|I'm fine, thanks.|잘 지내요, 고마워요.
wife|아내|His wife is a doctor.|그의 아내는 의사예요.
summer|여름|It gets hot in summer.|여름에는 더워져요.
rest|쉬다, 휴식|You need some rest.|좀 쉬어야 해요.
played|놀았다, (운동·연주를) 했다|We played soccer yesterday.|어제 축구를 했어요.
hear|듣다, 들리다|I can't hear you.|잘 안 들려요.
fight|싸우다|My brothers always fight.|제 형제들은 늘 싸워요.
force|강요하다, 힘|Don't force me to go.|가라고 강요하지 마세요.
space|공간, 우주|There's no space in my bag.|가방에 공간이 없어요.
term|용어, 기간|I don't know that term.|그 용어는 몰라요.
price|가격|It depends on the price.|가격에 달려 있어요.
department|부서|I work in the sales department.|저는 영업부에서 일합니다.
energy|에너지|I have no energy today.|오늘은 기운이 없어요.
issue|문제, 쟁점|That's not the issue.|그게 문제가 아니에요.
America|미국|I've never been to America.|미국에 가 본 적이 없어요.
beautiful|아름다운|It's beautiful. Thank you.|예쁘네요. 감사합니다.
date|날짜|What's the date today?|오늘 며칠이에요?
land|땅, 착륙하다|The plane landed safely.|비행기가 안전하게 착륙했어요.
project|프로젝트, 과제|The project ends in May.|프로젝트는 5월에 끝나요.
shot|주사, 촬영|I got a flu shot.|독감 주사를 맞았어요.
site|현장, 사이트|Visit our site for details.|자세한 내용은 저희 사이트를 보세요.
strong|강한, 진한|I like strong coffee.|저는 진한 커피를 좋아해요.
miss|그리워하다, 놓치다|I miss you.|보고 싶어요.
parents|부모님|They're my parents.|그분들은 제 부모님입니다.
account|계좌, 계정|I'd like to open an account.|계좌를 만들고 싶어요.
period|기간|It was a difficult period.|힘든 시기였어요.
record|기록, 녹음하다|Keep a record of your spending.|지출을 기록해 두세요.
total|합계|What's the total?|합계가 얼마예요?
eyes|눈|She has beautiful eyes.|그녀는 눈이 예뻐요.
especially|특히|I especially like the smell of coffee.|특히 커피 향을 좋아해요.
include|포함하다|Does the price include tax?|세금이 포함된 가격인가요?
position|자리, 직책|Is the position still open?|그 자리 아직 비어 있나요?
similar|비슷한|Our tastes are similar.|우리는 취향이 비슷해요.
above|~ 위쪽에|The clock is above the door.|시계는 문 위에 있어요.
share|나누다|Let's share a dessert.|디저트를 나눠 먹어요.
club|동아리, 클럽|I joined a book club.|독서 모임에 들어갔어요.
film|영화|It's a French film.|그건 프랑스 영화예요.
lead|이끌다|She leads our team.|그녀가 우리 팀을 이끌어요.
likely|~할 것 같은|It's likely to rain.|비가 올 것 같아요.
military|군대의|He finished his military service.|그는 군 복무를 마쳤어요.
perfect|완벽한|The weather is perfect.|날씨가 완벽해요.
personal|개인적인|That's a personal question.|그건 개인적인 질문이에요.
security|보안, 안전|Go through security first.|먼저 보안 검색을 통과하세요.
common|흔한|It's a common mistake.|흔한 실수예요.
April|4월|My class is in April.|제 수업은 4월에 있어요.
English|영어|Does he speak English?|영어를 하나요?
return|돌려주다|I'd like to return these shoes.|이 신발을 반품하고 싶어요.
inside|안에|Let's wait inside.|안에서 기다려요.
happen|일어나다|What happened?|무슨 일이에요?
county|군, 자치주|They live in the next county.|그들은 옆 군에 살아요.
couple|두어 개, 부부|I'll be back in a couple of days.|이틀쯤 뒤에 돌아올게요.
dead|죽은|My phone is dead.|휴대전화가 꺼졌어요.
industry|산업|He works in the car industry.|그는 자동차 산업에서 일해요.
private|사적인, 개인의|Can we talk in private?|따로 이야기할 수 있을까요?
sense|감각, 의미|That makes sense.|말이 되네요.
test|시험|I passed the test.|시험에 합격했어요.
player|선수|He's a great soccer player.|그는 훌륭한 축구 선수예요.
view|경치|The view was so amazing.|경치가 정말 굉장했어요.
online|온라인에서|I saw your ad online.|온라인에서 광고를 봤어요.
center|중심, 센터|It's in the center of town.|시내 중심에 있어요.
star|별, 스타|Look at the stars!|별 좀 봐요!
hold|들고 있다, 잡다|Can you hold this?|이것 좀 들어 줄래요?
present|선물|I bought a present for you.|선물을 샀어요.
break|휴식, 깨다|Let's take a break.|잠깐 쉽시다.
event|행사|The event starts at noon.|행사는 정오에 시작해요.
higher|더 높은|We need a higher score.|더 높은 점수가 필요해요.
hour|시간|It takes an hour.|한 시간 걸려요.
middle|가운데|He's in the middle of a meeting.|그는 회의 중이에요.
training|훈련, 교육|The training lasts two weeks.|교육은 2주 동안 해요.
wish|바라다|I wish I could fly.|날 수 있으면 좋겠어요.
member|회원|Are you a member?|회원이세요?
result|결과|When will I get the results?|결과는 언제 나오나요?
sorry|미안해|Sorry, I need to go now.|미안해요, 지금 가야 해요.
learn|배우다|I want to learn the piano.|피아노를 배우고 싶어요.
answer|대답|Nobody knows the answer.|아무도 답을 몰라요.
design|디자인, 설계하다|I like the design of this chair.|이 의자 디자인이 마음에 들어요.
finally|마침내|We finally found it.|마침내 찾았어요.
gold|금|Is this ring gold?|이 반지는 금이에요?
guess|추측하다|Guess what I bought!|내가 뭘 샀는지 맞혀 봐!
interest|관심, 이자|I have no interest in golf.|골프에는 관심이 없어요.
king|왕|The king lived in this palace.|왕이 이 궁에 살았어요.
society|사회|Our society is changing fast.|우리 사회는 빠르게 변하고 있어요.
policy|규정, 정책|What's your refund policy?|환불 규정이 어떻게 되나요?
boy|남자아이|Who's that boy?|저 남자아이는 누구예요?
movie|영화|We saw a movie.|우리는 영화를 봤어요.
bank|은행|She works at a bank.|그녀는 은행에서 일해요.
church|교회|We go to church on Sundays.|우리는 일요일에 교회에 가요.
alone|혼자|I live alone.|저는 혼자 살아요.
park|공원|Walk through the park.|공원을 가로질러 걸어가세요.
hot|더운|It's hot today.|오늘 덥네요.
certain|확실한, 어떤|Are you certain about that?|그거 확실해요?
east|동쪽|The sun rises in the east.|해는 동쪽에서 떠요.
medical|의료의|She needs medical help.|그녀는 의료 도움이 필요해요.
role|역할|What's your role in the team?|팀에서 맡은 역할이 뭐예요?
hands|손|Wash your hands.|손 씻으세요.
worth|~의 가치가 있는|It's worth trying.|해 볼 만해요.
original|원래의|Keep the original box.|원래 상자를 보관하세요.
average|평균|The average age is thirty.|평균 나이는 서른이에요.
press|누르다|Then press the green button.|그다음 초록 버튼을 누르세요.
performance|성과, 공연|The performance was great.|공연이 훌륭했어요.
cool|시원한, 멋진|It's cool in the evening.|저녁에는 시원해요.
bill|청구서, 계산서|Can we get the bill, please?|계산서 주시겠어요?
meeting|회의|The meeting is at two.|회의는 2시예요.
exactly|정확히|That's exactly what I want.|그게 바로 제가 원하는 거예요.
ground|땅, 바닥|The ground is wet.|땅이 젖었어요.
relationship|관계|We have a good relationship.|우리는 사이가 좋아요.
sound|소리, ~하게 들리다|That sounds great.|좋아요.
value|가치|This painting has great value.|이 그림은 가치가 커요.
director|감독, 이사|She's a famous movie director.|그녀는 유명한 영화감독이에요.
provide|제공하다|We provide free Wi-Fi.|무료 와이파이를 제공해요.
source|원인, 출처|Is it a reliable source?|믿을 만한 출처인가요?
usually|보통|I usually cook dinner.|저는 보통 저녁을 요리해요.
save|아끼다, 저축하다|I'm saving money for a trip.|여행 가려고 돈을 모으고 있어요.
follow|따라가다|Please follow me.|저를 따라오세요.
official|공식적인|Is this the official store?|여기가 공식 매장인가요?
rate|비율, 요금|What's the exchange rate today?|오늘 환율이 얼마예요?
reading|독서|Reading is my hobby.|독서가 제 취미예요.
round|둥근|We need a round table.|둥근 탁자가 필요해요.
stuff|물건, 것들|Don't touch my stuff.|내 물건 만지지 마.
tax|세금|Does this include tax?|세금이 포함된 가격인가요?
whatever|무엇이든|Eat whatever you like.|좋아하는 것은 뭐든지 드세요.
production|생산, 제작|Production starts next week.|생산은 다음 주에 시작해요.
evidence|근거|Is there any evidence?|증거가 있나요?
stand|서 있다|Please stand up.|일어서 주세요.
eat|먹다|I don't eat meat.|저는 고기를 먹지 않습니다.
drive|운전하다|Does she drive?|그녀는 운전하나요?
fast|빨리, 빠른|You speak too fast.|말이 너무 빨라요.
picture|사진, 그림|This picture was taken outdoors.|이 사진은 실외에서 찍었습니다.
fall|가을, 떨어지다|Fall is my favorite season.|가을은 제가 가장 좋아하는 계절이에요.
amount|양, 금액|Check the total amount.|총액을 확인하세요.
feeling|느낌, 감정|I have a good feeling about this.|이번엔 느낌이 좋아요.
league|리그|Our team is top of the league.|우리 팀이 리그 1위예요.
step|단계, 걸음|Watch your step.|발밑을 조심하세요.
size|크기|What size do you wear?|사이즈가 어떻게 되세요?
match|어울리다, 경기|Your shoes match your bag.|신발이 가방과 어울려요.
model|모델, 기종|This is an old model.|이건 옛 모델이에요.
management|관리, 경영|I studied hotel management.|호텔 경영을 공부했어요.
trust|신뢰|I trust you.|당신을 믿어요.
long-term|장기의|What are your long-term goals?|장기 목표가 뭐예요?
blue|파란색|I like blue.|파란색이 좋아요.
green|초록색|The green one is mine.|초록색이 제 거예요.
key|열쇠|Your keys are in the box.|네 열쇠는 상자 안에 있어.
central|중심의|The hotel is in a central area.|호텔은 중심지에 있어요.
forward|앞으로|I look forward to meeting you.|만나 뵙기를 기대합니다.
page|쪽, 페이지|Open your book to page ten.|책 10쪽을 펴세요.
science|과학|Science was my favorite subject.|과학은 제가 가장 좋아한 과목이에요.
trade|무역, 거래|The two countries trade a lot.|두 나라는 무역을 많이 해요.
various|다양한|We sell various kinds of tea.|다양한 종류의 차를 팝니다.
range|범위|What's your price range?|가격대는 얼마로 생각하세요?
review|평, 후기|The hotel has good reviews.|그 호텔은 후기가 좋아요.
mom|엄마|I like my mom.|나는 우리 엄마가 좋아.
brother|형제|I can't see my brother.|동생이 안 보여요.
cup|컵|This is a cup made in Korea.|한국에서 만든 컵이에요.
hate|아주 싫어하다|I hate getting up early.|저는 일찍 일어나는 게 정말 싫어요.
send|보내다|Can you send me the file?|파일 좀 보내 줄래요?
chief|주된, 우두머리|He's the chief of the team.|그가 팀의 책임자예요.
football|축구, 미식축구|We play football on Sundays.|우리는 일요일마다 축구를 해요.
natural|자연의, 자연스러운|Your English sounds natural.|영어가 자연스럽게 들려요.
property|재산, 부동산|This is private property.|여기는 사유지예요.
style|스타일|I like your style.|스타일이 마음에 들어요.
quality|품질|The quality is great.|품질이 아주 좋아요.
character|등장인물|Who's your favorite character?|가장 좋아하는 등장인물이 누구예요?
lower|낮추다, 더 낮은|Can you lower the price?|가격을 낮춰 주실 수 있나요?
vote|투표하다|Did you vote?|투표했어요?
attention|주목, 관심|Pay attention, please.|집중해 주세요.
dog|개|Wow, a dog!|와, 강아지다!
blood|피|I gave blood yesterday.|어제 헌혈했어요.
complete|완성하다, 완전한|Please complete this form.|이 서식을 작성해 주세요.
economic|경제의|Economic growth is slow.|경제 성장이 느려요.
language|언어|How many languages do you speak?|몇 개 언어를 하세요?
oil|기름|Add a little oil.|기름을 조금 넣으세요.
related|관련된|These two problems are related.|이 두 문제는 관련이 있어요.
stage|무대, 단계|The singer walked onto the stage.|가수가 무대에 올랐어요.
title|직함|What's your job title?|직함이 어떻게 되세요?
amazing|굉장한|The view is amazing.|전망이 굉장해요.
serious|심각한, 진지한|Are you serious?|진심이에요?
January|1월|My birthday is in January.|제 생일은 1월이에요.
met|만났다 (meet의 과거)|I met my friend last night.|어젯밤에 친구를 만났어요.
article|기사|I read an interesting article.|흥미로운 기사를 읽었어요.
attack|공격하다|The dog attacked a cat.|개가 고양이를 공격했어요.
decision|결정|It was a hard decision.|어려운 결정이었어요.
entire|전체의|I read the entire book.|책을 통째로 다 읽었어요.
perhaps|아마|Perhaps we should leave now.|아마 지금 가는 게 좋겠어요.
poor|가난한, 형편없는|The sound quality is poor.|음질이 안 좋아요.
release|공개하다, 풀어 주다|The band released a new album.|그 밴드가 새 앨범을 냈어요.
situation|상황|It's a difficult situation.|어려운 상황이에요.
technology|기술|Technology changes our lives.|기술은 우리 삶을 바꿔요.
website|웹사이트|Check the website for prices.|가격은 웹사이트에서 확인하세요.
add|더하다, 추가하다|Add some salt.|소금을 조금 넣으세요.
enjoy|즐기다|Do you enjoy cooking?|요리하는 거 즐기세요?
door|문|Next to the door?|문 옆이요?
walk|걷다, 산책|I walk to school.|저는 학교에 걸어가요.
lose|잃어버리다, 지다|Don't lose your ticket.|표를 잃어버리지 마세요.
seem|~처럼 보이다|You seem tired.|피곤해 보여요.
code|암호, 코드|What's the door code?|문 비밀번호가 뭐예요?
continue|계속하다|Please continue.|계속하세요.
council|의회, 위원회|The city council said yes.|시 의회가 찬성했어요.
cover|덮다|Cover the pot for ten minutes.|냄비를 10분 동안 덮으세요.
currently|현재|He's currently on leave.|그는 지금 휴가 중이에요.
election|선거|The election is next month.|선거는 다음 달이에요.
financial|재정의, 금융의|We have financial problems.|우리는 재정 문제가 있어요.
foreign|외국의|Can I pay with a foreign card?|외국 카드로 결제할 수 있나요?
legal|합법적인, 법률의|Is it legal to park here?|여기 주차하는 게 합법인가요?
race|경주|She won the race.|그녀가 경주에서 이겼어요.
simple|간단한|The answer is simple.|답은 간단해요.
simply|단순히|I simply forgot.|그냥 잊어버렸어요.
staff|직원들|The hotel staff were kind.|호텔 직원들이 친절했어요.
super|아주, 굉장한|This soup is super hot.|이 국은 엄청 뜨거워요.
union|조합, 연합|He joined the workers' union.|그는 노동조합에 가입했어요.
pick|고르다|Pick a number.|숫자를 하나 고르세요.
sign|서명하다|Do I have to sign here?|여기 서명해야 하나요?
increase|올리다, 늘다|Prices increased again.|물가가 또 올랐어요.
hair|머리카락|Your hair looks nice.|머리 예쁘네요.
choice|선택|It's a good choice.|좋은 선택이에요.
seven|일곱, 7|I'm seven now!|이제 일곱 살이에요!
daughter|딸|My daughter is seven.|제 딸은 일곱 살이에요.
bed|침대|It's under the bed.|침대 아래에 있어요.
hospital|병원|She's a nurse. She works at a hospital.|간호사야. 병원에서 일해.
die|죽다|My plant died.|제 화분이 죽었어요.
daily|매일의|Walking is part of my daily life.|걷기는 제 일상이에요.
loss|손실, 상실|It was a big loss for us.|우리에게 큰 손실이었어요.
modern|현대의|The kitchen looks modern.|부엌이 현대적으로 보여요.
voice|목소리|You have a nice voice.|목소리가 좋으시네요.
writing|글쓰기|My writing is getting better.|제 글쓰기가 나아지고 있어요.
difficult|어려운|The test was difficult.|시험이 어려웠어요.
paper|종이|Can you sign this paper?|이 서류에 서명해 주실래요?
safe|안전한|Is this area safe?|이 지역은 안전한가요?
popular|인기 있는|Which one is the most popular?|어느 게 가장 인기 있나요?
version|버전|This is the latest version.|이게 최신 버전이에요.
career|경력, 직업|She has a successful career.|그녀는 경력이 성공적이에요.
figure|수치, 알아내다|I can't figure it out.|도무지 모르겠어요.
listen|듣다|Listen to me.|제 말 들어 보세요.
forget|잊다|Don't forget your umbrella.|우산 잊지 마세요.
army|군대, 육군|My brother is in the army.|제 남동생은 군대에 있어요.
earth|지구|The earth is getting warmer.|지구가 더워지고 있어요.
huge|거대한|They live in a huge house.|그들은 아주 큰 집에 살아요.
internet|인터넷|The internet is slow today.|오늘 인터넷이 느려요.
okay|괜찮은|Is everything okay?|다 괜찮아요?
sea|바다|I can smell the sea.|바다 냄새가 나요.
success|성공|The show was a big success.|공연은 큰 성공이었어요.
practice|연습, 연습하다|Practice makes perfect.|연습이 완벽을 만들어요.
goal|목표|My goal is to speak English well.|제 목표는 영어를 잘하는 거예요.
table|테이블|Is it on the table?|테이블 위에 있어?
sleep|자다|I didn't sleep well.|잠을 잘 못 잤습니다.
base|기초, 바탕|The story is based on facts.|그 이야기는 사실에 바탕을 두고 있어요.
access|접근, 이용|Do you have internet access?|인터넷을 쓸 수 있나요?
below|~ 아래에|It's ten degrees below zero.|영하 10도예요.
deep|깊은|The river is very deep.|강이 아주 깊어요.
mark|표시, 점수|Put a mark on the map.|지도에 표시하세요.
professional|전문적인|She's a professional singer.|그녀는 전문 가수예요.
truth|진실|I want to know the truth.|진실을 알고 싶어요.
pass|지나가다, 통과하다|I passed the test!|시험에 합격했어요!
missing|없어진, 빠진|My bag is missing.|제 가방이 없어졌어요.
offer|제안, 제안하다|Thank you for the offer.|제안 고마워요.
risk|위험|I don't want to take the risk.|위험을 감수하고 싶지 않아요.
ten|열, 10|I have ten minutes.|10분 있어요.
box|상자|It's in the box.|상자 안에 있어요.
wall|벽|Hang the picture on the wall.|그림을 벽에 거세요.
visit|방문하다|I'm going to visit my parents.|부모님을 찾아뵐 예정입니다.
piece|조각|Can I have a piece of cake?|케이크 한 조각 주시겠어요?
card|카드|I'll pay by card.|카드로 낼게요.
build|짓다|They built a new library.|새 도서관을 지었어요.
district|구역, 지구|It's in the shopping district.|쇼핑 구역에 있어요.
mine|내 것|That bag is mine.|그 가방은 제 거예요.
minister|장관, 목사|The minister gave a speech.|장관이 연설했어요.
note|메모|I left a note on your desk.|책상에 메모를 남겼어요.
recent|최근의|Is this a recent photo?|이거 최근 사진이에요?
straight|곧은, 똑바로|Go straight.|곧장 가세요.
dark|어두운|It's getting dark.|어두워지고 있어요.
percent|퍼센트|It's twenty percent off.|20퍼센트 할인이에요.
ball|공|I want a ball.|공이 갖고 싶어요.
February|2월|February is the shortest month.|2월은 가장 짧은 달이에요.
speak|말하다|Does he speak English?|영어를 하나요?
river|강|Walk along the river.|강을 따라 걸으세요.
write|쓰다|Write your name here.|여기에 이름을 쓰세요.
officer|경찰관, 장교|Ask that police officer.|저 경찰관에게 물어보세요.
response|반응, 응답|I'm waiting for a response.|답을 기다리고 있어요.
rock|바위, 록 음악|We sat on a big rock.|우리는 큰 바위에 앉았어요.
specific|구체적인|Can you be more specific?|더 구체적으로 말해 줄래요?
standard|표준, 기준|This is the standard size.|이게 표준 크기예요.
married|결혼한|Are you married?|결혼하셨어요?
tonight|오늘 밤|Let's see a movie tonight.|오늘 밤에 영화 봐요.
included|포함된|Breakfast is included.|조식이 포함되어 있습니다.
pain|통증|When did the pain start?|언제부터 아프셨어요?
growth|성장|Sleep is important for growth.|성장에는 잠이 중요해요.
culture|문화|I love Korean culture.|저는 한국 문화를 좋아해요.
respect|존중, 존경|I respect your opinion.|당신의 의견을 존중해요.
student|학생|I'm a student.|저는 학생입니다.
funny|재미있는|She's very funny.|그녀는 아주 재미있어요.
tomorrow|내일|Can you wait until tomorrow?|내일까지 기다려 주실 수 있나요?
cold|추운, 감기|It's cold outside.|밖이 추워요.
create|만들다|Create a strong password.|안전한 비밀번호를 만드세요.
album|앨범|Her new album is out.|그녀의 새 앨범이 나왔어요.
century|세기, 100년|It was built in the 18th century.|18세기에 지어졌어요.
effect|효과, 영향|The medicine has no effect.|약이 효과가 없어요.
except|~을 제외하고|We're open every day except Monday.|월요일만 빼고 매일 열어요.
eye|눈|Close your eyes.|눈을 감으세요.
network|네트워크, 망|I can't find your network.|네트워크를 찾을 수 없어요.
peace|평화|I just want some peace.|그냥 좀 평화롭게 있고 싶어요.
recently|최근에|I recently changed jobs.|최근에 직장을 옮겼어요.
track|길, 추적하다|Can I track my package?|소포를 추적할 수 있나요?
weight|무게, 체중|I lost some weight.|살이 좀 빠졌어요.
sales|영업, 판매|I work in the sales department.|저는 영업부에서 일합니다.
charge|충전하다, 청구하다|I need to charge my phone.|휴대폰을 충전해야 해요.
store|가게, 보관하다|The store closes at nine.|그 가게는 9시에 닫아요.
moving|감동적인|It was a moving speech.|감동적인 연설이었어요.
limited|제한된|Seats are limited.|좌석이 한정돼 있어요.
eight|여덟, 8|Take one pill every eight hours.|여덟 시간마다 한 알씩 드세요.
Chinese|중국어|He speaks Chinese well.|그는 중국어를 잘해요.
brown|갈색의|She has brown eyes.|그녀는 눈이 갈색이에요.
allow|허락하다|Are pets allowed here?|여기 반려동물이 되나요?
addition|추가|She's a great addition to the team.|그녀는 팀에 큰 보탬이에요.
ahead|앞에, 미리|Go straight ahead.|앞으로 곧장 가세요.
association|협회|I'm a member of the association.|저는 그 협회 회원이에요.
beat|이기다, 두드리다|We beat them three to one.|우리가 3 대 1로 이겼어요.
capital|수도, 자본|Seoul is the capital of Korea.|서울은 한국의 수도예요.
committee|위원회|The committee meets on Mondays.|위원회는 월요일마다 모여요.
gas|기체, 휘발유|We need to get gas.|기름을 넣어야 해요.
island|섬|We took a boat to the island.|배를 타고 섬에 갔어요.
normal|보통의, 정상의|It's normal to feel nervous.|긴장하는 건 당연해요.
population|인구|The population is growing.|인구가 늘고 있어요.
potential|잠재적인, 가능성|She has great potential.|그녀는 가능성이 커요.
pressure|압력, 압박|I work well under pressure.|저는 압박 속에서도 일을 잘해요.
radio|라디오|I listen to the radio in the car.|차에서 라디오를 들어요.
treatment|치료, 대우|The treatment worked well.|치료 효과가 좋았어요.
western|서쪽의, 서양의|He prefers western food.|그는 서양 음식을 더 좋아해요.
station|역|How about meeting at the station?|역에서 만나는 건 어때요?
text|문자를 보내다, 문자|Text me later.|나중에 문자 줘요.
difference|차이|What's the difference?|차이가 뭐예요?
double|두 배의, 두 배가 되다|I'd like a double room.|2인실로 주세요.
expect|예상하다|When can we expect an update?|언제 업데이트를 받을 수 있을까요?
conference|회의, 학회|I'm here for a conference.|회의 때문에 왔어요.
hi|안녕|Hi! I'm Mia.|안녕! 나는 미아야.
husband|남편|Is this your sister's husband?|이분이 여동생 남편이에요?
beginning|시작, 처음|I missed the beginning.|앞부분을 놓쳤어요.
campaign|캠페인, 운동|They started a new campaign.|그들은 새 캠페인을 시작했어요.
certainly|확실히, 물론|Certainly, sir.|물론이죠, 손님.
completely|완전히|I completely agree.|전적으로 동의해요.
content|내용|I like the content of the book.|책 내용이 마음에 들어요.
credit|신용, 공로|She deserves the credit.|그 공은 그녀의 것이에요.
despite|~에도 불구하고|We went out despite the rain.|비가 오는데도 우리는 나갔어요.
female|여성의|The female singer was amazing.|여자 가수가 굉장했어요.
individual|개인의, 개인|Each individual is different.|사람은 저마다 달라요.
nearly|거의|It's nearly midnight.|거의 자정이에요.
particular|특정한|Are you looking for anything in particular?|특별히 찾으시는 게 있나요?
previous|이전의|Go back to the previous page.|이전 쪽으로 돌아가세요.
quickly|빨리|Come here quickly!|빨리 이리 와요!
region|지역|This region is famous for wine.|이 지역은 포도주로 유명해요.
section|구역, 부분|Where's the fruit section?|과일 코너가 어디예요?
sort|종류, 분류하다|What sort of job is it?|어떤 종류의 일이에요?
interesting|흥미로운|This book is interesting.|이 책은 재미있어요.
ice|얼음|Can I get some ice, please?|얼음 좀 주시겠어요?
cross|건너다|Don't cross the street.|길을 건너지 마세요.
join|함께하다, 가입하다|Can I join you?|같이해도 돼요?
travel|여행하다|I'd like to travel more.|여행을 더 하고 싶어요.
speed|속도|Slow down! Watch your speed.|천천히 가요! 속도 조심해요.
message|메시지|Can I leave a message?|메시지를 남겨도 될까요?
focus|집중하다|I can't focus.|집중이 안 돼요.
kid|아이|I have two kids.|아이가 둘 있어요.
contact|연락하다|How can I contact you?|어떻게 연락드리면 될까요?
fair|공정한|That's not fair.|그건 불공평해요.
positive|긍정적인|Try to stay positive.|긍정적으로 생각해 봐요.
sale|판매, 할인|Is this on sale?|이거 할인하나요?
tour|관광, 견학|We took a city tour.|우리는 시내 관광을 했어요.
welcome|환영합니다|Welcome to the city museum.|시립 박물관에 오신 것을 환영합니다.
link|링크|I'll send you the link.|링크를 보내 드릴게요.
drop|떨어뜨리다, 떨어지다|I dropped my phone.|휴대폰을 떨어뜨렸어요.
consider|고려하다|I'll consider it.|고려해 볼게요.
throughout|~ 내내|It rained throughout the night.|밤새 비가 왔어요.
minute|분|Wait a minute, please.|잠깐만 기다려 주세요.
sell|팔다|Do you sell stamps?|우표 파나요?
absolutely|전적으로, 물론|You're absolutely right.|전적으로 옳아요.
additional|추가의|Is there an additional charge?|추가 요금이 있나요?
beyond|~을 넘어|The village is beyond the hill.|마을은 언덕 너머에 있어요.
immediately|즉시|Call me immediately.|즉시 전화해 주세요.
nature|자연, 본성|I love being in nature.|자연 속에 있는 게 좋아요.
quick|빠른|Can I ask a quick question?|짧은 질문 하나 해도 돼요?
extra|추가의|Is there an extra charge?|추가 요금이 있나요?
significant|상당한|There's a significant difference.|상당한 차이가 있어요.
Canada|캐나다|She lives in Canada.|그녀는 캐나다에 살아요.
favorite|가장 좋아하는|What's your favorite color?|제일 좋아하는 색이 뭐니?
clean|깨끗한|The room is clean.|방이 깨끗해요.
spend|쓰다, 보내다|I spent too much money.|돈을 너무 많이 썼어요.
computer|컴퓨터|My computer won't turn on.|컴퓨터가 안 켜져요.
construction|공사, 건설|The road is under construction.|도로가 공사 중이에요.
episode|한 회, 에피소드|I watched the last episode.|마지막 회를 봤어요.
income|소득|My income went up this year.|올해 소득이 올랐어요.
justice|정의|Everyone wants justice.|모두가 정의를 원해요.
movement|움직임|I felt a small movement.|작은 움직임을 느꼈어요.
safety|안전|Safety is our first concern.|안전이 가장 중요합니다.
photo|사진|Where was this photo taken?|이 사진은 어디서 찍었어요?
manager|매니저|I've been a manager since May.|5월부터 관리자로 일하고 있습니다.
agree|동의하다|I agree with you.|당신 말에 동의해요.
scene|장면|I love the last scene.|마지막 장면이 정말 좋아요.
sun|해|The sun made the room warm.|햇볕에 방이 따뜻해졌어요.
statement|진술, 주장|Do you agree with the statement?|그 주장에 동의하세요?
heavy|무거운|It's too heavy to carry.|들고 가기에는 너무 무겁습니다.
Friday|금요일|The class is on Friday.|수업은 금요일이에요.
train|기차|I want that train.|저 기차 갖고 싶어요.
ability|능력|He has the ability to lead.|그는 이끄는 능력이 있어요.
collection|수집품, 모음|She has a big shoe collection.|그녀는 신발을 많이 모았어요.
definitely|분명히, 꼭|I'll definitely come.|꼭 갈게요.
gun|총|The police officer has a gun.|그 경찰관은 총을 가지고 있어요.
knowledge|지식|Her knowledge of wine is amazing.|그녀의 포도주 지식은 놀라워요.
particularly|특히|I'm not particularly hungry.|특별히 배고프진 않아요.
search|찾다, 검색하다|Search for it online.|인터넷에서 검색해 보세요.
subject|과목, 주제|Let's change the subject.|화제를 바꿉시다.
wow|와|Wow, that's beautiful!|와, 정말 아름다워요!
coach|코치|Our coach is strict.|우리 코치는 엄격해요.
wide|넓은|The road is very wide.|길이 아주 넓어요.
sister|자매|My sister doesn't like cats.|제 여동생은 고양이를 좋아하지 않습니다.
hotel|호텔|Is there a hotel near here?|이 근처에 호텔이 있나요?
letter|편지|To my surprise, he had kept my letter.|놀랍게도 그는 제 편지를 간직하고 있었어요.
author|작가|Who's the author of this book?|이 책 작가가 누구예요?
claim|주장하다|He claims he saw it.|그는 그것을 봤다고 주장해요.
fear|두려움|I have a fear of heights.|저는 높은 곳이 무서워요.
global|세계적인|It's a global company.|그곳은 세계적인 회사예요.
interested|관심 있는|I'm interested in history.|저는 역사에 관심이 있어요.
judge|판단하다, 판사|Don't judge me too quickly.|저를 너무 빨리 판단하지 마세요.
lady|숙녀, 여성|The old lady smiled at me.|나이 든 여성이 저에게 미소 지었어요.
leader|지도자, 리더|He's a natural leader.|그는 타고난 리더예요.
nobody|아무도 ~ 않다|Nobody told me.|아무도 말해 주지 않았어요.
plus|더하기, 게다가|Two plus three is five.|2 더하기 3은 5예요.
regular|규칙적인, 보통의|Regular size, please.|보통 크기로 주세요.
secretary|비서|Leave a message with my secretary.|비서에게 메시지를 남겨 주세요.
product|제품|This product sells well.|이 제품은 잘 팔려요.
fit|(크기가) 맞다|How does the jacket fit?|재킷은 잘 맞으세요?
unit|단위, (아파트) 호|I live in unit 804.|저는 804호에 살아요.
material|재료, 소재|What material is this?|이건 무슨 소재예요?
dad|아빠|Where is Dad?|아빠 어디 있어요?
opportunity|기회|It's a great opportunity.|아주 좋은 기회예요.
generally|일반적으로|Generally, banks close at four.|일반적으로 은행은 4시에 닫아요.
floor|바닥, 층|The floor is wet.|바닥이 젖었어요.
hurt|아프다, 다치다|My head hurts.|머리가 아파요.
anymore|더 이상|I don't live there anymore.|더 이상 거기 살지 않아요.
bar|술집, 막대|Let's meet at the hotel bar.|호텔 바에서 만나요.
battle|전투, 싸움|It was a long battle.|긴 싸움이었어요.
brain|뇌|Sleep is good for your brain.|잠은 뇌에 좋아요.
degree|도, 학위|It's thirty degrees outside.|밖은 30도예요.
insurance|보험|Do you have travel insurance?|여행자 보험이 있나요?
opinion|의견|What's your opinion?|의견이 어떠세요?
physical|신체의|I need more physical activity.|저는 신체 활동이 더 필요해요.
pro|전문가, 프로|He plays like a pro.|그는 프로처럼 해요.
seriously|진지하게, 심각하게|Are you seriously leaving?|진심으로 떠나는 거예요?
stupid|어리석은|It was a stupid mistake.|어리석은 실수였어요.
successful|성공한|She's a successful writer.|그녀는 성공한 작가예요.
opening|개장, 빈자리|Is there an opening tomorrow?|내일 빈자리 있나요?
rule|규칙|Those are the rules.|그게 규칙이에요.
reach|연락이 닿다|You can reach me by email.|이메일로 연락하시면 돼요.
contract|계약서|Read the contract first.|계약서를 먼저 읽으세요.
annual|해마다의|It's our annual meeting.|연례 회의예요.
image|이미지, 사진|This image is too small.|이 이미지는 너무 작아요.
majority|다수|The majority said yes.|다수가 찬성했어요.
dance|춤추다|Let's dance!|춤춰요!
weekend|주말|Morning! How was your weekend?|좋은 아침! 주말 어땠어요?
active|활동적인|My grandmother is very active.|할머니는 아주 활동적이세요.
administration|관리, 행정|She works in administration.|그녀는 행정 일을 해요.
civil|시민의, 예의 바른|He works as a civil engineer.|그는 토목 기사예요.
defense|방어, 수비|Our team has a strong defense.|우리 팀은 수비가 강해요.
independent|독립적인|She's a very independent person.|그녀는 아주 독립적이에요.
master|통달하다, 주인|It takes years to master English.|영어를 통달하려면 몇 년이 걸려요.
none|아무것도 ~ 않다|None of them called me.|아무도 제게 전화하지 않았어요.
stock|재고, 주식|This item is out of stock.|이 상품은 재고가 없어요.
wonder|궁금해하다|I wonder where he is.|그가 어디 있는지 궁금해요.
worst|최악의|It was the worst day ever.|최악의 날이었어요.
direction|방향|You're going in the wrong direction.|방향이 틀렸어요.
ship|배, 발송하다|When will you ship it?|언제 발송하세요?
approach|접근법, 다가가다|Let's try a different approach.|다른 방법을 써 봅시다.
Sunday|일요일|The sale ends on Sunday.|할인은 일요일에 끝납니다.
wear|입고 있다|You must wear gloves.|장갑을 껴야 합니다.
beach|바닷가|I went to the beach with my family.|가족이랑 바닷가에 갔어요.
spring|봄|Spring is my favorite season.|봄은 제가 가장 좋아하는 계절이에요.
fan|팬, 선풍기|I'm a big fan of yours.|저는 당신의 열렬한 팬이에요.
awesome|굉장한|That's awesome!|굉장하네요!
clearly|분명히|Please speak clearly.|또렷하게 말해 주세요.
commercial|상업의, 광고|I saw it in a commercial.|광고에서 봤어요.
effort|노력|Thank you for your effort.|애써 주셔서 감사합니다.
imagine|상상하다|I can't imagine life without coffee.|커피 없는 삶은 상상이 안 돼요.
lack|부족|I'm tired from lack of sleep.|잠이 부족해서 피곤해요.
latest|최신의|Is this the latest model?|이게 최신 모델인가요?
multiple|여러 개의|I have multiple jobs.|저는 일을 여러 개 해요.
operation|수술, 작동|My father had an operation.|아버지가 수술을 받으셨어요.
organization|조직, 단체|It's an international organization.|그곳은 국제단체예요.
secret|비밀|Can you keep a secret?|비밀 지킬 수 있어요?
senior|연장자의, 상급의|Is there a senior discount?|경로 할인이 있나요?
cash|현금|I'll pay in cash.|현금으로 낼게요.
band|밴드|He plays in a band.|그는 밴드에서 연주해요.
impact|영향|It had a big impact on me.|저에게 큰 영향을 줬어요.
protect|보호하다|Sunglasses protect your eyes.|선글라스는 눈을 보호해요.
color|색|What color is it?|무슨 색이야?
sweet|단|No, I don't. I like sweet food.|아니요. 단 음식을 좋아해요.
yesterday|어제|It was sunny yesterday.|어제는 화창했어요.
bought|샀다 (buy의 과거)|I bought a new bag.|새 가방을 샀어요.
finish|끝내다|We need to finish this.|이걸 끝내야 해요.
analysis|분석|The analysis took a week.|분석에 일주일이 걸렸어요.
anyway|어쨌든|Thanks anyway.|어쨌든 고마워요.
choose|고르다|Choose one of these.|이 중에서 하나 고르세요.
commission|위원회, 수수료|He gets a commission on each sale.|그는 팔 때마다 수수료를 받아요.
competition|경쟁, 대회|She won the singing competition.|그녀는 노래 대회에서 우승했어요.
direct|직접적인|Is there a direct flight?|직항편이 있나요?
dream|꿈|My dream is to open a cafe.|제 꿈은 카페를 여는 거예요.
easily|쉽게|I get tired easily.|저는 쉽게 피곤해져요.
grand|웅장한|The hotel has a grand entrance.|그 호텔은 입구가 웅장해요.
literally|말 그대로|I literally ran all the way.|말 그대로 내내 뛰어왔어요.
luck|행운|Good luck on your test!|시험 잘 봐요!
marriage|결혼|They have a happy marriage.|그들은 행복한 결혼 생활을 해요.
necessary|필요한|Is it necessary to book?|예약이 필요한가요?
rich|부유한|If I were rich, I'd travel.|부자라면 여행할 텐데.
skin|피부|My skin is dry in winter.|겨울에는 피부가 건조해요.
thus|그러므로|He was ill and thus stayed home.|그는 아파서 집에 있었어요.
touch|만지다|Please don't touch.|만지지 마세요.
address|주소|I'd like to change my address.|주소를 바꾸고 싶습니다.
doctor|의사|She's a doctor.|그녀는 의사입니다.
drink|마시다|Is it OK to drink coffee?|커피를 마셔도 되나요?
fish|생선|Is it a fish?|물고기예요?
sit|앉다|Come in! Please sit down.|들어오세요! 앉으세요.
trip|여행|Have a good trip!|여행 잘 다녀와요!
grow|자라다|My son is growing fast.|제 아들은 빨리 크고 있어요.
congress|의회, 대회|Congress will vote tomorrow.|의회가 내일 투표해요.
damage|손상, 피해|The storm caused a lot of damage.|폭풍이 큰 피해를 냈어요.
directly|직접|Contact them directly.|그쪽에 직접 연락하세요.
disease|질병|It's a rare disease.|그건 드문 병이에요.
doubt|의심하다|I doubt he'll come.|그가 올 것 같지 않아요.
glad|기쁜|I'm glad you're here.|당신이 와서 기뻐요.
greater|더 큰|The risk is greater now.|지금은 위험이 더 커요.
notice|알아차리다, 공지|Did you notice my haircut?|저 머리 자른 거 알아챘어요?
planning|계획 세우기|Good planning saves time.|계획을 잘 세우면 시간이 절약돼요.
professor|교수|The professor is in his office.|교수님은 연구실에 계세요.
machine|기계|The machine is broken.|기계가 고장 났어요.
closed|닫힌|The pool is closed today.|수영장은 오늘 닫습니다.
overall|전체적으로|Overall, it was a good day.|전체적으로 좋은 하루였어요.
winter|겨울|Does it snow in winter?|겨울에는 눈이 와요?
basic|기본적인|I know some basic Spanish.|기초 스페인어를 조금 알아요.
captain|선장, 주장|Who's the team captain?|팀 주장이 누구예요?
carry|나르다|Can you carry this for me?|이것 좀 들어 줄래요?
crime|범죄|The crime rate is low here.|여기는 범죄율이 낮아요.
explain|설명하다|Let me explain.|제가 설명할게요.
fully|완전히|The hotel is fully booked.|호텔 예약이 꽉 찼어요.
highly|매우|I highly recommend it.|강력히 추천해요.
male|남성의|The male lion has long hair.|수사자는 털이 길어요.
plant|식물, 공장|Water the plants, please.|식물에 물을 주세요.
reality|현실|My dream became a reality.|꿈이 현실이 됐어요.
spot|장소, 얼룩|This is my favorite spot.|제가 가장 좋아하는 자리예요.
worse|더 나쁜|My cold is getting worse.|감기가 점점 심해져요.
effective|효과적인|The medicine is very effective.|그 약은 아주 효과가 좋아요.
teacher|선생님|Are you a teacher?|선생님이세요?
award|상|She won an award for acting.|그녀는 연기상을 받았어요.
comment|의견, 댓글|Leave a comment below.|아래에 댓글을 남겨 주세요.
equipment|장비|We need new equipment.|새 장비가 필요해요.
holy|신성한|This is a holy place.|여기는 신성한 곳이에요.
nation|국가|The whole nation was watching.|온 국민이 보고 있었어요.
otherwise|그렇지 않으면|Hurry, otherwise we'll be late.|서둘러요, 안 그러면 늦어요.
primary|주된, 초등의|My son is in primary school.|아들은 초등학생이에요.
purpose|목적|What's the purpose of your visit?|방문 목적이 무엇인가요?
shop|가게|The shop closes at nine.|그 가게는 9시에 닫아요.
theory|이론|It's only a theory.|그건 이론일 뿐이에요.
block|블록, 막다|It's two blocks away.|두 블록 떨어져 있어요.
broken|고장 난, 부러진|My phone is broken.|휴대폰이 고장 났어요.
challenge|어려움, 도전|I like a challenge.|저는 도전을 좋아해요.
advice|조언|Can you give me some advice?|조언 좀 해 주실래요?
responsible|책임이 있는|I'm responsible for it.|제가 그 일을 책임지고 있어요.
agreement|합의|We reached an agreement.|우리는 합의했어요.
sick|아픈|I'm sick today.|오늘 아파요.
eventually|결국|Eventually, our sales went up by twenty percent.|결국 매출이 20퍼센트 올랐습니다.
Saturday|토요일|Are you free this Saturday?|이번 토요일에 시간 있어?
weather|날씨|The weather is nice today.|오늘 날씨가 좋아요.
catch|잡다|Did you catch the train?|기차를 탔어요?
agency|대행사, 기관|I booked it through a travel agency.|여행사를 통해 예약했어요.
cell|세포, 휴대전화|What's your cell number?|휴대전화 번호가 뭐예요?
coast|해안|We drove along the coast.|해안을 따라 운전했어요.
economy|경제|The economy is getting better.|경제가 나아지고 있어요.
executive|임원|She's a senior executive.|그녀는 고위 임원이에요.
foot|발|I hurt my foot.|발을 다쳤어요.
hall|복도, 홀|The bathroom is down the hall.|화장실은 복도 끝에 있어요.
mass|덩어리, 대량의|They mass produce these cups.|이 컵은 대량으로 생산해요.
meaning|의미|I looked up the meaning.|뜻을 찾아봤어요.
mission|임무|Our mission is to help people.|우리 임무는 사람들을 돕는 거예요.
pop|대중음악, 터지다|I like Korean pop music.|저는 케이팝을 좋아해요.
status|상태, 지위|Check your order status online.|주문 상태를 인터넷에서 확인하세요.
therefore|그러므로|It's closed, therefore we can't enter.|닫혀 있으니 들어갈 수 없어요.
truly|진심으로|I'm truly sorry.|진심으로 미안해요.
nine|아홉|The store opens at nine.|가게는 9시에 열어요.
politics|정치|I don't talk about politics.|저는 정치 이야기를 안 해요.
camera|카메라|I've been using this camera for a year.|이 카메라를 1년째 쓰고 있어요.
avoid|피하다|I avoid fast food.|저는 패스트푸드를 피해요.
trial|시험, 시도|Is there a free trial?|무료 체험이 있나요?
environment|환경|We must protect the environment.|환경을 보호해야 해요.
evening|저녁|Yes, at seven in the evening.|네, 저녁 7시예요.
coffee|커피|Do you like coffee?|커피 좋아해요?
library|도서관|Is there a library near here?|이 근처에 도서관이 있나요?
activity|활동|What activities do you enjoy?|어떤 활동을 즐기세요?
application|신청서, 지원|I sent my job application.|입사 지원서를 보냈어요.
complex|복잡한|It's a complex problem.|그건 복잡한 문제예요.
division|부서, 나눗셈|She works in the sales division.|그녀는 영업부에서 일해요.
freedom|자유|I enjoy my freedom.|저는 자유를 즐겨요.
heat|열, 더위|I can't stand the heat.|더위를 못 참겠어요.
interview|면접|I have a job interview today.|오늘 면접이 있어요.
queen|여왕|The queen waved to us.|여왕이 우리에게 손을 흔들었어요.
flight|비행, 항공편|My flight is at nine.|제 비행기는 9시예요.
condition|상태, 조건|The car is in good condition.|차 상태가 좋아요.
app|앱|What's your favorite app?|가장 좋아하는 앱이 뭐예요?
located|위치한|The hotel is located downtown.|호텔은 시내에 위치해 있어요.
location|장소, 위치|The location is perfect.|위치가 완벽해요.
glass|유리잔, 유리|A glass of water, please.|물 한 잔 주세요.
receive|받다|Did you receive my email?|제 이메일 받으셨어요?
accept|받아들이다|Do you accept credit cards?|신용카드 받으시나요?
actual|실제의|The actual cost was higher.|실제 비용은 더 들었어요.
appear|나타나다|A rainbow appeared in the sky.|하늘에 무지개가 나타났어요.
attempt|시도|It was my first attempt.|제 첫 시도였어요.
channel|채널|Change the channel, please.|채널을 바꿔 주세요.
distance|거리|It's within walking distance.|걸어갈 수 있는 거리예요.
fat|지방, 뚱뚱한|This milk has no fat.|이 우유는 지방이 없어요.
mobile|이동하는, 휴대전화의|Give me your mobile number.|휴대전화 번호를 주세요.
northern|북쪽의|It's cold in the northern part.|북쪽 지역은 추워요.
powerful|강력한|This car has a powerful engine.|이 차는 엔진이 강력해요.
prior|이전의|No prior experience is needed.|이전 경험은 필요 없습니다.
protection|보호|Wear a hat for sun protection.|햇빛을 막게 모자를 쓰세요.
religious|종교적인|My parents are very religious.|부모님은 신앙심이 깊으세요.
ride|타다|Can you ride a bike?|자전거 탈 줄 알아요?
royal|왕실의|The royal family lives there.|왕실 가족이 거기 살아요.
serve|제공하다, 시중들다|Breakfast is served at seven.|아침은 7시에 나와요.
slow|느린|My computer is so slow.|컴퓨터가 너무 느려요.
species|(생물의) 종|There are many species of birds.|새의 종류는 많아요.
speech|연설, 말|He gave a short speech.|그는 짧은 연설을 했어요.
tree|나무|We sat under a tree.|우리는 나무 아래 앉았어요.
wonderful|아주 멋진|We had a wonderful time.|정말 멋진 시간을 보냈어요.
screen|화면|I'll check the screen.|제가 화면을 확인할게요.
exchange|교환|I'd like to exchange this.|이걸 교환하고 싶습니다.
traffic|교통량 (셀 수 없음)|The traffic is terrible.|차가 너무 막혀요.
bottom|바닥, 아래|Sign at the bottom of the page.|아래쪽에 서명하세요.
demand|수요, 요구하다|Demand for masks is high.|마스크 수요가 많아요.
engine|엔진|The engine makes a strange noise.|엔진에서 이상한 소리가 나요.
famous|유명한|This place is famous for noodles.|여기는 국수로 유명해요.
investment|투자|It's a safe investment.|그건 안전한 투자예요.
lie|거짓말, 눕다|Don't lie to me.|나한테 거짓말하지 마.
partner|동료, 짝|Practice with your partner.|짝과 함께 연습하세요.
southern|남쪽의|We traveled around southern Italy.|이탈리아 남부를 여행했어요.
structure|구조|The structure of the building is strong.|건물 구조가 튼튼해요.
traditional|전통적인|Hanbok is traditional Korean clothing.|한복은 한국 전통 옷이에요.
twice|두 번|I go to the gym twice a week.|일주일에 두 번 헬스장에 가요.
wind|바람|The wind is strong today.|오늘 바람이 세요.
square|광장|We met in the town square.|우리는 마을 광장에서 만났어요.
airport|공항|How far is the airport?|공항이 얼마나 멀어요?
worry|걱정하다|Don't worry. What's your name?|걱정하지 마. 이름이 뭐니?
solution|해결책|We found a solution.|해결책을 찾았어요.
sad|슬픈|Are you sad?|슬퍼?
begin|시작하다|Let's begin.|시작합시다.
bus|버스|He drives a bus.|그는 버스를 운전해요.
smart|똑똑한|Your son is very smart.|아드님이 아주 똑똑하네요.
count|세다|Count to ten.|열까지 세어 보세요.
cent|센트|It's fifty cents.|50센트예요.
critical|매우 중요한, 비판적인|This is a critical step.|이건 아주 중요한 단계예요.
digital|디지털의|I bought a digital camera.|디지털카메라를 샀어요.
fresh|신선한|The fish is very fresh.|생선이 아주 신선해요.
mental|정신의|Mental health is important.|정신 건강은 중요해요.
mouth|입|Open your mouth, please.|입을 벌리세요.
owner|주인|Who's the owner of this car?|이 차 주인이 누구예요?
previously|이전에|I previously worked in sales.|저는 전에 영업을 했어요.
scale|규모, 저울|Step on the scale, please.|저울에 올라가세요.
separate|분리된, 나누다|Can we get separate checks?|계산서를 따로 받을 수 있나요?
throw|던지다|Throw me the ball.|공을 던져 줘.
totally|완전히|I totally forgot.|완전히 잊어버렸어요.
wedding|결혼식|The wedding is in June.|결혼식은 6월이에요.
fourth|네 번째의|This is my fourth visit.|네 번째 방문이에요.
score|점수|What's the score?|점수가 어떻게 돼요?
lake|호수|We had a barbecue by the lake.|우리는 호숫가에서 바비큐를 했어요.
brand|상표|What brand is this?|이건 어느 브랜드예요?
mostly|주로, 대부분|I mostly eat at home.|저는 주로 집에서 먹어요.
double-check|다시 확인하다|Let me double-check that.|다시 한번 확인할게요.
remain|남다, 그대로이다|Please remain seated.|자리에 앉아 계세요.
surface|표면|Clean the surface first.|먼저 표면을 닦으세요.
realize|깨닫다|I didn't realize the time.|시간이 그렇게 된 줄 몰랐어요.
feature|특징, 기능|This phone has a new feature.|이 전화기에는 새 기능이 있어요.
acting|연기|Her acting was excellent.|그녀의 연기는 훌륭했어요.
click|누르다, 클릭하다|Click this button to start.|시작하려면 이 단추를 누르세요.
estate|부동산, 토지|He works in real estate.|그는 부동산 일을 해요.
faith|믿음|I have faith in you.|저는 당신을 믿어요.
fashion|패션, 유행|She knows a lot about fashion.|그녀는 패션을 잘 알아요.
fund|기금|We need to raise funds.|기금을 모아야 해요.
hearing|청력|My grandfather's hearing is bad.|할아버지는 귀가 어두우세요.
hill|언덕|We climbed the hill.|우리는 언덕을 올랐어요.
profile|프로필, 소개|I updated my profile picture.|프로필 사진을 바꿨어요.
pull|당기다|Pull the door to open it.|문을 당겨서 여세요.
push|밀다|Don't push me.|밀지 마세요.
understanding|이해|Thank you for your understanding.|이해해 주셔서 감사합니다.
village|마을|She grew up in a small village.|그녀는 작은 마을에서 자랐어요.
rose|장미|He gave her a red rose.|그는 그녀에게 빨간 장미를 줬어요.
seat|자리|Sorry, is this seat taken?|실례지만 이 자리 있나요?
larger|더 큰|I'd prefer a larger size.|더 큰 치수가 좋겠어요.
target|목표|We hit our target.|목표를 달성했어요.
metal|금속|Koreans use metal chopsticks.|한국인은 금속 젓가락을 써요.
budget|예산|What's your budget?|예산은 얼마인가요?
benefit|이점, 혜택|What are the benefits?|어떤 혜택이 있나요?
generation|세대|Each generation is different.|세대마다 달라요.
draw|그리다|Can you draw a cat?|고양이 그릴 수 있어요?
ring|반지|This ring is beautiful.|이 반지 예뻐요.
agent|대리인, 직원|Ask the ticket agent.|매표 직원에게 물어보세요.
apply|지원하다, 바르다|I applied for the job.|그 일자리에 지원했어요.
authority|권한|I don't have the authority.|저는 권한이 없어요.
basis|기초, 기준|We meet on a weekly basis.|우리는 매주 만나요.
enter|들어가다, 입력하다|Enter your password.|비밀번호를 입력하세요.
foundation|기초, 재단|Trust is the foundation of friendship.|신뢰는 우정의 기초예요.
gain|얻다|I gained a lot of experience.|많은 경험을 얻었어요.
prime|주된, 최고의|The house is in a prime location.|그 집은 위치가 최고예요.
soul|영혼|Music is good for the soul.|음악은 영혼에 좋아요.
spread|펴다, 퍼지다|The news spread quickly.|소식이 빠르게 퍼졌어요.
supply|공급, 공급하다|The supply of water stopped.|물 공급이 끊겼어요.
weird|이상한|I had a weird dream.|이상한 꿈을 꿨어요.
waste|낭비하다, 쓰레기|Don't waste your time.|시간 낭비하지 마세요.
silver|은|Is it made of real silver?|진짜 은으로 만든 거예요?
rise|오르다|Prices are rising.|물가가 오르고 있어요.
animal|동물|What animal do you see?|무슨 동물이 보이니?
memory|추억|I have good memories of school.|학교에 대한 좋은 추억이 있어요.
artist|예술가, 화가|My brother is an artist.|제 형은 예술가예요.
window|창문|Can I open the window?|창문 열어도 돼요?
Monday|월요일|My birthday is on Monday.|제 생일은 월요일입니다.
adult|어른|Two adults and one child, please.|어른 둘, 아이 하나요.
apparently|듣자 하니|Apparently, he quit his job.|듣자 하니 그가 회사를 그만뒀대요.
chairman|의장, 회장|The chairman opened the meeting.|의장이 회의를 열었어요.
edition|(출판물의) 판|This is the second edition.|이건 제2판이에요.
engineering|공학|I studied engineering.|저는 공학을 공부했어요.
grade|등급, 성적|She gets good grades.|그녀는 성적이 좋아요.
healthy|건강한|I try to eat healthy food.|건강한 음식을 먹으려고 해요.
institute|연구소, 협회|He works at a language institute.|그는 어학원에서 일해요.
method|방법|This method works well.|이 방법은 효과가 좋아요.
obviously|분명히|He was obviously angry.|그는 분명히 화가 나 있었어요.
prison|감옥|He spent a year in prison.|그는 1년을 감옥에서 보냈어요.
somebody|누군가|Somebody took my umbrella.|누가 제 우산을 가져갔어요.
stone|돌|The path is made of stone.|그 길은 돌로 되어 있어요.
wild|야생의|We saw wild animals.|야생 동물을 봤어요.
winner|승자|The winner gets a free trip.|우승자는 무료 여행을 받아요.
strength|강점|What is your biggest strength?|가장 큰 강점은 무엇인가요?
option|선택지|What are my options?|어떤 선택지가 있나요?
bag|가방|This is my bag.|이건 내 가방이야.
bet|내기하다, 장담하다|I bet he's late again.|장담하는데 그는 또 늦을 거예요.
camp|야영지, 야영하다|We camped by the lake.|호숫가에서 야영했어요.
cast|출연진, 던지다|The movie has a great cast.|그 영화는 출연진이 좋아요.
correct|맞는, 고치다|Is this answer correct?|이 답이 맞나요?
dangerous|위험한|It's dangerous to swim here.|여기서 수영하면 위험해요.
extremely|극도로|It's extremely hot today.|오늘은 극도로 더워요.
firm|단단한, 회사|I need a firm pillow.|단단한 베개가 필요해요.
handle|다루다, 손잡이|I can handle it.|제가 처리할 수 있어요.
indeed|정말로|Thank you very much indeed.|정말 대단히 감사합니다.
negative|부정적인|Don't be so negative.|너무 부정적으로 굴지 마세요.
spirit|정신|I like your spirit.|당신의 정신이 마음에 들어요.
television|텔레비전|We don't have a television.|우리 집에는 텔레비전이 없어요.
till|~까지|I worked till midnight.|자정까지 일했어요.
trouble|문제, 곤란|I'm in trouble.|곤란한 일이 생겼어요.
improve|나아지다, 향상시키다|I want to improve my English.|영어 실력을 늘리고 싶어요.
prevent|막다, 예방하다|Washing your hands prevents colds.|손 씻기는 감기를 예방해요.
gift|선물|Hi! Are you looking for a gift?|안녕하세요! 선물을 찾으세요?
dinner|저녁 식사|We're making dinner.|우리는 저녁을 만들고 있어요.
cat|고양이|This is my cat.|얘는 내 고양이야.
produce|생산하다|This farm produces milk.|이 농장은 우유를 생산해요.
apart|떨어져|They live far apart.|그들은 멀리 떨어져 살아요.
aware|알고 있는|I wasn't aware of that.|그건 몰랐어요.
eastern|동쪽의|The eastern coast is beautiful.|동해안이 아름다워요.
function|기능|What's the function of this button?|이 단추의 기능이 뭐예요?
impossible|불가능한|Nothing is impossible.|불가능한 것은 없어요.
influence|영향|My teacher had a big influence on me.|선생님은 저에게 큰 영향을 주셨어요.
progress|진전, 발전|You're making good progress.|실력이 잘 늘고 있어요.
proud|자랑스러운|I'm proud of you.|당신이 자랑스러워요.
require|필요로 하다|This job requires patience.|이 일은 인내심이 필요해요.
shut|닫다|Shut the window, please.|창문을 닫아 주세요.
van|승합차|We rented a van.|승합차를 빌렸어요.
fifth|다섯 번째의|Turn left on Fifth Street.|5번가에서 왼쪽으로 도세요.
marketing|마케팅|He's in charge of marketing.|그는 마케팅을 맡고 있어요.
decide|결정하다|I can't decide.|결정을 못 하겠어요.
advantage|장점|What's the advantage?|장점이 뭐예요?
bridge|다리|Go past the church and cross the bridge.|교회를 지나서 다리를 건너세요.
garden|정원|Does it have a garden?|정원이 있어요?
background|배경|She has a background in music.|그녀는 음악을 전공한 배경이 있어요.
birth|출생, 탄생|What's your date of birth?|생년월일이 언제예요?
concept|개념|I understand the basic concept.|기본 개념은 이해해요.
dear|소중한, 친애하는|She's a dear friend of mine.|그녀는 제 소중한 친구예요.
journal|일지, 학술지|I write in my journal every night.|매일 밤 일기를 써요.
labor|노동|The price includes labor.|가격에 인건비가 포함돼요.
leadership|지도력|Good leadership is rare.|좋은 지도력은 드물어요.
length|길이|What's the length of this table?|이 탁자 길이가 얼마예요?
lucky|운 좋은|You're so lucky.|운이 정말 좋네요.
neither|둘 다 ~ 아닌|Neither of us can drive.|우리 둘 다 운전을 못 해요.
possibly|아마, 혹시|Could you possibly help me?|혹시 도와주실 수 있나요?
prove|증명하다|I can prove it.|제가 증명할 수 있어요.
setting|설정, 배경|Change the settings on your phone.|휴대전화 설정을 바꾸세요.
software|소프트웨어|Update the software first.|먼저 소프트웨어를 업데이트하세요.
tough|힘든, 강인한|It was a tough week.|힘든 한 주였어요.
copy|복사하다, (인쇄물) 부|I need two copies.|두 부가 필요해요.
patient|환자|The doctor has many patients.|그 의사는 환자가 많아요.
rare|드문|Snow is rare here.|여기는 눈이 드물어요.
host|주인, 주최자|Our host was lovely.|집주인이 정말 좋았어요.
birthday|생일|It's my birthday!|오늘 제 생일이에요!
apple|사과|How about an apple?|사과는 어때?
alive|살아 있는|My grandparents are still alive.|조부모님은 아직 살아 계세요.
connection|연결, 환승|The connection is bad.|연결이 안 좋아요.
fellow|동료, 친구|My fellow students are friendly.|함께 공부하는 학생들이 친절해요.
horse|말|Have you ever ridden a horse?|말을 타 본 적 있어요?
magic|마법|The kids loved the magic show.|아이들이 마술 쇼를 아주 좋아했어요.
net|그물, 순수의|The ball went into the net.|공이 그물에 들어갔어요.
request|요청|I have a small request.|작은 부탁이 있어요.
stick|막대, 붙이다|Stick this note on the door.|이 메모를 문에 붙이세요.
vehicle|차량|Is this your vehicle?|이게 당신 차량인가요?
wake|깨다, 깨우다|Wake me up at seven.|7시에 깨워 주세요.
map|지도|Do you have a map?|지도 있으세요?
dress|원피스, 드레스|I love your dress.|원피스가 정말 예뻐요.
boss|상사|My boss is nice.|제 상사는 친절해요.
balance|균형|I need a better work-life balance.|일과 삶의 균형이 더 필요해요.
volume|음량, 양|Turn down the volume.|소리를 줄여 주세요.
busy|바쁜|I'm not busy.|저는 바쁘지 않습니다.
driver|운전사|The bus driver was kind.|버스 기사님이 친절했어요.
fly|비행기로 가다|We're going to fly to Jeju.|우리는 비행기로 제주에 갈 거예요.
fix|고치다|Can you fix this?|이거 고칠 수 있어요?
raise|올리다, 기르다|Raise your hand, please.|손을 들어 주세요.
aid|도움, 원조|Do you have a first aid kit?|구급상자 있나요?
beauty|아름다움|I was amazed by its beauty.|그 아름다움에 놀랐어요.
billion|십억|It cost a billion won.|10억 원이 들었어요.
concerned|걱정하는|I'm concerned about his health.|그의 건강이 걱정돼요.
conversation|대화|We had a long conversation.|우리는 긴 대화를 나눴어요.
criminal|범죄자|The criminal ran away.|범인이 달아났어요.
cultural|문화의|There are cultural differences.|문화 차이가 있어요.
develop|개발하다, 발전하다|They developed a new app.|그들은 새 앱을 개발했어요.
farm|농장|My uncle has a small farm.|삼촌은 작은 농장을 하세요.
frank|솔직한|To be frank, I don't like it.|솔직히 마음에 안 들어요.
guide|안내하다, 안내원|Our guide spoke good Korean.|안내원이 한국어를 잘했어요.
investigation|조사, 수사|The investigation is still open.|조사가 아직 진행 중이에요.
roll|구르다, 말다|The ball rolled under the car.|공이 차 밑으로 굴러갔어요.
surprise|놀라움|What a nice surprise!|정말 반가운 일이네요!
technical|기술적인|We had a technical problem.|기술적인 문제가 있었어요.
unique|독특한|Her style is unique.|그녀의 스타일은 독특해요.
variety|다양성|There's a wide variety of food.|음식 종류가 아주 다양해요.
violence|폭력|I don't like violence in movies.|저는 영화 속 폭력을 안 좋아해요.
youth|젊음, 청년|He was a singer in his youth.|그는 젊었을 때 가수였어요.
corner|모퉁이|Turn left at the corner.|모퉁이에서 왼쪽으로 도세요.
file|파일|Can you send me the file?|파일 좀 보내 줄래요?
treat|대접하다|Lunch is my treat.|점심은 제가 살게요.
slightly|약간|I'm slightly late.|조금 늦어요.
suggest|제안하다|What do you suggest?|뭘 제안하시겠어요?
responsibility|책임|It's my responsibility.|제 책임이에요.
dry|건조한|It's getting dry.|건조해지고 있어요.
appreciate|감사하다|I appreciate your help.|도와주셔서 감사합니다.
evil|사악한|The evil queen hated her.|사악한 여왕은 그녀를 미워했어요.
forever|영원히|I'll remember this forever.|이 일을 영원히 기억할게요.
injury|부상|He can't play because of an injury.|그는 부상 때문에 못 뛰어요.
iron|철, 다리미|I need to iron my shirt.|셔츠를 다려야 해요.
lovely|사랑스러운, 멋진|What a lovely dress!|정말 예쁜 원피스네요!
mad|몹시 화난|Are you mad at me?|나한테 화났어요?
magazine|잡지|I read it in a magazine.|잡지에서 읽었어요.
parliament|의회|Parliament passed a new law.|의회가 새 법을 통과시켰어요.
reference|참고, 추천서|I keep it for reference.|참고용으로 가지고 있어요.
religion|종교|Do you have a religion?|종교가 있으세요?
somewhere|어딘가에|Let's go somewhere quiet.|어디 조용한 데로 가요.
strategy|전략|We need a new strategy.|새 전략이 필요해요.
web|웹, 거미줄|I found it on the web.|웹에서 찾았어요.
wine|와인|I'm interested in wine.|와인에 관심이 있습니다.
edge|가장자리|Don't stand near the edge.|가장자리에 서지 마세요.
excited|신난|I'm so excited!|정말 신나요!
tea|차|Do you like tea?|차 좋아하세요?
medicine|약|The medicine is too bitter.|약이 너무 써요.
sport|운동, 스포츠|What sport do you play?|무슨 운동을 하세요?
mention|언급하다|Did he mention the price?|그가 가격을 말했나요?
exist|존재하다|Do ghosts exist?|유령이 존재할까요?
bay|만 (바다가 들어온 곳)|The hotel looks over the bay.|호텔에서 만이 내려다보여요.
blog|블로그|She writes a food blog.|그녀는 음식 블로그를 써요.
core|핵심|This is the core of the problem.|이것이 문제의 핵심이에요.
democratic|민주적인|We made a democratic decision.|우리는 민주적으로 결정했어요.
description|설명, 묘사|Read the product description.|상품 설명을 읽어 보세요.
excellent|훌륭한|Your work is excellent.|훌륭하게 하셨어요.
guard|경비원|Ask the security guard.|경비원에게 물어보세요.
honest|정직한|Be honest with me.|솔직하게 말해 주세요.
nuclear|핵의|Nuclear power is a hot topic.|원자력은 뜨거운 주제예요.
port|항구|The ship left the port.|배가 항구를 떠났어요.
presence|존재, 참석|Your presence means a lot.|와 주신 것만으로 큰 힘이 돼요.
reaction|반응|What was his reaction?|그의 반응이 어땠어요?
shoot|쏘다, 촬영하다|They're shooting a movie here.|여기서 영화를 찍고 있어요.
solid|단단한, 고체의|The table is made of solid wood.|그 탁자는 통나무로 만들었어요.
taste|맛, 맛이 나다|This tastes like chicken.|닭고기 맛이 나요.
victory|승리|It was an easy victory.|쉬운 승리였어요.
mountain|산|I love the mountains.|저는 산이 좋아요.
arm|팔|My arm hurts.|팔이 아파요.
stress|스트레스|I'm under a lot of stress.|스트레스를 많이 받고 있어요.
audience|청중|The audience loved it.|관객이 아주 좋아했어요.
reduce|줄이다|We need to reduce waste.|쓰레기를 줄여야 해요.
hello|안녕하세요|Hello! I'm Amy.|안녕하세요! 저는 에이미예요.
quarter|15분, 4분의 1|It's a quarter past three.|3시 15분이에요.
pair|한 켤레, 한 쌍|I need a new pair of shoes.|새 신발 한 켤레가 필요해요.
watched|봤다|I watched a movie last night.|어젯밤에 영화를 봤습니다.
assistant|조수, 비서|I'll ask my assistant.|제 비서에게 물어볼게요.
classic|고전적인, 명작|That movie is a classic.|그 영화는 명작이에요.
clothes|옷|I need new clothes.|새 옷이 필요해요.
electric|전기의|He drives an electric car.|그는 전기차를 몰아요.
emergency|비상사태|This is an emergency.|비상사태예요.
entirely|완전히|That's entirely up to you.|그건 전적으로 당신에게 달렸어요.
failure|실패|Failure is part of learning.|실패는 배움의 일부예요.
festival|축제|The food festival starts today.|음식 축제가 오늘 시작해요.
fuel|연료|We're running out of fuel.|연료가 떨어져 가요.
ill|아픈|She's been ill since Monday.|그녀는 월요일부터 아파요.
initial|처음의, 머리글자|My initial plan was different.|처음 계획은 달랐어요.
kick|차다|Kick the ball to me.|나한테 공을 차.
mail|우편, 메일|Did the mail come yet?|우편물이 벌써 왔나요?
massive|거대한|There was a massive line.|줄이 엄청나게 길었어요.
plane|비행기|The plane leaves at ten.|비행기는 10시에 떠나요.
plenty|충분한 양|We have plenty of time.|시간은 충분해요.
prince|왕자|The prince danced with her.|왕자가 그녀와 춤을 췄어요.
proper|적절한|You need proper shoes for hiking.|등산에는 알맞은 신발이 필요해요.
regional|지역의|I like regional dishes.|저는 지역 요리를 좋아해요.
shape|모양|The cake is in the shape of a heart.|케이크가 하트 모양이에요.
sky|하늘|The sky is clear today.|오늘 하늘이 맑아요.
teaching|가르치는 일|Teaching is a hard job.|가르치는 일은 힘들어요.
upper|위쪽의|My upper back hurts.|등 위쪽이 아파요.
useful|유용한|This app is very useful.|이 앱은 아주 유용해요.
valley|계곡|The village is in a valley.|마을은 계곡에 있어요.
willing|기꺼이 ~하는|I'm willing to help.|기꺼이 도울게요.
zone|구역|This is a no smoking zone.|여기는 금연 구역이에요.
afternoon|오후|What do you do in the afternoon?|오후에는 뭐 해요?
transfer|갈아타다, 옮기다|Where do I transfer?|어디서 갈아타요?
flat|평평한|The land is flat here.|여기는 땅이 평평해요.
session|시간, 수업|The next session is at two.|다음 시간은 2시예요.
hundred|백, 100|It costs two hundred dollars.|200달러예요.
rain|비가 오다|It's going to rain.|비가 올 것 같습니다.
warm|따뜻한|It's as warm as a coat.|코트만큼 따뜻해요.
museum|박물관|Welcome to the city museum.|시립 박물관에 오신 것을 환영합니다.
tired|피곤한|I'm so tired.|너무 피곤해요.
remove|제거하다|Remove your shoes, please.|신발을 벗어 주세요.
accident|사고|I saw a car accident.|자동차 사고를 봤어요.
advanced|고급의, 앞선|I'm in the advanced class.|저는 고급반이에요.
anywhere|어디든지|You can sit anywhere.|아무 데나 앉으세요.
boat|배, 보트|We rented a small boat.|작은 배를 빌렸어요.
discussion|토론, 논의|We had a good discussion.|좋은 토론이었어요.
duty|의무, 근무|The nurse is on duty.|그 간호사는 근무 중이에요.
fantastic|환상적인|The view is fantastic.|전망이 환상적이에요.
governor|주지사|The governor visited our town.|주지사가 우리 마을에 왔어요.
industrial|산업의|It's an industrial area.|그곳은 산업 지역이에요.
joint|관절, 공동의|My joints hurt when it rains.|비가 오면 관절이 아파요.
mix|섞다|Mix the eggs and milk.|달걀과 우유를 섞으세요.
path|길, 오솔길|Follow this path to the lake.|이 길을 따라가면 호수예요.
promise|약속하다|I promise I won't be late.|늦지 않겠다고 약속해요.
purchase|구매하다|Keep proof of purchase.|구매 증빙을 보관하세요.
steel|강철|The bridge is made of steel.|그 다리는 강철로 만들었어요.
terrible|끔찍한|The traffic was terrible.|교통이 끔찍했어요.
vice|부-, 대리의|She's the vice president.|그녀는 부사장이에요.
cheap|값이 싼|This one is pretty cheap.|이건 꽤 싸네요.
capacity|수용 인원, 능력|The hall has a capacity of 300.|그 홀은 300명을 수용해요.
alternative|대안|Is there an alternative?|다른 방법이 있나요?
climate|기후|The climate is changing.|기후가 변하고 있어요.
bear|곰|I see a bear.|곰이 보여요.
afraid|두려워하는|I'm afraid of dogs.|저는 개가 무서워요.
border|국경|We crossed the border by bus.|버스로 국경을 넘었어요.
command|명령|The dog follows my commands.|그 개는 제 명령을 따라요.
crew|승무원, 팀|The cabin crew were friendly.|승무원들이 친절했어요.
crowd|군중|I don't like big crowds.|사람 많은 곳은 안 좋아해요.
enemy|적|They used to be enemies.|그들은 예전에 적이었어요.
ensure|보장하다|Please ensure the door is locked.|문이 잠겼는지 꼭 확인하세요.
environmental|환경의|We face environmental problems.|우리는 환경 문제에 직면해 있어요.
intelligence|지능, 정보|Dolphins have high intelligence.|돌고래는 지능이 높아요.
moon|달|The moon is bright tonight.|오늘 밤 달이 밝아요.
ocean|대양, 바다|The ocean is very cold.|바다가 아주 차가워요.
suit|정장|He wore a dark suit.|그는 짙은 색 정장을 입었어요.
proof|증거|Do you have proof of payment?|결제 증빙이 있으세요?
beer|맥주|Two beers, please.|맥주 두 잔 주세요.
limit|한계, 제한|There's a time limit.|시간제한이 있어요.
forest|숲|We walked through the forest.|우리는 숲을 걸었어요.
profit|이익|We made a small profit.|이익을 조금 냈어요.
chair|의자|My bag is on the chair.|제 가방은 의자 위에 있어요.
jump|뛰다, 점프하다|The kids are jumping on the bed.|아이들이 침대에서 뛰고 있어요.
user|사용자|The app has a million users.|그 앱은 사용자가 백만 명이에요.
attorney|변호사|You should talk to an attorney.|변호사와 상담하세요.
behavior|행동|His behavior was strange.|그의 행동이 이상했어요.
debt|빚|I finally paid off my debt.|드디어 빚을 다 갚았어요.
domestic|국내의, 가정의|Where are domestic flights?|국내선은 어디예요?
historical|역사적인|It's a historical building.|그건 역사적인 건물이에요.
honestly|솔직히|Honestly, I'm not sure.|솔직히 잘 모르겠어요.
exercise|운동하다|Is it OK to exercise?|운동은 해도 되나요?
restaurant|식당|Are there any restaurants there?|거기 식당도 있나요?
lawyer|변호사|I need to call my lawyer.|변호사에게 전화해야 해요.
teach|가르치다|Can you teach me?|가르쳐 줄 수 있어요?
pool|수영장|The pool is closed today.|수영장은 오늘 닫습니다.
lunch|점심 식사|We have lunch at noon.|우리는 정오에 점심을 먹습니다.
laugh|웃다|It hurts when I laugh.|웃으면 아파요.
pack|짐을 싸다|I'll pack my bag now.|지금 가방을 쌀게요.
snow|눈, 눈이 오다|It's going to snow!|눈이 올 거래요!
storm|폭풍|It was late because of the storm.|폭풍 때문에 늦었습니다.
leg|다리|I broke my leg.|다리가 부러졌어요.
cook|요리하다, 요리사|I cook dinner every night.|저는 매일 저녁을 요리해요.
Korea|한국|Have you ever been to Korea?|한국에 가 본 적 있으세요?
cute|귀여운|He's so cute!|정말 귀엽다!
kitchen|부엌|I have a small kitchen.|작은 부엌이 있어요.
apartment|아파트|No, I live in an apartment.|아니요, 아파트에 살아요.
quiet|조용한|Please be quiet.|조용히 해 주세요.
thousand|천|It costs five thousand won.|5천 원이에요.
smile|미소 짓다|Smile! I have a candy for you.|웃어 봐! 너 줄 사탕이 있어.
chicken|닭고기|How about chicken?|닭고기는 어때요?
meat|고기|I don't eat meat.|저는 고기를 먹지 않습니다.
Tuesday|화요일|It's Tuesday and Friday.|화요일이랑 금요일이에요.
Thursday|목요일|It should arrive by Thursday.|목요일까지는 도착할 것입니다.
orange|오렌지|Orange! And yellow.|주황색이요! 그리고 노란색이요.
breakfast|아침 식사|Breakfast is included.|조식이 포함되어 있습니다.
bright|밝은|The room is warm and bright.|방이 따뜻하고 밝아요.
ticket|표|Where can I buy a ticket?|표는 어디서 살 수 있나요?
newspaper|신문|My father reads the newspaper.|아버지는 신문을 읽으세요.
Wednesday|수요일|I'm free on Wednesday.|수요일에 시간 있어요.
dollar|달러|They're one dollar each.|한 개에 1달러예요.
empty|빈|The fridge is empty.|냉장고가 비었어요.
guest|손님|We have guests tonight.|오늘 밤 손님이 와요.
fruit|과일|I eat fruit every day.|저는 매일 과일을 먹어요.
cheese|치즈|Do you like cheese?|치즈 좋아해요?
yard|마당|We have a yard.|우리는 마당이 있어요.
bottle|병|How much is this bottle?|이 병은 얼마예요?
rice|밥, 쌀|Do you want rice or noodles?|밥 먹을래, 국수 먹을래?
roof|지붕|The roof is leaking.|지붕이 새고 있어요.
dirty|더러운|My hands are dirty.|손이 더러워요.
plate|접시|Could I have another plate?|접시 하나 더 주시겠어요?
bathroom|화장실|Where is the bathroom?|화장실이 어디예요?
sing|노래하다|She sings well.|그녀는 노래를 잘해요.
wet|젖은|My shoes are wet.|신발이 젖었어요.
degrees|도(온도)|It's twenty degrees today.|오늘은 20도예요.
hat|모자|How much is this hat?|이 모자 얼마예요?
bike|자전거|I have a red bike.|나 빨간 자전거 있어.
stayed|머물렀다|We stayed at a hotel.|호텔에 묵었어요.
singer|가수|My sister is a singer.|제 누나는 가수예요.
tall|키가 큰|Is he tall?|키가 커요?
pilot|조종사|The pilot made an announcement.|조종사가 안내 방송을 했어요.
engineer|엔지니어|No, I'm not. I'm an engineer.|아니요. 저는 엔지니어예요.
bread|빵|I'm full of bread already.|벌써 빵으로 배가 불러요.
shower|샤워기|Is it OK to take a shower?|샤워해도 되나요?
smell|냄새가 나다|I especially like the smell of coffee.|특히 커피 향을 좋아해요.
guitar|기타|I can play the guitar.|저는 기타를 칠 수 있습니다.
bedroom|침실|My bedroom is small.|제 침실은 작아요.
egg|달걀|Good morning! Egg or bread?|좋은 아침! 달걀, 아니면 빵?
wash|씻다|Can I wash my hands?|손 씻어도 돼요?
uncle|삼촌|His uncle is a farmer.|그의 삼촌은 농부예요.
clock|시계|Is it a clock?|그것은 시계예요?
desk|책상|Is it on the desk?|책상 위에 있어요?
pizza|피자|How about pizza?|피자 어때?
gym|체육관|I go to the gym after work.|퇴근하고 체육관에 가요.
boring|지루한|The movie was boring.|영화가 지루했어요.
ear|귀|My left ear hurts.|왼쪽 귀가 아파요.
flower|꽃|Oh, good. She likes flowers.|아, 좋다. 엄마는 꽃을 좋아해.
cousin|사촌|My cousin lives in Canada.|사촌이 캐나다에 살아요.
remote|리모컨|Where's the TV remote?|텔레비전 리모컨 어디 있어요?
nurse|간호사|She's a nurse. She works at a hospital.|간호사야. 병원에서 일해.
pen|펜|Is this pen yours?|이 펜은 당신 거예요?
coat|코트|Put on your coat.|코트를 입으세요.
glasses|안경|These are my glasses.|이것은 제 안경이에요.
delicious|맛있는|Yes, please. It looks delicious.|네, 주세요. 맛있어 보여요.
ate|먹었다 (eat의 과거)|I ate too much.|너무 많이 먹었어요.
boots|장화, 부츠|My boots are wet.|부츠가 젖었어요.
midnight|자정|I went to bed at midnight.|자정에 잤어요.
piano|피아노|She can play the piano.|그녀는 피아노를 칠 수 있어요.
goodbye|안녕히 가세요|I hate saying goodbye.|저는 작별 인사가 싫어요.
toy|장난감|Those toys are new.|저 장난감들은 새것이에요.
calendar|달력|Check the calendar.|달력을 확인하세요.
throat|목구멍|My throat hurts.|목이 아파요.
invite|초대하다|Thanks for inviting me.|초대해 줘서 고마워요.
relax|편히 쉬다|Just relax.|마음 편히 가지세요.
alarm|알람|I didn't hear my alarm.|알람을 못 들었어요.
grandfather|할아버지|He's my grandfather.|그분은 저희 할아버지예요.
laptop|노트북 컴퓨터|The cup is next to the laptop.|컵은 노트북 옆에 있어요.
chef|요리사|The chef came to our table.|요리사가 우리 자리로 왔어요.
climb|오르다|We climbed the mountain.|우리는 산을 올랐어요.
lightning|번개|Did you see the lightning?|번개 봤어요?
fever|열|Do you have a fever?|열이 있어요?
bitter|쓴|The medicine is too bitter.|약이 너무 써요.
scientist|과학자|She wants to be a scientist.|그녀는 과학자가 되고 싶어 해요.
swim|수영하다|I can swim.|나는 수영할 수 있어요.
slept|잤다|I slept for ten hours.|열 시간을 잤어요.
aunt|이모, 고모|My aunt lives next door.|이모가 옆집에 사세요.
farmer|농부|His uncle is a farmer.|그의 삼촌은 농부예요.
wallet|지갑|Where's my wallet?|제 지갑이 어디 있죠?
vegetables|채소|Eat your vegetables.|채소를 먹으렴.
soup|수프, 국|I don't like hot soup.|뜨거운 국은 안 좋아해요.
grandmother|할머니|My grandmother makes great soup.|할머니는 국을 정말 잘 끓이세요.
stairs|계단|Let's take the stairs.|계단으로 가요.
invitation|초대, 초대장|Thanks for the invitation.|초대 감사합니다.
homework|숙제|Did you do your homework?|숙제했어요?
noon|정오|How about noon?|정오 어때?
potato|감자|I need some potatoes.|감자가 좀 필요해요.
tooth|이, 치아|My tooth hurts.|이가 아파요.
sunny|화창한|It was sunny yesterday.|어제는 화창했어요.
rainbow|무지개|Let's draw a rainbow!|무지개를 그리자!
laundry|빨래|I'll help you with the laundry.|빨래 도와줄게요.
lamp|램프|The lamp is next to the bed.|램프는 침대 옆에 있어요.
o'clock|(정각) ~시|It's at three o'clock.|3시예요.
gloves|장갑|You must wear gloves.|장갑을 껴야 합니다.
pill|알약|Take one pill every eight hours.|여덟 시간마다 한 알씩 드세요.
shelf|선반|The book is on the top shelf.|책은 맨 위 선반에 있어요.
puppy|강아지|We got a new puppy.|강아지를 새로 데려왔어요.
banana|바나나|I want some bananas.|바나나를 좀 사고 싶어요.
borrow|빌리다|Can I borrow your towel?|수건 좀 빌려도 돼요?
dancer|춤추는 사람, 무용수|I'm a dancer.|저는 무용수예요.
headache|두통|I've had a headache since yesterday.|어제부터 머리가 아파요.
cough|기침하다|I've had a cough for three days.|사흘째 기침을 하고 있습니다.
towel|수건|Can I borrow your towel?|수건 좀 빌려도 돼요?
luckily|다행히|Luckily, a kind man helped us.|다행히 친절한 분이 도와주셨어요.
umbrella|우산|That's an umbrella.|저것은 우산입니다.
onion|양파|No onions, please.|양파는 빼 주세요.
candle|양초|It's a candle. It smells like an orange.|양초예요. 오렌지 향이 나요.
spoon|숟가락|A spoon, please.|숟가락 주세요.
sour|신|This orange is sour.|이 오렌지는 시어요.
dentist|치과 의사|She has to see a dentist.|그녀는 치과에 가야 해요.
tomato|토마토|I need two tomatoes.|토마토 두 개가 필요해요.
sofa|소파|I fell asleep on the sofa.|소파에서 잠들었어요.
spicy|매운|Do you like spicy food?|매운 음식 좋아해요?
picnic|소풍|Let's have a picnic.|소풍 가요.
drawer|서랍|The keys are in the drawer.|열쇠는 서랍 안에 있어요.
balcony|발코니|No, but it has a big balcony.|아니요, 그래도 큰 발코니가 있어요.
supermarket|슈퍼마켓|There isn't a supermarket here.|여기에는 슈퍼마켓이 없어요.
backpack|배낭|My backpack is heavy.|제 배낭은 무거워요.
notebook|공책|It's a notebook.|그건 공책이에요.
salty|짠|The soup is too salty.|국이 너무 짜요.
skate|스케이트를 타다|Can you skate?|스케이트 탈 줄 알아요?
rainy|비 오는|It's hot and rainy.|덥고 비가 많이 와요.
strawberry|딸기|I love strawberry jam.|저는 딸기잼을 좋아해요.
noodles|면, 국수|Do you want rice or noodles?|밥 먹을래, 국수 먹을래?
scarf|목도리|Wear a scarf. You'll get cold.|목도리 하세요. 추워질 거예요.
bakery|빵집|Does she work at a bakery?|그녀는 빵집에서 일해요?
noisy|시끄러운|The old one is less noisy.|예전 것이 덜 시끄러워요.
carrot|당근|And some carrots?|당근도 줄까?
scissors|가위|Can I use your scissors?|가위 좀 써도 될까요?
windy|바람 부는|It's windy today.|오늘 바람이 불어요.
cloudy|흐린|Is it cloudy?|흐려요?
firefighter|소방관|My father is a firefighter.|아버지는 소방관이세요.
classmate|반 친구|He was my classmate.|그는 제 반 친구였어요.
thermometer|체온계|Do you have a thermometer?|체온계 있어요?
foggy|안개 낀|It's foggy this morning.|오늘 아침은 안개가 꼈어요.
stomachache|복통|I have a stomachache.|배가 아파요.
honor|영광|It's an honor to meet you.|만나 뵙게 되어 영광입니다.
native|원어민의, 토박이의|She's a native speaker.|그녀는 원어민이에요.
originally|원래|I'm originally from Jeju.|저는 원래 제주 출신이에요.
ray|광선|Sun rays can hurt your eyes.|햇빛은 눈에 해로울 수 있어요.
supreme|최고의|The Supreme Court made a decision.|대법원이 판결을 내렸어요.
survey|설문 조사|Please answer this short survey.|이 짧은 설문에 답해 주세요.
writer|작가|He's a famous writer.|그는 유명한 작가예요.
expensive|비싼|This one is more expensive.|이게 더 비쌉니다.
minimum|최소|The minimum order is ten dollars.|최소 주문 금액은 10달러예요.
appearance|외관|Don't judge people by appearance.|사람을 겉모습으로 판단하지 마세요.
update|최신 소식, 업데이트하다|Any updates?|새로운 소식 있어요?
launch|출시하다|They launched a new phone.|새 휴대폰을 출시했어요.
yellow|노란색|I like the yellow one.|노란 게 마음에 들어요.
suddenly|갑자기|It suddenly started to rain.|갑자기 비가 오기 시작했어요.
ancient|고대의|We visited an ancient temple.|고대 사원을 방문했어요.
download|내려받다|Download the app for free.|앱을 무료로 내려받으세요.
flow|흐르다, 흐름|The river flows to the sea.|강은 바다로 흘러요.
girlfriend|여자 친구|He's with his girlfriend.|그는 여자 친구와 있어요.
hero|영웅|My father is my hero.|아버지는 제 영웅이에요.
illegal|불법의|It's illegal to park here.|여기 주차는 불법이에요.
planet|행성|Earth is our planet.|지구는 우리의 행성이에요.
shopping|쇼핑|I hate shopping alone.|혼자 쇼핑하는 건 싫어요.
soft|부드러운|This blanket is so soft.|이 담요는 정말 부드러워요.
transport|운송, 교통|Is transport included?|교통편이 포함돼 있나요?
sugar|설탕|Thank you. And without sugar, please.|감사합니다. 그리고 설탕은 빼 주세요.
email|이메일|Thank you for your email.|이메일 감사합니다.
loan|대출|I'm paying back a loan.|대출을 갚고 있어요.
stuck|꽉 끼인|The door is stuck.|문이 꽉 끼었어요.
express|급행, 표현하다|Take the express train.|급행열차를 타세요.
joke|농담|That was a good joke.|재미있는 농담이었어요.
communication|의사소통|Good communication is important.|원활한 의사소통이 중요해요.
ending|결말|The ending was confusing.|결말이 혼란스러웠어요.
surprised|놀란|I was really surprised.|정말 놀랐어요.
appeal|호소하다, 매력|The idea appeals to me.|그 생각이 마음에 들어요.
appropriate|적절한|Is this dress appropriate?|이 옷차림이 적절한가요?
device|기기|Turn off all electronic devices.|모든 전자 기기를 꺼 주세요.
drama|드라마, 극|I love Korean dramas.|저는 한국 드라마를 좋아해요.
entry|입장, 출입|No entry after nine.|9시 이후 입장 금지입니다.
era|시대|It was a different era.|그때는 다른 시대였어요.
factor|요인|Price is an important factor.|가격은 중요한 요인이에요.
feed|먹이를 주다|Did you feed the cat?|고양이 밥 줬어요?
golden|금빛의|The sky turned golden.|하늘이 금빛으로 변했어요.
grant|수여하다, 보조금|She received a research grant.|그녀는 연구 보조금을 받았어요.
scientific|과학적인|Is there scientific proof?|과학적 증거가 있나요?
smoke|연기, 담배를 피우다|I don't smoke.|저는 담배를 안 피워요.
platform|승강장|Which platform is it?|몇 번 승강장이에요?
shoes|신발|The shoes are under the bed.|신발은 침대 아래에 있어요.
route|노선|Which route is faster?|어느 길이 더 빨라요?
schedule|일정|Show me the schedule, please.|일정표를 보여 주세요.
mistake|실수|I made a mistake.|제가 실수했어요.
perform|공연하다, 수행하다|They perform every Friday night.|그들은 금요일 밤마다 공연해요.
abuse|남용, 학대|We must stop animal abuse.|동물 학대를 막아야 해요.
candidate|후보자|She's the best candidate.|그녀가 가장 좋은 후보예요.
discuss|논의하다|Let's discuss it tomorrow.|내일 의논합시다.
emotional|감정적인|It was an emotional day.|감정이 북받친 하루였어요.
everywhere|어디에나|I looked everywhere.|모든 곳을 찾아봤어요.
fox|여우|A fox crossed the road.|여우가 길을 건넜어요.
hole|구멍|There's a hole in my sock.|양말에 구멍이 났어요.
internal|내부의|It's an internal problem.|그건 내부 문제예요.
liberal|진보적인, 관대한|He has liberal views.|그는 진보적인 견해를 가졌어요.
payment|지불|Payment is due today.|오늘까지 결제해야 해요.
relatively|비교적|The test was relatively easy.|시험은 비교적 쉬웠어요.
sector|부문, 분야|She works in the public sector.|그녀는 공공 부문에서 일해요.
strike|파업, 치다|The bus drivers are on strike.|버스 기사들이 파업 중이에요.
studio|작업실, 원룸|I live in a small studio.|저는 작은 원룸에 살아요.
weak|약한|The signal is weak here.|여기는 신호가 약해요.
milk|우유|I'd like tea with milk.|우유 넣은 차로 주세요.
comfortable|편한|These jeans are more comfortable.|이 청바지가 더 편해요.
concern|걱정, 우려|Do you have any concerns?|걱정되는 점 있으세요?
angry|화난|Are you angry?|화났어?
holiday|명절, 공휴일|Is tomorrow a holiday?|내일이 공휴일이에요?
chain|사슬, 체인|It's a big coffee chain.|그곳은 큰 커피 체인이에요.
chapter|장, 챕터|I finished the first chapter.|첫 장을 다 읽었어요.
equal|동등한|Cut it into two equal pieces.|똑같이 두 조각으로 자르세요.
fake|가짜의|This watch is fake.|이 시계는 가짜예요.
finance|금융, 재정|He works in finance.|그는 금융계에서 일해요.
identity|신원, 정체성|Can you prove your identity?|신원을 증명할 수 있나요?
journey|여정, 여행|It was a long journey.|긴 여정이었어요.
maintain|유지하다|It's hard to maintain my weight.|체중을 유지하기가 어려워요.
numerous|수많은|I've been there numerous times.|거기 수없이 가 봤어요.
specifically|특별히, 명확히|I specifically asked for no onions.|양파를 빼 달라고 분명히 말했어요.
split|나누다|Let's split the bill.|계산은 나눠서 해요.
task|일, 과제|This task is not easy.|이 일은 쉽지 않아요.
urban|도시의|I prefer urban life.|저는 도시 생활이 더 좋아요.
twenty|스물|It costs twenty dollars.|20달러예요.
measure|재다, 측정하다|Measure the table first.|먼저 탁자 길이를 재세요.
actor|배우|Who's your favorite actor?|가장 좋아하는 배우가 누구예요?
advance|미리, 발전|Thanks in advance.|미리 감사드려요.
confidence|자신감|She's full of confidence.|그녀는 자신감이 넘쳐요.
aircraft|항공기|The aircraft is ready for takeoff.|항공기가 이륙할 준비가 됐어요.
approximately|대략|It takes approximately two hours.|대략 두 시간 걸려요.
argument|말다툼, 주장|We had a small argument.|작은 말다툼이 있었어요.
conflict|갈등, 충돌|I have a schedule conflict.|일정이 겹쳐요.
corporate|기업의|I don't like corporate life.|저는 회사 생활이 안 맞아요.
debate|토론, 논쟁|The debate lasted two hours.|토론은 두 시간 계속됐어요.
distribution|분배, 유통|They handle food distribution.|그들은 식품 유통을 맡아요.
escape|탈출하다|The bird escaped from the cage.|새가 새장에서 달아났어요.
fault|잘못|It's not your fault.|당신 잘못이 아니에요.
fill|채우다|Fill the glass with water.|잔에 물을 채우세요.
friendly|친근한|The people here are friendly.|여기 사람들은 친절해요.
lay|놓다, 눕히다|Lay the baby on the bed.|아기를 침대에 눕히세요.
phase|단계|This is just a phase.|이건 잠깐 지나가는 시기예요.
properly|제대로|The door doesn't close properly.|문이 제대로 안 닫혀요.
pure|순수한|This is pure orange juice.|이건 순수한 오렌지 주스예요.
revenue|수익, 매출|Our revenue grew last year.|작년에 매출이 늘었어요.
secure|안전한|Is this website secure?|이 웹사이트는 안전한가요?
talent|재능|She has a talent for music.|그녀는 음악에 재능이 있어요.
temperature|온도, 기온|What's the temperature today?|오늘 기온이 몇 도예요?
strange|이상한|I heard a strange noise.|이상한 소리를 들었어요.
truck|트럭|The truck is blocking the road.|트럭이 길을 막고 있어요.
besides|게다가, ~ 외에|Besides, it's too expensive.|게다가 너무 비싸요.
bowl|그릇|I ate two bowls of rice.|밥을 두 그릇 먹었어요.
context|맥락|Learn words in context.|단어는 문맥 속에서 배우세요.
coverage|보도, 보장 범위|My insurance has good coverage.|제 보험은 보장이 좋아요.
determine|결정하다, 알아내다|We need to determine the cause.|원인을 알아내야 해요.
display|전시하다, 화면|The display is broken.|화면이 고장 났어요.
experienced|경험 많은|She's an experienced nurse.|그녀는 경험 많은 간호사예요.
false|거짓의|Is it true or false?|참이에요, 거짓이에요?
incredible|믿을 수 없는|The food was incredible.|음식이 믿기 힘들 만큼 맛있었어요.
ministry|(정부) 부처|He works for the health ministry.|그는 보건부에서 일해요.
mode|방식, 모드|Put your phone on silent mode.|전화를 무음 모드로 하세요.
novel|소설|I'm reading a novel.|소설을 읽고 있어요.
obvious|분명한|The answer is obvious.|답은 뻔해요.
slowly|천천히|Please speak slowly.|천천히 말해 주세요.
stadium|경기장|The stadium was full.|경기장이 꽉 찼어요.
surgery|수술|The surgery went well.|수술이 잘됐어요.
vision|시력, 비전|My vision is getting worse.|시력이 나빠지고 있어요.
zero|영, 0|My score was zero.|제 점수는 0점이었어요.
shirt|셔츠|I like your shirt.|셔츠가 멋지네요.
neck|목|My neck hurts.|목이 아파요.
blame|탓하다|Don't blame yourself.|자신을 탓하지 마세요.
bird|새|No. It's a bird.|아니. 새야.
basically|기본적으로|Basically, it's free.|기본적으로 무료예요.
champion|우승자|She's the world champion.|그녀는 세계 챔피언이에요.
crisis|위기|The company is in crisis.|회사가 위기예요.
editor|편집자|She's a magazine editor.|그녀는 잡지 편집자예요.
giant|거대한|We ordered a giant pizza.|거대한 피자를 시켰어요.
jail|교도소|He went to jail for a year.|그는 1년간 교도소에 갔어요.
kingdom|왕국|It was a powerful kingdom.|그곳은 강력한 왕국이었어요.
literature|문학|I studied English literature.|저는 영문학을 공부했어요.
mayor|시장 (도시의 장)|The mayor opened the new park.|시장이 새 공원을 열었어요.
minor|사소한|It's only a minor problem.|그건 사소한 문제예요.
signal|신호|I can't get a signal here.|여기서는 신호가 안 잡혀요.
stream|개울, 흐름|We crossed a small stream.|작은 개울을 건넜어요.
theme|주제|What's the theme of the party?|파티 주제가 뭐예요?
tiny|아주 작은|The baby's hands are tiny.|아기 손이 아주 작아요.
typically|보통|I typically wake up at six.|보통 6시에 일어나요.
unfortunately|안타깝게도|Unfortunately, we're closed today.|안타깝게도 오늘은 쉽니다.
usual|평소의|I'll have the usual.|늘 먹던 걸로 주세요.
cream|크림|Do you want cream in your coffee?|커피에 크림 넣으세요?
opposite|반대편의|The bank is on the opposite side.|은행은 맞은편에 있어요.
wave|손을 흔들다, 파도|She waved at me.|그녀가 저에게 손을 흔들었어요.
selection|고를 수 있는 종류|They have a good selection of wine.|와인 종류가 잘 갖춰져 있어요.
struggle|애먹다|I struggle with math.|저는 수학이 힘들어요.
fail|실패하다|I failed the driving test.|운전면허 시험에 떨어졌어요.
alcohol|술, 알코올|I don't drink alcohol.|저는 술을 안 마셔요.
assembly|조립, 집회|Some assembly is required.|약간의 조립이 필요합니다.
capable|능력 있는|She's capable of anything.|그녀는 무엇이든 해낼 수 있어요.
combination|조합|It's a good combination.|좋은 조합이네요.
conservative|보수적인|My parents are conservative.|부모님은 보수적이세요.
desire|욕구, 바람|He has a strong desire to win.|그는 이기려는 욕구가 강해요.
draft|초안|This is only a first draft.|이건 초안일 뿐이에요.
drunk|술 취한|He got drunk last night.|그는 어젯밤 술에 취했어요.
familiar|익숙한|Your face looks familiar.|얼굴이 낯익어요.
guilty|죄책감이 드는, 유죄의|I feel guilty about it.|그 일로 죄책감이 들어요.
largely|주로, 대체로|It's largely a matter of luck.|대체로 운의 문제예요.
perfectly|완벽하게|It fits perfectly.|딱 맞아요.
relevant|관련 있는|Is that relevant to this topic?|그게 이 주제와 관련이 있나요?
seek|찾다, 구하다|You should seek advice.|조언을 구하는 게 좋겠어요.
solo|혼자서|This is my first solo trip.|첫 나 홀로 여행이에요.
upset|속상한|Why are you so upset?|왜 그렇게 속상해해요?
wing|날개|The bird hurt its wing.|새가 날개를 다쳤어요.
medium|중간의|A medium coffee, please.|중간 크기 커피 주세요.
customer|고객|The customer is waiting.|고객이 기다리고 있어요.
ID|신분증|Can I see your ID?|신분증을 보여 주시겠어요?
recommend|추천하다|What do you recommend?|뭘 추천하세요?
essential|꼭 필요한|Water is essential for life.|물은 생명에 꼭 필요해요.
facility|시설|The gym has good facilities.|그 체육관은 시설이 좋아요.
bomb|폭탄|They found an old bomb.|오래된 폭탄을 발견했어요.
cycle|순환, 주기|The wash cycle takes an hour.|세탁은 한 번에 한 시간 걸려요.
educational|교육적인|It's a fun and educational game.|재미있고 교육적인 게임이에요.
entertainment|오락|What do you do for entertainment?|여가로 무엇을 즐기세요?
extreme|극단적인|That's too extreme.|그건 너무 극단적이에요.
hang|걸다|Hang your coat here.|외투를 여기 거세요.
mainly|주로|I mainly work from home.|주로 집에서 일해요.
republic|공화국|France is a republic.|프랑스는 공화국이에요.
reserve|예약하다|I'd like to reserve a room.|방을 예약하고 싶어요.
row|줄, 열|Our seats are in the front row.|우리 자리는 맨 앞줄이에요.
salt|소금|Can you pass me the salt?|소금 좀 건네주시겠어요?
statistics|통계|The statistics are surprising.|통계가 놀라워요.
switch|스위치, 바꾸다|Where's the light switch?|전등 스위치가 어디예요?
territory|영토|This was once French territory.|여기는 한때 프랑스 영토였어요.
threat|위협|Smoking is a threat to your health.|흡연은 건강을 위협해요.
painting|그림 그리기|I bought a small painting.|작은 그림을 샀어요.
maximum|최대|The maximum is four people.|최대 네 명까지예요.
creative|창의적인|She's very creative.|그녀는 아주 창의적이에요.
scared|무서워하는|I'm scared of dogs.|저는 개가 무서워요.
mile|마일 (약 1.6km)|It's two miles from here.|여기서 2마일이에요.
aside|한쪽으로|Please step aside.|옆으로 비켜 주세요.
assistance|도움|Do you need any assistance?|도움이 필요하세요?
bell|종, 벨|Ring the bell twice.|벨을 두 번 누르세요.
bond|유대|The sisters have a strong bond.|그 자매는 유대가 강해요.
boyfriend|남자 친구|My boyfriend is a cook.|제 남자 친구는 요리사예요.
corporation|기업|She works for a large corporation.|그녀는 대기업에서 일해요.
danger|위험|They are in danger.|그들이 위험해요.
deserve|~을 받을 만하다|You deserve a break.|당신은 쉴 자격이 있어요.
gender|성별|Gender doesn't matter here.|여기서는 성별이 중요하지 않아요.
instance|사례|For instance, you can take a bus.|예를 들어 버스를 타도 돼요.
motion|움직임|I get motion sickness.|저는 멀미를 해요.
prize|상, 상금|She won first prize.|그녀가 1등 상을 탔어요.
reasonable|합리적인|The price is reasonable.|가격이 적당해요.
register|등록하다|Where can I register?|어디서 등록하나요?
rural|시골의|They moved to a rural area.|그들은 시골로 이사했어요.
saving|절약, 저축|I put my savings in the bank.|저축한 돈을 은행에 넣었어요.
typical|전형적인|It was a typical Monday.|평소 같은 월요일이었어요.
universe|우주|The universe is endless.|우주는 끝이 없어요.
warning|경고|He left without warning.|그는 예고 없이 떠났어요.
careful|조심하는|Be careful!|조심해요!
blow|불다|Blow out the candles!|촛불을 불어요!
delivery|배송, 배달|Is delivery free?|배송은 무료인가요?
resolution|결심, 해상도|My New Year's resolution is to read more.|새해 결심은 책을 더 읽는 거예요.
cry|울다|Don't cry.|울지 마세요.
affect|영향을 주다|Stress affects your sleep.|스트레스는 잠에 영향을 줘요.
attitude|태도|I like your attitude.|당신의 태도가 마음에 들어요.
dedicated|헌신적인|She's a dedicated teacher.|그녀는 헌신적인 선생님이에요.
definition|정의, 뜻|Look up the definition.|정의를 찾아보세요.
drawing|그림|This is my son's drawing.|이건 제 아들 그림이에요.
favor|부탁, 호의|Can you do me a favor?|부탁 하나 들어줄래요?
flag|깃발|The flag is red and white.|깃발은 빨간색과 흰색이에요.
frame|액자, 틀|I put the photo in a frame.|사진을 액자에 넣었어요.
independence|독립|Korea's independence day is in August.|한국의 광복절은 8월에 있어요.
kiss|입맞춤하다|She kissed the baby.|그녀가 아기에게 뽀뽀했어요.
load|싣다, 짐|Help me load the car.|차에 짐 싣는 것 좀 도와줘요.
possibility|가능성|Is there any possibility of rain?|비가 올 가능성이 있나요?
recovery|회복|I wish you a quick recovery.|빨리 회복하시길 바랍니다.
represent|대표하다|She represents our company.|그녀가 우리 회사를 대표해요.
senator|상원 의원|The senator answered questions.|상원 의원이 질문에 답했어요.
sentence|문장|Read the sentence aloud.|문장을 소리 내어 읽으세요.
trained|훈련받은|This is a trained dog.|이 개는 훈련받은 개예요.
branch|지점|Is there a branch near here?|이 근처에 지점이 있나요?
replace|교체하다|I need to replace the battery.|배터리를 교체해야 해요.
rent|집세, 빌리다|The rent is too high.|집세가 너무 비싸요.
plot|줄거리|The plot was confusing.|줄거리가 헷갈렸어요.
random|무작위의|Pick a random number.|아무 숫자나 고르세요.
admit|인정하다|I admit I was wrong.|제가 틀렸다는 걸 인정해요.
item|물건, 항목|How many items did you buy?|물건을 몇 개 샀어요?
academic|학업의|His academic record is excellent.|그의 학업 성적은 훌륭해요.
academy|학원, 아카데미|My son goes to a math academy.|아들이 수학 학원에 다녀요.
achieve|이루다|She achieved her goal.|그녀는 목표를 이뤘어요.
afford|살 여유가 있다|I can't afford a car.|차를 살 여유가 없어요.
assume|추측하다|I assumed you knew.|아시는 줄 알았어요.
bunch|다발, 묶음|I bought a bunch of bananas.|바나나 한 송이를 샀어요.
category|범주|Which category is this in?|이건 어느 범주에 들어가요?
chat|수다 떨다|Let's chat over coffee.|커피 마시며 이야기해요.
chemical|화학 물질|Be careful with these chemicals.|이 화학 물질을 조심하세요.
competitive|경쟁적인|The job market is competitive.|취업 시장은 경쟁이 심해요.
diet|식단, 다이어트|I'm on a diet.|다이어트 중이에요.
index|색인, 지수|Check the index at the back.|뒤쪽 색인을 확인하세요.
lane|차선|Stay in the right lane.|오른쪽 차선으로 가세요.
mess|엉망|My room is a mess.|제 방은 엉망이에요.
navy|해군, 남색|He served in the navy.|그는 해군에서 복무했어요.
opposition|반대|There was strong opposition.|반대가 심했어요.
parent|부모|I live with my parents.|저는 부모님과 살아요.
permanent|영구적인|Is this a permanent position?|정규직인가요?
personally|개인적으로|Personally, I prefer tea.|개인적으로는 차가 더 좋아요.
pleasure|기쁨|It was a pleasure to meet you.|만나서 반가웠습니다.
representative|대표자, 직원|Talk to a customer representative.|고객 상담 직원과 이야기하세요.
scheme|계획, 제도|The government started a new scheme.|정부가 새 제도를 시작했어요.
shift|교대 근무|I work the night shift.|저는 야간 근무를 해요.
tank|탱크, 수조|The gas tank is empty.|연료통이 비었어요.
tend|~하는 경향이 있다|I tend to eat late.|저는 늦게 먹는 편이에요.
transportation|교통수단|What transportation do you use?|어떤 교통수단을 이용하세요?
ultimately|결국|Ultimately, it's your choice.|결국은 당신의 선택이에요.
unlike|~와 달리|Unlike me, he likes cooking.|저와 달리 그는 요리를 좋아해요.
weekly|매주의|We have a weekly meeting.|우리는 매주 회의를 해요.
tight|꽉 끼는|These shoes are too tight.|이 신발은 너무 꽉 껴요.
storage|저장 공간|My phone is out of storage.|휴대전화 저장 공간이 부족해요.
X-ray|엑스레이|You need an X-ray.|엑스레이를 찍어야 해요.
accurate|정확한|Is this clock accurate?|이 시계 정확한가요?
prefer|더 좋아하다|I prefer tea.|저는 차가 더 좋아요.
normally|보통은|I normally go there with my sister.|보통 언니와 함께 가요.
detail|세부|Tell me every detail.|하나하나 자세히 말해 주세요.
describe|묘사하다|Can you describe the man?|그 남자를 묘사해 주시겠어요?
suppose|~라고 생각하다|I suppose you're right.|당신 말이 맞는 것 같아요.
identify|알아보다, 확인하다|Can you identify this bird?|이 새가 뭔지 알아보겠어요?
combat|싸우다, 전투|We must combat climate change.|기후 변화와 싸워야 해요.
constitution|헌법|The constitution protects our rights.|헌법은 우리의 권리를 보호해요.
consumer|소비자|Consumers want lower prices.|소비자는 더 낮은 가격을 원해요.
creation|창조, 창작물|This dish is my own creation.|이 요리는 제가 만들어 낸 거예요.
crown|왕관|The queen wore a gold crown.|여왕은 금관을 썼어요.
depression|우울증|He's being treated for depression.|그는 우울증 치료를 받고 있어요.
employment|고용, 취업|She's looking for employment.|그녀는 일자리를 찾고 있어요.
exclusive|독점적인, 전용의|This lounge is exclusive to members.|이 라운지는 회원 전용이에요.
excuse|변명, 용서하다|Excuse me, is this seat taken?|실례지만 여기 자리 있나요?
frequently|자주|Buses run frequently.|버스가 자주 다녀요.
grace|우아함|She dances with grace.|그녀는 우아하게 춤춰요.
hopefully|바라건대|Hopefully, it won't rain.|비가 안 오면 좋겠어요.
importance|중요성|I know the importance of sleep.|저는 잠의 중요성을 알아요.
latter|후자|I prefer the latter.|저는 후자가 더 좋아요.
object|물체|What's that object on the table?|탁자 위의 저 물건은 뭐예요?
personnel|직원들, 인사과|Only medical personnel can enter.|의료진만 들어갈 수 있어요.
perspective|관점|Try to see it from her perspective.|그녀의 관점에서 보려고 해 봐요.
pregnant|임신한|My wife is pregnant.|아내가 임신했어요.
promote|승진시키다, 홍보하다|I was promoted last month.|지난달에 승진했어요.
revolution|혁명|The internet started a revolution.|인터넷은 혁명을 일으켰어요.
severe|심한|I have a severe headache.|두통이 심해요.
tournament|대회, 토너먼트|Our team won the tournament.|우리 팀이 대회에서 우승했어요.
turkey|칠면조|We eat turkey at Christmas.|우리는 크리스마스에 칠면조를 먹어요.
victim|피해자|The victims need our help.|피해자들은 우리 도움이 필요해요.
counter|계산대|Please pay at the counter.|계산대에서 계산해 주세요.
basketball|농구|Do you play basketball?|농구하세요?
golf|골프|I've played golf twice.|골프를 두 번 쳐 봤어요.
expert|전문가|I'm not an expert.|저는 전문가가 아니에요.
button|버튼|Then press the green button.|그다음 초록 버튼을 누르세요.
tool|연장, 도구|Do you have the right tools?|알맞은 연장이 있어요?
pattern|패턴|I like the pattern on this dress.|이 원피스 무늬가 마음에 들어요.
arrest|체포하다|The police arrested two men.|경찰이 두 남자를 체포했어요.
deliver|배달하다|Do you deliver to this area?|이 지역에 배달되나요?
ban|금지하다|Smoking is banned here.|여기서는 흡연이 금지돼 있어요.
brilliant|훌륭한, 눈부신|What a brilliant idea!|정말 훌륭한 생각이에요!
carbon|탄소|Trees take in carbon.|나무는 탄소를 흡수해요.
circle|원|Draw a circle here.|여기에 원을 그리세요.
crash|충돌, 충돌하다|My computer crashed again.|컴퓨터가 또 멈췄어요.
depth|깊이|What's the depth of the pool?|수영장 깊이가 얼마예요?
deputy|부-, 대리|She's the deputy manager.|그녀는 부지배인이에요.
electronic|전자의|I have an electronic ticket.|전자 항공권이 있어요.
error|오류|I got an error message.|오류 메시지가 떴어요.
existence|존재|I didn't know of its existence.|그게 있는 줄 몰랐어요.
expression|표현, 표정|This is a useful expression.|유용한 표현이에요.
interior|내부, 실내|The interior of the car is clean.|차 내부가 깨끗해요.
joy|기쁨|She cried with joy.|그녀는 기뻐서 울었어요.
maintenance|유지 보수|The elevator is under maintenance.|엘리베이터가 점검 중이에요.
manner|방식, 태도|Good manners are important.|예의 바른 태도는 중요해요.
mate|친구, 짝|He's an old school mate.|그는 옛 학교 친구예요.
nearby|근처에|Is there a pharmacy nearby?|근처에 약국이 있나요?
origin|기원, 출신|What's the origin of this word?|이 단어의 기원은 뭐예요?
panel|판, 토론단|We put solar panels on the roof.|지붕에 태양 전지판을 달았어요.
personality|성격|She has a bright personality.|그녀는 성격이 밝아요.
prepare|준비하다|I'm preparing dinner.|저녁을 준비하고 있어요.
relief|안도|What a relief!|정말 다행이에요!
resistance|저항|There was resistance to the plan.|그 계획에 저항이 있었어요.
retail|소매|The retail price is ten dollars.|소매가는 10달러예요.
shame|아쉬운 일, 수치|What a shame!|정말 아쉽네요!
somewhat|다소|I'm somewhat confused.|조금 헷갈려요.
surely|분명히|Surely he'll understand.|분명 그는 이해할 거예요.
concert|콘서트|The concert was amazing.|콘서트가 굉장했어요.
factory|공장|He works at a factory.|그는 공장에서 일해요.
tip|팁, 조언|Should I leave a tip?|팁을 줘야 하나요?
attend|참석하다|I can't attend the meeting.|회의에 참석할 수 없어요.
noise|소음|What's that noise?|저 소리는 뭐예요?
manage|관리하다, 해내다|I managed to finish on time.|간신히 제시간에 끝냈어요.
weapon|무기|The police found a weapon.|경찰이 무기를 찾았어요.
absolute|완전한, 절대적인|It was an absolute disaster.|완전히 엉망이었어요.
advertising|광고|She works in advertising.|그녀는 광고 일을 해요.
cable|전선, 케이블|Where's the charging cable?|충전선 어디 있어요?
calm|차분한|Please stay calm.|침착하세요.
championship|선수권 대회|They won the championship.|그들이 선수권에서 우승했어요.
client|고객|I have a client meeting at two.|2시에 고객 회의가 있어요.
constant|끊임없는|The constant noise bothers me.|끊임없는 소음이 거슬려요.
dumb|바보 같은|That was a dumb question.|바보 같은 질문이었어요.
empire|제국|The empire lasted 500 years.|그 제국은 500년 동안 이어졌어요.
expansion|확장|The company is planning an expansion.|회사가 확장을 계획하고 있어요.
heavily|심하게|It's raining heavily.|비가 심하게 와요.
hide|숨기다, 숨다|The cat is hiding under the bed.|고양이가 침대 밑에 숨어 있어요.
incident|사건|The incident happened at night.|사건은 밤에 일어났어요.
sight|시력, 광경|It was a beautiful sight.|아름다운 광경이었어요.
significantly|크게, 상당히|Sales went up significantly.|매출이 크게 올랐어요.
widely|널리|English is widely spoken here.|여기서는 영어가 널리 쓰여요.
worldwide|전 세계에|The song is popular worldwide.|그 노래는 전 세계에서 인기예요.
exciting|신나는|That sounds exciting. How big is the team?|흥미롭네요. 팀은 몇 명인가요?
baseball|야구|Let's watch the baseball game.|야구 경기를 봐요.
print|출력하다|Can you print this?|이거 출력해 줄 수 있어요?
quit|그만두다|I quit my job.|직장을 그만뒀어요.
attractive|매력적인|That's an attractive offer.|매력적인 제안이네요.
broad|넓은|He has broad shoulders.|그는 어깨가 넓어요.
closely|면밀히|Look closely at the picture.|그림을 자세히 보세요.
constantly|끊임없이|My phone rings constantly.|전화가 끊임없이 울려요.
contest|대회|I entered a cooking contest.|요리 대회에 나갔어요.
hardly|거의 ~ 않다|I can hardly hear you.|거의 안 들려요.
height|높이, 키|What's your height?|키가 얼마예요?
loud|시끄러운|The music is too loud.|음악 소리가 너무 커요.
marine|해양의|She studies marine life.|그녀는 해양 생물을 연구해요.
motor|모터|The motor stopped working.|모터가 멈췄어요.
officially|공식적으로|It's officially summer.|이제 정말 여름이에요.
peak|절정, 꼭대기|Avoid peak hours.|붐비는 시간은 피하세요.
portion|1인분, 부분|The portions are huge here.|여기는 양이 아주 많아요.
princess|공주|The princess lived in a tower.|공주는 탑에 살았어요.
protein|단백질|Eggs are full of protein.|달걀에는 단백질이 많아요.
raw|날것의|I can't eat raw fish.|저는 날생선을 못 먹어요.
reform|개혁|We need education reform.|교육 개혁이 필요해요.
respond|응답하다|He didn't respond to my email.|그는 제 이메일에 답하지 않았어요.
retirement|은퇴|My father is enjoying retirement.|아버지는 은퇴 생활을 즐기고 계세요.
secondary|부차적인, 중등의|The price is secondary.|가격은 부차적이에요.
solar|태양의|This light uses solar energy.|이 전등은 태양 에너지를 써요.
somehow|어떻게든|We'll get there somehow.|어떻게든 도착할 거예요.
ultimate|최종적인, 최고의|My ultimate goal is to live abroad.|제 최종 목표는 해외에 사는 거예요.
unknown|알려지지 않은|The cause is unknown.|원인은 알려지지 않았어요.
cake|케이크|I like cake.|나는 케이크가 좋아.
sample|샘플, 견본|Can I try a sample?|시식해 볼 수 있을까요?
burn|화상, 데다|I burned my hand this morning.|오늘 아침에 손을 데었어요.
anniversary|기념일|Today is our anniversary.|오늘이 우리 기념일이에요.
destroy|파괴하다|The fire destroyed the house.|불이 그 집을 다 태웠어요.
conduct|실시하다|They conducted a survey.|그들은 설문 조사를 했어요.
decade|10년|I've lived here for a decade.|여기서 10년을 살았어요.
automatically|자동으로|The door opens automatically.|문은 자동으로 열려요.
battery|배터리|My battery is dying.|배터리가 다 돼 가요.
blind|눈먼, 블라인드|Please close the blinds.|블라인드를 내려 주세요.
breath|숨|Take a deep breath.|숨을 깊이 들이마시세요.
brief|짧은|I'll be brief.|짧게 말할게요.
chest|가슴|I have pain in my chest.|가슴이 아파요.
debut|데뷔|The band made its debut in May.|그 밴드는 5월에 데뷔했어요.
engaged|약혼한|They got engaged last week.|그들은 지난주에 약혼했어요.
external|외부의|Save it on an external drive.|외장 드라이브에 저장하세요.
fantasy|공상, 판타지|I enjoy fantasy novels.|저는 판타지 소설을 즐겨 읽어요.
grab|움켜잡다|Let's grab some lunch.|간단히 점심 먹어요.
immediate|즉각적인|I need an immediate answer.|바로 답이 필요해요.
introduction|소개|Let me make a short introduction.|간단히 소개하겠습니다.
license|면허증|Can I see your driver's license?|운전면허증을 볼 수 있을까요?
paint|페인트를 칠하다, 그리다|We painted the wall blue.|벽을 파랗게 칠했어요.
presidential|대통령의|The presidential election is in May.|대통령 선거는 5월이에요.
principal|교장, 주요한|The principal spoke to the parents.|교장 선생님이 학부모에게 말했어요.
recognize|알아보다|I didn't recognize you!|못 알아봤어요!
regularly|규칙적으로|I exercise regularly.|저는 규칙적으로 운동해요.
steam|증기|Steam is coming from the pot.|냄비에서 김이 나요.
survive|살아남다|Only two people survived.|두 사람만 살아남았어요.
therapy|치료, 요법|Music therapy helped her.|음악 치료가 그녀에게 도움이 됐어요.
witness|목격자|Was there any witness?|목격자가 있었나요?
pink|분홍색|I like pink.|나는 분홍색이 좋아.
aim|목표, 겨냥하다|My aim is to speak fluently.|제 목표는 유창하게 말하는 거예요.
campus|교정, 캠퍼스|The campus is beautiful in spring.|봄에는 교정이 아름다워요.
cap|모자, 뚜껑|He's wearing a baseball cap.|그는 야구 모자를 쓰고 있어요.
childhood|어린 시절|I had a happy childhood.|행복한 어린 시절을 보냈어요.
clinical|임상의|The drug is in clinical trials.|그 약은 임상 시험 중이에요.
commander|사령관|The commander gave the order.|사령관이 명령을 내렸어요.
comparison|비교|There's no comparison.|비교가 안 돼요.
defeat|패배시키다|They defeated the champions.|그들이 챔피언을 이겼어요.
democracy|민주주의|Voting is the heart of democracy.|투표는 민주주의의 핵심이에요.
detailed|상세한|I need a detailed map.|상세한 지도가 필요해요.
entitled|자격이 있는|You're entitled to a refund.|환불받을 자격이 있으세요.
exact|정확한|What's the exact time?|정확히 몇 시예요?
injured|다친|Was anyone injured?|다친 사람이 있나요?
musical|음악의, 뮤지컬|We saw a musical last night.|어젯밤에 뮤지컬을 봤어요.
nose|코|My nose is running.|콧물이 나요.
recording|녹음|Listen to the recording.|녹음을 들어 보세요.
swear|맹세하다, 욕하다|I swear I didn't do it.|맹세코 제가 안 했어요.
valuable|귀중한|Keep your valuable items safe.|귀중품을 안전하게 보관하세요.
wealth|부, 재산|Health is better than wealth.|건강이 재산보다 나아요.
wise|현명한|That was a wise choice.|현명한 선택이었어요.
tie|넥타이, 묶다|He's wearing a red tie.|그는 빨간 넥타이를 맸어요.
fee|수수료, 요금|Is there an entrance fee?|입장료가 있나요?
lock|자물쇠, 잠그다|Did you lock the door?|문 잠갔어요?
trend|추세|It's the latest trend.|최신 유행이에요.
comedy|코미디|I want to watch a comedy.|코미디를 보고 싶어요.
quote|견적, 인용하다|Can you give me a quote?|견적을 받을 수 있을까요?
suspect|의심하다, 용의자|I suspect he's lying.|그가 거짓말하는 것 같아요.
plastic|플라스틱|I don't need a plastic bag.|비닐봉지는 필요 없어요.
employee|직원|We have fifty employees.|직원이 50명 있어요.
operate|작동하다, 운영하다|How do you operate this machine?|이 기계는 어떻게 작동해요?
contain|포함하다|Does this contain nuts?|여기에 견과류가 들어 있나요?
convention|대회, 관습|The convention is held every year.|그 대회는 매년 열려요.
fairly|꽤, 공정하게|It's fairly easy.|꽤 쉬워요.
gang|무리, 패거리|The whole gang is here.|다들 모였네요.
inner|안쪽의|She has great inner strength.|그녀는 내면이 아주 강해요.
monthly|매월의|My monthly rent went up.|월세가 올랐어요.
outstanding|뛰어난|Your performance was outstanding.|공연이 뛰어났어요.
permission|허락|Ask your parents for permission.|부모님께 허락을 받으세요.
reply|답장하다|Please reply by Friday.|금요일까지 답해 주세요.
rid|없애다|I want to get rid of this sofa.|이 소파를 없애고 싶어요.
visual|시각의|I'm a visual learner.|저는 눈으로 보며 배우는 편이에요.
wheel|바퀴|The wheel came off.|바퀴가 빠졌어요.
tower|탑|The tower is 200 meters tall.|그 탑은 높이가 200미터예요.
shoulder|어깨|My shoulder hurts when I lift my arm.|팔을 들면 어깨가 아파요.
lift|들어 올리다|Can you lift this box?|이 상자 들 수 있어요?
neighborhood|동네|I love this neighborhood.|이 동네가 정말 좋아요.
graduate|졸업하다|I graduated in 2019.|2019년에 졸업했습니다.
equivalent|동등한 것, 같은|One mile is equivalent to 1.6 kilometers.|1마일은 1.6킬로미터와 같아요.
approval|승인|I need my boss's approval.|상사의 승인이 필요해요.
document|문서|I lost an important document.|중요한 문서를 잃어버렸어요.
tradition|전통|It's a family tradition.|우리 집 전통이에요.
barely|간신히, 거의 ~ 않다|I barely slept last night.|어젯밤 거의 못 잤어요.
bush|덤불|The ball is in the bushes.|공이 덤불 속에 있어요.
cabinet|수납장|The cups are in the cabinet.|컵은 수납장에 있어요.
coal|석탄|They stopped using coal.|그들은 석탄을 그만 썼어요.
contemporary|현대의|I like contemporary art.|저는 현대 미술을 좋아해요.
criticism|비판|He can't take criticism.|그는 비판을 못 받아들여요.
effectively|효과적으로|Use your time effectively.|시간을 효과적으로 쓰세요.
extensive|광범위한|The fire caused extensive damage.|화재 피해가 광범위했어요.
formation|형성|We learned about cloud formation.|구름의 형성을 배웠어요.
gallery|미술관|The gallery is free on Sundays.|그 미술관은 일요일에 무료예요.
historic|역사적으로 중요한|It was a historic moment.|역사적인 순간이었어요.
hunt|사냥하다, 찾다|I'm hunting for a new job.|새 일자리를 찾고 있어요.
improvement|개선, 향상|I can see a big improvement.|크게 나아진 게 보여요.
inch|인치|My TV is 50 inches.|제 TV는 50인치예요.
initially|처음에|I initially said no.|처음에는 싫다고 했어요.
junior|하급의, 후배|She's a junior designer.|그녀는 신입급 디자이너예요.
jury|배심원단|The jury found him guilty.|배심원단은 유죄로 판단했어요.
monster|괴물|My son is afraid of monsters.|아들이 괴물을 무서워해요.
philosophy|철학|He teaches philosophy.|그는 철학을 가르쳐요.
pride|자부심|She takes pride in her work.|그녀는 자기 일에 자부심을 가져요.
settlement|합의, 정착지|They reached a settlement.|그들은 합의에 이르렀어요.
surrounding|주변의|The surrounding area is quiet.|주변 지역은 조용해요.
tone|어조, 음색|I don't like your tone.|그 말투가 마음에 안 들어요.
topic|주제|Let's move on to the next topic.|다음 주제로 넘어갑시다.
universal|보편적인|Music is a universal language.|음악은 만국 공통어예요.
vast|광대한|The desert is vast.|사막은 광대해요.
appointment|약속, 예약|I have an appointment at three.|3시에 예약이 있어요.
speaker|스피커|The speaker isn't working.|스피커가 안 돼요.
highway|고속도로|We could take the highway, but there's a toll.|고속도로로 가도 되는데 통행료가 있어요.
celebrate|축하하다|Let's celebrate!|축하해요, 우리!
repeat|반복하다|Could you repeat that?|다시 한번 말씀해 주시겠어요?
rough|거친, 대략의|The road is rough.|길이 울퉁불퉁해요.
chocolate|초콜릿|I can't stop eating chocolate.|초콜릿을 계속 먹게 돼요.
earn|벌다|How much do you earn?|얼마나 버세요?
finger|손가락|I cut my finger.|손가락을 베었어요.
auto|자동차의|He works at an auto repair shop.|그는 자동차 정비소에서 일해요.
consistent|일관된|Be consistent with your practice.|꾸준히 연습하세요.
grey|회색의|The sky is grey today.|오늘은 하늘이 회색이에요.
ignore|무시하다|Just ignore him.|그냥 무시하세요.
meanwhile|그동안|Meanwhile, I'll set the table.|그동안 제가 상을 차릴게요.
naturally|자연스럽게|Just speak naturally.|그냥 자연스럽게 말하세요.
necessarily|반드시|That's not necessarily true.|꼭 그런 건 아니에요.
partnership|동업, 협력 관계|They formed a partnership.|그들은 동업 관계를 맺었어요.
percentage|비율|What percentage of people agreed?|몇 퍼센트가 동의했나요?
pocket|주머니|My keys are in my pocket.|열쇠가 주머니에 있어요.
primarily|주로|We primarily sell shoes.|우리는 주로 신발을 팔아요.
regardless|~에 상관없이|I'm going regardless of the weather.|날씨와 상관없이 갈 거예요.
relative|친척, 상대적인|I'm visiting my relatives.|친척 집에 갈 거예요.
rescue|구조하다|Firefighters rescued the cat.|소방관이 고양이를 구했어요.
rush|서두르다|Don't rush. We have time.|서두르지 마요. 시간 있어요.
sharp|날카로운, 정각에|Be careful, the knife is sharp.|조심해요, 칼이 날카로워요.
temporary|일시적인|It's only a temporary job.|그냥 임시로 하는 일이에요.
trick|속임수, 요령|Do you know any card tricks?|카드 마술 할 줄 알아요?
pants|바지|These pants are too long.|이 바지는 너무 길어요.
soccer|축구|Have you ever been to a soccer game?|축구 경기에 가 본 적 있어요?
meal|식사|It was a great meal.|훌륭한 식사였어요.
stable|안정적인|I want a stable job.|안정적인 직업을 원해요.
practical|현실적인, 실용적인|I need a practical gift.|실용적인 선물이 필요해요.
occur|발생하다|When did the accident occur?|사고가 언제 일어났나요?
technique|기법|This is a simple technique.|이건 간단한 기법이에요.
audio|음성, 오디오|The audio is not clear.|음성이 또렷하지 않아요.
bone|뼈|The dog is chewing a bone.|개가 뼈를 씹고 있어요.
chamber|방, 회의실|The king slept in this chamber.|왕이 이 방에서 잤어요.
circuit|회로|The circuit is broken.|회로가 끊어졌어요.
clothing|의류|Bring warm clothing.|따뜻한 옷을 가져오세요.
complicated|복잡한|The rules are too complicated.|규칙이 너무 복잡해요.
confused|혼란스러운|I'm a little confused.|조금 헷갈려요.
defend|방어하다|She always defends her brother.|그녀는 늘 남동생 편을 들어요.
everyday|일상의|These are my everyday shoes.|이건 제가 매일 신는 신발이에요.
extent|정도, 범위|I agree to some extent.|어느 정도는 동의해요.
format|형식|What format is the file?|파일이 어떤 형식이에요?
gap|틈, 차이|Mind the gap.|틈새를 조심하세요.
healthcare|의료|Healthcare is expensive there.|그곳은 의료비가 비싸요.
household|가정|Who does the household chores?|집안일은 누가 해요?
immigration|이민, 출입국 심사|The line at immigration was long.|출입국 심사 줄이 길었어요.
impressive|인상적인|Your English is impressive.|영어 실력이 인상적이네요.
membership|회원 자격|I canceled my gym membership.|헬스장 회원권을 해지했어요.
mount|오르다, 산|He mounted the horse.|그는 말에 올라탔어요.
proposal|제안|We accepted their proposal.|그들의 제안을 받아들였어요.
province|도, 지방|Which province are you from?|어느 도에서 오셨어요?
recognition|인정, 인식|She deserves more recognition.|그녀는 더 인정받아야 해요.
reputation|평판|The hospital has a good reputation.|그 병원은 평판이 좋아요.
shortly|곧|The bus will arrive shortly.|버스가 곧 도착합니다.
strongly|강하게|I strongly agree.|강력히 동의해요.
mirror|거울|Look in the mirror.|거울을 보세요.
fishing|낚시|I enjoy fishing with my dad.|저는 아버지와 낚시하는 걸 즐겨요.
thin|얇은, 마른|The walls are thin.|벽이 얇아요.
gate|탑승구, 문|Which gate is it?|몇 번 탑승구예요?
chart|차트, 도표|Look at this chart.|이 도표를 보세요.
harm|해, 피해|It won't do any harm.|해롭지 않을 거예요.
lesson|교훈, 수업|I learned a lesson.|교훈을 얻었어요.
establish|설립하다|The company was established in 1990.|그 회사는 1990년에 설립됐어요.
element|요소|Trust is a key element.|신뢰는 핵심 요소예요.
soldier|군인|The soldiers marched together.|군인들이 함께 행진했어요.
adventure|모험|Life is an adventure.|인생은 모험이에요.
assessment|평가|The assessment takes an hour.|평가는 한 시간 걸려요.
atmosphere|분위기|I love the atmosphere here.|여기 분위기가 정말 좋아요.
awful|끔찍한|The coffee tastes awful.|커피 맛이 끔찍해요.
belief|믿음|It's a common belief.|그건 흔한 믿음이에요.
bound|~할 것이 틀림없는, ~행의|This train is bound for Seoul.|이 기차는 서울행이에요.
carefully|조심스럽게|Drive carefully.|조심해서 운전하세요.
cloud|구름|There isn't a cloud in the sky.|하늘에 구름 한 점 없어요.
contrast|대조|The contrast is very clear.|차이가 아주 뚜렷해요.
elsewhere|다른 곳에서|You can find it cheaper elsewhere.|다른 데서 더 싸게 살 수 있어요.
founder|설립자|He's the founder of the company.|그가 회사 설립자예요.
gear|장비, 기어|I packed my camping gear.|캠핑 장비를 쌌어요.
hip|엉덩이, 골반|She fell and hurt her hip.|그녀는 넘어져 골반을 다쳤어요.
infrastructure|기반 시설|The city has good infrastructure.|그 도시는 기반 시설이 좋아요.
moral|도덕적인|It's a moral question.|그건 도덕적인 문제예요.
offensive|불쾌한|That joke was offensive.|그 농담은 불쾌했어요.
poverty|가난|Many families live in poverty.|많은 가정이 가난하게 살아요.
railway|철도|The railway station is old.|그 기차역은 오래됐어요.
ridiculous|말도 안 되는|That's ridiculous!|말도 안 돼요!
server|서버, 종업원|The server is down.|서버가 멈췄어요.
shock|충격|The news was a shock.|그 소식은 충격이었어요.
silence|침묵|We sat in silence.|우리는 말없이 앉아 있었어요.
superior|우수한|This one is superior in quality.|이게 품질이 더 우수해요.
transition|전환, 변화|The transition was smooth.|전환이 순조로웠어요.
violent|폭력적인|The movie is too violent.|그 영화는 너무 폭력적이에요.
loose|헐렁한|These pants are loose.|이 바지는 헐렁해요.
thick|두꺼운|This book is thick.|이 책은 두꺼워요.
extension|내선 번호|My extension is 204.|제 내선 번호는 204예요.
argue|주장하다, 다투다|Let's not argue.|다투지 맙시다.
package|소포|My package hasn't arrived.|소포가 안 왔어요.
sensitive|민감한|I have sensitive skin.|저는 피부가 민감해요.
select|선택하다|Select your language.|언어를 선택하세요.
refer|참고하다, 가리키다|Please refer to page five.|5쪽을 참고하세요.
suffer|고통받다|He suffers from back pain.|그는 허리 통증에 시달려요.
actress|여배우|The actress won a big prize.|그 여배우는 큰 상을 탔어요.
administrative|행정의|I do administrative work.|저는 행정 업무를 해요.
alongside|나란히, 함께|I worked alongside him for years.|저는 그와 몇 년간 함께 일했어요.
angel|천사|She sleeps like an angel.|그녀는 천사처럼 자요.
anxiety|불안|Deep breathing helps with anxiety.|심호흡은 불안에 도움이 돼요.
bonus|보너스, 상여금|We got a year-end bonus.|연말 상여금을 받았어요.
castle|성|We visited an old castle.|오래된 성을 방문했어요.
charity|자선 단체|I give money to charity.|저는 자선 단체에 기부해요.
discovery|발견|It was an important discovery.|중요한 발견이었어요.
encourage|격려하다|My parents encouraged me.|부모님이 저를 격려해 주셨어요.
flash|번쩍임, 플래시|Don't use a flash here.|여기서는 플래시를 쓰지 마세요.
formal|격식을 차린|Is it a formal dinner?|격식 있는 저녁 식사인가요?
fort|요새|The old fort is on the hill.|오래된 요새가 언덕에 있어요.
gross|역겨운, 총계의|That smells gross.|냄새가 역겨워요.
innocent|죄 없는|He says he's innocent.|그는 결백하다고 말해요.
math|수학|I was bad at math.|저는 수학을 못했어요.
mystery|수수께끼|It's still a mystery.|아직도 수수께끼예요.
palace|궁전|The palace is open to visitors.|궁전은 방문객에게 열려 있어요.
pet|반려동물|Do you have any pets?|반려동물이 있나요?
protest|시위, 항의하다|There was a protest downtown.|시내에서 시위가 있었어요.
publication|출판물|The publication comes out monthly.|그 출판물은 매달 나와요.
rating|평점|This restaurant has a high rating.|이 식당은 평점이 높아요.
respectively|각각|They are six and nine, respectively.|그들은 각각 여섯 살, 아홉 살이에요.
silent|조용한|The room was silent.|방이 조용했어요.
successfully|성공적으로|Your order was placed successfully.|주문이 잘 접수됐습니다.
temple|절, 사원|We stayed at a temple.|우리는 절에서 묵었어요.
unusual|특이한|That's an unusual name.|특이한 이름이네요.
woods|숲|We walked in the woods.|우리는 숲속을 걸었어요.
photography|사진|I'd like to try photography.|사진을 해 보고 싶어요.
compare|비교하다|Compare the prices first.|먼저 가격을 비교하세요.
trail|산길|This trail is easy.|이 산길은 쉬워요.
penalty|위약금, 벌칙|Is there a penalty for canceling?|취소하면 위약금이 있나요?
acid|산|Lemons contain acid.|레몬에는 산이 들어 있어요.
formula|공식|I can't remember the formula.|공식이 기억나지 않아요.
curious|궁금한|I'm just curious.|그냥 궁금해서요.
hungry|배고픈|I'm so hungry!|배가 너무 고파요!
gray|회색|He wore a gray coat.|그는 회색 외투를 입었어요.
assault|폭행|He was arrested for assault.|그는 폭행으로 체포됐어요.
awareness|인식|We need to raise awareness.|인식을 높여야 해요.
badly|심하게, 나쁘게|I slept badly last night.|어젯밤 잠을 설쳤어요.
bath|목욕|I took a hot bath.|뜨거운 물로 목욕했어요.
chase|쫓다|The dog chased the cat.|개가 고양이를 쫓았어요.
concrete|구체적인, 콘크리트|We need a concrete plan.|구체적인 계획이 필요해요.
deeply|깊이|I'm deeply sorry.|깊이 사과드립니다.
explanation|설명|That's a good explanation.|좋은 설명이네요.
exposure|노출|Avoid too much sun exposure.|햇빛을 너무 많이 쬐지 마세요.
fiction|소설, 허구|I mostly read fiction.|저는 주로 소설을 읽어요.
happiness|행복|Money can't buy happiness.|돈으로 행복을 살 수 없어요.
horrible|끔찍한|The weather was horrible.|날씨가 끔찍했어요.
ideal|이상적인|This place is ideal for children.|여기는 아이들에게 이상적이에요.
legend|전설|He's a legend in baseball.|그는 야구계의 전설이에요.
mini|작은, 소형의|The room has a mini fridge.|방에 작은 냉장고가 있어요.
mood|기분, 분위기|I'm in a good mood.|기분이 좋아요.
muscle|근육|My muscles are sore.|근육이 아파요.
passion|열정|She has a passion for cooking.|그녀는 요리에 열정이 있어요.
pleased|기쁜|I'm pleased with the result.|결과에 만족해요.
procedure|절차|What's the procedure?|절차가 어떻게 되나요?
producer|제작자, 생산자|He's a music producer.|그는 음악 프로듀서예요.
rank|순위, 계급|She ranked first in her class.|그녀는 반에서 1등을 했어요.
retired|은퇴한|My parents are retired.|부모님은 은퇴하셨어요.
sand|모래|The sand is hot.|모래가 뜨거워요.
shadow|그림자|I saw a shadow on the wall.|벽에 그림자가 보였어요.
tag|꼬리표|Check the price tag.|가격표를 확인하세요.
tape|테이프|Do you have some tape?|테이프 있어요?
thread|실|I need a needle and thread.|바늘과 실이 필요해요.
wage|임금|The minimum wage went up.|최저 임금이 올랐어요.
arrival|도착|What's the arrival time?|도착 시간이 언제예요?
guarantee|보장하다|I can't guarantee it.|보장할 수는 없어요.
replacement|교체품, 대신할 사람|I need a replacement key.|새 열쇠로 바꿔야 해요.
worker|일하는 사람, 노동자|The factory has 200 workers.|공장에 직원이 200명 있어요.
reveal|드러내다|She revealed her secret.|그녀는 비밀을 밝혔어요.
avenue|큰길, -가|The store is on Fifth Avenue.|가게는 5번가에 있어요.
commissioner|위원, 청장|The police commissioner spoke first.|경찰청장이 먼저 말했어요.
commitment|헌신, 약속|Thank you for your commitment.|헌신해 주셔서 감사합니다.
helpful|도움이 되는|That was very helpful.|큰 도움이 됐어요.
horror|공포|I can't watch horror movies.|공포 영화는 못 봐요.
output|생산량, 출력|The factory doubled its output.|공장이 생산량을 두 배로 늘렸어요.
pitch|던지다, 음의 높이|He pitched the whole game.|그는 경기 내내 공을 던졌어요.
plain|무늬 없는, 평범한|I'd like a plain shirt.|무늬 없는 셔츠를 주세요.
rear|뒤쪽의|Use the rear door.|뒷문을 이용하세요.
romantic|낭만적인|It was a romantic evening.|낭만적인 저녁이었어요.
strategic|전략적인|It was a strategic decision.|그건 전략적인 결정이었어요.
welfare|복지|We care about animal welfare.|우리는 동물 복지를 중요하게 생각해요.
wire|전선, 철사|Don't touch that wire.|저 전선을 만지지 마세요.
label|라벨, 표시|Read the label first.|먼저 라벨을 읽으세요.
confident|자신 있는|You sound confident.|자신 있어 보여요.
electricity|전기|The electricity went out.|전기가 나갔어요.
custom|관습, 맞춤의|It's a Korean custom.|그건 한국의 관습이에요.
capture|붙잡다, 담아내다|This photo captures the moment.|이 사진은 그 순간을 담고 있어요.
afterwards|나중에, 그 후에|We had coffee afterwards.|그 후에 커피를 마셨어요.
alright|괜찮은|Are you alright?|괜찮아요?
anger|분노|He couldn't hide his anger.|그는 화를 감추지 못했어요.
architecture|건축|I love old architecture.|저는 옛 건축을 좋아해요.
assist|돕다|How may I assist you?|어떻게 도와드릴까요?
behalf|~을 대신하여|I'm calling on behalf of Mr. Kim.|김 선생님을 대신해 전화드렸어요.
ceremony|의식, 식|The ceremony starts at eleven.|식은 11시에 시작해요.
comic|만화, 웃기는|He reads comic books every day.|그는 매일 만화책을 읽어요.
designer|디자이너|She's a web designer.|그녀는 웹 디자이너예요.
diamond|다이아몬드|The ring has a small diamond.|반지에 작은 다이아몬드가 있어요.
economics|경제학|He studied economics.|그는 경제학을 공부했어요.
electrical|전기의|There's an electrical problem.|전기 문제가 있어요.
essentially|본질적으로|They're essentially the same.|둘은 본질적으로 같아요.
ghost|유령|Do you believe in ghosts?|유령을 믿어요?
hockey|하키|Canadians love ice hockey.|캐나다 사람들은 아이스하키를 좋아해요.
hunting|사냥|Hunting is not allowed here.|여기서 사냥은 금지예요.
kit|용품 세트|I bought a sewing kit.|반짇고리를 샀어요.
lab|실험실|She's working in the lab.|그녀는 실험실에서 일하고 있어요.
newly|새로|This is a newly opened cafe.|새로 문을 연 카페예요.
odd|이상한, 홀수의|That's odd.|이상하네요.
ordinary|평범한|It was an ordinary day.|평범한 날이었어요.
participate|참가하다|Everyone can participate.|누구나 참가할 수 있어요.
prayer|기도|She said a short prayer.|그녀는 짧게 기도했어요.
rarely|드물게|I rarely eat out.|저는 외식을 거의 안 해요.
soil|흙|Plant the seeds in soft soil.|부드러운 흙에 씨앗을 심으세요.
solve|풀다, 해결하다|We solved the problem.|문제를 해결했어요.
ugly|못생긴, 보기 흉한|That's an ugly building.|보기 흉한 건물이네요.
virus|바이러스|The virus spreads quickly.|그 바이러스는 빨리 퍼져요.
trash|쓰레기|Take out the trash, please.|쓰레기 좀 내다 버려 주세요.
belt|벨트|I need a black belt.|검은 벨트가 필요해요.
stomach|배, 위|My stomach hurts.|배가 아파요.
skill|기술, 능력|I want to learn new skills.|새로운 기술을 배우고 싶어요.
nervous|긴장한|I'm a little nervous.|조금 긴장돼요.
efficient|효율적인|This way is more efficient.|이 방법이 더 효율적이에요.
disappointed|실망한|I was disappointed with the food.|음식에 실망했어요.
institution|기관|A bank is a financial institution.|은행은 금융 기관이에요.
aspect|측면|I like every aspect of my job.|제 일의 모든 면이 좋아요.
boost|끌어올리다|Coffee boosts my energy.|커피는 기운을 북돋아 줘요.
bureau|사무국|Ask at the tourist bureau.|관광 안내소에 물어보세요.
comfort|편안함, 위로|I care about comfort.|저는 편안함을 중요하게 여겨요.
crack|금, 갈라지다|My phone screen cracked.|전화 화면에 금이 갔어요.
deck|갑판, 테라스|We had breakfast on the deck.|테라스에서 아침을 먹었어요.
dragon|용|The story has a friendly dragon.|그 이야기에는 친절한 용이 나와요.
dramatic|극적인|It was a dramatic change.|극적인 변화였어요.
evolution|진화|We learned about evolution.|우리는 진화를 배웠어요.
illness|병|He's recovering from an illness.|그는 병에서 회복하고 있어요.
inspiration|영감|Nature is my inspiration.|자연은 제 영감이에요.
knife|칼|I need a sharp knife.|잘 드는 칼이 필요해요.
lately|최근에|I've been busy lately.|요즘 바빴어요.
lowest|가장 낮은|This is our lowest price.|이게 저희 최저가예요.
memorial|기념의, 기념관|We visited the war memorial.|전쟁 기념관을 방문했어요.
minority|소수|Only a minority agreed.|소수만 동의했어요.
promotion|승진, 판촉|Congratulations on your promotion!|승진 축하해요!
rail|난간, 철도|Hold the rail, please.|난간을 잡으세요.
root|뿌리|The tree has deep roots.|그 나무는 뿌리가 깊어요.
saint|성인|The church is named after a saint.|그 교회는 성인의 이름을 땄어요.
steal|훔치다|Someone stole my wallet.|누가 제 지갑을 훔쳤어요.
telephone|전화기|May I use your telephone?|전화를 써도 될까요?
dust|먼지|There's dust on the shelf.|선반에 먼지가 있어요.
repair|수리, 수리하다|Can you repair my bike?|제 자전거를 수리해 주실 수 있나요?
priority|우선순위|Family is my top priority.|가족이 저의 최우선이에요.
whereas|반면에|She's quiet, whereas her sister is loud.|그녀는 조용한 반면 언니는 시끄러워요.
obtain|얻다|How do I obtain a visa?|비자는 어떻게 얻나요?
alliance|동맹|The two countries formed an alliance.|두 나라가 동맹을 맺었어요.
annoying|짜증 나는|That noise is annoying.|저 소리가 짜증 나요.
bid|입찰하다|I bid fifty dollars.|50달러를 불렀어요.
buddy|친구|He's my gym buddy.|그는 제 운동 친구예요.
congratulations|축하합니다|Congratulations on your new job!|새 직장을 축하해요!
crystal|수정, 크리스털|The water is crystal clear.|물이 수정처럼 맑아요.
decent|괜찮은|It's a decent hotel.|괜찮은 호텔이에요.
decline|감소하다, 거절하다|He declined the invitation.|그는 초대를 거절했어요.
desert|사막|It never snows in this desert.|이 사막에는 눈이 안 와요.
elite|최상류층, 정예의|She's an elite athlete.|그녀는 최정상급 선수예요.
forth|앞으로, 밖으로|He walked back and forth.|그는 왔다 갔다 했어요.
hop|깡충 뛰다|The rabbit hopped away.|토끼가 깡충깡충 뛰어갔어요.
insane|미친, 엄청난|The prices are insane.|가격이 말도 안 돼요.
layer|층, 겹|Wear several layers.|옷을 여러 겹 입으세요.
marry|결혼하다|Will you marry me?|나랑 결혼해 줄래요?
nowhere|아무 데도 ~ 없다|There's nowhere to sit.|앉을 데가 없어요.
organic|유기농의|Is this milk organic?|이 우유는 유기농인가요?
ownership|소유권|They share ownership of the house.|그들은 집을 공동 소유해요.
poetry|시|She writes poetry.|그녀는 시를 써요.
pot|냄비|Boil water in a big pot.|큰 냄비에 물을 끓이세요.
pray|기도하다|I'll pray for you.|당신을 위해 기도할게요.
rugby|럭비|He played rugby at school.|그는 학교에서 럭비를 했어요.
sake|~을 위함|Do it for your own sake.|자신을 위해 하세요.
sheet|시트, 종이 한 장|Please change the sheets.|시트를 갈아 주세요.
spiritual|정신적인|It was a spiritual experience.|영적인 경험이었어요.
string|끈, 줄|Tie the box with string.|상자를 끈으로 묶으세요.
sudden|갑작스러운|There was a sudden noise.|갑자기 소리가 났어요.
vacation|휴가|I'm on vacation this week.|이번 주는 휴가예요.
butter|버터|Put some butter on the bread.|빵에 버터를 바르세요.
downtown|시내, 시내로|Which bus goes downtown?|시내로 가는 버스가 어느 거예요?
delay|지연|The delay was caused by rain.|지연은 비 때문에 생겼습니다.
conclusion|결론|What's your conclusion?|결론이 뭐예요?
hire|채용하다|They hired me!|저 채용됐어요!
confirm|확인하다, 확정하다|I'd like to confirm my reservation.|예약을 확인하고 싶어요.
landing|착륙|It was a smooth landing.|부드러운 착륙이었어요.
smooth|매끄러운|Her skin is smooth.|그녀의 피부는 매끄러워요.
recall|기억해 내다, 회수|I can't recall his name.|그의 이름이 기억나지 않아요.
resource|자원|Water is a precious resource.|물은 귀중한 자원이에요.
associate|연관 짓다, 동료|I associate summer with the sea.|저는 여름 하면 바다가 떠올라요.
discover|발견하다|I discovered a nice cafe.|좋은 카페를 발견했어요.
citizen|시민|She's a Canadian citizen.|그녀는 캐나다 시민이에요.
refuse|거절하다|He refused my offer.|그는 제 제안을 거절했어요.
abroad|해외로|Have you ever lived abroad?|해외에 살아 본 적 있어요?
bench|벤치|Let's sit on that bench.|저 벤치에 앉아요.
bother|귀찮게 하다|Sorry to bother you.|귀찮게 해서 죄송해요.
broadcast|방송하다|The game is broadcast live.|경기는 생방송돼요.
cleaning|청소|I do the cleaning on Saturdays.|토요일마다 청소해요.
compete|경쟁하다|We can't compete on price.|가격으로는 경쟁할 수 없어요.
disaster|재난|The trip was a disaster.|여행은 엉망이었어요.
equally|똑같이|Treat everyone equally.|모두를 똑같이 대하세요.
fitness|신체 단련|I joined a fitness class.|운동 수업에 등록했어요.
friendship|우정|Our friendship is very strong.|우리 우정은 아주 깊어요.
idiot|바보|I felt like an idiot.|바보가 된 기분이었어요.
intense|강렬한|The heat was intense.|더위가 강렬했어요.
lifetime|평생|It's the trip of a lifetime.|일생일대의 여행이에요.
liquid|액체|You can't bring liquids on board.|액체는 기내에 못 가져가요.
makeup|화장|She rarely wears makeup.|그녀는 화장을 거의 안 해요.
medal|메달|He won a gold medal.|그는 금메달을 땄어요.
mortgage|주택 담보 대출|We have a big mortgage.|우리는 주택 대출이 많아요.
occasionally|가끔|I occasionally drink wine.|가끔 와인을 마셔요.
pan|프라이팬|Heat some oil in a pan.|팬에 기름을 데우세요.
physics|물리학|Physics is hard for me.|물리는 저에게 어려워요.
potentially|잠재적으로|It's potentially dangerous.|위험할 수도 있어요.
reflect|반사하다, 반영하다|The lake reflects the mountain.|호수에 산이 비쳐요.
shell|조개껍데기|We collected shells on the beach.|해변에서 조개껍데기를 모았어요.
silly|어리석은|Don't be silly.|바보 같은 소리 마요.
subsequent|그다음의|Subsequent visits are free.|다음 방문부터는 무료예요.
translation|번역|Is there a Korean translation?|한국어 번역이 있나요?
visible|보이는|The tower is visible from here.|탑이 여기서 보여요.
entrance|입구|Where's the entrance?|입구가 어디예요?
damaged|손상된|The box is damaged.|상자가 파손됐어요.
reduction|감소, 인하|We asked for a price reduction.|가격 인하를 요청했어요.
narrow|좁은|The street is narrow.|길이 좁아요.
bye|잘 가|Bye, see you tomorrow!|안녕, 내일 봐!
resident|거주자|Only residents can park here.|거주자만 여기 주차할 수 있어요.
amendment|수정안|They voted on the amendment.|그들은 수정안에 투표했어요.
angle|각도|Take it from a different angle.|다른 각도에서 찍으세요.
belong|속하다|Does this belong to you?|이거 당신 건가요?
bishop|주교|The bishop visited our church.|주교가 우리 교회를 방문했어요.
commonly|흔히|It's a commonly used word.|흔히 쓰는 단어예요.
connect|연결하다|Connect your phone to the speaker.|전화를 스피커에 연결하세요.
defensive|방어적인|Don't get so defensive.|너무 방어적으로 굴지 마세요.
efficiency|효율|We need to improve efficiency.|효율을 높여야 해요.
enterprise|기업|It's a family enterprise.|그곳은 가족 기업이에요.
experiment|실험|The experiment failed.|실험이 실패했어요.
forum|포럼, 토론회|I asked on an online forum.|온라인 게시판에 물어봤어요.
grass|풀, 잔디|Keep off the grass.|잔디에 들어가지 마세요.
hence|그러므로|It's handmade, hence the high price.|수제품이라서 비싸요.
increasingly|점점 더|It's increasingly difficult.|점점 더 어려워지고 있어요.
incredibly|믿을 수 없을 만큼|She's incredibly kind.|그녀는 정말 친절해요.
journalist|기자|He's a sports journalist.|그는 스포츠 기자예요.
mill|방앗간, 공장|The old mill is a museum now.|옛 방앗간은 이제 박물관이에요.
occasion|때, 행사|I wear it on special occasions.|특별한 날에 그것을 입어요.
pace|속도|Work at your own pace.|자기 속도에 맞춰 하세요.
possession|소유물|He lost all his possessions.|그는 가진 것을 모두 잃었어요.
rapid|빠른|We saw rapid changes.|빠른 변화를 봤어요.
sixth|여섯 번째의|My office is on the sixth floor.|제 사무실은 6층이에요.
suitable|적합한|Is it suitable for children?|아이에게 적합한가요?
thirty|서른|I turned thirty last year.|작년에 서른이 됐어요.
valid|유효한|Is this ticket still valid?|이 표 아직 유효한가요?
vital|필수적인|Water is vital for life.|물은 생명에 필수적이에요.
spin|회전하다, 돌다|The wheel is spinning.|바퀴가 돌고 있어요.
arrive|도착하다|Call me when you arrive.|도착하면 전화하세요.
regulation|규정|It's against regulations.|규정에 어긋나요.
passenger|승객|The bus was full of passengers.|버스가 승객으로 가득했어요.
settle|정착하다, 해결하다|We settled in Busan.|우리는 부산에 정착했어요.
cop|경찰|Call the cops!|경찰을 불러요!
agriculture|농업|Agriculture is big in this area.|이 지역은 농업이 발달했어요.
commerce|상업|He studied commerce.|그는 상업을 공부했어요.
currency|통화, 화폐|What currency do they use?|거기는 어떤 화폐를 쓰나요?
fraud|사기|The bank stopped the fraud.|은행이 사기를 막았어요.
funeral|장례식|I went to a funeral yesterday.|어제 장례식에 갔어요.
genuine|진짜의, 진심 어린|This is genuine leather.|이건 진짜 가죽이에요.
honey|꿀, 여보|Add a spoon of honey.|꿀 한 숟갈을 넣으세요.
hook|고리|Hang your hat on the hook.|모자를 고리에 거세요.
hunter|사냥꾼|The hunter followed the deer.|사냥꾼이 사슴을 쫓았어요.
legacy|유산|He left a great legacy.|그는 위대한 유산을 남겼어요.
merely|단지|I was merely joking.|그냥 농담이었어요.
monitor|화면, 감시하다|I need a bigger monitor.|더 큰 모니터가 필요해요.
ratio|비율|The ratio is two to one.|비율은 2 대 1이에요.
resort|휴양지|We stayed at a ski resort.|스키 리조트에 묵었어요.
reverse|거꾸로 하다, 후진|Put the car in reverse.|차를 후진 기어에 놓으세요.
routine|일상, 정해진 순서|Tell me about your morning routine.|아침 일과를 말해 주세요.
seed|씨앗|We planted some seeds.|씨앗을 좀 심었어요.
sin|죄|Everyone makes mistakes; it's not a sin.|누구나 실수해요. 죄가 아니에요.
survival|생존|Water is key to survival.|물은 생존의 열쇠예요.
sword|칼, 검|The museum has an old sword.|박물관에 오래된 검이 있어요.
tongue|혀|I burned my tongue.|혀를 데었어요.
ward|병동|She's in the children's ward.|그녀는 어린이 병동에 있어요.
collect|모으다|I collect old coins.|저는 옛 동전을 모아요.
introduce|소개하다|Let me introduce myself.|제 소개를 할게요.
exhibition|전시회|The exhibition ends on Sunday.|전시회는 일요일에 끝나요.
spell|철자를 말하다|How do you spell your name?|이름 철자가 어떻게 되세요?
remind|알려 주다, 상기시키다|Remind me later.|나중에 다시 알려 주세요.
summary|요약|Give me a short summary.|짧게 요약해 주세요.
scary|겁나는|The movie was scary.|영화가 무서웠어요.
regret|후회하다|You won't regret it.|후회하지 않을 거예요.
log|기록, 통나무|Put another log on the fire.|불에 통나무를 하나 더 넣으세요.
regard|간주하다|I regard him as a friend.|저는 그를 친구로 생각해요.
achievement|성취|It's a great achievement.|대단한 성취예요.
asleep|잠든|The baby is asleep.|아기가 잠들었어요.
comprehensive|종합적인|They offer a comprehensive service.|그들은 종합적인 서비스를 제공해요.
consent|동의|You need written consent.|서면 동의가 필요해요.
destruction|파괴|The storm caused great destruction.|폭풍이 큰 파괴를 일으켰어요.
divorce|이혼|They're getting a divorce.|그들은 이혼하려고 해요.
engage|참여하다, 끌다|The teacher engages the students.|그 선생님은 학생들의 관심을 끌어요.
extraordinary|비범한|She has an extraordinary memory.|그녀는 기억력이 비범해요.
fate|운명|I believe in fate.|저는 운명을 믿어요.
frequency|빈도|The frequency of storms is rising.|폭풍이 잦아지고 있어요.
gene|유전자|Genes affect our height.|유전자는 키에 영향을 줘요.
glory|영광|The team enjoyed its moment of glory.|팀은 영광의 순간을 즐겼어요.
heritage|유산|It's a world heritage site.|그곳은 세계 유산이에요.
initiative|주도권, 계획|She always takes the initiative.|그녀는 늘 먼저 나서요.
logic|논리|I don't follow your logic.|당신 논리를 못 따라가겠어요.
objective|목표, 객관적인|Our main objective is safety.|우리의 주된 목표는 안전이에요.
residence|거주지|Is this your permanent residence?|여기가 영구 거주지인가요?
script|대본|The actors read the script.|배우들이 대본을 읽었어요.
strip|길쭉한 조각|Cut the meat into strips.|고기를 길쭉하게 자르세요.
tube|관, 튜브|I bought a tube of toothpaste.|치약 한 개를 샀어요.
headquarters|본사|Our headquarters is in Seoul.|본사는 서울에 있어요.
landscape|풍경|The landscape is beautiful.|풍경이 아름다워요.
juice|주스|I'd like some orange juice.|오렌지 주스 주세요.
salary|급여|The salary is good.|급여가 좋아요.
roughly|대략|It takes roughly an hour.|대략 한 시간 걸려요.
automatic|자동의|Is the door automatic?|자동문인가요?
privacy|사생활|I need some privacy.|혼자만의 공간이 필요해요.
theater|극장|The theater is on Main Street.|극장은 메인 거리에 있어요.
ambassador|대사|She's the ambassador to Japan.|그녀는 일본 주재 대사예요.
chemistry|화학|I have a chemistry test.|화학 시험이 있어요.
consumption|소비|Cut your sugar consumption.|설탕 섭취를 줄이세요.
corruption|부패|They fight against corruption.|그들은 부패에 맞서 싸워요.
cotton|면, 솜|This shirt is pure cotton.|이 셔츠는 순면이에요.
dozen|12개|I bought a dozen eggs.|달걀 열두 개를 샀어요.
epic|대서사시, 장대한|It was an epic journey.|장대한 여정이었어요.
exception|예외|We can't make an exception.|예외를 둘 수 없어요.
fancy|화려한, 고급의|We ate at a fancy restaurant.|고급 식당에서 먹었어요.
gorgeous|아주 멋진|You look gorgeous!|정말 멋져요!
grateful|감사하는|I'm grateful for your help.|도와주셔서 감사해요.
impression|인상|He made a good impression.|그는 좋은 인상을 줬어요.
indicate|나타내다|The sign indicates the exit.|그 표지는 출구를 나타내요.
input|의견, 입력|Thanks for your input.|의견 감사합니다.
knock|두드리다|Please knock before you enter.|들어오기 전에 노크하세요.
luxury|사치, 호화로움|A long bath is a luxury for me.|긴 목욕은 저에게 사치예요.
lyrics|가사|I know all the lyrics.|가사를 다 알아요.
outcome|결과|Nobody knows the outcome.|아무도 결과를 몰라요.
poll|여론 조사|The poll shows a close race.|여론 조사는 접전을 보여 줘요.
removal|제거|Snow removal took all day.|눈 치우는 데 하루가 걸렸어요.
reporter|기자|A reporter asked me questions.|기자가 저에게 질문했어요.
rob|강도질하다|Someone robbed the bank.|누가 은행을 털었어요.
sequence|순서|Put the pictures in sequence.|그림을 순서대로 놓으세요.
twelve|열둘|Lunch is at twelve.|점심은 12시예요.
wolf|늑대|We heard a wolf at night.|밤에 늑대 소리를 들었어요.
exit|출구|Which exit is closer?|어느 출구가 더 가까워요?
tennis|테니스|I play tennis on weekends.|주말에 테니스를 쳐요.
stretch|몸을 풀다, 늘이다|I stretch every morning.|매일 아침 스트레칭을 해요.
discount|할인|Is there a discount for students?|학생 할인이 있나요?
tear|눈물|She had tears in her eyes.|그녀의 눈에 눈물이 고였어요.
leather|가죽|It's made of leather.|이건 가죽으로 만들었어요.
expand|확장하다|They want to expand the store.|그들은 가게를 넓히고 싶어 해요.
extend|연장하다|Can I extend my stay?|숙박을 연장할 수 있나요?
deny|부인하다|He denied everything.|그는 모든 것을 부인했어요.
principle|원칙|It's against my principles.|그건 제 원칙에 어긋나요.
reader|독자|The book has many young readers.|그 책은 젊은 독자가 많아요.
contribute|기여하다|Everyone contributed some money.|모두 돈을 조금씩 냈어요.
absence|결석, 부재|He explained his absence.|그는 결석한 이유를 설명했어요.
agricultural|농업의|This is agricultural land.|여기는 농지예요.
bull|황소|The bull ran at the man.|황소가 그 남자에게 달려들었어요.
contribution|기여, 기부|Thank you for your contribution.|기여해 주셔서 감사합니다.
ease|쉬움, 덜어 주다|This medicine will ease the pain.|이 약이 통증을 덜어 줄 거예요.
fame|명성|He never wanted fame.|그는 명성을 원한 적이 없어요.
flood|홍수|The flood damaged many houses.|홍수로 많은 집이 피해를 봤어요.
genetic|유전의|It's a genetic condition.|그건 유전 질환이에요.
instant|즉석의|I had instant noodles for dinner.|저녁으로 라면을 먹었어요.
liberty|자유|They fought for liberty.|그들은 자유를 위해 싸웠어요.
progressive|진보적인, 점진적인|The school has progressive ideas.|그 학교는 생각이 진보적이에요.
punishment|벌|The punishment was too hard.|벌이 너무 심했어요.
rally|집회|Thousands joined the rally.|수천 명이 집회에 참가했어요.
rapidly|빠르게|The city is growing rapidly.|도시가 빠르게 커지고 있어요.
representation|표현, 대표|Women need better representation.|여성의 대표성이 더 높아져야 해요.
sum|합계, 금액|The sum is a hundred.|합계는 100이에요.
swing|흔들리다, 그네|The kids are on the swings.|아이들이 그네를 타고 있어요.
tail|꼬리|The dog is wagging its tail.|개가 꼬리를 흔들고 있어요.
twin|쌍둥이|She has a twin sister.|그녀는 쌍둥이 자매가 있어요.
upcoming|다가오는|I'm excited about the upcoming trip.|다가오는 여행이 기대돼요.
alert|경계하는, 경보|Stay alert while driving.|운전할 때는 정신을 바짝 차리세요.
arena|경기장|The concert is at the arena.|콘서트는 아레나에서 열려요.
boom|호황|There was a housing boom.|주택 호황이 있었어요.
brave|용감한|You were very brave.|정말 용감했어요.
column|기둥, 칸|Look at the second column.|두 번째 칸을 보세요.
composition|구성, 작문|I like the composition of this photo.|이 사진의 구도가 좋아요.
conservation|보존|Water conservation is important.|물 절약은 중요해요.
constitutional|헌법의|It's a constitutional right.|그건 헌법상의 권리예요.
difficulty|어려움|I had difficulty finding it.|찾는 데 애를 먹었어요.
elementary|초등의, 기초적인|She teaches elementary school.|그녀는 초등학교 교사예요.
ethnic|민족의|The city has many ethnic groups.|그 도시에는 여러 민족이 있어요.
fleet|함대, 보유 차량|The company has a fleet of trucks.|그 회사는 트럭을 여러 대 가지고 있어요.
foster|기르다, 조성하다|Games foster teamwork.|게임은 협동심을 길러 줘요.
fundamental|근본적인|That's a fundamental mistake.|그건 근본적인 실수예요.
genius|천재|You're a genius!|당신은 천재예요!
greatly|크게|I greatly enjoyed it.|아주 즐거웠어요.
guidance|안내, 지도|Thank you for your guidance.|이끌어 주셔서 감사합니다.
infection|감염|I have an ear infection.|귀에 염증이 생겼어요.
intention|의도|That wasn't my intention.|그건 제 의도가 아니었어요.
mechanical|기계의|The bus had a mechanical problem.|버스에 기계 고장이 있었어요.
participation|참여|Thank you for your participation.|참여해 주셔서 감사합니다.
precious|소중한|Time is precious.|시간은 소중해요.
pregnancy|임신|Avoid alcohol during pregnancy.|임신 중에는 술을 피하세요.
premium|고급의, 보험료|I paid for the premium service.|고급 서비스를 결제했어요.
pretend|~인 척하다|He pretended to be asleep.|그는 자는 척했어요.
priest|신부, 사제|The priest blessed the couple.|신부가 부부를 축복했어요.
prominent|저명한, 두드러진|She's a prominent lawyer.|그녀는 저명한 변호사예요.
radical|급진적인, 근본적인|We need radical change.|근본적인 변화가 필요해요.
residential|주거의|This is a residential area.|여기는 주거 지역이에요.
reward|보상|You deserve a reward.|당신은 보상받을 만해요.
satellite|위성|The satellite sends weather data.|위성이 날씨 자료를 보내요.
shake|흔들다|Shake the bottle before use.|쓰기 전에 병을 흔드세요.
shore|물가, 해안|The boat reached the shore.|배가 해안에 닿았어요.
substantial|상당한|He won a substantial amount.|그는 상당한 금액을 땄어요.
teen|십 대|The book is popular with teens.|그 책은 십 대에게 인기예요.
trap|덫|We set a trap for the mouse.|쥐덫을 놓았어요.
wooden|나무로 된|I like this wooden spoon.|이 나무 숟가락이 마음에 들어요.
knee|무릎|My knee hurts when I go down the stairs.|계단을 내려갈 때 무릎이 아파요.
compensation|보상|I asked for compensation.|보상을 요구했어요.
commit|약속하다|I can't commit to that date.|그 날짜는 약속할 수 없어요.
uniform|제복, 균일한|We wear a uniform at school.|학교에서 교복을 입어요.
wildlife|야생 동물|The park is full of wildlife.|그 공원에는 야생 동물이 많아요.
pound|파운드|It weighs two pounds.|무게가 2파운드예요.
component|부품, 구성 요소|One component is missing.|부품 하나가 없어요.
aggressive|공격적인|That dog looks aggressive.|저 개는 공격적으로 보여요.
apparent|분명한|He left for no apparent reason.|그는 뚜렷한 이유 없이 떠났어요.
bang|쾅 소리|The door closed with a bang.|문이 쾅 닫혔어요.
blast|폭발, 신나는 일|We had a blast!|정말 신나게 놀았어요!
cure|치료법|There's no cure for a cold.|감기에는 특효약이 없어요.
desperate|절박한|I'm desperate for a coffee.|커피가 정말 간절해요.
diversity|다양성|I like the diversity of this city.|이 도시의 다양성이 좋아요.
eve|전날 밤|What are you doing on New Year's Eve?|새해 전날 밤에 뭐 해요?
faculty|교수진|The faculty is excellent.|교수진이 훌륭해요.
fighter|싸우는 사람, 투사|My grandmother is a real fighter.|할머니는 진정한 투사예요.
humanity|인류, 인간성|This discovery helps all humanity.|이 발견은 온 인류를 도와요.
innovation|혁신|Innovation drives the company.|혁신이 회사를 이끌어요.
invest|투자하다|I invested in my health.|저는 건강에 투자했어요.
manual|설명서, 수동의|Read the manual first.|먼저 설명서를 읽으세요.
ongoing|진행 중인|It's an ongoing project.|진행 중인 프로젝트예요.
operator|운영자, 교환원|Press zero for the operator.|상담원 연결은 0번을 누르세요.
painful|아픈|Is it painful when I press here?|여기를 누르면 아픈가요?
preparation|준비|The preparation took all day.|준비에 하루 종일 걸렸어요.
punch|주먹으로 치다|He punched the wall.|그는 벽을 주먹으로 쳤어요.
railroad|철도|The railroad runs along the coast.|철도가 해안을 따라 나 있어요.
romance|연애, 로맨스|She enjoys romance novels.|그녀는 연애 소설을 즐겨 읽어요.
sufficient|충분한|Is this sufficient?|이 정도면 충분한가요?
trailer|예고편, 트레일러|I saw the movie trailer.|영화 예고편을 봤어요.
underground|지하의|There's an underground parking lot.|지하 주차장이 있어요.
virtual|가상의|We had a virtual meeting.|우리는 화상 회의를 했어요.
frozen|냉동된|Where's the frozen food?|냉동식품은 어디 있나요?
tissue|휴지|Do you have a tissue?|휴지 있어요?
jacket|재킷|How does the jacket fit?|재킷은 잘 맞으세요?
courage|용기|It takes courage to speak up.|말을 꺼내려면 용기가 필요해요.
complaint|불만, 항의|I'd like to make a complaint.|불만을 접수하고 싶어요.
feedback|의견, 반응|Thanks for the feedback.|의견 감사합니다.
purple|보라색|Purple is my favorite color.|보라색은 제가 가장 좋아하는 색이에요.
registration|등록|Registration is free.|등록은 무료예요.
define|정의하다|How do you define success?|성공을 어떻게 정의하세요?
biological|생물학적인|She's studying biological science.|그녀는 생물 과학을 공부하고 있어요.
bite|물다|Does your dog bite?|그 개 무나요?
dare|감히 ~하다|I didn't dare to ask.|감히 물어보지 못했어요.
database|데이터베이스|Your name isn't in the database.|성함이 데이터베이스에 없어요.
discrimination|차별|We don't accept discrimination.|우리는 차별을 용납하지 않아요.
disorder|장애, 무질서|He has a sleep disorder.|그는 수면 장애가 있어요.
documentary|다큐멘터리|I watched a nature documentary.|자연 다큐멘터리를 봤어요.
dynamic|역동적인|Seoul is a dynamic city.|서울은 역동적인 도시예요.
engagement|약혼, 참여|They announced their engagement.|그들은 약혼을 발표했어요.
explore|탐험하다|Let's explore the old town.|구시가지를 둘러봐요.
fewer|더 적은|There are fewer people today.|오늘은 사람이 더 적어요.
footage|영상 화면|The police checked the footage.|경찰이 영상을 확인했어요.
grave|무덤, 심각한|We visited his grave.|우리는 그의 무덤을 찾았어요.
laboratory|실험실|The laboratory is closed today.|실험실은 오늘 닫혀 있어요.
literary|문학의|She won a literary prize.|그녀는 문학상을 받았어요.
mouse|쥐, 마우스|There's a mouse in the kitchen.|부엌에 쥐가 있어요.
praise|칭찬하다|The teacher praised her.|선생님이 그녀를 칭찬했어요.
psychology|심리학|I'm interested in psychology.|저는 심리학에 관심이 있어요.
relation|관계|What's your relation to him?|그와 어떤 관계예요?
rocket|로켓|The rocket went into space.|로켓이 우주로 갔어요.
ruin|망치다|The rain ruined our picnic.|비가 소풍을 망쳤어요.
slave|노예|Don't be a slave to your phone.|전화의 노예가 되지 마세요.
stability|안정|I want job stability.|직업의 안정을 원해요.
steady|꾸준한|Slow and steady wins the race.|천천히 꾸준히 하면 이겨요.
symbol|상징|The dove is a symbol of peace.|비둘기는 평화의 상징이에요.
terminal|터미널|Which terminal do I go to?|몇 번 터미널로 가나요?
treaty|조약|The two countries signed a treaty.|두 나라가 조약에 서명했어요.
triple|세 배의|I need a triple room.|3인실이 필요해요.
unlikely|~할 것 같지 않은|It's unlikely to snow.|눈이 올 것 같지 않아요.
mask|마스크|First, put on your mask.|먼저 마스크를 쓰세요.
toilet|변기|The toilet is broken.|변기가 고장 났어요.
announcement|안내 방송|Did you hear the announcement?|안내 방송 들었어요?
chip|이가 빠진 자국|The cup has a chip in it.|컵에 이가 빠졌어요.
investigate|조사하다|The police are investigating.|경찰이 조사하고 있어요.
presentation|발표|I have a presentation tomorrow.|내일 발표가 있어요.
affair|일, 사건|That's a private affair.|그건 사적인 일이에요.
edit|편집하다|I need to edit this video.|이 영상을 편집해야 해요.
bat|박쥐, 방망이|He swung the bat hard.|그는 방망이를 세게 휘둘렀어요.
cape|망토, 곶|The hero wears a red cape.|그 영웅은 빨간 망토를 입어요.
collective|집단의|It was a collective decision.|그건 공동의 결정이었어요.
cooperation|협력|Thank you for your cooperation.|협조해 주셔서 감사합니다.
craft|공예|She sells her crafts online.|그녀는 공예품을 온라인에서 팔아요.
darkness|어둠|I couldn't see in the darkness.|어둠 속에서 보이지 않았어요.
devil|악마|Speak of the devil!|호랑이도 제 말 하면 온다더니!
enable|가능하게 하다|This app enables free calls.|이 앱은 무료 통화를 할 수 있게 해 줘요.
fortune|재산, 운|That car costs a fortune.|그 차는 엄청나게 비싸요.
hardware|철물, 하드웨어|I bought nails at the hardware store.|철물점에서 못을 샀어요.
intellectual|지적인|He enjoys intellectual games.|그는 지적인 게임을 즐겨요.
involvement|관여, 참여|Parent involvement is important.|부모의 참여가 중요해요.
partly|부분적으로|It's partly my fault.|부분적으로는 제 잘못이에요.
petition|탄원서|I signed the petition.|저는 탄원서에 서명했어요.
phrase|구절, 표현|Learn this phrase by heart.|이 표현을 외우세요.
physically|신체적으로|I'm physically exhausted.|몸이 지쳤어요.
racial|인종의|Racial discrimination is wrong.|인종 차별은 잘못이에요.
sauce|소스|The sauce is a little spicy.|소스가 조금 매워요.
seal|봉하다, 물개|Seal the envelope.|봉투를 봉하세요.
shield|방패, 보호하다|The hat shields my eyes.|모자가 눈을 가려 줘요.
similarly|비슷하게|They were dressed similarly.|그들은 비슷하게 입었어요.
stem|줄기|Cut the stems of the flowers.|꽃 줄기를 자르세요.
summit|정상, 정상 회담|We reached the summit at noon.|정오에 정상에 도착했어요.
talented|재능 있는|She's a talented cook.|그녀는 재능 있는 요리사예요.
wisdom|지혜|Age brings wisdom.|나이가 들면 지혜가 생겨요.
nuts|견과류|Is there anything without nuts?|견과류가 안 들어간 것 있나요?
agenda|안건|What's on the agenda?|안건이 뭐예요?
slide|슬라이드, 미끄러지다|Next slide, please.|다음 슬라이드 부탁해요.
bow|고개 숙여 인사하다|Koreans bow to greet people.|한국인은 고개 숙여 인사해요.
tiger|호랑이|The tiger is sleeping.|호랑이가 자고 있어요.
ton|톤, 아주 많음|I have a ton of work.|일이 산더미예요.
alien|외계인|Do you believe in aliens?|외계인이 있다고 믿어요?
beast|짐승|The beast lived in the forest.|그 짐승은 숲에 살았어요.
beef|소고기|I'd like the beef, please.|소고기로 주세요.
carrier|운송업체, 항공사|Which carrier do you fly with?|어느 항공사를 이용하세요?
celebration|축하 행사|The celebration lasted all night.|축하 행사는 밤새 이어졌어요.
celebrity|유명인|I saw a celebrity at the airport.|공항에서 유명인을 봤어요.
clay|점토|The cup is made of clay.|그 컵은 점토로 만들었어요.
default|기본값|I use the default settings.|저는 기본 설정을 써요.
dialogue|대화|Listen to the dialogue again.|대화를 다시 들어 보세요.
disabled|장애가 있는|This seat is for disabled people.|이 자리는 장애인석이에요.
distinct|뚜렷한, 별개의|Korea has four distinct seasons.|한국은 사계절이 뚜렷해요.
drag|끌다|Drag the file into this folder.|파일을 이 폴더로 끌어 놓으세요.
eligible|자격이 있는|Am I eligible for the program?|제가 그 프로그램 대상인가요?
execution|실행|The idea is good, but the execution is poor.|생각은 좋은데 실행이 부족해요.
fifty|쉰|My father is fifty years old.|아버지는 쉰 살이세요.
fool|바보|Don't be a fool.|바보같이 굴지 마세요.
framework|틀, 체계|We need a clear framework.|명확한 틀이 필요해요.
franchise|가맹점|He runs a pizza franchise.|그는 피자 가맹점을 운영해요.
intelligent|똑똑한|Dogs are intelligent animals.|개는 똑똑한 동물이에요.
interaction|상호 작용|I enjoy interaction with customers.|저는 고객과 소통하는 게 즐거워요.
jet|제트기|A jet flew over the city.|제트기가 도시 위로 날아갔어요.
lifestyle|생활 방식|I want a healthier lifestyle.|더 건강한 생활을 하고 싶어요.
loop|고리, 반복|The video plays in a loop.|영상이 반복 재생돼요.
mall|쇼핑몰|Let's meet at the mall.|쇼핑몰에서 만나요.
overseas|해외의, 해외로|He works overseas.|그는 해외에서 일해요.
polish|닦다, 광내다|I polished my shoes.|구두를 닦았어요.
rely|의지하다|You can rely on me.|저를 믿으셔도 돼요.
remarkable|놀랄 만한|She made remarkable progress.|그녀는 놀랍게 발전했어요.
sacrifice|희생|Parents make many sacrifices.|부모는 많은 희생을 해요.
sole|유일한|He's the sole owner.|그가 유일한 소유주예요.
succeed|성공하다|You'll succeed if you keep trying.|계속 노력하면 성공할 거예요.
tale|이야기|It's an old folk tale.|그건 옛날 민담이에요.
worship|숭배하다, 예배|People come here to worship.|사람들이 예배를 드리러 여기 와요.
worthy|가치 있는|It's a worthy cause.|그건 가치 있는 일이에요.
recover|회복하다|He's recovering well.|그는 잘 회복하고 있어요.
furniture|가구|We bought new furniture.|새 가구를 샀어요.
certificate|증명서, 자격증|I got a certificate.|자격증을 땄어요.
estimate|예상하다|We estimate it'll take a week.|일주일 걸릴 것으로 예상해요.
awkward|어색한|That was awkward.|어색했어요.
candy|사탕|The kids want candy.|아이들이 사탕을 먹고 싶어 해요.
reliable|믿을 만한|He's a reliable friend.|그는 믿을 만한 친구예요.
involve|포함하다, 관련시키다|The job involves travel.|그 일은 출장이 있어요.
submit|제출하다|Submit the form by Monday.|월요일까지 서식을 제출하세요.
volunteer|자원봉사자|I work as a volunteer on weekends.|주말에 자원봉사를 해요.
bass|저음, 베이스|He plays the bass guitar.|그는 베이스 기타를 쳐요.
collaboration|협업|The song was a collaboration.|그 노래는 협업으로 만들었어요.
consideration|고려|Take the cost into consideration.|비용을 고려하세요.
crucial|결정적인|Timing is crucial.|시기가 아주 중요해요.
dependent|의존하는|Don't be too dependent on your phone.|전화기에 너무 의존하지 마세요.
dual|이중의|She has dual citizenship.|그녀는 이중 국적이에요.
experimental|실험적인|The chef makes experimental dishes.|그 요리사는 실험적인 요리를 만들어요.
galaxy|은하|Our galaxy has billions of stars.|우리 은하에는 별이 수십억 개 있어요.
globe|지구, 지구본|People across the globe watched it.|전 세계 사람들이 그것을 봤어요.
gulf|만, 큰 차이|The ship crossed the gulf.|배가 만을 건넜어요.
judgment|판단|I trust your judgment.|당신의 판단을 믿어요.
knight|기사|The knight rode a white horse.|기사는 흰 말을 탔어요.
logo|로고|The logo is easy to remember.|로고가 기억하기 쉬워요.
mature|성숙한|She's mature for her age.|그녀는 나이에 비해 성숙해요.
odds|가능성|The odds are against us.|우리에게 불리해요.
photographer|사진작가|He's a wedding photographer.|그는 결혼사진 작가예요.
pin|핀, 꽂다|Pin the note to the wall.|메모를 벽에 꽂으세요.
prevention|예방|Prevention is better than cure.|예방이 치료보다 나아요.
publicly|공개적으로|He apologized publicly.|그는 공개적으로 사과했어요.
pump|펌프, 퍼 올리다|I need to pump up my tires.|타이어에 바람을 넣어야 해요.
revenge|복수|The movie is about revenge.|그 영화는 복수에 관한 거예요.
satisfied|만족한|Are you satisfied with the service?|서비스에 만족하세요?
slip|미끄러지다|I slipped on the ice.|얼음에 미끄러졌어요.
spare|여분의|Do you have a spare key?|여분의 열쇠가 있나요?
specialist|전문가, 전문의|You should see a specialist.|전문의에게 가 보세요.
stranger|낯선 사람|Don't talk to strangers.|낯선 사람과 이야기하지 마라.
surprising|놀라운|That's not surprising.|놀랄 일은 아니네요.
tourism|관광업|The island depends on tourism.|그 섬은 관광에 의존해요.
tap|가볍게 두드리다, 갖다 대다|Tap your card here.|카드를 여기에 대세요.
filter|필터|Change the filter every month.|필터를 매달 바꾸세요.
peaceful|평화로운|This park is so peaceful.|이 공원은 참 평화로워요.
acceptable|받아들일 수 있는|Is casual dress acceptable?|편한 옷차림도 괜찮나요?
auction|경매|He bought the painting at an auction.|그는 그 그림을 경매에서 샀어요.
chaos|혼돈|The airport was in total chaos.|공항은 완전히 혼란스러웠어요.
concentration|집중|This work needs concentration.|이 일은 집중이 필요해요.
copper|구리|The pan is made of copper.|그 팬은 구리로 만들었어요.
dawn|새벽|We left at dawn.|우리는 새벽에 떠났어요.
dispute|분쟁|They settled the dispute.|그들은 분쟁을 해결했어요.
earnings|소득, 수입|My earnings are low this month.|이번 달은 수입이 적어요.
frequent|잦은|He's a frequent visitor here.|그는 여기 자주 오는 손님이에요.
hilarious|아주 웃긴|That joke was hilarious.|그 농담은 정말 웃겼어요.
mechanism|작동 방식|The lock has a simple mechanism.|자물쇠의 구조는 간단해요.
moderate|적당한|Moderate exercise is good for you.|적당한 운동은 몸에 좋아요.
opera|오페라|Have you ever seen an opera?|오페라를 본 적 있어요?
overcome|극복하다|She overcame her fear.|그녀는 두려움을 이겨 냈어요.
parallel|평행한, 나란한|The two streets are parallel.|두 길은 나란히 있어요.
passage|통로, 구절|Read the passage aloud.|구절을 소리 내어 읽으세요.
pit|구덩이|They dug a deep pit.|그들은 깊은 구덩이를 팠어요.
psychological|심리적인|The effect is psychological.|그 효과는 심리적인 거예요.
quest|탐색, 추구|He's on a quest for the best pizza.|그는 최고의 피자를 찾아다녀요.
radiation|방사선, 복사|The suit blocks radiation.|그 옷은 방사선을 막아요.
stroke|뇌졸중, 획|His father had a stroke.|그의 아버지가 뇌졸중을 겪으셨어요.
tune|곡, 조율하다|I know this tune.|이 곡을 알아요.
utility|공공요금, 유용성|Are utilities included in the rent?|집세에 공과금이 포함되나요?
vessel|배, 혈관|The vessel arrived in Busan.|그 배는 부산에 도착했어요.
weed|잡초|I pulled weeds in the garden.|정원에서 잡초를 뽑았어요.
wherever|어디든지|Sit wherever you like.|앉고 싶은 데 앉으세요.
margin|이윤, 여백|The profit margin is small.|이윤이 적어요.
announce|발표하다|They announced the winner.|우승자를 발표했어요.
requirement|요구 조건|What are the requirements?|필요한 조건이 뭔가요?
instrument|악기, 도구|Do you play any instruments?|연주하는 악기가 있나요?
acquisition|습득, 인수|Language acquisition takes time.|언어 습득에는 시간이 걸려요.
anime|일본 만화 영화|My son watches anime.|아들은 일본 만화 영화를 봐요.
autumn|가을|The leaves fall in autumn.|가을에는 잎이 떨어져요.
bold|대담한, 굵은|That was a bold move.|대담한 행동이었어요.
classical|고전의|I listen to classical music.|저는 클래식 음악을 들어요.
clip|짧은 영상, 클립|I sent you a video clip.|짧은 영상을 보냈어요.
conspiracy|음모|He loves conspiracy theories.|그는 음모론을 좋아해요.
controversy|논란|The law caused a lot of controversy.|그 법은 많은 논란을 일으켰어요.
encounter|마주치다|We encountered some problems.|몇 가지 문제에 부딪혔어요.
equality|평등|They fight for equality.|그들은 평등을 위해 싸워요.
exam|시험|I have an exam tomorrow.|내일 시험이 있어요.
examination|검사, 시험|The doctor did an eye examination.|의사가 눈 검사를 했어요.
federation|연맹|He leads the sports federation.|그는 체육 연맹을 이끌어요.
guardian|보호자|Bring a parent or guardian.|부모나 보호자와 함께 오세요.
homeless|집 없는|They give food to homeless people.|그들은 노숙인에게 음식을 줘요.
intervention|개입|We solved it without intervention.|개입 없이 해결했어요.
lover|연인, 애호가|I'm a coffee lover.|저는 커피 애호가예요.
mainstream|주류의|Her music isn't mainstream.|그녀의 음악은 주류가 아니에요.
mutual|서로의|We have a mutual friend.|우리는 둘 다 아는 친구가 있어요.
offense|모욕, 위반|No offense, but I disagree.|기분 나쁘게 듣지 마세요. 저는 동의하지 않아요.
oral|구두의, 입의|We have an oral test on Friday.|금요일에 말하기 시험이 있어요.
pursue|추구하다|She's pursuing her dream.|그녀는 꿈을 좇고 있어요.
rip|찢다|I ripped my jeans.|청바지가 찢어졌어요.
scope|범위|That's beyond the scope of this class.|그건 이 수업의 범위를 벗어나요.
segment|부분|Each segment lasts ten minutes.|각 부분은 10분이에요.
spectrum|범위, 스펙트럼|We heard a wide spectrum of opinions.|아주 다양한 의견을 들었어요.
terror|공포|She screamed in terror.|그녀는 공포에 비명을 질렀어요.
venture|모험적 사업|This is his new venture.|이게 그의 새 사업이에요.
virtually|사실상|It's virtually impossible.|사실상 불가능해요.
menu|메뉴판|Can I see the menu?|메뉴판 볼 수 있을까요?
breathe|숨 쉬다|Breathe slowly.|천천히 숨 쉬세요.
convince|설득하다|You convinced me.|설득당했네요.
panic|당황하다|Don't panic.|당황하지 마세요.
arrangement|준비, 배열|I made travel arrangements.|여행 준비를 했어요.
brick|벽돌|It's an old brick house.|오래된 벽돌집이에요.
considerable|상당한|It took considerable effort.|상당한 노력이 들었어요.
conventional|전통적인, 기존의|We don't use conventional methods.|우리는 기존 방법을 쓰지 않아요.
emperor|황제|The emperor built this temple.|황제가 이 사원을 지었어요.
enormous|거대한|They have an enormous dog.|그들은 엄청나게 큰 개를 키워요.
forgive|용서하다|Please forgive me.|저를 용서해 주세요.
garage|차고|The car is in the garage.|차는 차고에 있어요.
inquiry|문의|Thank you for your inquiry.|문의해 주셔서 감사합니다.
inspector|검사관|The inspector checked the kitchen.|검사관이 주방을 점검했어요.
loaded|짐을 실은, 가득 찬|The truck was fully loaded.|트럭에 짐이 가득 실려 있었어요.
mercy|자비|They showed no mercy.|그들은 자비를 보이지 않았어요.
nevertheless|그럼에도 불구하고|It was hard; nevertheless, I finished.|힘들었지만 그래도 끝냈어요.
outer|바깥쪽의|Remove the outer leaves.|바깥쪽 잎을 떼어 내세요.
oxygen|산소|We need oxygen to live.|살려면 산소가 필요해요.
poem|시|He wrote a poem for her.|그는 그녀를 위해 시를 썼어요.
powder|가루|Add the soup powder last.|수프 가루는 마지막에 넣으세요.
racism|인종 차별|They spoke out against racism.|그들은 인종 차별에 반대하는 목소리를 냈어요.
screw|나사|One screw is loose.|나사 하나가 헐거워요.
seventh|일곱 번째의|It's her seventh birthday.|그녀의 일곱 번째 생일이에요.
shelter|피난처, 보호소|We got our cat from a shelter.|보호소에서 고양이를 데려왔어요.
spider|거미|I hate spiders.|저는 거미가 싫어요.
tribute|헌사|The song is a tribute to his mother.|그 노래는 어머니께 바치는 곡이에요.
trigger|유발하다|Stress can trigger headaches.|스트레스는 두통을 유발할 수 있어요.
vary|다양하다, 달라지다|Prices vary by season.|가격은 계절에 따라 달라요.
venue|행사 장소|The venue holds 500 people.|그 장소는 500명을 수용해요.
pipe|배관, 관|The pipe is broken.|배관이 고장 났어요.
signature|서명|I need your signature here.|여기에 서명해 주세요.
lonely|외로운|Do you ever feel lonely?|외로울 때가 있어요?
tracking|배송 조회, 추적|What's the tracking number?|운송장 번호가 뭐예요?
rude|무례한|Don't be rude.|무례하게 굴지 마세요.
lion|사자|I see a lion.|사자가 보여요.
wound|상처|Clean the wound first.|먼저 상처를 씻으세요.
gather|모이다, 모으다|We gather at New Year's.|우리는 새해에 모여요.
accuracy|정확성|Check the numbers for accuracy.|숫자가 정확한지 확인하세요.
artificial|인공의|There are no artificial colors.|인공 색소가 없어요.
beneath|~ 아래에|The cat is beneath the table.|고양이가 탁자 아래에 있어요.
bullet|총알|The bullet hit the wall.|총알이 벽에 맞았어요.
consistently|꾸준히|She consistently gets good grades.|그녀는 꾸준히 좋은 성적을 받아요.
conversion|전환|The conversion to digital took years.|디지털 전환에 몇 년이 걸렸어요.
copyright|저작권|This photo is under copyright.|이 사진은 저작권이 있어요.
dirt|먼지, 흙|There's dirt on your shoes.|신발에 흙이 묻었어요.
diverse|다양한|Our team is very diverse.|우리 팀은 구성원이 아주 다양해요.
divine|신의, 아주 훌륭한|The dessert was divine.|디저트가 아주 훌륭했어요.
exclusively|오로지|This room is exclusively for guests.|이 방은 손님 전용이에요.
export|수출하다|Korea exports many cars.|한국은 자동차를 많이 수출해요.
formerly|이전에|She was formerly a nurse.|그녀는 예전에 간호사였어요.
functional|실용적인, 기능하는|The design is simple and functional.|디자인이 단순하고 실용적이에요.
isolated|고립된|The village is isolated.|그 마을은 외딴곳에 있어요.
jealous|질투하는|Are you jealous?|질투하는 거예요?
lazy|게으른|I feel lazy on Sundays.|일요일에는 늘어져요.
municipal|시의|We swam at the municipal pool.|시립 수영장에서 수영했어요.
naval|해군의|It was a naval ship.|그건 해군 배였어요.
neutral|중립적인|I want to stay neutral.|저는 중립을 지키고 싶어요.
noble|고귀한|Teaching is a noble job.|가르치는 일은 고귀한 일이에요.
pat|토닥이다|He patted me on the back.|그가 제 등을 토닥여 줬어요.
popularity|인기|The game is gaining popularity.|그 게임은 인기가 높아지고 있어요.
relate|관련시키다, 공감하다|I can relate to that.|그거 공감돼요.
sacred|신성한|This mountain is sacred to them.|이 산은 그들에게 신성해요.
spy|스파이|He's a spy in the movie.|그는 영화에서 스파이예요.
suspension|정직, 중단|He got a two-game suspension.|그는 두 경기 출전 정지를 받았어요.
upgrade|올려 주다, 개선하다|They upgraded my room for free.|방을 무료로 올려 줬어요.
warrant|영장, 보증하다|The police had a warrant.|경찰이 영장을 가지고 있었어요.
toxic|독성이 있는|Is this plant toxic?|이 식물에 독이 있나요?
tunnel|터널|We drove through a tunnel.|차로 터널을 지나갔어요.
destination|목적지|What's your destination?|목적지가 어디세요?
deposit|보증금, 예약금|Is there a deposit?|보증금이 있나요?
habit|습관|It's a bad habit.|나쁜 습관이에요.
robot|로봇|I have a robot.|나 로봇 있어.
shoe|신발|Where is my shoe?|내 신발 어디 있어요?
asset|자산|Your experience is a real asset.|당신의 경험은 큰 자산이에요.
photograph|사진|This is an old photograph.|이건 오래된 사진이에요.
expense|비용|We need to cut expenses.|비용을 줄여야 해요.
suggestion|제안|Do you have any suggestions?|제안할 것 있으세요?
actively|적극적으로|I'm actively looking for a job.|적극적으로 일자리를 찾고 있어요.
baker|제빵사|The baker starts work at four.|제빵사는 4시에 일을 시작해요.
brush|솔, 빗다|Brush your teeth before bed.|자기 전에 이를 닦으세요.
burden|부담|I don't want to be a burden.|부담이 되고 싶지 않아요.
casual|편한, 격식 없는|The dress code is casual.|복장은 편하게 입으면 돼요.
certified|공인된|She's a certified trainer.|그녀는 공인 트레이너예요.
charter|전세 내다, 헌장|We chartered a bus.|버스를 한 대 빌렸어요.
civilian|민간인|No civilians were hurt.|다친 민간인은 없었어요.
coalition|연합|The two parties formed a coalition.|두 당이 연합을 맺었어요.
differently|다르게|I see it differently.|저는 다르게 봐요.
discipline|규율, 자제력|It takes discipline to exercise daily.|매일 운동하려면 자제력이 필요해요.
dominant|지배적인|English is the dominant language here.|여기서는 영어가 가장 많이 쓰여요.
essay|글, 에세이|I have to write an essay.|에세이를 써야 해요.
furthermore|더욱이|Furthermore, it saves money.|더욱이 돈도 절약돼요.
graphic|그림의, 생생한|She's a graphic designer.|그녀는 그래픽 디자이너예요.
instantly|즉시|I instantly liked him.|그가 바로 마음에 들었어요.
invasion|침입, 침략|It's an invasion of privacy.|그건 사생활 침해예요.
legendary|전설적인|He's a legendary singer.|그는 전설적인 가수예요.
maker|제조자|We bought a new coffee maker.|새 커피 메이커를 샀어요.
outdoor|야외의|The cafe has outdoor seating.|그 카페에는 야외 좌석이 있어요.
palm|손바닥, 야자수|Put it in your palm.|손바닥에 올려놓으세요.
pole|막대, 극|He hit a pole with his car.|그는 차로 기둥을 들이받았어요.
pub|술집|We had a beer at the pub.|술집에서 맥주를 마셨어요.
reception|접수처, 환영회|Leave your key at reception.|열쇠는 접수처에 맡기세요.
recipe|요리법|Can I get the recipe?|요리법 좀 알려 줄래요?
rubber|고무|Wear rubber gloves.|고무장갑을 끼세요.
serial|일련의|Write down the serial number.|일련번호를 적으세요.
shed|헛간, 떨구다|The tools are in the shed.|도구는 헛간에 있어요.
strict|엄격한|My father was very strict.|아버지는 아주 엄격하셨어요.
subsequently|그 후에|He subsequently moved to Canada.|그는 그 후 캐나다로 이사했어요.
substance|물질|This substance is harmful.|이 물질은 해로워요.
ultra|초-, 매우|This laptop is ultra light.|이 노트북은 초경량이에요.
unexpected|뜻밖의|It was an unexpected gift.|뜻밖의 선물이었어요.
usage|사용량, 용법|Check your data usage.|데이터 사용량을 확인하세요.
complain|불평하다|Stop complaining.|그만 불평해요.
snake|뱀|I'm afraid of snakes.|저는 뱀이 무서워요.
controversial|논란이 많은|It's a controversial topic in my country.|우리나라에서 논란이 많은 주제예요.
leaf|잎|The leaves are turning red.|잎이 붉게 물들고 있어요.
folk|사람들, 민속의|I like old folk songs.|저는 옛 민요를 좋아해요.
generate|만들어 내다|Wind can generate electricity.|바람으로 전기를 만들 수 있어요.
employer|고용주|My employer pays for lunch.|회사에서 점심값을 내 줘요.
accidentally|실수로|I accidentally deleted it.|실수로 지웠어요.
affordable|감당할 만한 가격의|We need affordable housing.|저렴한 주택이 필요해요.
amateur|비전문가, 아마추어|I'm just an amateur.|저는 그냥 아마추어예요.
bin|통, 쓰레기통|Throw it in the bin.|쓰레기통에 버리세요.
biology|생물학|She teaches biology.|그녀는 생물을 가르쳐요.
briefly|잠시, 간단히|Let me explain briefly.|간단히 설명할게요.
canal|운하|We took a boat on the canal.|운하에서 배를 탔어요.
completion|완료|The completion date is June first.|완료일은 6월 1일이에요.
cruise|유람선 여행|They went on a cruise.|그들은 유람선 여행을 갔어요.
custody|양육권, 구금|She has custody of the kids.|그녀에게 아이들 양육권이 있어요.
delete|삭제하다|Don't delete that photo.|그 사진 지우지 마세요.
dig|파다|The dog is digging a hole.|개가 구멍을 파고 있어요.
explosion|폭발|We heard a loud explosion.|큰 폭발 소리를 들었어요.
fluid|액체, 수분|Drink plenty of fluids.|수분을 충분히 섭취하세요.
handsome|잘생긴|Your brother is handsome.|오빠가 잘생겼네요.
imagination|상상력|Children have great imagination.|아이들은 상상력이 뛰어나요.
integration|통합|The integration was successful.|통합은 성공적이었어요.
integrity|정직함, 진실성|She's a woman of integrity.|그녀는 정직한 사람이에요.
interpretation|해석|That's just one interpretation.|그건 한 가지 해석일 뿐이에요.
legitimate|정당한, 합법적인|That's a legitimate question.|정당한 질문이에요.
magical|마법 같은|It was a magical night.|마법 같은 밤이었어요.
motivation|동기, 의욕|I lost my motivation.|의욕을 잃었어요.
nasty|고약한|He caught a nasty cold.|그는 독한 감기에 걸렸어요.
outfit|옷차림|I love your outfit.|옷차림이 정말 멋져요.
pension|연금|My parents live on a pension.|부모님은 연금으로 생활하세요.
permit|허가증, 허락하다|You need a parking permit.|주차 허가증이 필요해요.
pleasant|즐거운, 쾌적한|It was a pleasant trip.|즐거운 여행이었어요.
safely|안전하게|We arrived safely.|무사히 도착했어요.
slight|약간의|I have a slight fever.|열이 조금 있어요.
tension|긴장|I could feel the tension.|긴장감이 느껴졌어요.
unemployment|실업|Unemployment is rising.|실업률이 오르고 있어요.
unity|통합, 단결|The flag is a sign of unity.|그 깃발은 단결의 표시예요.
useless|쓸모없는|This map is useless.|이 지도는 쓸모가 없어요.
portrait|인물 사진, 초상화|She painted my portrait.|그녀가 제 초상화를 그렸어요.
productive|생산적인|It was a productive day.|알찬 하루였어요.
touching|감동적인|It was a touching story.|감동적인 이야기였어요.
twist|반전|The ending has a twist.|결말에 반전이 있어요.
departure|출발|The departure was delayed.|출발이 늦어졌어요.
manufacturer|제조업체|Contact the manufacturer.|제조업체에 연락하세요.
veteran|참전 용사, 베테랑|He's a veteran driver.|그는 베테랑 운전사예요.
advocate|옹호하다, 지지자|She's an advocate for children.|그녀는 아이들을 위해 목소리를 내요.
backup|예비, 백업|Did you make a backup?|백업해 뒀어요?
clever|영리한|That's a clever idea.|영리한 생각이네요.
clinic|병원, 진료소|The clinic opens at nine.|병원은 9시에 열어요.
continuous|계속되는|We had three days of continuous rain.|사흘 내내 비가 왔어요.
correctly|올바르게|Did I say it correctly?|제가 맞게 말했나요?
detective|형사, 탐정|I love detective stories.|저는 탐정 이야기를 좋아해요.
disability|장애|He has a hearing disability.|그는 청각 장애가 있어요.
duck|오리|The ducks are swimming.|오리가 헤엄치고 있어요.
excess|초과한 양|Excess baggage costs extra.|초과 수하물은 추가 요금이 있어요.
farming|농사|Farming is hard work.|농사는 힘든 일이에요.
fence|울타리|The cat jumped over the fence.|고양이가 울타리를 넘었어요.
gravity|중력|There is no gravity in space.|우주에는 중력이 없어요.
holder|소지자, 받침|Ticket holders can enter now.|표를 가진 분은 지금 입장하세요.
hood|모자 (옷에 달린)|Put your hood up. It's raining.|모자를 쓰세요. 비가 와요.
identical|똑같은|The two bags look identical.|두 가방은 똑같아 보여요.
imperial|제국의, 황제의|We visited the imperial garden.|황실 정원을 방문했어요.
legally|법적으로|Are you legally allowed to do that?|그거 법적으로 괜찮아요?
nail|손톱, 못|I cut my nails.|손톱을 깎았어요.
nonsense|말도 안 되는 소리|That's complete nonsense.|그건 완전히 헛소리예요.
operational|가동 중인, 운영의|The new line is operational.|새 노선이 운행 중이에요.
poet|시인|He's a well-known poet.|그는 잘 알려진 시인이에요.
repeatedly|반복해서|I told him repeatedly.|그에게 거듭 말했어요.
skip|건너뛰다|I skipped breakfast today.|오늘 아침을 걸렀어요.
slavery|노예 제도|The book is about slavery.|그 책은 노예 제도에 관한 거예요.
snap|딱 부러지다|The pencil snapped in two.|연필이 두 동강 났어요.
transaction|거래|The transaction was canceled.|거래가 취소됐어요.
transformation|변화, 변신|The transformation is amazing.|변화가 놀라워요.
vulnerable|취약한|Old people are vulnerable to heat.|노인은 더위에 취약해요.
wealthy|부유한|She comes from a wealthy family.|그녀는 부유한 집안 출신이에요.
sink|싱크대|The dishes are in the sink.|그릇은 싱크대에 있어요.
dish|요리, 접시|This dish is famous for its sauce.|이 요리는 소스로 유명해요.
evaluation|평가|I got a good evaluation.|좋은 평가를 받았어요.
highlight|강조하다|It was the highlight of the trip.|여행에서 가장 좋았던 부분이에요.
gradually|점차|It's gradually getting warmer.|점점 따뜻해지고 있어요.
depend|달려 있다|It depends on the weather.|날씨에 달려 있어요.
prisoner|죄수|The prisoner was released.|그 죄수는 석방됐어요.
attract|끌다|Flowers attract bees.|꽃은 벌을 끌어요.
implement|시행하다|They implemented new rules.|새 규칙을 시행했어요.
opponent|상대|Her opponent was strong.|그녀의 상대는 강했어요.
demonstrate|보여 주다, 시연하다|Let me demonstrate.|제가 시범을 보일게요.
additionally|추가로|Additionally, breakfast is free.|추가로 아침 식사가 무료예요.
bronze|청동, 동메달|She won a bronze medal.|그녀는 동메달을 땄어요.
bug|벌레, 오류|There's a bug in my soup.|국에 벌레가 있어요.
cave|동굴|The cave is cold and dark.|동굴은 춥고 어두워요.
chronic|만성의|She has chronic back pain.|그녀는 만성 허리 통증이 있어요.
communicate|의사소통하다|We communicate by email.|우리는 이메일로 연락해요.
diagnosis|진단|The diagnosis was correct.|진단이 정확했어요.
distinguished|저명한|He's a distinguished professor.|그는 저명한 교수예요.
eighth|여덟 번째의|We're on the eighth floor.|우리는 8층에 있어요.
flesh|살|I saw him in the flesh.|그를 실물로 봤어요.
flip|뒤집다|Flip the pancake over.|팬케이크를 뒤집으세요.
forty|마흔|She's in her forties.|그녀는 40대예요.
generous|관대한, 후한|That's very generous of you.|정말 너그러우시네요.
laser|레이저|I had laser eye surgery.|레이저 눈 수술을 받았어요.
loyal|충성스러운|Dogs are loyal animals.|개는 충성스러운 동물이에요.
mentally|정신적으로|I'm mentally tired.|정신적으로 지쳤어요.
occupation|직업|What's your occupation?|직업이 무엇인가요?
patch|조각, 헝겊|There's a patch of ice on the road.|길에 얼음이 언 곳이 있어요.
patience|인내심|Thank you for your patience.|기다려 주셔서 감사합니다.
precisely|정확히|That's precisely my point.|그게 바로 제 말이에요.
privilege|특권|It's a privilege to work here.|여기서 일하는 건 특권이에요.
radar|레이더|The plane disappeared from radar.|비행기가 레이더에서 사라졌어요.
solely|오로지|It was solely my decision.|오로지 제 결정이었어요.
striking|눈에 띄는|The view is striking.|전망이 인상적이에요.
tourist|관광객|The city is full of tourists.|도시는 관광객으로 가득해요.
transit|환승, 수송|I'm in transit to London.|런던으로 환승 중이에요.
yoga|요가|She's never tried yoga.|그녀는 요가를 해 본 적이 없어요.
dose|복용량|Take one dose before bed.|자기 전에 한 번 드세요.
wireless|무선의|I use wireless earphones.|저는 무선 이어폰을 써요.
resist|저항하다, 참다|I can't resist chocolate.|초콜릿은 못 참겠어요.
wrap|포장하다|Can you wrap it as a gift?|선물 포장해 주시겠어요?
developer|개발자|She's an app developer.|그녀는 앱 개발자예요.
pollution|오염|Air pollution is bad today.|오늘 대기 오염이 심해요.
adopt|입양하다, 채택하다|We adopted a dog.|개를 입양했어요.
qualify|자격을 얻다|Do I qualify for a discount?|저도 할인 대상인가요?
emotion|감정|He never shows his emotions.|그는 감정을 절대 드러내지 않아요.
bacteria|세균|Soap kills bacteria.|비누는 세균을 죽여요.
blade|날|The blade is very sharp.|날이 아주 날카로워요.
boot|장화, 부츠|I need winter boots.|겨울 부츠가 필요해요.
bulk|대량|It's cheaper to buy in bulk.|대량으로 사면 더 싸요.
cargo|화물|The ship carries cargo.|그 배는 화물을 실어요.
census|인구 조사|The census is taken every five years.|인구 조사는 5년마다 해요.
coastal|해안의|We drove along the coastal road.|해안 도로를 따라 달렸어요.
commentary|해설|I like his sports commentary.|그의 스포츠 해설이 좋아요.
confusion|혼란|Sorry for the confusion.|혼란을 드려 죄송합니다.
corn|옥수수|I love corn on the cob.|저는 통옥수수를 좋아해요.
dealer|판매업자|I bought it from a car dealer.|자동차 판매점에서 샀어요.
destiny|운명|It was our destiny to meet.|우리가 만난 건 운명이었어요.
distant|먼|She's a distant relative.|그녀는 먼 친척이에요.
emphasis|강조|Put the emphasis on this word.|이 단어를 강조하세요.
ethics|윤리|The company has strong ethics.|그 회사는 윤리 의식이 강해요.
excitement|흥분, 신남|The kids jumped with excitement.|아이들이 신나서 뛰었어요.
exploration|탐험|Space exploration is expensive.|우주 탐사는 돈이 많이 들어요.
humor|유머|He has a good sense of humor.|그는 유머 감각이 좋아요.
insight|통찰력|The book gave me new insight.|그 책은 새로운 통찰을 줬어요.
nerve|신경, 용기|That noise gets on my nerves.|저 소리는 신경에 거슬려요.
nightmare|악몽|I had a nightmare last night.|어젯밤 악몽을 꿨어요.
partially|부분적으로|The road is partially closed.|도로가 일부 막혔어요.
poster|포스터|There's a poster on the wall.|벽에 포스터가 있어요.
practically|거의, 사실상|It's practically free.|거의 공짜예요.
preserve|보존하다|We must preserve nature.|자연을 보존해야 해요.
raid|습격|The police raid happened at dawn.|경찰의 습격은 새벽에 있었어요.
scenario|시나리오, 상황|What's the worst scenario?|최악의 상황은 뭐예요?
sheep|양|The sheep are eating grass.|양들이 풀을 먹고 있어요.
sustainable|지속 가능한|We need sustainable energy.|지속 가능한 에너지가 필요해요.
tobacco|담배|They don't sell tobacco here.|여기서는 담배를 안 팔아요.
trace|흔적, 추적하다|He disappeared without a trace.|그는 흔적도 없이 사라졌어요.
uncomfortable|불편한|These shoes are uncomfortable.|이 신발은 불편해요.
widespread|널리 퍼진|The damage was widespread.|피해가 널리 퍼졌어요.
ranking|순위|Our ranking went up.|우리 순위가 올랐어요.
taxi|택시|How long does it take by taxi?|택시로 얼마나 걸려요?
coin|동전|Do you have any coins?|동전 있어요?
customs|세관|We went through customs.|세관을 통과했어요.
weakness|약점|Everyone has a weakness.|누구나 약점이 있어요.
overnight|하룻밤 동안|We stayed there overnight.|거기서 하룻밤 묵었어요.
accessible|접근하기 쉬운|The park is accessible by bus.|그 공원은 버스로 갈 수 있어요.
acknowledge|인정하다|He acknowledged his mistake.|그는 실수를 인정했어요.
animation|만화 영화|I like Korean animation.|저는 한국 애니메이션을 좋아해요.
assignment|과제|The assignment is due tomorrow.|과제는 내일까지예요.
balanced|균형 잡힌|Eat a balanced diet.|균형 잡힌 식사를 하세요.
bare|맨-, 벌거벗은|Don't walk in bare feet.|맨발로 걷지 마세요.
basement|지하실|The laundry room is in the basement.|세탁실은 지하에 있어요.
bias|편견|Everyone has some bias.|누구나 편견이 조금 있어요.
cherry|체리, 벚나무|Cherry blossoms are beautiful.|벚꽃은 아름다워요.
chill|느긋하게 쉬다, 냉기|Let's just chill at home.|그냥 집에서 쉬어요.
classification|분류|The classification is simple.|분류는 간단해요.
clue|단서|I have no clue.|전혀 모르겠어요.
conscious|의식이 있는|The patient is conscious.|환자는 의식이 있어요.
consecutive|연속적인|It rained for five consecutive days.|5일 연속 비가 왔어요.
costume|의상|The kids wore funny costumes.|아이들이 재미있는 의상을 입었어요.
endless|끝없는|The meeting felt endless.|회의가 끝이 없는 것 같았어요.
examine|검사하다|The doctor examined my throat.|의사가 제 목을 진찰했어요.
garbage|쓰레기|Take out the garbage, please.|쓰레기 좀 내다 버려 주세요.
grain|곡물, 낱알|Rice is a grain.|쌀은 곡물이에요.
identification|신분증|Do you have any identification?|신분증 있으세요?
lap|무릎, 한 바퀴|The cat sat on my lap.|고양이가 제 무릎에 앉았어요.
liver|간|Too much alcohol hurts your liver.|술을 많이 마시면 간에 해로워요.
metro|지하철|Take the metro downtown.|시내까지 지하철을 타세요.
metropolitan|대도시의|She lives in a metropolitan area.|그녀는 대도시권에 살아요.
mixture|혼합물|Pour the mixture into a pan.|섞은 것을 팬에 부으세요.
oak|참나무|The table is solid oak.|그 탁자는 통참나무예요.
patent|특허|He has a patent on the design.|그는 그 디자인에 특허가 있어요.
perception|인식|Public perception has changed.|대중의 인식이 바뀌었어요.
physician|의사|Ask your physician first.|먼저 의사에게 물어보세요.
proceed|나아가다, 진행하다|Please proceed to gate ten.|10번 탑승구로 가 주세요.
restore|복원하다|They restored the old building.|오래된 건물을 복원했어요.
rifle|소총|The soldier carried a rifle.|군인은 소총을 들고 있었어요.
rival|경쟁자|They're business rivals.|그들은 사업 경쟁자예요.
runner|달리는 사람|She's a fast runner.|그녀는 달리기가 빨라요.
sadly|슬프게도|Sadly, the cafe closed.|슬프게도 그 카페는 문을 닫았어요.
significance|중요성, 의미|What's the significance of this date?|이 날짜에 어떤 의미가 있나요?
spray|뿌리다|Spray some water on the plants.|식물에 물을 뿌려 주세요.
suite|스위트룸|We booked a suite.|스위트룸을 예약했어요.
tropical|열대의|I love tropical fruit.|저는 열대 과일을 좋아해요.
unnecessary|불필요한|Cut unnecessary costs.|불필요한 비용을 줄이세요.
verse|절, 운문|I know only the first verse.|저는 1절만 알아요.
vintage|빈티지의, 오래된|She wears vintage clothes.|그녀는 빈티지 옷을 입어요.
cancel|취소하다|I'd like to cancel my order.|주문을 취소하고 싶어요.
ceiling|천장|The ceiling is very high.|천장이 아주 높아요.
heating|난방|The heating isn't working.|난방이 안 돼요.
carpet|양탄자|The carpet is dirty.|양탄자가 더러워요.
collapse|무너지다|The old bridge collapsed.|낡은 다리가 무너졌어요.
soap|비누|Okay. Where is the soap?|네. 비누 어디 있어요?
bless|축복하다|Bless you!|(재채기한 사람에게) 몸조심하세요!
adoption|입양|Adoption changed their lives.|입양은 그들의 삶을 바꿨어요.
anonymous|익명의|The letter was anonymous.|그 편지는 익명이었어요.
artistic|예술적인|My daughter is very artistic.|딸은 예술적 감각이 뛰어나요.
attendance|출석|Attendance is important in this class.|이 수업은 출석이 중요해요.
aviation|항공|He works in aviation.|그는 항공 분야에서 일해요.
barrel|통|The wine is kept in barrels.|와인은 통에 보관해요.
beloved|사랑받는|She's a beloved teacher.|그녀는 사랑받는 선생님이에요.
cinema|영화관|Let's go to the cinema.|영화관에 가요.
colonial|식민지의|We saw colonial buildings.|식민지 시대 건물을 봤어요.
contrary|반대|On the contrary, I loved it.|오히려 아주 좋았어요.
couch|소파|I fell asleep on the couch.|소파에서 잠들었어요.
crush|으깨다, 짝사랑|I had a crush on him.|그를 짝사랑했어요.
dam|댐|The dam holds a lot of water.|그 댐은 많은 물을 담고 있어요.
diabetes|당뇨병|My father has diabetes.|아버지는 당뇨가 있으세요.
genre|장르|What genre do you like?|어떤 장르를 좋아하세요?
gentle|온화한, 부드러운|Be gentle with the baby.|아기를 살살 다루세요.
grammar|문법|Don't worry about grammar.|문법은 걱정하지 마세요.
jam|잼, 막힘|I was stuck in a traffic jam.|교통 체증에 갇혔어요.
lease|임대차 계약|My lease ends in March.|임대 계약이 3월에 끝나요.
loyalty|충성심|We value customer loyalty.|우리는 단골 고객을 소중히 여겨요.
magnetic|자석의|The door has a magnetic lock.|문에 자석 잠금장치가 있어요.
mysterious|신비한|She gave me a mysterious smile.|그녀는 알 수 없는 미소를 지었어요.
notion|개념, 생각|I had no notion of the time.|시간이 그렇게 된 줄 몰랐어요.
rat|쥐|We saw a rat in the alley.|골목에서 쥐를 봤어요.
reflection|반사, 반영|I saw my reflection in the window.|창문에 비친 제 모습을 봤어요.
resolve|해결하다|The issue has been resolved.|문제가 해결됐습니다.
revolutionary|혁명적인|It was a revolutionary idea.|혁명적인 생각이었어요.
scandal|추문, 스캔들|The scandal ended his career.|그 추문으로 그의 경력이 끝났어요.
shine|빛나다|The sun is shining.|해가 빛나고 있어요.
simultaneously|동시에|They both spoke simultaneously.|둘이 동시에 말했어요.
substitute|대신하는 것, 대체하다|You can substitute honey for sugar.|설탕 대신 꿀을 써도 돼요.
surveillance|감시|The area is under video surveillance.|이 구역은 영상으로 감시하고 있어요.
testimony|증언|Her testimony was important.|그녀의 증언이 중요했어요.
treasure|보물|The pirates hid the treasure.|해적이 보물을 숨겼어요.
trophy|트로피|The trophy is on the shelf.|트로피는 선반에 있어요.
tweet|짧은 글 (트위터)|His tweet got a lot of attention.|그의 트윗은 큰 관심을 받았어요.
underlying|근본적인|What's the underlying problem?|근본적인 문제가 뭐예요?
unfair|불공평한|That rule is unfair.|그 규칙은 불공평해요.
dressing|드레싱|I'd like the dressing on the side.|드레싱은 따로 주세요.
lens|렌즈|I lost my lens cap.|렌즈 뚜껑을 잃어버렸어요.
decrease|감소, 감소하다|Sales decreased last month.|지난달 매출이 줄었어요.
partial|일부의|I got a partial refund.|일부만 환불받았어요.
politician|정치인|Few people trust politicians.|정치인을 믿는 사람은 적어요.
warrior|전사|The warrior carried a shield.|전사는 방패를 들고 있었어요.
creature|생물|The sea is full of strange creatures.|바다에는 이상한 생물이 가득해요.
acceptance|수락, 합격|I got my acceptance letter.|합격 통지서를 받았어요.
annually|매년|The festival is held annually.|축제는 매년 열려요.
ash|재|The fire left only ashes.|불이 나서 재만 남았어요.
casino|카지노|We walked past a casino.|카지노 앞을 지나갔어요.
deadly|치명적인|This snake is deadly.|이 뱀은 치명적이에요.
determination|결단력|I admire her determination.|그녀의 결단력을 존경해요.
embrace|껴안다, 받아들이다|We should embrace change.|변화를 받아들여야 해요.
exhibit|전시하다, 전시품|Don't touch the exhibits.|전시품을 만지지 마세요.
gentleman|신사|This gentleman was before me.|이 신사분이 저보다 먼저 오셨어요.
hammer|망치|Pass me the hammer.|망치 좀 건네줘요.
icon|아이콘, 상징|Tap the blue icon.|파란 아이콘을 누르세요.
indigenous|토착의|We learned about indigenous people.|원주민에 대해 배웠어요.
infinite|무한한|She has infinite patience.|그녀는 인내심이 끝이 없어요.
installation|설치|Installation is free.|설치는 무료입니다.
liability|책임, 부담|The old car is a liability.|그 낡은 차는 골칫거리예요.
marathon|마라톤|I'm training for a marathon.|마라톤을 준비하고 있어요.
marvel|경탄하다, 경이로운 것|The bridge is a modern marvel.|그 다리는 현대의 경이예요.
moreover|게다가|It's fast. Moreover, it's cheap.|빨라요. 게다가 싸요.
parade|행진|We watched the parade.|우리는 행진을 구경했어요.
premiere|첫 상영|The premiere is tonight.|첫 상영이 오늘 밤이에요.
react|반응하다|How did she react?|그녀가 어떻게 반응했어요?
retain|유지하다|This cup retains heat well.|이 컵은 열을 잘 유지해요.
rocky|바위투성이의|The path is rocky.|길이 바위투성이예요.
satisfaction|만족|Customer satisfaction is our goal.|고객 만족이 우리 목표예요.
shade|그늘|Let's sit in the shade.|그늘에 앉아요.
sheriff|보안관|The sheriff arrived quickly.|보안관이 빨리 도착했어요.
strictly|엄격히|Smoking is strictly forbidden.|흡연은 엄격히 금지됩니다.
sunshine|햇빛|I love the spring sunshine.|봄 햇살이 정말 좋아요.
vocal|목소리의|She does vocal training.|그녀는 발성 훈련을 해요.
yield|양보하다, 산출하다|Yield to people crossing the street.|길을 건너는 사람에게 양보하세요.
scratch|긁힌 자국, 긁다|There's a scratch on my car.|차에 긁힌 자국이 있어요.
shy|수줍은|My daughter is shy.|제 딸은 수줍음이 많아요.
apologize|사과하다|I want to apologize.|사과하고 싶어요.
bubble|거품, 비눗방울|The kids are blowing bubbles.|아이들이 비눗방울을 불고 있어요.
realistic|현실적인|Let's be realistic.|현실적으로 생각합시다.
inform|알리다|Please inform us of any changes.|변경 사항을 알려 주세요.
admission|입장, 입장료|Admission is free for children.|어린이는 입장료가 무료예요.
barrier|장벽|The language barrier is difficult.|언어 장벽이 힘들어요.
burst|터지다|The balloon burst.|풍선이 터졌어요.
cattle|소 떼|The farmer raises cattle.|그 농부는 소를 길러요.
classroom|교실|The classroom was empty.|교실이 비어 있었어요.
crop|농작물|The crops need rain.|농작물에 비가 필요해요.
earthquake|지진|Did you feel the earthquake?|지진 느꼈어요?
elderly|나이 드신|Give your seat to elderly people.|어르신께 자리를 양보하세요.
eliminate|없애다|We need to eliminate waste.|낭비를 없애야 해요.
harbor|항구|The boats are in the harbor.|배들이 항구에 있어요.
mathematics|수학|He teaches mathematics.|그는 수학을 가르쳐요.
podcast|팟캐스트|I listen to podcasts on the train.|기차에서 팟캐스트를 들어요.
portfolio|작품집, 투자 목록|Please bring your portfolio.|작품집을 가져오세요.
productivity|생산성|Music improves my productivity.|음악은 제 생산성을 높여 줘요.
protocol|규약, 절차|Follow the safety protocol.|안전 절차를 따르세요.
quietly|조용히|Please close the door quietly.|문을 조용히 닫아 주세요.
scholarship|장학금|She got a full scholarship.|그녀는 전액 장학금을 받았어요.
southeast|남동쪽|The storm came from the southeast.|폭풍이 남동쪽에서 왔어요.
stake|말뚝, 걸린 것|There's a lot at stake.|걸린 것이 많아요.
strain|부담, 접질리다|I strained my back.|허리를 삐끗했어요.
swift|신속한|Thank you for your swift reply.|빠른 답변 감사합니다.
tackle|씨름하다, 태클|Let's tackle this problem first.|이 문제부터 해결합시다.
timeline|일정표|What's the timeline for this?|이 일의 일정이 어떻게 되나요?
torture|고문|Waiting was torture.|기다리는 게 고문이었어요.
vertical|수직의|Draw a vertical line.|세로선을 그으세요.
violation|위반|That's a traffic violation.|그건 교통 위반이에요.
workshop|작업장, 연수회|I attended a writing workshop.|글쓰기 연수에 참석했어요.
urgent|급한|It's urgent.|급해요.
salad|샐러드|I'll have a salad.|샐러드로 할게요.
medication|약, 복용약|Are you on any medication?|드시는 약이 있으세요?
convenient|편리한|What time is convenient for you?|몇 시가 편하세요?
compromise|절충하다|Let's find a compromise.|절충안을 찾아봅시다.
embarrassing|창피한|That was so embarrassing.|정말 창피했어요.
instruction|지시, 설명|Follow the instructions.|설명을 따르세요.
scream|비명 지르다|She screamed when she saw it.|그녀는 그것을 보고 비명을 질렀어요.
aboard|탑승한|Welcome aboard.|탑승을 환영합니다.
abstract|추상적인|I don't understand abstract art.|저는 추상 미술을 모르겠어요.
accent|억양, 말씨|He has a British accent.|그는 영국식 억양이 있어요.
addiction|중독|Phone addiction is common now.|휴대전화 중독은 이제 흔해요.
awake|깨어 있는|Are you still awake?|아직 안 자요?
beam|빛줄기, 기둥|A beam of light came in.|빛 한 줄기가 들어왔어요.
blank|빈|Leave this space blank.|이 칸은 비워 두세요.
conviction|확신, 유죄 판결|She spoke with conviction.|그녀는 확신에 차서 말했어요.
corrupt|부패한|The corrupt officer was fired.|부패한 공무원은 해고됐어요.
cow|소|The cows are in the field.|소들이 들판에 있어요.
depressed|우울한|I feel a bit depressed today.|오늘 조금 우울해요.
duration|지속 기간|What's the duration of the flight?|비행시간이 얼마나 되나요?
fifteen|열다섯|It takes fifteen minutes on foot.|걸어서 15분 걸려요.
harsh|가혹한|The winter here is harsh.|여기 겨울은 혹독해요.
horn|경적, 뿔|Don't honk the horn here.|여기서 경적을 울리지 마세요.
immune|면역의|Sleep helps your immune system.|잠은 면역 체계에 도움이 돼요.
inflation|물가 상승|Inflation makes food expensive.|물가가 올라 식품이 비싸요.
install|설치하다|I installed the new app.|새 앱을 설치했어요.
intensity|강도|The intensity of the light is low.|빛의 세기가 약해요.
inventory|재고, 목록|We check the inventory weekly.|우리는 매주 재고를 확인해요.
justify|정당화하다|How can you justify the price?|그 가격을 어떻게 정당화할 수 있죠?
lean|기대다|Don't lean on the door.|문에 기대지 마세요.
lecture|강의|The lecture was interesting.|강의가 흥미로웠어요.
logical|논리적인|That's a logical answer.|논리적인 답이네요.
meaningful|의미 있는|It was a meaningful gift.|의미 있는 선물이었어요.
migration|이동, 이주|Bird migration starts in autumn.|새들의 이동은 가을에 시작돼요.
missile|미사일|The missile fell into the sea.|미사일이 바다에 떨어졌어요.
northwest|북서쪽|We drove northwest.|우리는 북서쪽으로 차를 몰았어요.
organ|장기, 오르간|The heart is a vital organ.|심장은 필수 장기예요.
patrol|순찰|The police are on patrol.|경찰이 순찰 중이에요.
pearl|진주|She wore pearl earrings.|그녀는 진주 귀걸이를 했어요.
peer|또래, 동료|He gets along with his peers.|그는 또래와 잘 지내요.
pepper|후추, 고추|Do you have any pepper?|후추 있나요?
pig|돼지|The pig is eating.|돼지가 먹고 있어요.
pile|더미|There's a pile of books on the floor.|바닥에 책 더미가 있어요.
provision|제공, 조항|The contract has a new provision.|계약서에 새 조항이 있어요.
rod|막대, 낚싯대|I bought a new fishing rod.|새 낚싯대를 샀어요.
sweat|땀|I was covered in sweat.|땀범벅이 됐어요.
tattoo|문신|He has a tattoo on his arm.|그는 팔에 문신이 있어요.
teenage|십 대의|I have a teenage son.|십 대 아들이 있어요.
thunder|천둥|The dog is afraid of thunder.|개가 천둥을 무서워해요.
tragedy|비극|It was a terrible tragedy.|끔찍한 비극이었어요.
trauma|정신적 충격|It takes time to get over trauma.|충격을 이겨 내려면 시간이 걸려요.
zoo|동물원|The kids want to go to the zoo.|아이들이 동물원에 가고 싶어 해요.
plug|플러그|Plug in the lamp.|전등 플러그를 꽂으세요.
hurry|서두르다|You don't have to hurry.|서두를 필요는 없습니다.
inspection|검사|The inspection is tomorrow.|검사는 내일이에요.
curve|곡선, 커브|Slow down at the curve.|커브에서 속도를 줄이세요.
combine|결합하다|Combine the flour and sugar.|밀가루와 설탕을 섞으세요.
acquire|습득하다, 얻다|It takes time to acquire skills.|기술을 익히는 데는 시간이 걸려요.
lip|입술|My lips are dry.|입술이 건조해요.
eagle|독수리|An eagle flew over us.|독수리가 우리 위로 날아갔어요.
activist|활동가|She's a climate activist.|그녀는 기후 활동가예요.
alike|비슷한|The sisters look alike.|자매가 닮았어요.
applicable|해당되는|Check all applicable boxes.|해당하는 칸에 모두 표시하세요.
arrow|화살표, 화살|Follow the arrows.|화살표를 따라가세요.
availability|이용 가능성|Let me check availability.|이용 가능한지 확인해 볼게요.
bend|굽히다|Bend your knees.|무릎을 굽히세요.
breach|위반|It's a breach of contract.|그건 계약 위반이에요.
cage|새장, 우리|The bird is in its cage.|새는 새장에 있어요.
closet|옷장|My closet is full.|옷장이 꽉 찼어요.
companion|동반자|A dog is a good companion.|개는 좋은 동반자예요.
consciousness|의식|He lost consciousness.|그는 의식을 잃었어요.
consultant|상담가, 컨설턴트|She works as a consultant.|그녀는 컨설턴트로 일해요.
controller|조종기|Where's the game controller?|게임 조종기 어디 있어요?
courtesy|예의|It's common courtesy.|그건 기본 예의예요.
disc|원반, 디스크|He hurt a disc in his back.|그는 허리 디스크를 다쳤어요.
embassy|대사관|Where's the Korean embassy?|한국 대사관이 어디예요?
fascinating|매혹적인|The museum was fascinating.|박물관이 아주 흥미로웠어요.
goodness|선량함, 어머나|Thank goodness you're safe.|무사하다니 정말 다행이에요.
guilt|죄책감|He felt guilt about the lie.|그는 거짓말 때문에 죄책감을 느꼈어요.
helicopter|헬리콥터|A helicopter landed on the roof.|헬리콥터가 옥상에 내렸어요.
iconic|상징적인|It's an iconic building.|그건 상징적인 건물이에요.
keen|열심인, 아주 좋아하는|I'm keen on photography.|저는 사진에 푹 빠져 있어요.
lesser|덜한|It's the lesser of two evils.|둘 중 그나마 나은 거예요.
mandatory|의무적인|Helmets are mandatory.|헬멧 착용은 의무예요.
mere|단지 ~에 불과한|It costs a mere five dollars.|겨우 5달러예요.
miracle|기적|It's a miracle nobody was hurt.|아무도 안 다친 게 기적이에요.
mud|진흙|My boots are covered in mud.|장화가 진흙투성이예요.
observation|관찰|That's an interesting observation.|흥미로운 관찰이네요.
owe|빚지다|How much do I owe you?|얼마를 드리면 되나요?
phenomenon|현상|It's a natural phenomenon.|그건 자연 현상이에요.
precise|정확한|Please be more precise.|더 정확히 말해 주세요.
profession|직업|Nursing is a hard profession.|간호는 힘든 직업이에요.
prospect|전망|The job prospects are good.|취업 전망이 좋아요.
protective|보호하는|Wear protective glasses.|보호 안경을 쓰세요.
publisher|출판사|The publisher liked her book.|출판사가 그녀의 책을 좋아했어요.
reportedly|전해진 바에 따르면|He reportedly left the country.|그는 출국한 것으로 전해졌어요.
retreat|물러나다, 수련회|We went on a company retreat.|회사 워크숍을 갔어요.
rookie|신인|He's a rookie player.|그는 신인 선수예요.
separation|분리, 이별|The separation was painful.|이별은 고통스러웠어요.
skilled|숙련된|We need skilled workers.|숙련된 직원이 필요해요.
surgeon|외과 의사|The surgeon was very kind.|외과 의사가 아주 친절했어요.
theft|절도|I want to report a theft.|도난 신고를 하고 싶어요.
valve|밸브|Turn off the gas valve.|가스 밸브를 잠그세요.
visa|비자|Do I need a visa?|비자가 필요한가요?
sandwich|샌드위치|I'd like a sandwich.|샌드위치 하나 주세요.
ski|스키를 타다|Can you ski?|스키 탈 줄 아세요?
cheers|건배|Cheers! To your health!|건배! 건강을 위하여!
flexible|유연한|My schedule is flexible.|제 일정은 조정할 수 있어요.
boundary|경계|You need to set boundaries.|경계를 정해야 해요.
cabin|오두막|I'd rather stay in a cabin.|차라리 오두막에서 잘래요.
divide|나누다|Divide the cake into six pieces.|케이크를 여섯 조각으로 나누세요.
heal|낫다, 치유하다|The cut healed quickly.|상처가 빨리 나았어요.
adjacent|인접한|Our rooms are adjacent.|우리 방은 붙어 있어요.
appreciation|감사, 감상|This gift shows our appreciation.|이 선물은 감사의 표시예요.
athletic|운동을 잘하는|My sister is very athletic.|언니는 운동을 아주 잘해요.
banner|현수막|They hung a big banner.|큰 현수막을 걸었어요.
colony|식민지, 군집|We saw a colony of ants.|개미 떼를 봤어요.
cruel|잔인한|Don't be cruel to animals.|동물에게 잔인하게 굴지 마세요.
curriculum|교육 과정|The school has a new curriculum.|학교에 새 교육 과정이 생겼어요.
deer|사슴|A deer ran across the road.|사슴이 길을 가로질러 뛰었어요.
dive|뛰어들다, 잠수하다|He dived into the pool.|그는 수영장으로 뛰어들었어요.
eleven|열하나|The bank opens at eleven.|은행은 11시에 열어요.
excessive|지나친|The noise was excessive.|소음이 지나쳤어요.
ham|햄|I'd like a ham sandwich.|햄 샌드위치 주세요.
jewelry|보석류|She makes her own jewelry.|그녀는 장신구를 직접 만들어요.
journalism|언론, 저널리즘|He studied journalism.|그는 언론학을 공부했어요.
jungle|밀림|Monkeys live in the jungle.|원숭이는 밀림에 살아요.
occasional|가끔의|I have an occasional beer.|가끔 맥주를 마셔요.
pursuit|추구|Life is the pursuit of happiness.|삶은 행복을 추구하는 것이에요.
rap|랩|He likes rap music.|그는 랩 음악을 좋아해요.
reminder|알림, 상기시키는 것|Thanks for the reminder.|알려 줘서 고마워요.
resume|이력서, 다시 시작하다|Send me your resume.|이력서를 보내 주세요.
ridge|산등성이|We walked along the ridge.|산등성이를 따라 걸었어요.
tribe|부족|The tribe lives in the forest.|그 부족은 숲에 살아요.
unfortunate|불운한|It was an unfortunate accident.|불운한 사고였어요.
deadline|마감|We missed the deadline.|마감을 놓쳤어요.
charm|매력|The old town has its charm.|구시가지는 나름의 매력이 있어요.
voter|유권자|Young voters are important.|젊은 유권자들이 중요해요.
athlete|운동선수|She's a professional athlete.|그녀는 프로 운동선수예요.
convert|바꾸다|Can you convert this to a PDF?|이걸 PDF로 바꿔 줄 수 있어요?
alternate|번갈아 하는, 대체의|Take an alternate route.|다른 길로 가세요.
artwork|예술 작품|Who made this artwork?|이 작품은 누가 만들었나요?
attraction|명소, 매력|It's a popular tourist attraction.|인기 있는 관광 명소예요.
bankruptcy|파산|The company is facing bankruptcy.|그 회사는 파산 위기예요.
closure|폐쇄|Road closures cause delays.|도로 폐쇄로 길이 막혀요.
defender|수비수|He's the best defender on the team.|그는 팀 최고의 수비수예요.
dental|치과의|I have a dental appointment.|치과 예약이 있어요.
diplomatic|외교적인|She gave a diplomatic answer.|그녀는 외교적으로 답했어요.
eternal|영원한|They believe in eternal love.|그들은 영원한 사랑을 믿어요.
freeze|얼다|Water freezes at zero degrees.|물은 0도에서 얼어요.
generic|일반적인|This is the generic medicine.|이건 복제약이에요.
grip|꽉 잡기|Keep a firm grip on the handle.|손잡이를 꽉 잡으세요.
handful|한 줌, 소수|Add a handful of nuts.|견과류 한 줌을 넣으세요.
happily|행복하게|They lived happily ever after.|그들은 그 후로 행복하게 살았어요.
harmony|조화|We live in harmony.|우리는 사이좋게 지내요.
humble|겸손한|He's rich but humble.|그는 부자지만 겸손해요.
locally|현지에서|We buy locally grown food.|우리는 이 지역에서 기른 식품을 사요.
mild|온화한, 순한|The winter was mild this year.|올해 겨울은 온화했어요.
minimal|최소한의|The damage was minimal.|피해는 아주 작았어요.
openly|터놓고|We talk openly about money.|우리는 돈 이야기를 터놓고 해요.
overview|개요|Here's an overview of the plan.|계획의 개요입니다.
pathetic|한심한|What a pathetic excuse.|참 한심한 변명이네요.
preference|선호|Do you have a seat preference?|선호하는 좌석이 있나요?
promising|유망한|She's a promising young artist.|그녀는 유망한 젊은 예술가예요.
proportion|비율|A large proportion of them agreed.|그들 중 많은 비율이 동의했어요.
rage|격노|He shook with rage.|그는 분노로 몸을 떨었어요.
restoration|복원|The restoration took ten years.|복원에 10년이 걸렸어요.
selfish|이기적인|Don't be so selfish.|그렇게 이기적으로 굴지 마요.
sergeant|병장, 경사|The sergeant shouted an order.|병장이 큰 소리로 명령했어요.
silk|비단|This scarf is made of silk.|이 스카프는 비단으로 만들었어요.
stamp|우표, 도장|I need a stamp for this letter.|이 편지에 붙일 우표가 필요해요.
throne|왕좌|The king sat on his throne.|왕이 왕좌에 앉았어요.
urge|충동, 촉구하다|I had an urge to laugh.|웃고 싶은 충동이 들었어요.
witch|마녀|The witch lived in the woods.|마녀는 숲속에 살았어요.
neighbor|이웃|My neighbors are friendly.|이웃들이 친절해요.
drum|드럼|He plays the drums.|그는 드럼을 쳐요.
keyboard|키보드|I spilled coffee on my keyboard.|키보드에 커피를 쏟았어요.
grandma|할머니|Thank you, Grandma!|고마워요, 할머니!
nowadays|오늘날|Nowadays, everyone has a phone.|요즘은 모두 휴대전화가 있어요.
publish|출판하다|She published her first book.|그녀는 첫 책을 냈어요.
ally|동맹국, 협력자|She's my ally at work.|그녀는 직장에서 제 편이에요.
provider|제공자|Call your internet provider.|인터넷 업체에 전화하세요.
belly|배|I have a full belly.|배가 불러요.
booth|부스, 칸|We sat in a booth by the window.|창가 칸막이 자리에 앉았어요.
breakdown|고장, 붕괴|We had a breakdown on the highway.|고속도로에서 차가 고장 났어요.
brutal|잔혹한, 혹독한|The heat is brutal today.|오늘 더위가 혹독해요.
citizenship|시민권|She applied for citizenship.|그녀는 시민권을 신청했어요.
cliff|절벽|Stay away from the cliff.|절벽에서 떨어지세요.
consensus|합의|We finally reached a consensus.|마침내 합의에 이르렀어요.
declaration|신고서, 선언|Fill out the customs declaration.|세관 신고서를 작성하세요.
distinction|구별|There's a clear distinction.|분명한 차이가 있어요.
facial|얼굴의|He has facial hair now.|그는 이제 수염이 있어요.
faithful|충실한|She's a faithful friend.|그녀는 충실한 친구예요.
fatal|치명적인|It was a fatal mistake.|치명적인 실수였어요.
genuinely|진심으로|I'm genuinely happy for you.|진심으로 기뻐요.
hunger|배고픔|World hunger is a big problem.|세계의 기아는 큰 문제예요.
hurricane|허리케인|The hurricane is coming.|허리케인이 오고 있어요.
import|수입하다|We import coffee from Brazil.|우리는 브라질에서 커피를 수입해요.
innovative|혁신적인|It's an innovative product.|혁신적인 제품이에요.
laughter|웃음|The room was full of laughter.|방이 웃음으로 가득했어요.
lemon|레몬|Add a slice of lemon.|레몬 한 조각을 넣으세요.
lung|폐|Smoking hurts your lungs.|흡연은 폐에 해로워요.
mighty|강력한|The mighty river runs south.|거대한 강이 남쪽으로 흘러요.
nutrition|영양|Good nutrition is important for kids.|좋은 영양은 아이들에게 중요해요.
pine|소나무|The pine trees smell nice.|소나무 향이 좋아요.
poorly|형편없이|The shop is poorly lit.|그 가게는 조명이 어두워요.
pose|자세|Hold that pose!|그 자세 그대로 있어요!
purely|순전히|It was purely by chance.|순전히 우연이었어요.
rental|임대, 대여|Where's the rental car desk?|렌터카 창구가 어디예요?
seemingly|겉보기에는|It was a seemingly easy task.|겉보기에는 쉬운 일이었어요.
severely|심하게|The car was severely damaged.|차가 심하게 파손됐어요.
shark|상어|Are there sharks here?|여기 상어가 있나요?
technically|엄밀히 말하면|Technically, it's still morning.|엄밀히 말하면 아직 아침이에요.
unlimited|무제한의|I have unlimited data.|저는 데이터가 무제한이에요.
pour|따르다|Should I pour my own drink?|제 잔은 제가 따르면 되나요?
intend|의도하다|I didn't intend to hurt you.|상처 줄 생각은 없었어요.
disappear|사라지다|My keys disappeared again.|열쇠가 또 사라졌어요.
meter|미터, 계량기|It's about 100 meters away.|약 100미터 떨어져 있어요.
advise|조언하다|I advise you to rest.|쉬시는 게 좋겠어요.
anxious|불안한|I'm anxious about the results.|결과 때문에 불안해요.
bee|벌|A bee landed on the flower.|벌이 꽃에 앉았어요.
cafe|카페|Let's meet at the cafe.|카페에서 만나요.
cult|열광적 추종, 사이비 종교|The film has a cult following.|그 영화는 열광적인 팬이 있어요.
dairy|유제품의|I can't eat dairy products.|저는 유제품을 못 먹어요.
darling|여보, 자기|Good night, darling.|잘 자요, 여보.
diary|일기|I keep a diary in English.|저는 영어로 일기를 써요.
drill|훈련, 드릴|We had a fire drill today.|오늘 소방 훈련이 있었어요.
indoor|실내의|Is there an indoor pool?|실내 수영장이 있나요?
influential|영향력 있는|She's an influential writer.|그녀는 영향력 있는 작가예요.
invisible|보이지 않는|Germs are invisible.|세균은 눈에 보이지 않아요.
lawsuit|소송|They won the lawsuit.|그들은 소송에서 이겼어요.
olive|올리브|I cook with olive oil.|저는 올리브유로 요리해요.
passionate|열정적인|She's passionate about teaching.|그녀는 가르치는 일에 열정적이에요.
riot|폭동|The riot started downtown.|폭동은 시내에서 시작됐어요.
servant|하인|The king had many servants.|왕에게는 하인이 많았어요.
setup|설치, 구성|The setup is very easy.|설치가 아주 쉬워요.
skull|두개골|The helmet protects your skull.|헬멧은 두개골을 보호해요.
slot|구멍, 시간대|Is there an open time slot?|빈 시간이 있나요?
smash|박살 내다|The ball smashed the window.|공이 창문을 박살 냈어요.
statue|동상|Meet me by the statue.|동상 옆에서 만나요.
surprisingly|놀랍게도|It was surprisingly cheap.|놀랍게도 쌌어요.
surrender|항복하다|They refused to surrender.|그들은 항복을 거부했어요.
suspicious|의심스러운|I got a suspicious email.|의심스러운 이메일을 받았어요.
teenager|십 대 청소년|Teenagers love this brand.|십 대들이 이 브랜드를 좋아해요.
tender|부드러운, 연한|The meat is very tender.|고기가 아주 연해요.
thoroughly|철저히|Wash the vegetables thoroughly.|채소를 꼼꼼히 씻으세요.
vacuum|진공청소기로 청소하다|I vacuum the floor every day.|매일 바닥을 청소기로 밀어요.
jeans|청바지|These jeans are more comfortable.|이 청바지가 더 편해요.
leak|새다|The pipe is leaking.|관이 새고 있어요.
hug|안아 주다, 포옹|Give me a hug.|안아 주세요.
forecast|예보|What's the weather forecast?|일기 예보가 어때요?
recommendation|추천|Do you have any recommendations?|추천해 주실 것 있나요?
disagree|동의하지 않다|I disagree with you.|저는 생각이 달라요.
approve|승인하다|My boss approved the plan.|상사가 계획을 승인했어요.
predict|예측하다|Nobody can predict the future.|아무도 미래를 예측할 수 없어요.
variation|변화, 변형|There's little variation in price.|가격 차이가 거의 없어요.
architect|건축가|The architect designed our house.|그 건축가가 우리 집을 설계했어요.
breed|품종, 기르다|What breed is your dog?|개가 무슨 품종이에요?
bride|신부|The bride looked beautiful.|신부가 아름다웠어요.
cartoon|만화|I watched cartoons as a kid.|어릴 때 만화를 봤어요.
confirmation|확인|You'll get a confirmation email.|확인 이메일을 받으실 거예요.
contractor|도급업자|The contractor fixed the roof.|업자가 지붕을 고쳤어요.
diameter|지름|The pizza is 30 centimeters in diameter.|피자 지름이 30센티미터예요.
dump|버리다|Don't dump trash here.|여기에 쓰레기를 버리지 마세요.
duo|2인조|The duo sang together.|2인조가 함께 노래했어요.
fabric|천, 직물|This fabric feels soft.|이 천은 부드러워요.
fabulous|굉장한|You look fabulous tonight.|오늘 밤 정말 멋져요.
fairy|요정|My daughter loves fairy tales.|딸은 동화를 좋아해요.
fold|접다|Fold the paper in half.|종이를 반으로 접으세요.
freak|깜짝 놀라다|Don't freak out.|기겁하지 마요.
frustrated|답답한|I'm frustrated with my progress.|늘지 않아서 답답해요.
gently|부드럽게|Close the lid gently.|뚜껑을 살살 닫으세요.
glorious|영광스러운, 눈부신|It was a glorious morning.|눈부신 아침이었어요.
grief|깊은 슬픔|She couldn't hide her grief.|그녀는 슬픔을 감추지 못했어요.
hub|중심지|The airport is a major hub.|그 공항은 주요 거점이에요.
inevitable|피할 수 없는|Change is inevitable.|변화는 피할 수 없어요.
layout|배치|I like the layout of this room.|이 방의 배치가 마음에 들어요.
lodge|산장|We stayed at a ski lodge.|스키 산장에서 묵었어요.
merchant|상인|The merchant sold silk.|그 상인은 비단을 팔았어요.
merit|장점|Each plan has its merits.|계획마다 장점이 있어요.
myth|신화, 잘못된 통념|That's just a myth.|그건 잘못된 통념이에요.
obsessed|사로잡힌|My son is obsessed with trains.|아들은 기차에 푹 빠졌어요.
overwhelming|압도적인|The support was overwhelming.|지지가 압도적이었어요.
pale|창백한|You look pale.|얼굴이 창백해 보여요.
permanently|영구히|The store closed permanently.|그 가게는 완전히 문을 닫았어요.
poison|독|Keep poison away from children.|독은 아이 손이 안 닿게 두세요.
rebel|반항하다, 반군|Teenagers often rebel.|십 대는 자주 반항해요.
rotation|회전, 교대|We clean the office in rotation.|사무실 청소는 돌아가며 해요.
separately|따로|Can you wrap these separately?|따로 포장해 주시겠어요?
subtle|미묘한|There's a subtle difference.|미묘한 차이가 있어요.
tragic|비극적인|The story has a tragic ending.|그 이야기는 비극으로 끝나요.
trainer|트레이너|My trainer is very strict.|제 트레이너는 아주 엄격해요.
unbelievable|믿을 수 없는|The price is unbelievable.|가격이 믿기지 않아요.
underneath|~ 밑에|Look underneath the sofa.|소파 밑을 보세요.
viral|바이러스의, 급속히 퍼지는|The video went viral.|그 영상이 순식간에 퍼졌어요.
widow|미망인|She's been a widow for years.|그녀는 혼자된 지 여러 해예요.
torn|찢어진|The shirt you sold me is torn.|파신 셔츠가 찢어져 있어요.
toll|통행료|We could take the highway, but there's a toll.|고속도로로 가도 되는데 통행료가 있어요.
warehouse|창고|It's still in the warehouse.|아직 창고에 있어요.
elephant|코끼리|I see an elephant!|코끼리가 보여요!
beneficial|이로운|Walking is beneficial to your health.|걷기는 건강에 이로워요.
consequence|결과|Think about the consequences.|결과를 생각해 보세요.
supporter|지지자|She's a strong supporter of the plan.|그녀는 그 계획의 강한 지지자예요.
adjust|조절하다|You can adjust the seat.|좌석을 조절할 수 있어요.
administrator|관리자|Contact the site administrator.|사이트 관리자에게 연락하세요.
altogether|모두 합쳐, 완전히|That's fifty dollars altogether.|모두 합쳐 50달러입니다.
assess|평가하다|We need to assess the damage.|피해를 평가해야 해요.
assumption|추정|That's a wrong assumption.|그건 잘못된 추정이에요.
bucket|양동이|Fill the bucket with water.|양동이에 물을 채우세요.
charming|매력적인|It's a charming little town.|매력적인 작은 마을이에요.
continent|대륙|Asia is the largest continent.|아시아는 가장 큰 대륙이에요.
curse|저주, 욕하다|Please don't curse.|욕하지 마세요.
ethical|윤리적인|Is it ethical?|그게 윤리적인가요?
excellence|우수함|The school is known for excellence.|그 학교는 우수하기로 유명해요.
flame|불꽃|Turn down the flame.|불을 줄이세요.
freely|자유롭게|You can speak freely.|편하게 말해도 돼요.
graduation|졸업|Her graduation is next week.|그녀의 졸업식은 다음 주예요.
hint|힌트|Give me a hint.|힌트 좀 주세요.
horizon|지평선, 수평선|The sun sank below the horizon.|해가 수평선 아래로 졌어요.
hostile|적대적인|He sounded hostile.|그의 말투가 적대적이었어요.
ink|잉크|The printer is out of ink.|프린터 잉크가 떨어졌어요.
inn|여관|We stayed at a small inn.|작은 여관에서 묵었어요.
miserable|비참한|I felt miserable all day.|하루 종일 비참했어요.
momentum|추진력|The team lost momentum.|팀이 기세를 잃었어요.
motorcycle|오토바이|He rides a motorcycle to work.|그는 오토바이로 출근해요.
nationwide|전국적인|We have nationwide delivery.|저희는 전국 배송을 해요.
nest|둥지|Birds built a nest in the tree.|새가 나무에 둥지를 지었어요.
nicely|친절하게, 잘|Ask him nicely.|그에게 상냥하게 부탁해 보세요.
ninth|아홉 번째의|The meeting is on the ninth.|회의는 9일이에요.
notable|주목할 만한|There's one notable exception.|눈에 띄는 예외가 하나 있어요.
obligation|의무|You're under no obligation to buy.|꼭 사실 의무는 없어요.
outlook|전망|The weather outlook is good.|날씨 전망이 좋아요.
penny|페니, 1센트|It didn't cost a penny.|한 푼도 안 들었어요.
petty|사소한|Don't fight over petty things.|사소한 일로 싸우지 마세요.
scan|훑어보다, 스캔하다|Scan this code with your phone.|휴대전화로 이 코드를 찍으세요.
scare|겁주다|You scared me!|깜짝 놀랐잖아요!
span|기간|He has a short attention span.|그는 집중하는 시간이 짧아요.
submission|제출|The submission deadline is today.|제출 마감이 오늘이에요.
testament|증거|It's a testament to her hard work.|그건 그녀가 열심히 했다는 증거예요.
toe|발가락|I hit my toe on the chair.|발가락을 의자에 찧었어요.
tremendous|엄청난|You did a tremendous job.|정말 대단하게 해냈어요.
cookie|쿠키|Can I have a cookie, please?|쿠키 먹어도 돼요?
basket|장바구니|Would you like a basket?|장바구니 드릴까요?
beard|턱수염|He's growing a beard.|그는 수염을 기르고 있어요.
concentrate|집중하다|I can't concentrate here.|여기서는 집중이 안 돼요.
blanket|담요|Can I have a blanket?|담요 하나 주시겠어요?
quantity|수량|Choose the quantity.|수량을 선택하세요.
drain|배수하다, 배출구|The drain is blocked.|배수구가 막혔어요.
monkey|원숭이|I see a monkey.|원숭이가 보여요.
observe|관찰하다|The children observed the ants.|아이들이 개미를 관찰했어요.
cheat|속이다, 부정행위를 하다|Don't cheat on the test.|시험에서 부정행위를 하지 마세요.
cigarette|담배|He quit cigarettes last year.|그는 작년에 담배를 끊었어요.
assure|장담하다|I assure you it's safe.|안전하다고 장담해요.
accommodation|숙소|Is accommodation included?|숙소가 포함되나요?
adorable|사랑스러운|Your puppy is adorable.|강아지가 정말 귀여워요.
allegedly|전해진 바로는|He allegedly stole the money.|그가 돈을 훔쳤다고 해요.
ambulance|구급차|Call an ambulance!|구급차를 불러요!
ashamed|부끄러운|I'm ashamed of what I did.|제가 한 일이 부끄러워요.
ballot|투표용지|Put your ballot in the box.|투표용지를 상자에 넣으세요.
cemetery|묘지|The cemetery is behind the church.|묘지는 교회 뒤에 있어요.
cheer|환호하다|The crowd cheered loudly.|관중이 크게 환호했어요.
compact|소형의|I drive a compact car.|저는 소형차를 몰아요.
deficit|적자, 부족|The country has a trade deficit.|그 나라는 무역 적자예요.
demo|시연, 시범용|Would you like to see a demo?|시연을 보시겠어요?
demon|악마|The hero fought a demon.|영웅은 악마와 싸웠어요.
demonstration|시연, 시위|He gave a cooking demonstration.|그는 요리 시범을 보였어요.
elaborate|자세히 설명하다, 정교한|Could you elaborate on that?|그걸 더 자세히 말해 주시겠어요?
expertise|전문 지식|We need your expertise.|당신의 전문 지식이 필요해요.
fiber|섬유질|Beans are high in fiber.|콩은 섬유질이 많아요.
grocery|식료품|I need to go to the grocery store.|장 보러 가야 해요.
halfway|중간쯤|We're halfway there.|반쯤 왔어요.
independently|독립적으로|She works independently.|그녀는 독립적으로 일해요.
indication|조짐, 표시|There's no indication of rain.|비가 올 조짐은 없어요.
intensive|집중적인|I took an intensive course.|집중 강좌를 들었어요.
interactive|상호 작용하는|The museum has interactive exhibits.|그 박물관에는 체험형 전시가 있어요.
intimate|친밀한|We had an intimate dinner.|오붓하게 저녁을 먹었어요.
northeast|북동쪽|The town is northeast of here.|그 마을은 여기서 북동쪽이에요.
presumably|아마|Presumably, he's still at work.|아마 그는 아직 회사에 있을 거예요.
pulse|맥박|The nurse took my pulse.|간호사가 제 맥박을 쟀어요.
rational|이성적인|Let's be rational about this.|이성적으로 생각합시다.
rope|밧줄|Hold the rope tightly.|밧줄을 꽉 잡으세요.
shout|소리치다|You don't have to shout.|소리 지를 필요 없어요.
spectacular|장관인|The sunset was spectacular.|노을이 장관이었어요.
streak|연속, 줄무늬|We're on a winning streak.|우리는 연승 중이에요.
subscription|구독|I canceled my subscription.|구독을 취소했어요.
technological|기술의|We live in a technological age.|우리는 기술의 시대에 살아요.
temporarily|일시적으로|The elevator is temporarily out of order.|엘리베이터가 잠시 고장입니다.
traditionally|전통적으로|We traditionally eat rice cake soup.|우리는 전통적으로 떡국을 먹어요.
unhappy|불행한, 불만인|He's unhappy with his job.|그는 직장이 불만이에요.
blessing|축복|It was a blessing in disguise.|전화위복이었어요.
purchasing|구매|She works in purchasing.|그녀는 구매 부서에서 일해요.
password|비밀번호|I'll give you the password.|비밀번호 알려 드릴게요.
elder|어른, 연장자|Respect your elders.|어른을 공경하세요.
doll|인형|I want a doll.|인형이 갖고 싶어요.
declare|선언하다, 신고하다|Do you have anything to declare?|신고할 물건이 있나요?
accomplish|이루다|We accomplished a lot today.|오늘 많은 일을 해냈어요.
detect|감지하다|The alarm detects smoke.|그 경보기는 연기를 감지해요.
adequate|충분한, 적절한|The parking space is adequate.|주차 공간은 충분해요.
alter|바꾸다, 수선하다|Can you alter these pants?|이 바지 수선해 주실 수 있나요?
apology|사과|Please accept my apology.|제 사과를 받아 주세요.
beg|간청하다|He begged me to stay.|그는 저에게 있어 달라고 애원했어요.
bout|한차례|I had a bout of flu.|독감을 한차례 앓았어요.
brass|놋쇠|The door handle is brass.|문손잡이는 놋쇠예요.
buzz|윙윙거리다|My phone keeps buzzing.|전화가 계속 진동해요.
comeback|복귀|The singer made a comeback.|그 가수가 복귀했어요.
dip|살짝 담그다|Dip the bread in the soup.|빵을 수프에 찍으세요.
effectiveness|효과|We tested its effectiveness.|우리는 그 효과를 시험했어요.
exceptional|아주 뛰어난|The service was exceptional.|서비스가 아주 뛰어났어요.
foul|반칙|The referee called a foul.|심판이 반칙을 선언했어요.
frankly|솔직히|Frankly, I don't care.|솔직히 상관없어요.
hack|해킹하다|My account was hacked.|제 계정이 해킹당했어요.
hatred|증오|His eyes were full of hatred.|그의 눈은 증오로 가득했어요.
ignorant|무지한|I'm ignorant about cars.|저는 차에 대해 잘 몰라요.
interact|소통하다|I like to interact with people.|저는 사람들과 어울리는 게 좋아요.
measurement|치수, 측정|Let me take your measurements.|치수를 재 볼게요.
median|중앙값|The median age is 40.|나이의 중앙값은 마흔이에요.
medieval|중세의|It's a medieval castle.|그건 중세의 성이에요.
mobility|이동성|The chair improves his mobility.|그 의자 덕분에 그는 이동이 쉬워졌어요.
orientation|예비 교육|New staff orientation is on Monday.|신입 직원 교육은 월요일이에요.
oven|오븐|Take the bread out of the oven.|오븐에서 빵을 꺼내세요.
retire|은퇴하다|I want to retire at sixty.|예순에 은퇴하고 싶어요.
rhythm|리듬|He has a good sense of rhythm.|그는 리듬 감각이 좋아요.
savage|사나운|It was a savage storm.|사나운 폭풍이었어요.
slim|날씬한|You look slim in that dress.|그 옷을 입으니 날씬해 보여요.
someday|언젠가|I want to visit Spain someday.|언젠가 스페인에 가고 싶어요.
sophisticated|세련된, 정교한|She has sophisticated taste.|그녀는 취향이 세련됐어요.
spam|스팸 메일|I get a lot of spam.|스팸 메일이 많이 와요.
stack|쌓다, 더미|Stack the chairs over there.|의자를 저쪽에 쌓아 주세요.
stance|입장|What's your stance on this issue?|이 문제에 대한 입장이 뭐예요?
static|고정된, 정전기|The prices stayed static.|가격은 그대로였어요.
supportive|힘이 되어 주는|My family is very supportive.|가족이 큰 힘이 돼 줘요.
thesis|논문|He's writing his thesis.|그는 논문을 쓰고 있어요.
tide|조수, 밀물과 썰물|The tide is coming in.|밀물이 들어오고 있어요.
withdraw|인출하다, 철회하다|I need to withdraw some cash.|현금을 좀 찾아야 해요.
withdrawal|인출, 철수|There's a fee for each withdrawal.|인출할 때마다 수수료가 있어요.
subway|지하철|I came here by subway.|지하철로 왔어요.
passport|여권|Yes, here's my passport.|네, 여권 여기 있어요.
tablet|알약|Take one tablet twice a day.|하루 두 번 한 알씩 드세요.
graph|그래프|The graph shows our sales.|그래프는 우리 매출을 보여 줘요.
tent|텐트|Let's put up the tent.|텐트를 치자.
dot|점|She wore a dress with white dots.|그녀는 흰 점무늬 옷을 입었어요.
rabbit|토끼|The rabbit is eating a carrot.|토끼가 당근을 먹고 있어요.
immigrant|이민자|His parents were immigrants.|그의 부모님은 이민자였어요.
sponsor|후원하다|A bank sponsors the team.|은행이 그 팀을 후원해요.
enhance|향상시키다|Salt enhances the flavor.|소금은 맛을 살려 줘요.
transform|바꾸다|They transformed the old factory.|그들은 낡은 공장을 탈바꿈시켰어요.
donate|기부하다|I donated my old clothes.|헌 옷을 기부했어요.
audit|회계 감사|We have an audit next month.|다음 달에 회계 감사가 있어요.
authentic|진짜의, 정통의|This place serves authentic Thai food.|여기는 정통 태국 음식을 팔아요.
backwards|뒤로, 거꾸로|Your shirt is on backwards.|셔츠를 거꾸로 입었어요.
blonde|금발의|She has long blonde hair.|그녀는 긴 금발이에요.
bolt|볼트, 빗장|Tighten the bolts.|볼트를 조이세요.
collar|옷깃|The collar is too tight.|옷깃이 너무 꽉 끼어요.
comply|따르다|You must comply with the rules.|규칙을 따라야 해요.
cope|대처하다|How do you cope with stress?|스트레스에 어떻게 대처하세요?
creepy|오싹한|This house is creepy.|이 집은 오싹해요.
echo|메아리|I heard an echo in the cave.|동굴에서 메아리를 들었어요.
emotionally|감정적으로|I'm emotionally tired.|감정적으로 지쳤어요.
finale|마지막 회, 피날레|Did you watch the finale?|마지막 회 봤어요?
ignorance|무지|Ignorance is no excuse.|몰랐다는 건 변명이 안 돼요.
intermediate|중급의|I'm in the intermediate class.|저는 중급반이에요.
invention|발명|The wheel was a great invention.|바퀴는 위대한 발명이었어요.
likewise|마찬가지로|Likewise, nice to meet you.|저도 만나서 반가워요.
lineup|출연진, 명단|The festival has a great lineup.|그 축제는 출연진이 훌륭해요.
magnificent|웅장한|The palace is magnificent.|궁전이 웅장해요.
mathematical|수학의|It's a mathematical formula.|그건 수학 공식이에요.
meantime|그동안|In the meantime, have some tea.|그동안 차 좀 드세요.
nonetheless|그렇지만|It rained; nonetheless, we had fun.|비가 왔지만 그래도 재미있었어요.
nut|견과류|I'm allergic to nuts.|저는 견과류 알레르기가 있어요.
pipeline|송유관|The pipeline carries gas.|그 관은 가스를 운반해요.
placement|배치|I took an English placement test.|영어 반 편성 시험을 봤어요.
recreation|여가 활동|What do you do for recreation?|여가로 뭘 하세요?
shallow|얕은|The water is shallow here.|여기는 물이 얕아요.
sketch|스케치|He drew a quick sketch.|그는 빠르게 스케치를 그렸어요.
soda|탄산음료|I'd like a soda, please.|탄산음료 하나 주세요.
spite|악의, ~에도 불구하고|In spite of the cold, we went out.|추운데도 우리는 나갔어요.
strengthen|강화하다|This exercise strengthens your legs.|이 운동은 다리를 튼튼하게 해요.
thermal|열의, 보온의|Wear thermal underwear.|내복을 입으세요.
workplace|직장|My workplace is near my home.|직장이 집에서 가까워요.
sunset|해 질 녘, 노을|The sunset was beautiful, so we stayed late.|노을이 아름다워서 늦게까지 있었어요.
airline|항공사|Which airline are you flying?|어느 항공사를 타세요?
flavor|맛|What flavor is this?|이건 무슨 맛이에요?
elect|선출하다|They elected a new mayor.|새 시장을 선출했어요.
reject|거절하다|They rejected my idea.|그들은 제 생각을 거절했어요.
buyer|구매자|We found a buyer for our house.|집을 살 사람을 찾았어요.
insist|고집하다, 주장하다|He insisted on paying.|그는 자기가 내겠다고 고집했어요.
analyst|분석가|She's a data analyst.|그녀는 데이터 분석가예요.
cease|멈추다|The noise finally ceased.|소음이 드디어 멈췄어요.
chapel|예배당|They got married in a small chapel.|그들은 작은 예배당에서 결혼했어요.
cloth|천|Wipe it with a soft cloth.|부드러운 천으로 닦으세요.
differ|다르다|Our opinions differ.|우리는 의견이 달라요.
eager|열심인, 간절히 바라는|She's eager to learn.|그녀는 배우려는 의욕이 강해요.
essence|본질|That's the essence of the story.|그게 그 이야기의 핵심이에요.
fur|털, 모피|The cat has soft fur.|그 고양이는 털이 부드러워요.
harvest|수확|The harvest was good this year.|올해는 수확이 좋았어요.
headline|머리기사|I only read the headlines.|저는 제목만 읽어요.
hype|과장된 선전|The movie is worth the hype.|그 영화는 떠들썩할 만해요.
junk|쓸모없는 것|I eat too much junk food.|저는 정크 푸드를 너무 많이 먹어요.
kidney|신장, 콩팥|He has a kidney problem.|그는 신장에 문제가 있어요.
ladder|사다리|Hold the ladder for me.|사다리 좀 잡아 주세요.
mineral|광물, 무기질|I ordered mineral water.|생수를 주문했어요.
mob|군중, 무리|A mob gathered outside.|밖에 군중이 모였어요.
modest|겸손한|Don't be so modest.|너무 겸손해하지 마세요.
navigation|길 찾기|Turn on the navigation.|내비게이션을 켜세요.
orbit|궤도|The satellite is in orbit.|위성이 궤도에 있어요.
paragraph|단락|Read the second paragraph.|두 번째 단락을 읽으세요.
passive|수동적인|He's too passive in meetings.|그는 회의에서 너무 수동적이에요.
peninsula|반도|Korea is a peninsula.|한국은 반도예요.
pork|돼지고기|I don't eat pork.|저는 돼지고기를 안 먹어요.
profitable|수익성 있는|The business is finally profitable.|사업이 드디어 이익을 내요.
ranch|목장|He grew up on a ranch.|그는 목장에서 자랐어요.
reasonably|합리적으로, 꽤|The hotel is reasonably priced.|그 호텔은 가격이 적당해요.
remainder|나머지|Pay the remainder next week.|나머지는 다음 주에 내세요.
semester|학기|The new semester starts in March.|새 학기는 3월에 시작해요.
sentiment|감정, 정서|I share your sentiment.|저도 같은 마음이에요.
supplement|보충제|I take vitamin supplements.|비타민 보충제를 먹어요.
threshold|기준점, 문턱|Her pain threshold is high.|그녀는 통증을 잘 참아요.
tin|깡통, 주석|Open a tin of tuna.|참치 통조림을 따세요.
uncertainty|불확실성|I can't stand the uncertainty.|불확실한 걸 못 견디겠어요.
vampire|흡혈귀|It's a vampire movie.|그건 흡혈귀 영화예요.
verdict|평결|The verdict was not guilty.|평결은 무죄였어요.
socks|양말|I packed extra socks, just in case.|혹시 몰라 양말을 더 챙겼어요.
container|용기, 통|Put it in a plastic container.|플라스틱 통에 담으세요.
fork|포크|Could I have a fork?|포크 하나 주시겠어요?
lobby|로비|I'll wait in the lobby.|로비에서 기다릴게요.
trunk|트렁크|Would you mind opening the trunk?|트렁크 좀 열어 주시겠어요?
crushed|찌그러진|The box was crushed.|상자가 찌그러졌어요.
abandon|버리다, 포기하다|They abandoned the project.|그들은 프로젝트를 포기했어요.
warn|경고하다|I warned you.|제가 경고했잖아요.
dimension|크기, 차원|What are the dimensions of the box?|상자 크기가 어떻게 되나요?
tire|타이어|I have a flat tire.|타이어에 펑크가 났어요.
accommodate|수용하다|The room accommodates ten people.|그 방은 열 명을 수용해요.
accordingly|그에 맞게|Plan accordingly.|그에 맞게 계획하세요.
algorithm|알고리즘|The algorithm picks videos for you.|알고리즘이 영상을 골라 줘요.
anchor|닻, 앵커|The ship dropped anchor.|배가 닻을 내렸어요.
arch|아치|We walked under the stone arch.|돌 아치 아래를 걸었어요.
badge|배지, 명찰|Please wear your badge.|명찰을 달아 주세요.
bizarre|기이한|It was a bizarre dream.|기이한 꿈이었어요.
bounce|튀다|The ball bounced away.|공이 튀어 나갔어요.
carol|캐럴|We sang Christmas carols.|크리스마스 캐럴을 불렀어요.
complexity|복잡함|I understand the complexity of it.|그 복잡함을 이해해요.
consultation|상담|The first consultation is free.|첫 상담은 무료예요.
continental|대륙의|I had a continental breakfast.|가벼운 유럽식 아침을 먹었어요.
deliberately|일부러|He did it deliberately.|그는 일부러 그랬어요.
dictionary|사전|Look it up in the dictionary.|사전에서 찾아보세요.
dignity|존엄, 품위|Treat everyone with dignity.|모두를 존중하며 대하세요.
ego|자존심|He has a big ego.|그는 자존심이 세요.
enthusiasm|열정|I love your enthusiasm.|당신의 열정이 좋아요.
equation|방정식|Solve this equation.|이 방정식을 푸세요.
extract|추출하다, 뽑다|The dentist extracted my tooth.|치과 의사가 이를 뽑았어요.
fridge|냉장고|The milk is in the fridge.|우유는 냉장고에 있어요.
fusion|융합|It's a fusion restaurant.|퓨전 음식점이에요.
gut|직감, 창자|Trust your gut.|직감을 믿으세요.
helmet|헬멧|Always wear a helmet.|항상 헬멧을 쓰세요.
ideology|이념|They share the same ideology.|그들은 같은 이념을 가졌어요.
inclusion|포함|We support inclusion at work.|우리는 직장 내 포용을 지지해요.
instructor|강사|The yoga instructor is great.|요가 강사가 정말 좋아요.
isolation|고립|Isolation can be hard.|고립은 힘들 수 있어요.
keeper|지키는 사람|The zoo keeper fed the lions.|사육사가 사자에게 먹이를 줬어요.
lamb|새끼 양, 양고기|Is this lamb or beef?|이거 양고기예요, 소고기예요?
liar|거짓말쟁이|He's a bad liar.|그는 거짓말을 못해요.
machinery|기계류|The factory has new machinery.|공장에 새 기계가 있어요.
mansion|대저택|They live in a mansion.|그들은 대저택에 살아요.
namely|즉|Two people came, namely Jim and Ann.|두 명이 왔어요, 즉 짐과 앤이요.
pending|미결의|Your order is still pending.|주문이 아직 처리 중이에요.
possess|소유하다|He possesses great strength.|그는 힘이 아주 세요.
probability|확률|The probability of rain is 80 percent.|비 올 확률이 80퍼센트예요.
resignation|사직|He handed in his resignation.|그는 사직서를 냈어요.
rider|타는 사람|The bike rider waved at us.|자전거 탄 사람이 우리에게 손을 흔들었어요.
ritual|의식, 습관|Coffee is my morning ritual.|커피는 제 아침 의식이에요.
slam|쾅 닫다|Don't slam the door.|문을 쾅 닫지 마세요.
starter|전채, 시작하는 것|We had soup as a starter.|전채로 수프를 먹었어요.
subscribe|구독하다|Subscribe to our channel.|저희 채널을 구독해 주세요.
utterly|완전히|I was utterly exhausted.|완전히 지쳤어요.
voltage|전압|What's the voltage here?|여기 전압이 얼마예요?
width|너비|Measure the width of the door.|문 너비를 재세요.
workout|운동|I had a good workout.|운동을 잘했어요.
ferry|여객선|Let's take the ferry.|배를 타고 가요.
flexibility|유연성|I like the flexibility of my job.|제 일은 융통성이 있어서 좋아요.
convenience|편리함|I shop online for convenience.|편해서 온라인으로 쇼핑해요.
visitor|방문객|We have visitors today.|오늘 손님이 있어요.
musician|음악가|He's a jazz musician.|그는 재즈 음악가예요.
adaptation|적응, 각색|The film is an adaptation of a novel.|그 영화는 소설을 각색한 거예요.
aluminum|알루미늄|Recycle aluminum cans.|알루미늄 캔을 재활용하세요.
bail|보석금|He was released on bail.|그는 보석으로 풀려났어요.
civilization|문명|We studied ancient civilization.|우리는 고대 문명을 공부했어요.
creativity|창의력|Creativity is important in this job.|이 일은 창의력이 중요해요.
delicate|섬세한, 깨지기 쉬운|This glass is delicate.|이 유리잔은 깨지기 쉬워요.
den|굴, 서재|The bear slept in its den.|곰이 굴에서 잤어요.
disappointment|실망|What a disappointment!|정말 실망이에요!
disk|디스크, 원반|The disk is full.|디스크가 꽉 찼어요.
goddess|여신|She's the goddess of love.|그녀는 사랑의 여신이에요.
harassment|괴롭힘|Report any harassment.|괴롭힘은 꼭 신고하세요.
insert|넣다|Insert your card here.|여기에 카드를 넣으세요.
liquor|독한 술|Where's the liquor store?|주류 판매점이 어디예요?
loser|패자|The loser buys dinner.|진 사람이 저녁 사기예요.
massage|마사지|I need a back massage.|등 마사지가 필요해요.
nephew|남자 조카|My nephew is five.|제 조카는 다섯 살이에요.
notably|특히|Many came, notably the mayor.|많은 사람이, 특히 시장이 왔어요.
orchestra|관현악단|She plays in an orchestra.|그녀는 오케스트라에서 연주해요.
pad|패드, 메모장|Write it on the note pad.|메모장에 적으세요.
precision|정밀함|The work needs precision.|그 일은 정밀함이 필요해요.
preservation|보존|The city cares about preservation.|그 도시는 보존을 중요하게 생각해요.
privately|개인적으로, 따로|Can I speak to you privately?|따로 이야기할 수 있을까요?
sail|항해하다, 돛|We sailed around the island.|우리는 섬을 돌며 항해했어요.
salmon|연어|The grilled salmon is delicious.|구운 연어가 맛있어요.
secretly|몰래|He secretly planned a party.|그는 몰래 파티를 계획했어요.
seller|판매자|The seller lowered the price.|판매자가 가격을 내렸어요.
sheer|순전한|It was sheer luck.|순전히 운이었어요.
specially|특별히|I made this specially for you.|특별히 당신을 위해 만들었어요.
sympathy|동정, 공감|You have my sympathy.|정말 안됐네요.
tan|햇볕에 태우다|I got a nice tan in Hawaii.|하와이에서 보기 좋게 탔어요.
thumb|엄지손가락|I cut my thumb.|엄지손가락을 베었어요.
timber|목재|The house is built of timber.|그 집은 목재로 지었어요.
transparent|투명한|The bag must be transparent.|가방은 투명해야 해요.
upside|긍정적인 면, 위쪽|The picture is upside down.|그림이 거꾸로 걸렸어요.
void|무효의, 빈 공간|The ticket is now void.|그 표는 이제 무효예요.
voluntary|자발적인|Participation is voluntary.|참여는 자발적입니다.
wheat|밀|Bread is made from wheat.|빵은 밀로 만들어요.
whip|휘젓다, 채찍|Whip the cream well.|크림을 잘 휘저으세요.
wipe|닦다|Wipe the table, please.|탁자를 닦아 주세요.
wrist|손목|I hurt my wrist.|손목을 다쳤어요.
vitamin|비타민|I take vitamins every day.|매일 비타민을 먹어요.
evaluate|평가하다|We need to evaluate the results.|결과를 평가해야 해요.
inspire|영감을 주다|Her story inspired me.|그녀의 이야기가 저에게 영감을 줬어요.
arrange|마련하다, 정리하다|Can you arrange a taxi?|택시를 불러 주실 수 있나요?
donation|기부|Every donation helps.|모든 기부가 도움이 돼요.
survivor|생존자|She's a cancer survivor.|그녀는 암을 이겨 낸 사람이에요.
acute|급성의, 심한|He has acute pain.|그는 급성 통증이 있어요.
behave|행동하다|Behave yourself.|얌전히 굴어라.
camping|캠핑|We go camping every summer.|우리는 여름마다 캠핑을 가요.
chin|턱|You have sauce on your chin.|턱에 소스 묻었어요.
civic|시민의|Voting is a civic duty.|투표는 시민의 의무예요.
clerk|점원, 사무원|Ask the store clerk.|점원에게 물어보세요.
considerably|상당히|Prices have risen considerably.|가격이 상당히 올랐어요.
cottage|작은 시골집|We rented a cottage by the lake.|호숫가 작은 집을 빌렸어요.
crude|대충 만든, 원유의|The price of crude oil fell.|원유 가격이 떨어졌어요.
dash|급히 가다|I have to dash.|저 급히 가 봐야 해요.
disposal|처리, 폐기|Waste disposal is a problem.|쓰레기 처리가 문제예요.
distinctive|독특한|He has a distinctive voice.|그는 목소리가 독특해요.
drone|드론|I filmed it with a drone.|드론으로 찍었어요.
escort|호위하다, 바래다주다|He escorted her to the door.|그는 그녀를 문까지 바래다줬어요.
firmly|단단히, 확고하게|Hold it firmly.|단단히 잡으세요.
flour|밀가루|Add two cups of flour.|밀가루 두 컵을 넣으세요.
indirect|간접적인|He gave an indirect answer.|그는 돌려서 대답했어요.
jerk|나쁜 놈, 홱 당기다|He acted like a jerk.|그는 못되게 굴었어요.
kindly|친절하게|She kindly showed me the way.|그녀가 친절하게 길을 알려 줬어요.
kindness|친절|I'll never forget your kindness.|당신의 친절을 잊지 않을게요.
lottery|복권|He won the lottery.|그는 복권에 당첨됐어요.
minus|빼기, 영하|It's minus ten today.|오늘은 영하 10도예요.
pause|멈추다|Pause the movie, please.|영화를 잠깐 멈춰 주세요.
pledge|맹세, 서약|They kept their pledge.|그들은 서약을 지켰어요.
publicity|홍보, 언론의 관심|The event got a lot of publicity.|그 행사는 큰 관심을 받았어요.
recruitment|채용|Recruitment starts in spring.|채용은 봄에 시작해요.
slice|조각|I'd like a slice of pizza.|피자 한 조각 주세요.
vaccine|백신|Did you get the vaccine?|백신 맞았어요?
prescription|처방전|Do I need a prescription?|처방전이 필요한가요?
outlet|콘센트|Where's the power outlet?|콘센트가 어디 있어요?
propose|제안하다, 청혼하다|He proposed to her in Paris.|그는 파리에서 그녀에게 청혼했어요.
accurately|정확하게|Measure it accurately.|정확하게 재세요.
asylum|망명|They asked for asylum.|그들은 망명을 요청했어요.
barn|헛간|The cows sleep in the barn.|소들은 헛간에서 자요.
cathedral|대성당|The cathedral is 800 years old.|그 대성당은 800년 됐어요.
clause|조항|Read this clause carefully.|이 조항을 잘 읽으세요.
deaf|귀가 안 들리는|He's deaf in one ear.|그는 한쪽 귀가 안 들려요.
denial|부인|He's in denial about it.|그는 그 사실을 인정하지 않아요.
dock|부두|The boat is at the dock.|배가 부두에 있어요.
entrepreneur|기업가|She's a young entrepreneur.|그녀는 젊은 기업가예요.
evident|분명한|It's evident that he's lying.|그가 거짓말하는 게 분명해요.
expedition|탐험, 원정|They went on an expedition.|그들은 탐험을 떠났어요.
feat|위업|It was an amazing feat.|놀라운 업적이었어요.
fossil|화석|We saw a dinosaur fossil.|공룡 화석을 봤어요.
freight|화물|It's a freight train.|그건 화물 열차예요.
honesty|정직|I appreciate your honesty.|솔직히 말해 줘서 고마워요.
inappropriate|부적절한|That comment was inappropriate.|그 말은 부적절했어요.
infant|아기, 유아|Infants fly for free.|유아는 항공료가 무료예요.
injection|주사|I hate injections.|저는 주사가 싫어요.
insult|모욕하다|He insulted me in public.|그는 사람들 앞에서 저를 모욕했어요.
interference|간섭|I don't want any interference.|간섭받고 싶지 않아요.
neat|깔끔한|Your desk is so neat.|책상이 정말 깔끔하네요.
negotiate|협상하다|Can we negotiate the price?|가격을 협상할 수 있나요?
outbreak|발생, 발발|There was a flu outbreak.|독감이 유행했어요.
pal|친구|We've been pals since school.|우리는 학창 시절부터 친구예요.
perfection|완벽|The steak was cooked to perfection.|스테이크가 완벽하게 구워졌어요.
probe|조사하다|Police are probing the case.|경찰이 사건을 조사하고 있어요.
resistant|저항력 있는|Is this watch water resistant?|이 시계 방수되나요?
skinny|깡마른|He's tall and skinny.|그는 키가 크고 말랐어요.
sneak|살금살금 가다|I sneaked out of the room.|방에서 살짝 빠져나왔어요.
sore|아픈|I have a sore throat.|목이 아파요.
spark|불꽃, 촉발하다|The song sparked a memory.|그 노래가 기억을 불러일으켰어요.
speculation|추측|That's only speculation.|그건 추측일 뿐이에요.
successor|후임자|They chose his successor.|그의 후임자를 뽑았어요.
uncertain|불확실한|The future is uncertain.|미래는 불확실해요.
upload|올리다|I uploaded the photos.|사진을 올렸어요.
weigh|무게가 나가다|How much does it weigh?|무게가 얼마나 나가요?
whatsoever|전혀|I have no interest whatsoever.|관심이 전혀 없어요.
wicked|못된|The wicked witch laughed.|못된 마녀가 웃었어요.
straw|빨대|Can I have a straw?|빨대 하나 주시겠어요?
steep|가파른|The hill is very steep.|언덕이 아주 가팔라요.
cluster|무리|There's a cluster of shops nearby.|근처에 가게가 모여 있어요.
expectation|기대, 예상|It was beyond my expectations.|기대 이상이었어요.
manufacture|제조하다|They manufacture car parts.|그들은 자동차 부품을 제조해요.
expose|노출하다|Don't expose it to sunlight.|햇빛에 노출하지 마세요.
organize|정리하다, 조직하다|I organized my closet.|옷장을 정리했어요.
colleague|동료|I had lunch with a colleague.|동료와 점심을 먹었어요.
construct|건설하다|They're constructing a bridge.|다리를 건설하고 있어요.
refugee|난민|The city welcomed the refugees.|그 도시는 난민을 받아들였어요.
bean|콩|I add beans to my rice.|저는 밥에 콩을 넣어요.
archive|기록 보관소|I found the photo in the archive.|기록 보관소에서 그 사진을 찾았어요.
absent|결석한|Who's absent today?|오늘 누가 결석했나요?
acoustic|음향의|He plays the acoustic guitar.|그는 통기타를 쳐요.
atomic|원자의|They study atomic energy.|그들은 원자력을 연구해요.
bicycle|자전거|I go to work by bicycle.|저는 자전거로 출근해요.
bump|부딪치다|I bumped into an old friend.|옛 친구를 우연히 만났어요.
circus|서커스|The circus is in town.|서커스가 마을에 왔어요.
cord|줄, 코드|The cord is too short.|줄이 너무 짧아요.
defendant|피고|The defendant stayed silent.|피고는 침묵했어요.
dense|빽빽한|The fog is dense today.|오늘 안개가 짙어요.
desperately|필사적으로|I desperately need sleep.|잠이 절실히 필요해요.
financially|재정적으로|I'm financially independent.|저는 경제적으로 독립했어요.
freshman|신입생|She's a freshman in college.|그녀는 대학 신입생이에요.
furious|몹시 화난|My boss was furious.|상사가 몹시 화났어요.
geography|지리학|I was good at geography.|저는 지리를 잘했어요.
habitat|서식지|Animals are losing their habitats.|동물들이 서식지를 잃고 있어요.
hazard|위험 요소|Loose wires are a hazard.|늘어진 전선은 위험해요.
hydrogen|수소|This bus runs on hydrogen.|이 버스는 수소로 달려요.
intact|온전한|The package arrived intact.|소포가 온전하게 도착했어요.
intake|섭취량|Reduce your salt intake.|소금 섭취를 줄이세요.
irrelevant|관련 없는|That's irrelevant.|그건 관련 없어요.
jaw|턱|My jaw hurts when I chew.|씹을 때 턱이 아파요.
lawn|잔디밭|He mows the lawn on Sundays.|그는 일요일에 잔디를 깎아요.
mistaken|잘못 아는|I think you're mistaken.|잘못 알고 계신 것 같아요.
needle|바늘|I can't thread this needle.|이 바늘에 실을 못 꿰겠어요.
oval|타원형의|We bought an oval table.|타원형 탁자를 샀어요.
pity|안타까운 일, 동정|What a pity!|정말 안됐네요!
pond|연못|There are fish in the pond.|연못에 물고기가 있어요.
porter|짐꾼|The porter carried our bags.|짐꾼이 우리 가방을 날라 줬어요.
prey|먹이, 사냥감|The eagle caught its prey.|독수리가 먹이를 잡았어요.
satisfy|만족시키다|You can't satisfy everyone.|모두를 만족시킬 수는 없어요.
seasonal|계절의|We use seasonal vegetables.|저희는 제철 채소를 써요.
sensible|합리적인|That's a sensible choice.|현명한 선택이네요.
cart|(쇼핑) 카트|I need a shopping cart.|쇼핑 카트가 필요해요.
crowded|붐비는|The bus was crowded.|버스가 붐볐어요.
sequel|속편|The sequel was better.|속편이 더 나았어요.
adapt|적응하다|It takes time to adapt.|적응하는 데 시간이 걸려요.
whale|고래|A big whale!|커다란 고래요!
characteristic|특징|Honesty is her best characteristic.|정직함이 그녀의 가장 좋은 특징이에요.
delight|기쁨|The cake was a delight.|케이크가 정말 맛있었어요.
resign|사임하다|She resigned last month.|그녀는 지난달에 사임했어요.
admire|존경하다, 감탄하다|I admire your courage.|당신의 용기를 존경해요.
armor|갑옷|The knight wore heavy armor.|기사는 무거운 갑옷을 입었어요.
autism|자폐증|Her son has autism.|그녀의 아들은 자폐증이 있어요.
bachelor|미혼남, 학사|He has a bachelor's degree.|그는 학사 학위가 있어요.
berry|베리, 딸기류|We picked wild berries.|산딸기를 땄어요.
capitalism|자본주의|The book explains capitalism.|그 책은 자본주의를 설명해요.
caution|조심|Drive with caution.|조심해서 운전하세요.
certification|자격증, 인증|Do you have a certification?|자격증이 있으세요?
clash|충돌하다|The two meetings clash.|두 회의 시간이 겹쳐요.
compatible|호환되는|Is it compatible with my phone?|제 휴대전화와 호환되나요?
continuously|계속해서|It rained continuously.|비가 계속 왔어요.
curiosity|호기심|I asked out of curiosity.|궁금해서 물어봤어요.
explosive|폭발물, 폭발하는|Explosives are not allowed.|폭발물은 반입 금지예요.
fortunate|운 좋은|I'm fortunate to have you.|당신이 있어서 다행이에요.
fortunately|다행히|Fortunately, no one was hurt.|다행히 아무도 안 다쳤어요.
frontier|경계, 미개척지|Space is the final frontier.|우주는 마지막 미개척지예요.
frustration|좌절감|I understand your frustration.|답답한 마음을 이해해요.
grasp|이해하다, 꽉 잡다|I can't grasp the idea.|그 개념이 이해가 안 돼요.
handy|편리한|This tool is very handy.|이 도구는 아주 편리해요.
harmful|해로운|Too much sun is harmful.|햇빛을 너무 쬐면 해로워요.
incentive|동기, 장려책|Workers need an incentive.|직원에게는 동기가 필요해요.
inclusive|모두 포함하는|It's an all-inclusive resort.|모든 비용이 포함된 리조트예요.
madness|광기|The traffic is madness today.|오늘 교통이 미쳤어요.
memorable|기억에 남는|It was a memorable trip.|기억에 남는 여행이었어요.
merger|합병|The merger was announced today.|합병이 오늘 발표됐어요.
portable|휴대용의|I bought a portable speaker.|휴대용 스피커를 샀어요.
randomly|무작위로|Winners are chosen randomly.|당첨자는 무작위로 뽑아요.
robbery|강도 사건|There was a robbery last night.|어젯밤 강도 사건이 있었어요.
rub|문지르다|Don't rub your eyes.|눈을 비비지 마세요.
scout|정찰하다, 스카우트|My son is a boy scout.|아들은 보이 스카우트예요.
slap|찰싹 때리다|She slapped him.|그녀가 그의 뺨을 때렸어요.
suspicion|의심|I have my suspicions.|의심 가는 데가 있어요.
sweep|쓸다|Sweep the floor, please.|바닥을 쓸어 주세요.
therapist|치료사|My therapist is helpful.|제 치료사는 도움이 돼요.
thereafter|그 후에|He left shortly thereafter.|그는 그 후 곧 떠났어요.
thorough|철저한|They did a thorough check.|철저하게 점검했어요.
tuition|수업료|Tuition is expensive.|등록금이 비싸요.
tumor|종양|The tumor is not dangerous.|그 종양은 위험하지 않아요.
wholesale|도매의|We buy at wholesale prices.|저희는 도매가로 사요.
steak|스테이크|I'd like my steak well done.|스테이크는 바싹 익혀 주세요.
ankle|발목|I twisted my ankle.|발목을 삐었어요.
frustrating|답답한|It's so frustrating.|정말 답답해요.
employ|고용하다|The hotel employs 80 people.|그 호텔은 80명을 고용해요.
investor|투자자|We're looking for investors.|투자자를 찾고 있어요.
scholar|학자|He's a respected scholar.|그는 존경받는 학자예요.
pirate|해적|The kids played pirates.|아이들이 해적 놀이를 했어요.
canvas|캔버스, 천|She painted on a large canvas.|그녀는 큰 캔버스에 그렸어요.
canyon|협곡|We hiked through the canyon.|협곡을 따라 하이킹했어요.
cheek|볼, 뺨|He kissed her on the cheek.|그는 그녀의 볼에 입 맞췄어요.
circular|원형의|We sat at a circular table.|원형 탁자에 앉았어요.
circulation|순환|Walking improves your circulation.|걷기는 혈액 순환에 좋아요.
clearance|재고 정리, 허가|I got it at a clearance sale.|재고 정리 세일에서 샀어요.
coincidence|우연의 일치|What a coincidence!|이런 우연이 있나요!
comedian|코미디언|He's my favorite comedian.|제가 가장 좋아하는 코미디언이에요.
conscience|양심|I have a clear conscience.|저는 양심에 거리낄 게 없어요.
countless|수많은|I've told you countless times.|수도 없이 말했잖아요.
curry|카레|I made curry for dinner.|저녁으로 카레를 만들었어요.
deceased|사망한|His parents are deceased.|그의 부모님은 돌아가셨어요.
dedication|헌신|We admire her dedication.|우리는 그녀의 헌신을 존경해요.
detention|구금, 방과 후 벌|The student got detention.|그 학생은 방과 후 남는 벌을 받았어요.
enforce|시행하다|They enforce the rules strictly.|그들은 규칙을 엄격히 시행해요.
explicit|명확한|She gave explicit instructions.|그녀는 명확하게 지시했어요.
flu|독감|I have the flu.|독감에 걸렸어요.
fraction|일부, 분수|It costs a fraction of the price.|그 가격의 일부만 들어요.
integral|필수적인|Music is an integral part of my life.|음악은 제 삶에서 빼놓을 수 없어요.
lightly|가볍게|I slept lightly.|선잠을 잤어요.
marble|대리석, 구슬|The floor is marble.|바닥이 대리석이에요.
melt|녹다|The ice cream is melting.|아이스크림이 녹고 있어요.
nominee|후보|She's a nominee for the award.|그녀는 그 상의 후보예요.
oath|맹세|Doctors take an oath.|의사들은 선서를 해요.
prediction|예측|My prediction was wrong.|제 예측이 틀렸어요.
preview|미리보기|Here's a preview of the show.|공연 미리보기입니다.
reconstruction|재건|The reconstruction took years.|재건에 여러 해가 걸렸어요.
renowned|유명한|He's a renowned chef.|그는 유명한 요리사예요.
socially|사회적으로, 어울려서|I only drink socially.|사람들과 어울릴 때만 마셔요.
spa|온천, 스파|I spent the day at a spa.|하루를 스파에서 보냈어요.
spike|급증, 못|There was a spike in prices.|가격이 급등했어요.
sprint|전력 질주하다|I sprinted to the bus stop.|버스 정류장까지 전력 질주했어요.
stir|젓다|Stir the soup slowly.|수프를 천천히 저으세요.
superb|최상의|The food was superb.|음식이 최고였어요.
supposedly|아마, 추정상|He's supposedly very rich.|그는 아주 부자라고들 해요.
tab|탭, 계산서|Put it on my tab.|제 계산서에 달아 주세요.
tendency|경향|I have a tendency to worry.|저는 걱정하는 편이에요.
trek|힘든 여행, 오지 여행|It's a long trek to the top.|정상까지 긴 길이에요.
tricky|까다로운|That's a tricky question.|까다로운 질문이네요.
triumph|승리|It was a triumph for the team.|팀의 큰 승리였어요.
underwear|속옷|Pack some clean underwear.|깨끗한 속옷을 챙기세요.
viable|실행 가능한|Is this a viable plan?|이게 실행 가능한 계획인가요?
waist|허리|These pants are tight at the waist.|이 바지는 허리가 꽉 껴요.
wit|재치|I love her wit.|그녀의 재치가 좋아요.
wreck|난파, 망가뜨리다|He wrecked his car.|그는 차를 망가뜨렸어요.
skirt|치마|This skirt is too short.|이 치마는 너무 짧아요.
puzzle|퍼즐|Can I have a puzzle?|퍼즐 가져도 돼요?
pillow|베개|Could I have another pillow?|베개 하나 더 주시겠어요?
toast|건배, 건배사|I'd like to make a toast.|건배를 제안하고 싶습니다.
cooler|아이스박스, 더 시원한|The drinks are in the cooler.|음료수는 아이스박스에 있어요.
critic|비평가|Critics loved the movie.|비평가들이 그 영화를 좋아했어요.
execute|실행하다|We must execute the plan well.|계획을 잘 실행해야 해요.
punish|벌주다|Don't punish him for that.|그 일로 그를 벌주지 마세요.
absurd|터무니없는|That's an absurd idea.|터무니없는 생각이에요.
ambitious|야심 찬|That's an ambitious plan.|야심 찬 계획이네요.
ballet|발레|My daughter takes ballet lessons.|딸이 발레를 배워요.
blend|섞다|Blend the fruit with yogurt.|과일을 요구르트와 섞으세요.
brake|브레이크|Hit the brakes!|브레이크를 밟아요!
businessman|사업가|He's a successful businessman.|그는 성공한 사업가예요.
cab|택시|Let's take a cab.|택시를 타요.
collision|충돌|There was a collision on the highway.|고속도로에서 충돌 사고가 났어요.
compassion|연민|She showed great compassion.|그녀는 깊은 연민을 보였어요.
correction|수정|I made a few corrections.|몇 군데 고쳤어요.
distress|고통, 곤경|She was in great distress.|그녀는 몹시 괴로워했어요.
documentation|서류|Bring all your documentation.|모든 서류를 가져오세요.
dramatically|극적으로|My life changed dramatically.|제 삶이 극적으로 바뀌었어요.
elegant|우아한|What an elegant dress.|정말 우아한 드레스예요.
feast|잔치|We had a feast last night.|어젯밤에 진수성찬을 먹었어요.
frost|서리|There's frost on the window.|창문에 서리가 꼈어요.
hike|등산, 하이킹|Let's go for a hike.|등산하러 가요.
hollow|속이 빈|The tree is hollow inside.|그 나무는 속이 비었어요.
homeland|고국|He misses his homeland.|그는 고국을 그리워해요.
internationally|국제적으로|She's internationally famous.|그녀는 세계적으로 유명해요.
lame|시시한, 절름발이의|That's a lame excuse.|궁색한 변명이네요.
locker|사물함|Put your bag in the locker.|가방을 사물함에 넣으세요.
mainland|본토|The ferry goes to the mainland.|그 배는 육지로 가요.
meditation|명상|Meditation helps me relax.|명상은 긴장을 푸는 데 도움이 돼요.
messenger|메신저, 배달원|I sent it by messenger.|메신저로 보냈어요.
pencil|연필|Can I borrow a pencil?|연필 좀 빌려주시겠어요?
plea|간청|They ignored his plea.|그들은 그의 간청을 무시했어요.
purse|지갑, 핸드백|I left my purse in the taxi.|택시에 지갑을 두고 내렸어요.
sigh|한숨 쉬다|Why are you sighing?|왜 한숨을 쉬어요?
sixteen|열여섯|She's sixteen years old.|그녀는 열여섯 살이에요.
spouse|배우자|Is your spouse coming?|배우자분도 오시나요?
supervisor|상사, 감독자|I'll ask my supervisor.|제 상사에게 물어볼게요.
synthetic|합성의|It's made of synthetic leather.|인조 가죽으로 만들었어요.
tense|긴장된|My shoulders are tense.|어깨가 뭉쳤어요.
terrifying|무서운|The storm was terrifying.|폭풍이 무서웠어요.
vegan|완전 채식의|Do you have vegan options?|완전 채식 메뉴가 있나요?
wilderness|황무지, 야생|They got lost in the wilderness.|그들은 야생에서 길을 잃었어요.
elevator|엘리베이터|Where's the elevator?|엘리베이터가 어디예요?
reservation|예약|I have a reservation.|예약했어요.
bargain|싸게 산 물건, 흥정하다|It was a real bargain.|정말 싸게 산 거예요.
relieved|안도한|I'm so relieved.|정말 안심이에요.
oppose|반대하다|Many people oppose the plan.|많은 사람이 그 계획에 반대해요.
consist|구성되다|The class consists of ten students.|그 반은 학생 열 명으로 구성돼 있어요.
threaten|위협하다|He threatened to leave.|그는 떠나겠다고 위협했어요.
float|뜨다|Wood floats on water.|나무는 물에 떠요.
automobile|자동차|He works in the automobile industry.|그는 자동차 업계에서 일해요.
cement|시멘트|The cement is still wet.|시멘트가 아직 안 말랐어요.
consequently|그 결과|I overslept and consequently missed the bus.|늦잠을 자서 결국 버스를 놓쳤어요.
dull|지루한, 무딘|The lecture was dull.|강의가 지루했어요.
generator|발전기|The hospital has a generator.|병원에는 발전기가 있어요.
grind|갈다|Grind the coffee beans.|커피콩을 가세요.
gum|껌, 잇몸|Don't chew gum in class.|수업 중에 껌을 씹지 마세요.
idol|우상, 아이돌|She wants to be a K-pop idol.|그녀는 케이팝 아이돌이 되고 싶어 해요.
illusion|환상, 착각|It's an optical illusion.|그건 착시예요.
incorrect|틀린|The address is incorrect.|주소가 틀렸어요.
leap|뛰어오르다|The cat leaped onto the table.|고양이가 탁자 위로 뛰어올랐어요.
locate|위치를 찾다|I can't locate my file.|제 파일을 찾을 수가 없어요.
motive|동기|What was his motive?|그의 동기가 뭐였어요?
optimal|최적의|This is the optimal temperature.|이게 최적의 온도예요.
postal|우편의|What's your postal code?|우편 번호가 뭐예요?
profound|깊은|The book had a profound effect on me.|그 책은 저에게 깊은 영향을 줬어요.
recipient|받는 사람|Write the recipient's name here.|받는 분 성함을 여기 쓰세요.
robust|튼튼한|We need a robust system.|튼튼한 시스템이 필요해요.
scam|사기|This email is a scam.|이 이메일은 사기예요.
simulation|모의실험|Pilots train with simulations.|조종사는 모의 훈련을 해요.
sober|술 취하지 않은|I'm completely sober.|저 전혀 안 취했어요.
spice|향신료|This spice smells wonderful.|이 향신료는 향이 정말 좋아요.
squeeze|짜다|Squeeze the lemon over the fish.|생선 위에 레몬을 짜세요.
supervision|감독|Children need adult supervision.|아이들은 어른의 감독이 필요해요.
terrified|겁에 질린|I'm terrified of flying.|저는 비행기 타는 게 너무 무서워요.
trio|3인조|The trio played jazz.|3인조가 재즈를 연주했어요.
unconscious|의식을 잃은|He was unconscious for an hour.|그는 한 시간 동안 의식이 없었어요.
vegetable|채소|Eat more vegetables.|채소를 더 드세요.
vibe|분위기|This cafe has a good vibe.|이 카페는 분위기가 좋아요.
virtue|미덕|Patience is a virtue.|인내는 미덕이에요.
workforce|노동력, 직원|The company cut its workforce.|회사가 직원을 줄였어요.
hobby|취미|What are your hobbies?|취미가 뭐예요?
fare|요금|How much is the bus fare?|버스 요금이 얼마예요?
chess|체스|Can you play chess?|체스 둘 줄 알아요?
overtime|야근, 초과 근무|I worked overtime last night.|어젯밤 야근했어요.
refund|환불|I'd prefer a refund.|환불받는 게 좋겠어요.
swap|맞바꾸다|Can we swap seats?|자리를 바꿀 수 있을까요?
risky|위험한|It's too risky.|너무 위험해요.
impress|감명을 주다|He tried to impress her.|그는 그녀에게 잘 보이려고 했어요.
occupy|차지하다|Is this room occupied?|이 방 사용 중인가요?
bore|지루하게 하다|Am I boring you?|제 얘기가 지루해요?
sustain|지속시키다|It's hard to sustain this speed.|이 속도를 유지하기 어려워요.
acre|에이커|The farm is 50 acres.|그 농장은 50에이커예요.
translate|번역하다|Can you translate this for me?|이것 좀 번역해 줄래요?
arise|생기다|Problems may arise.|문제가 생길 수 있어요.
bloom|꽃이 피다|The roses are blooming.|장미가 피고 있어요.
bundle|묶음|I bought a bundle of old books.|헌책 한 묶음을 샀어요.
butterfly|나비|A butterfly landed on my hand.|나비가 제 손에 앉았어요.
clown|광대|The clown made us laugh.|광대가 우리를 웃겼어요.
costly|비용이 많이 드는|It was a costly mistake.|값비싼 실수였어요.
desktop|바탕 화면|Save it on your desktop.|바탕 화면에 저장하세요.
dial|전화를 걸다|Dial 119 in an emergency.|응급 시에는 119로 전화하세요.
directory|안내 책자, 목록|Check the store directory.|매장 안내도를 확인하세요.
discharge|퇴원시키다|She was discharged from the hospital.|그녀는 퇴원했어요.
ginger|생강|Ginger tea is good for colds.|생강차는 감기에 좋아요.
halt|멈추다|The train came to a halt.|기차가 멈췄어요.
inability|~하지 못함|His inability to listen is a problem.|그는 남의 말을 못 듣는 게 문제예요.
jar|단지, 병|I can't open this jar.|이 병을 못 열겠어요.
mentor|조언자|She's my mentor at work.|그녀는 직장에서 저의 멘토예요.
merchandise|상품|All merchandise is half price.|모든 상품이 반값이에요.
norm|표준, 일반적인 것|Working from home is the norm now.|재택근무가 이제 일반적이에요.
overhead|머리 위로|The bag is in the overhead bin.|가방은 머리 위 짐칸에 있어요.
painter|화가|He's a famous painter.|그는 유명한 화가예요.
pierce|뚫다|I got my ears pierced.|귀를 뚫었어요.
readily|쉽게|The parts are readily available.|그 부품은 쉽게 구할 수 있어요.
reunion|동창회, 재회|We had a family reunion.|가족 모임을 했어요.
revival|부흥|The old style is having a revival.|옛 스타일이 다시 유행이에요.
sixty|예순|She's nearly sixty.|그녀는 거의 예순이에요.
spine|척추|Good posture protects your spine.|바른 자세는 척추를 보호해요.
texture|질감, 식감|I don't like the texture.|식감이 마음에 안 들어요.
thankful|감사하는|I'm thankful for my family.|가족에게 감사해요.
triangle|삼각형|Cut the sandwich into triangles.|샌드위치를 삼각형으로 자르세요.
unclear|불분명한|The instructions are unclear.|설명이 분명하지 않아요.
wizard|마법사|The wizard waved his wand.|마법사가 지팡이를 흔들었어요.
sleeve|소매|The sleeves are too long.|소매가 너무 길어요.
printer|프린터|The printer isn't working.|프린터가 작동하지 않습니다.
soundtrack|영화 음악|I love the movie's soundtrack.|그 영화 음악이 정말 좋아요.
researcher|연구원|She's a cancer researcher.|그녀는 암 연구원이에요.
educate|교육하다|We should educate children about safety.|아이들에게 안전을 가르쳐야 해요.
impose|부과하다|They imposed a new tax.|새로운 세금을 부과했어요.
sensor|감지기|The door has a sensor.|그 문에는 감지기가 있어요.
affection|애정|He shows a lot of affection.|그는 애정을 많이 표현해요.
airplane|비행기|The airplane is landing.|비행기가 착륙하고 있어요.
altitude|고도|I feel sick at high altitude.|고도가 높으면 속이 안 좋아요.
beautifully|아름답게|She sings beautifully.|그녀는 아름답게 노래해요.
competent|유능한|He's a competent manager.|그는 유능한 관리자예요.
countryside|시골|I love the quiet countryside.|저는 조용한 시골이 좋아요.
debris|잔해|They cleaned up the debris.|그들은 잔해를 치웠어요.
donor|기부자|We need blood donors.|헌혈자가 필요해요.
enrollment|등록|Enrollment ends on Friday.|등록은 금요일에 끝나요.
exceed|초과하다|Don't exceed the speed limit.|제한 속도를 넘지 마세요.
fierce|사나운, 치열한|The competition is fierce.|경쟁이 치열해요.
garlic|마늘|Koreans eat a lot of garlic.|한국인은 마늘을 많이 먹어요.
gratitude|감사|I want to express my gratitude.|감사를 표하고 싶어요.
illustration|삽화|The book has lovely illustrations.|그 책은 삽화가 예뻐요.
indicator|지표, 깜빡이|Use your indicator when you turn.|회전할 때 깜빡이를 켜세요.
inequality|불평등|Inequality is growing.|불평등이 커지고 있어요.
leisure|여가|What do you do in your leisure time?|여가 시간에 뭐 하세요?
lend|빌려주다|Can you lend me ten dollars?|10달러 빌려줄래요?
mint|박하|I'd like some mint tea.|박하차 주세요.
notification|알림|Turn off the notifications.|알림을 끄세요.
outline|개요|Write an outline first.|먼저 개요를 쓰세요.
pasta|파스타|The pasta is overcooked.|파스타가 너무 익었어요.
runway|활주로|The plane is on the runway.|비행기가 활주로에 있어요.
sculpture|조각|There's a sculpture in the lobby.|로비에 조각이 있어요.
showcase|선보이다|The fair showcases new products.|그 박람회는 신제품을 선보여요.
tenth|열 번째의|It's our tenth anniversary.|우리의 열 번째 기념일이에요.
underwater|물속의|We took underwater photos.|물속에서 사진을 찍었어요.
wax|왁스, 밀랍|The candle is made of wax.|양초는 밀랍으로 만들어요.
receipt|영수증|Do you have the receipt?|영수증 있으세요?
lounge|라운지, 휴게실|Let's wait in the lounge.|라운지에서 기다려요.
polite|예의 바른|He's very polite.|그는 아주 예의 발라요.
stare|빤히 보다|Why are you staring at me?|왜 저를 빤히 봐요?
alcoholic|알코올이 든|Is this drink alcoholic?|이 음료에 술이 들어 있나요?
ambition|야망|Her ambition is to be a pilot.|그녀의 꿈은 조종사가 되는 거예요.
anthem|찬가, 국가|We sang the national anthem.|우리는 국가를 불렀어요.
catalog|목록, 카탈로그|Can I see your catalog?|카탈로그를 볼 수 있을까요?
collector|수집가|He's a coin collector.|그는 동전 수집가예요.
compliment|칭찬|Thanks for the compliment.|칭찬 고마워요.
continually|계속해서|He continually interrupts me.|그는 계속 제 말을 끊어요.
enjoyable|즐거운|It was an enjoyable evening.|즐거운 저녁이었어요.
exotic|이국적인|I like exotic food.|저는 이국적인 음식을 좋아해요.
exterior|외부의|The exterior walls are white.|외벽은 흰색이에요.
fountain|분수|Kids are playing by the fountain.|아이들이 분수 옆에서 놀아요.
glance|힐끗 보다|He glanced at his watch.|그는 시계를 힐끗 봤어요.
glow|빛나다|The moon glowed in the dark.|달이 어둠 속에서 빛났어요.
likelihood|가능성|What's the likelihood of snow?|눈이 올 가능성은 얼마나 돼요?
necessity|필수품, 필요성|A car is a necessity here.|여기서는 차가 필수예요.
nickname|별명|My nickname is Teddy.|제 별명은 테디예요.
observer|관찰자|He's a careful observer.|그는 꼼꼼한 관찰자예요.
optional|선택적인|The tour is optional.|관광은 선택 사항이에요.
paste|붙여 넣다|Copy and paste the link.|링크를 복사해서 붙여 넣으세요.
pioneer|개척자|She's a pioneer in her field.|그녀는 자기 분야의 개척자예요.
plaza|광장|The market is in the plaza.|시장은 광장에 있어요.
prosperity|번영|We wish you health and prosperity.|건강과 번영을 빕니다.
renewable|재생 가능한|We use renewable energy.|우리는 재생 에너지를 써요.
sack|자루|He carried a sack of potatoes.|그는 감자 한 자루를 날랐어요.
sphere|구, 영역|The earth is a sphere.|지구는 둥근 공 모양이에요.
terribly|몹시|I'm terribly sorry.|정말 죄송합니다.
thriller|스릴러물|I love a good thriller.|저는 재미있는 스릴러를 좋아해요.
toss|던지다, 버무리다|Toss the salad gently.|샐러드를 살살 버무리세요.
turtle|거북|We saw a sea turtle.|바다거북을 봤어요.
verbal|말로 하는|We have a verbal agreement.|우리는 구두로 합의했어요.
wool|양털, 모직|This sweater is pure wool.|이 스웨터는 순모예요.
bake|굽다|I baked some bread.|빵을 구웠어요.
hometown|고향|My hometown is Busan.|제 고향은 부산이에요.
batch|한 번에 만든 분량|I baked a batch of cookies.|쿠키를 한 판 구웠어요.
shortage|부족|There's a water shortage.|물이 부족해요.
conclude|결론 내리다|We concluded that it was safe.|우리는 안전하다고 결론 내렸어요.
accountable|책임이 있는|Who is accountable for this?|이 일은 누구 책임인가요?
aftermath|여파|They helped in the aftermath of the storm.|그들은 폭풍이 지나간 뒤를 도왔어요.
aggression|공격성|The dog showed no aggression.|그 개는 공격성을 보이지 않았어요.
blunt|직설적인, 무딘|Sorry to be blunt.|직설적으로 말해서 미안해요.
chorus|후렴, 합창단|Everyone sang the chorus.|모두 후렴을 불렀어요.
confidential|기밀의|This information is confidential.|이 정보는 기밀이에요.
coordination|조정, 협응|Dancing needs good coordination.|춤은 몸의 협응이 중요해요.
discretion|재량, 신중함|It's at your discretion.|당신 재량에 맡길게요.
ditch|도랑|The car slid into a ditch.|차가 도랑에 빠졌어요.
dome|둥근 지붕|The church has a gold dome.|그 교회에는 금빛 둥근 지붕이 있어요.
drought|가뭄|The drought hurt the crops.|가뭄으로 농작물이 피해를 봤어요.
fog|안개|The flight was late because of fog.|안개 때문에 비행기가 늦었어요.
historian|역사학자|She's a historian.|그녀는 역사학자예요.
horizontal|수평의|Draw a horizontal line.|가로선을 그으세요.
hospitality|환대|Thank you for your hospitality.|환대해 주셔서 감사합니다.
individually|개별적으로|The candies are individually wrapped.|사탕은 낱개로 포장돼 있어요.
inevitably|필연적으로|Inevitably, we got lost.|아니나 다를까 길을 잃었어요.
moisture|수분|This cream keeps moisture in.|이 크림은 수분을 지켜 줘요.
monument|기념물|The monument is in the square.|기념비는 광장에 있어요.
peanut|땅콩|I'm allergic to peanuts.|저는 땅콩 알레르기가 있어요.
persistent|끈질긴|I have a persistent cough.|기침이 끈질기게 계속돼요.
rack|선반, 걸이|Hang it on the coat rack.|외투걸이에 거세요.
rebuild|다시 짓다|They rebuilt the school.|학교를 다시 지었어요.
rejection|거절|He's afraid of rejection.|그는 거절을 두려워해요.
reservoir|저수지|The reservoir is low on water.|저수지에 물이 적어요.
scrap|조각, 폐기하다|Write it on a scrap of paper.|종이 쪽지에 적으세요.
sensation|느낌|I have a strange sensation in my hand.|손에 이상한 느낌이 있어요.
shuttle|셔틀버스|Is there an airport shuttle?|공항 셔틀버스가 있나요?
spotlight|주목, 집중 조명|She hates being in the spotlight.|그녀는 주목받는 걸 싫어해요.
stiff|뻣뻣한|My neck is stiff.|목이 뻣뻣해요.
terrific|아주 멋진|You did a terrific job.|정말 잘했어요.
transparency|투명성|We want more transparency.|더 투명하기를 원해요.
unemployed|실직한|He's been unemployed for a year.|그는 1년째 실직 상태예요.
unite|연합하다|The crisis united the country.|위기가 나라를 하나로 묶었어요.
unlock|잠금을 풀다|I can't unlock the door.|문을 열 수가 없어요.
vet|수의사|I took my cat to the vet.|고양이를 수의사에게 데려갔어요.
wagon|수레|The kids rode in the wagon.|아이들이 수레에 탔어요.
snack|간식|Thanks. Are these snacks on sale?|고맙습니다. 이 과자 할인하나요?
relaxing|마음이 편해지는|The music is relaxing.|음악이 마음을 편하게 해 줘요.
particle|입자|Tiny dust particles are in the air.|공기 중에 작은 먼지 입자가 있어요.
slope|기울기|The ski slope is open.|스키장이 열렸어요.
gesture|몸짓|That was a kind gesture.|친절한 행동이었어요.
balloon|풍선|The balloon flew away.|풍선이 날아갔어요.
canceled|취소된|My flight has been canceled.|제 항공편이 결항됐어요.
bury|묻다|The dog buried the bone.|개가 뼈를 묻었어요.
emerge|나타나다|New problems emerged.|새로운 문제가 나타났어요.
fry|튀기다|Fry the onions first.|양파를 먼저 볶으세요.
recruit|모집하다|We're recruiting new staff.|새 직원을 모집하고 있어요.
awhile|잠시|Let's rest awhile.|잠시 쉬어요.
biography|전기|I'm reading a biography.|위인전을 읽고 있어요.
cocktail|칵테일|She ordered a cocktail.|그녀는 칵테일을 시켰어요.
dislike|싫어하다|I dislike loud music.|저는 시끄러운 음악을 싫어해요.
farewell|작별|We had a farewell party.|송별회를 했어요.
fist|주먹|He raised his fist.|그는 주먹을 들어 올렸어요.
fond|좋아하는|I'm fond of old movies.|저는 옛날 영화를 좋아해요.
foolish|어리석은|It was a foolish idea.|어리석은 생각이었어요.
frog|개구리|A frog jumped into the pond.|개구리가 연못에 뛰어들었어요.
heir|상속인|He's the only heir.|그가 유일한 상속인이에요.
misery|고통, 비참함|The war brought misery.|전쟁은 고통을 가져왔어요.
nursery|육아실, 유치원|My daughter goes to nursery school.|딸은 유치원에 다녀요.
positively|긍정적으로|Try to think positively.|긍정적으로 생각해 봐요.
sincerely|진심으로|I sincerely apologize.|진심으로 사과드립니다.
specialty|전문, 특산물|What's the specialty here?|여기 대표 요리가 뭐예요?
supernatural|초자연적인|Do you believe in the supernatural?|초자연적인 것을 믿어요?
thirteen|열셋|My son just turned thirteen.|아들이 막 열세 살이 됐어요.
tomb|무덤|They found the king's tomb.|왕의 무덤을 발견했어요.
voyage|항해|The voyage took three weeks.|항해는 3주 걸렸어요.
landmark|눈에 띄는 건물, 명소|It's a famous landmark.|유명한 명소예요.
trim|다듬다|Just a trim, please.|살짝만 다듬어 주세요.
non-alcoholic|무알코올의|Do you have non-alcoholic beer?|무알코올 맥주 있나요?
utilities|공과금|Are utilities included?|공과금이 포함되나요?
landlord|집주인|I'll call the landlord.|집주인에게 전화할게요.
sharply|급격히|The temperature dropped sharply.|기온이 뚝 떨어졌어요.
ranger|관리원|The park ranger showed us the way.|공원 관리원이 길을 알려 줬어요.
consume|소비하다, 섭취하다|This car consumes a lot of gas.|이 차는 기름을 많이 먹어요.
adjustment|조정|I made a small adjustment.|조금 조정했어요.
attachment|첨부 파일|Please see the attachment.|첨부 파일을 봐 주세요.
bunny|토끼|The kids love the bunny.|아이들이 토끼를 좋아해요.
choir|합창단|I sing in the choir.|저는 합창단에서 노래해요.
coconut|코코넛|This curry has coconut milk.|이 카레에는 코코넛 밀크가 들어가요.
confession|고백, 자백|I have a confession to make.|고백할 게 있어요.
corridor|복도|Go down this corridor.|이 복도를 따라가세요.
fourteen|열넷|The flight takes fourteen hours.|비행에 14시간 걸려요.
gossip|험담, 소문|I don't like office gossip.|저는 회사 내 뒷말이 싫어요.
immense|엄청난|It gave me immense joy.|엄청난 기쁨을 줬어요.
interfere|방해하다, 간섭하다|Don't interfere in my life.|제 삶에 간섭하지 마세요.
metric|미터법의|Korea uses the metric system.|한국은 미터법을 써요.
pointless|무의미한|Arguing is pointless.|말다툼은 무의미해요.
sadness|슬픔|I could hear the sadness in her voice.|그녀의 목소리에서 슬픔이 느껴졌어요.
selective|까다롭게 고르는|He's selective about his friends.|그는 친구를 가려 사귀어요.
shiny|반짝이는|He has a shiny new car.|그는 반짝이는 새 차가 있어요.
stressful|스트레스가 많은|My job is stressful.|제 일은 스트레스가 많아요.
terrace|테라스|Can we sit on the terrace?|테라스에 앉아도 되나요?
thief|도둑|The thief ran away.|도둑이 달아났어요.
undoubtedly|의심할 여지 없이|She's undoubtedly the best.|그녀는 의심할 여지 없이 최고예요.
villain|악당|The villain dies in the end.|악당은 마지막에 죽어요.
whistle|휘파람을 불다|He whistled a happy tune.|그는 즐거운 곡을 휘파람으로 불었어요.
yearly|매년의|I get a yearly checkup.|저는 매년 건강 검진을 받아요.
headphones|헤드폰|These headphones are comfortable.|이 헤드폰은 편해요.
intersection|교차로|Turn right at the intersection.|교차로에서 우회전하세요.
verify|확인하다|Please verify your email.|이메일을 인증해 주세요.
qualification|적합성 평가, 인증|What qualifications do you have?|어떤 자격이 있으세요?
dominate|지배하다|They dominated the game.|그들이 경기를 지배했어요.
calculate|계산하다|Let me calculate the total.|합계를 계산해 볼게요.
consult|상담하다|Consult your doctor first.|먼저 의사와 상담하세요.
regulate|조절하다, 규제하다|This switch regulates the heat.|이 스위치로 온도를 조절해요.
bully|괴롭히는 사람|Nobody likes a bully.|괴롭히는 사람은 아무도 안 좋아해요.
alley|골목|The cafe is in a small alley.|그 카페는 작은 골목에 있어요.
appetite|식욕|I've lost my appetite.|입맛을 잃었어요.
backyard|뒷마당|We had a party in the backyard.|뒷마당에서 파티를 했어요.
billboard|광고판|I saw your ad on a billboard.|광고판에서 당신 광고를 봤어요.
distinguish|구별하다|I can't distinguish the twins.|쌍둥이를 구별 못 하겠어요.
dynasty|왕조|The palace is from the Joseon dynasty.|그 궁은 조선 왕조 때 지었어요.
economist|경제학자|Economists expect slow growth.|경제학자들은 느린 성장을 예상해요.
forehead|이마|He has a cut on his forehead.|그는 이마에 상처가 있어요.
gem|보석|This cafe is a hidden gem.|이 카페는 숨은 보석이에요.
informal|격식 없는|It's an informal meeting.|편한 모임이에요.
marker|표시, 매직펜|Write it with a black marker.|검은 매직펜으로 쓰세요.
messy|지저분한|Sorry, my house is messy.|미안해요, 집이 지저분해요.
optimistic|낙관적인|I'm optimistic about the future.|저는 미래를 낙관해요.
owl|부엉이|Owls are active at night.|부엉이는 밤에 활동해요.
processor|처리 장치|This laptop has a fast processor.|이 노트북은 처리 장치가 빨라요.
promotional|홍보의|It's a promotional price.|행사 가격이에요.
roast|굽다|Roast the chicken for an hour.|닭을 한 시간 구우세요.
rubbish|쓰레기, 헛소리|Put the rubbish outside.|쓰레기를 밖에 내놓으세요.
salon|미용실|I have an appointment at the salon.|미용실에 예약했어요.
seventeen|열일곱|I started driving at seventeen.|열일곱에 운전을 시작했어요.
surplus|여분, 흑자|We have a surplus of food.|음식이 남아요.
unacceptable|받아들일 수 없는|This delay is unacceptable.|이런 지연은 받아들일 수 없어요.
unaware|모르는|I was unaware of the change.|바뀐 걸 몰랐어요.
uncommon|드문|It's not uncommon here.|여기서는 드문 일이 아니에요.
unstable|불안정한|The internet connection is unstable.|인터넷 연결이 불안정해요.
vague|모호한|Her answer was vague.|그녀의 대답은 모호했어요.
zip|지퍼를 잠그다|Zip up your jacket.|재킷 지퍼를 올리세요.
hiking|등산|I used to go hiking every week.|예전에는 매주 등산을 갔어요.
pharmacy|약국|Is there a pharmacy nearby?|근처에 약국이 있나요?
swallow|삼키다|It hurts when I swallow.|삼킬 때 아파요.
upstairs|위층|The bedrooms are upstairs.|침실은 위층에 있어요.
prompt|신속한|Thanks for your prompt reply.|빠른 답변 감사합니다.
ant|개미|There are ants in the kitchen.|부엌에 개미가 있어요.
breeze|산들바람|There's a nice breeze today.|오늘 바람이 기분 좋아요.
carnival|축제|The carnival lasts three days.|축제는 사흘 동안 해요.
commodity|상품, 원자재|Coffee is a valuable commodity.|커피는 값진 상품이에요.
coral|산호|We saw colorful coral.|알록달록한 산호를 봤어요.
curtain|커튼|Open the curtains.|커튼을 여세요.
dough|반죽|Let the dough rest.|반죽을 숙성시키세요.
envelope|봉투|I need a large envelope.|큰 봉투가 필요해요.
fade|희미해지다|The color has faded.|색이 바랬어요.
fatigue|피로|Fatigue is a common symptom.|피로는 흔한 증상이에요.
fulfill|이행하다, 이루다|She fulfilled her dream.|그녀는 꿈을 이뤘어요.
handbook|안내서|Read the employee handbook.|직원 안내서를 읽으세요.
instinct|본능|Trust your instincts.|본능을 믿으세요.
irony|모순, 반어|The irony is that he was right.|역설적인 건 그가 옳았다는 거예요.
lively|활기찬|It's a lively neighborhood.|활기찬 동네예요.
maid|가사 도우미|The hotel maid cleaned our room.|호텔 청소원이 방을 청소했어요.
maple|단풍나무|I love maple syrup.|저는 메이플 시럽을 좋아해요.
mindset|사고방식|You need a positive mindset.|긍정적인 사고방식이 필요해요.
pickup|찾으러 가기|Is it for delivery or pickup?|배달인가요, 찾아가시나요?
prestigious|명망 있는|It's a prestigious school.|그곳은 명문 학교예요.
referee|심판|The referee blew the whistle.|심판이 호루라기를 불었어요.
relay|이어달리기, 전달하다|We won the relay race.|우리가 이어달리기에서 이겼어요.
scroll|화면을 넘기다|Scroll down to see more.|더 보려면 아래로 내리세요.
sunlight|햇빛|The room gets a lot of sunlight.|그 방은 햇빛이 잘 들어요.
surf|파도타기하다|I learned to surf in Yangyang.|양양에서 서핑을 배웠어요.
symbolic|상징적인|The gift was symbolic.|그 선물은 상징적이었어요.
trilogy|3부작|It's the last film in the trilogy.|3부작의 마지막 영화예요.
wheelchair|휠체어|Is there wheelchair access?|휠체어로 들어갈 수 있나요?
coupon|쿠폰|I have a coupon.|쿠폰이 있어요.
fragile|깨지기 쉬운|Be careful, it's fragile.|조심하세요, 깨지기 쉬워요.
antique|골동품|This clock is an antique.|이 시계는 골동품이에요.
booking|예약|I'd like to cancel my booking.|예약을 취소하고 싶어요.
dismiss|해산시키다, 묵살하다|He dismissed my idea.|그는 제 생각을 묵살했어요.
incorporate|포함하다|We incorporated your ideas.|당신의 아이디어를 반영했어요.
yell|소리 지르다|Stop yelling at me.|저한테 소리 지르지 마세요.
cowboy|카우보이|He wore a cowboy hat.|그는 카우보이모자를 썼어요.
allowance|용돈, 수당|I got a weekly allowance as a child.|어릴 때 매주 용돈을 받았어요.
bait|미끼|We used worms as bait.|지렁이를 미끼로 썼어요.
bark|짖다|The dog barks at strangers.|그 개는 낯선 사람에게 짖어요.
carriage|마차, 객차|We rode in a horse carriage.|마차를 탔어요.
clarify|명확히 하다|Could you clarify that?|그걸 분명히 설명해 주시겠어요?
composer|작곡가|Mozart was a great composer.|모차르트는 위대한 작곡가였어요.
desirable|바람직한|It's a desirable place to live.|살기 좋은 곳이에요.
diagram|도표|Look at the diagram.|도표를 보세요.
favorable|호의적인, 유리한|The weather was favorable.|날씨가 좋았어요.
grandson|손자|My grandson is three.|제 손자는 세 살이에요.
incomplete|불완전한|The form is incomplete.|서식에 빠진 곳이 있어요.
lengthy|긴|It was a lengthy process.|오래 걸리는 과정이었어요.
mock|모의의, 놀리다|I took a mock exam.|모의시험을 봤어요.
necklace|목걸이|She lost her necklace.|그녀는 목걸이를 잃어버렸어요.
obscure|잘 알려지지 않은|It's an obscure band.|잘 알려지지 않은 밴드예요.
porch|현관|We sat on the porch.|우리는 현관에 앉아 있었어요.
recession|불경기|Sales fell during the recession.|불경기에 매출이 떨어졌어요.
secondly|둘째로|Secondly, it's too far.|둘째로, 너무 멀어요.
spit|침을 뱉다|Don't spit on the street.|길에 침을 뱉지 마세요.
splash|튀기다|The car splashed water on me.|차가 저에게 물을 튀겼어요.
timely|시기적절한|Thanks for your timely help.|제때 도와줘서 고마워요.
tub|욕조, 통|The tub is full of water.|욕조에 물이 가득해요.
undergraduate|대학생|She's an undergraduate student.|그녀는 학부생이에요.
volleyball|배구|I've played volleyball before.|배구를 해 본 적이 있어요.
heel|뒤꿈치, 굽|These heels hurt my feet.|이 구두 굽 때문에 발이 아파요.
teammate|팀 동료|My teammates helped me.|팀 동료들이 저를 도와줬어요.
analyze|분석하다|Let's analyze the results.|결과를 분석해 봅시다.
atmospheric|분위기 있는, 대기의|The bar is very atmospheric.|그 술집은 분위기가 아주 좋아요.
daylight|햇빛, 낮|We arrived in daylight.|우리는 낮에 도착했어요.
disclose|밝히다|They didn't disclose the price.|그들은 가격을 밝히지 않았어요.
elbow|팔꿈치|I hit my elbow.|팔꿈치를 부딪혔어요.
enthusiastic|열광적인|The crowd was enthusiastic.|관중이 열광했어요.
envy|부러워하다|I envy your patience.|당신의 인내심이 부러워요.
goose|거위|The goose chased the boy.|거위가 소년을 쫓아갔어요.
heroic|영웅적인|It was a heroic act.|영웅적인 행동이었어요.
hut|오두막|They live in a small hut.|그들은 작은 오두막에 살아요.
mat|깔개, 매트|Wipe your feet on the mat.|매트에 발을 닦으세요.
outrage|격분|The decision caused outrage.|그 결정은 분노를 불렀어요.
paperwork|서류 작업|I hate paperwork.|저는 서류 작업이 싫어요.
promptly|즉시|He answered promptly.|그는 즉시 대답했어요.
renewal|갱신|The renewal fee is ten dollars.|갱신 비용은 10달러예요.
ruler|자, 통치자|Measure it with a ruler.|자로 재 보세요.
sincere|진심 어린|He seemed sincere.|그는 진심인 것 같았어요.
steadily|꾸준히|My English is steadily improving.|제 영어는 꾸준히 늘고 있어요.
swan|백조|Two swans were on the lake.|호수에 백조 두 마리가 있었어요.
tasty|맛있는|This soup is tasty.|이 수프 맛있어요.
tolerate|참다|I can't tolerate rudeness.|무례함은 못 참아요.
vanilla|바닐라|Two scoops of vanilla, please.|바닐라 두 스쿠프 주세요.
violet|제비꽃, 보라색|She picked some violets.|그녀는 제비꽃을 땄어요.
spill|쏟다|I spilled my coffee.|커피를 쏟았어요.
supplier|공급업체|We changed suppliers.|공급업체를 바꿨어요.
advertisement|광고|I saw the advertisement online.|인터넷에서 광고를 봤어요.
entertain|즐겁게 하다|He entertained the children.|그는 아이들을 즐겁게 해 줬어요.
imply|암시하다|What are you implying?|무슨 뜻으로 하는 말이에요?
investigator|수사관|The investigator asked questions.|수사관이 질문했어요.
applause|박수|Give them a round of applause.|그들에게 박수를 보내 주세요.
bald|대머리의|My uncle is bald.|삼촌은 대머리예요.
boil|끓이다|Boil the eggs for ten minutes.|달걀을 10분 동안 삶으세요.
breakthrough|획기적 발전|It's a medical breakthrough.|의학의 획기적인 발전이에요.
cone|원뿔, 콘|I want an ice cream cone.|아이스크림콘 먹고 싶어요.
convey|전달하다|Please convey my thanks.|제 감사를 전해 주세요.
decay|썩다|Sugar causes tooth decay.|설탕은 충치를 일으켜요.
depressing|우울하게 하는|The news is depressing.|그 소식은 우울해요.
exploit|이용하다, 착취하다|The company exploited its workers.|그 회사는 직원을 착취했어요.
gateway|관문|Incheon is the gateway to Korea.|인천은 한국의 관문이에요.
innocence|결백, 순수함|He proved his innocence.|그는 결백을 증명했어요.
justification|정당한 이유|There's no justification for this.|이건 정당화될 수 없어요.
merry|즐거운|Merry Christmas!|메리 크리스마스!
naughty|버릇없는|Don't be naughty.|말썽 부리지 마.
notorious|악명 높은|This road is notorious for accidents.|이 길은 사고로 악명 높아요.
obey|따르다, 복종하다|Dogs obey their owners.|개는 주인 말을 들어요.
overly|지나치게|Don't be overly critical.|지나치게 비판하지 마세요.
pumpkin|호박|We made pumpkin soup.|호박 수프를 만들었어요.
refusal|거절|His refusal surprised us.|그의 거절에 놀랐어요.
reset|다시 설정하다|I need to reset my password.|비밀번호를 재설정해야 해요.
shave|면도하다|He shaves every morning.|그는 매일 아침 면도해요.
sickness|아픔, 메스꺼움|Do you have pills for motion sickness?|멀미약 있나요?
startup|신생 기업|She works for a startup.|그녀는 신생 기업에서 일해요.
straightforward|간단한, 솔직한|The process is straightforward.|절차는 간단해요.
thoughtful|사려 깊은|That's very thoughtful of you.|정말 사려 깊으시네요.
toddler|아장아장 걷는 아기|I have a toddler at home.|집에 어린 아기가 있어요.
vicious|사나운, 악의적인|It's a vicious circle.|악순환이에요.
wholly|전적으로|I'm not wholly convinced.|완전히 납득되지는 않아요.
zoom|확대하다|Zoom in on the map.|지도를 확대하세요.
dessert|디저트|What's for dessert?|디저트는 뭐예요?
humidity|습도|The humidity is high in summer.|여름에는 습도가 높아요.
manners|예절|He has good manners.|그는 예의가 발라요.
premise|전제, 구내|No smoking on the premises.|구내에서는 금연입니다.
remedy|치료법, 해결책|Honey is a good home remedy.|꿀은 좋은 민간요법이에요.
niece|여자 조카|My niece is in first grade.|제 조카는 1학년이에요.
pier|부두|We walked along the pier.|우리는 부두를 따라 걸었어요.
quiz|퀴즈, 쪽지 시험|We have a quiz today.|오늘 쪽지 시험이 있어요.
tornado|회오리바람|The tornado destroyed the barn.|회오리바람이 헛간을 부쉈어요.
vocabulary|어휘|I want to build my vocabulary.|어휘를 늘리고 싶어요.
yacht|요트|They rented a yacht.|그들은 요트를 빌렸어요.
dye|염색하다|I want to dye my hair.|머리를 염색하고 싶어요.
nap|낮잠|I took a short nap.|낮잠을 잠깐 잤어요.
sunrise|일출|We watched the sunrise.|우리는 일출을 봤어요.
deliberate|의도적인|It was a deliberate choice.|의도적인 선택이었어요.
accompany|동행하다|Children must be accompanied by an adult.|어린이는 어른과 함께 와야 해요.
pupil|학생, 눈동자|The school has 300 pupils.|그 학교는 학생이 300명이에요.
exhaust|지치게 하다, 배기가스|The climb exhausted me.|등산 때문에 녹초가 됐어요.
flee|달아나다|They fled from the fire.|그들은 불을 피해 달아났어요.
suburb|교외|They live in the suburbs.|그들은 교외에 살아요.
interpret|해석하다, 통역하다|Can you interpret for me?|통역해 주실 수 있나요?
hawk|매|A hawk circled above us.|매가 우리 위를 맴돌았어요.
absorb|흡수하다|This towel absorbs water well.|이 수건은 물을 잘 흡수해요.
barber|이발사|My barber is very good.|제 이발사는 솜씨가 좋아요.
carpenter|목수|The carpenter made this shelf.|목수가 이 선반을 만들었어요.
cuisine|요리|I love Italian cuisine.|저는 이탈리아 요리를 좋아해요.
eighteen|열여덟|You must be eighteen to enter.|열여덟 살이 되어야 들어갈 수 있어요.
enjoyment|즐거움|I cook for enjoyment.|저는 즐거움을 위해 요리해요.
injustice|부당함|They protested against injustice.|그들은 부당함에 항의했어요.
lid|뚜껑|Put the lid on the pot.|냄비에 뚜껑을 덮으세요.
masterpiece|걸작|This painting is a masterpiece.|이 그림은 걸작이에요.
melody|멜로디|The melody is stuck in my head.|그 멜로디가 머릿속에서 맴돌아요.
memo|메모, 회람|Did you read the memo?|회람 읽었어요?
pony|조랑말|The girl rode a pony.|소녀가 조랑말을 탔어요.
reluctant|꺼리는|I was reluctant to go.|가기가 꺼려졌어요.
ribbon|리본|Tie it with a ribbon.|리본으로 묶으세요.
rotten|썩은|This apple is rotten.|이 사과는 썩었어요.
spoil|망치다, 상하다|The milk has spoiled.|우유가 상했어요.
submarine|잠수함|The submarine went under the ice.|잠수함이 얼음 밑으로 들어갔어요.
sympathetic|공감하는|She was very sympathetic.|그녀는 마음을 잘 헤아려 줬어요.
temper|성질|He has a short temper.|그는 성질이 급해요.
roommate|룸메이트|Who is your roommate?|룸메이트가 누구예요?
homemade|집에서 만든|This is homemade jam.|이건 집에서 만든 잼이에요.
competitor|경쟁자|Our competitors are strong.|우리 경쟁자들은 강해요.
restrict|제한하다|Access is restricted.|출입이 제한됩니다.
evolve|진화하다|Language evolves over time.|언어는 시간이 지나며 변해요.
seize|붙잡다|Seize the day!|오늘을 붙잡으세요!
performer|공연자|The street performer was great.|거리 공연자가 대단했어요.
confront|맞서다|I had to confront him.|그에게 맞서야 했어요.
crow|까마귀|A crow sat on the roof.|까마귀가 지붕에 앉아 있었어요.
colorful|다채로운|The market is colorful.|시장이 알록달록해요.
decorative|장식용의|These plates are only decorative.|이 접시는 장식용이에요.
explode|폭발하다|The balloon exploded.|풍선이 터졌어요.
filthy|아주 더러운|Your shoes are filthy.|신발이 아주 더러워요.
flush|물을 내리다|Don't forget to flush.|물 내리는 것 잊지 마세요.
glue|풀, 접착제|I need some glue.|풀이 필요해요.
ironic|역설적인|It's ironic, isn't it?|역설적이지 않아요?
peel|껍질을 벗기다|Peel the potatoes first.|먼저 감자 껍질을 벗기세요.
psychologist|심리학자|She's a child psychologist.|그녀는 아동 심리학자예요.
puppet|인형, 꼭두각시|The kids watched a puppet show.|아이들이 인형극을 봤어요.
sausage|소시지|I had eggs and sausage.|달걀과 소시지를 먹었어요.
skeleton|해골, 뼈대|The museum has a whale skeleton.|그 박물관에는 고래 뼈대가 있어요.
sticky|끈적끈적한|My hands are sticky.|손이 끈적끈적해요.
sting|쏘다, 따갑다|A bee stung me.|벌에 쏘였어요.
thankfully|다행히도|Thankfully, the rain stopped.|다행히 비가 그쳤어요.
tick|똑딱거리다|The clock is ticking.|시계가 똑딱거리고 있어요.
tutorial|사용 지침, 강좌|I watched an online tutorial.|온라인 강좌를 봤어요.
unpleasant|불쾌한|There was an unpleasant smell.|불쾌한 냄새가 났어요.
vacant|비어 있는|Is this seat vacant?|이 자리 비었나요?
wardrobe|옷장|Hang it in the wardrobe.|옷장에 거세요.
warmth|따뜻함|I felt the warmth of the sun.|햇볕의 따뜻함을 느꼈어요.
luggage|짐|Where can I leave my luggage?|짐을 어디에 맡길 수 있나요?
microwave|전자레인지|Heat it in the microwave.|전자레인지에 데우세요.
grandpa|할아버지|Grandpa is in the garden.|할아버지는 정원에 계세요.
surround|둘러싸다|Mountains surround the village.|산이 마을을 둘러싸고 있어요.
distribute|나누어 주다|Please distribute these papers.|이 종이를 나눠 주세요.
modify|수정하다|Can I modify my order?|주문을 수정할 수 있나요?
axe|도끼|He cut the wood with an axe.|그는 도끼로 나무를 잘랐어요.
cautious|조심스러운|Be cautious with strangers online.|온라인에서 모르는 사람을 조심하세요.
cooperate|협력하다|Let's cooperate on this.|이 일은 협력합시다.
harmless|해가 없는|This spider is harmless.|이 거미는 해롭지 않아요.
hesitate|망설이다|Don't hesitate to ask.|망설이지 말고 물어보세요.
hopeful|희망에 찬|I'm hopeful about the results.|결과에 희망을 갖고 있어요.
hygiene|위생|Good hygiene is important.|청결은 중요해요.
imaginary|상상의|My son has an imaginary friend.|아들에게는 상상 속 친구가 있어요.
kindergarten|유치원|She teaches kindergarten.|그녀는 유치원 교사예요.
loudly|큰 소리로|He snores loudly.|그는 코를 크게 골아요.
mechanic|정비사|The mechanic fixed my car.|정비사가 제 차를 고쳤어요.
neglect|소홀히 하다|Don't neglect your health.|건강을 소홀히 하지 마세요.
prejudice|편견|We must fight prejudice.|편견과 싸워야 해요.
spokesman|대변인|The spokesman answered questions.|대변인이 질문에 답했어요.
starving|몹시 배고픈|I'm starving.|배고파 죽겠어요.
strap|끈, 줄|The bag strap is broken.|가방끈이 끊어졌어요.
trillion|조 (숫자)|It's worth a trillion won.|그것은 1조 원의 가치가 있어요.
vendor|노점상, 판매자|I bought it from a street vendor.|노점상에게서 샀어요.
playground|놀이터|We used to play at this playground.|우리는 이 놀이터에서 놀곤 했어요.
shrimp|새우|I'm allergic to shrimp.|저는 새우 알레르기가 있어요.
stall|노점|He runs a food stall.|그는 음식 노점을 해요.
negotiation|협상|The negotiation was successful.|협상이 성공적이었어요.
specify|명시하다|Please specify the color.|색상을 정확히 말씀해 주세요.
exclude|제외하다|The price excludes tax.|세금은 가격에서 제외돼 있어요.
stab|찌르다|He was stabbed in the arm.|그는 팔을 찔렸어요.
allergic|알레르기가 있는|I'm allergic to cats.|저는 고양이 알레르기가 있어요.
compensate|보상하다|They compensated us for the delay.|그들은 지연에 대해 보상해 줬어요.
constructive|건설적인|Thank you for the constructive advice.|건설적인 조언 감사합니다.
ecosystem|생태계|Bees protect our ecosystem.|벌은 생태계를 지켜 줘요.
exempt|면제된|Students are exempt from the fee.|학생은 요금이 면제돼요.
faint|희미한, 기절하다|I heard a faint sound.|희미한 소리를 들었어요.
foam|거품|The coffee has milk foam on top.|커피 위에 우유 거품이 있어요.
greenhouse|온실|We grow tomatoes in a greenhouse.|온실에서 토마토를 길러요.
invalid|무효의|The password is invalid.|비밀번호가 올바르지 않아요.
lightweight|가벼운|I need a lightweight suitcase.|가벼운 여행 가방이 필요해요.
newborn|갓 태어난|They have a newborn baby.|그들에게는 갓난아기가 있어요.
queue|줄 (영국식)|We stood in the queue for an hour.|한 시간 동안 줄을 섰어요.
sailor|선원|The sailor told us stories.|선원이 우리에게 이야기를 해 줬어요.
seventy|일흔|My grandfather is seventy.|할아버지는 일흔이세요.
tractor|트랙터|The farmer drives a tractor.|농부가 트랙터를 몰아요.
unwanted|원치 않는|I get a lot of unwanted calls.|원치 않는 전화가 많이 와요.
sweater|스웨터|Wear a warm sweater.|따뜻한 스웨터를 입으세요.
vegetarian|채식주의자|I'm a vegetarian.|저는 채식주의자예요.
participant|참가자|All participants get a gift.|모든 참가자가 선물을 받아요.
tenant|세입자|The tenant moved out.|세입자가 이사 나갔어요.
distraction|집중을 방해하는 것|My phone is a big distraction.|휴대전화가 집중을 크게 방해해요.
penguin|펭귄|Penguins can't fly.|펭귄은 날지 못해요.
viewer|시청자|The show has many viewers.|그 프로는 시청자가 많아요.
attribute|탓으로 돌리다|She attributes her success to luck.|그녀는 성공을 운 덕분으로 돌려요.
trader|상인, 거래자|He's a stock trader.|그는 주식 거래자예요.
chop|썰다|Chop the onions finely.|양파를 잘게 써세요.
worm|벌레, 지렁이|The bird ate a worm.|새가 지렁이를 먹었어요.
audition|오디션|I have an audition tomorrow.|내일 오디션이 있어요.
crawl|기어가다|The baby is learning to crawl.|아기가 기는 법을 배우고 있어요.
credible|믿을 만한|Is that source credible?|그 출처는 믿을 만한가요?
delightful|매우 즐거운|We had a delightful evening.|아주 즐거운 저녁을 보냈어요.
dinosaur|공룡|My son loves dinosaurs.|아들은 공룡을 정말 좋아해요.
embarrassment|당황, 창피|My face turned red with embarrassment.|창피해서 얼굴이 빨개졌어요.
herb|약초, 허브|I grow herbs on my balcony.|베란다에서 허브를 길러요.
insufficient|불충분한|Your balance is insufficient.|잔액이 부족합니다.
interval|간격|Trains come at ten-minute intervals.|기차는 10분 간격으로 와요.
jelly|젤리|I like peanut butter and jelly.|저는 땅콩버터와 젤리를 좋아해요.
lick|핥다|The dog licked my hand.|개가 제 손을 핥았어요.
mold|곰팡이, 틀|There's mold on the bread.|빵에 곰팡이가 폈어요.
outrageous|터무니없는|The price is outrageous.|가격이 터무니없어요.
peach|복숭아|These peaches are sweet.|이 복숭아는 달아요.
scar|흉터|He has a scar on his knee.|그는 무릎에 흉터가 있어요.
seminar|세미나|I'm attending a seminar today.|오늘 세미나에 참석해요.
simplicity|단순함|I like the simplicity of the design.|디자인이 단순해서 좋아요.
softly|부드럽게|She spoke softly.|그녀는 부드럽게 말했어요.
textbook|교과서|Open your textbooks.|교과서를 펴세요.
velvet|벨벳|The sofa is covered in velvet.|소파는 벨벳으로 덮여 있어요.
restriction|제한|Are there any age restrictions?|나이 제한이 있나요?
insect|곤충|An insect bit me.|벌레에 물렸어요.
activate|활성화하다|How do I activate this card?|이 카드는 어떻게 활성화하나요?
calculation|계산|My calculation was wrong.|제 계산이 틀렸어요.
accountant|회계사|My accountant does my taxes.|회계사가 제 세금을 처리해 줘요.
cancellation|취소|What's your cancellation policy?|취소 규정이 어떻게 되나요?
crab|게|The crab soup is great.|게 수프가 훌륭해요.
dice|주사위|Roll the dice.|주사위를 굴리세요.
diploma|졸업장|She got her diploma.|그녀는 졸업장을 받았어요.
pinch|꼬집다, 조금|Add a pinch of salt.|소금을 아주 조금 넣으세요.
stubborn|고집 센|My dad is stubborn.|아빠는 고집이 세요.
tightly|단단히|Hold on tightly.|꽉 잡으세요.
volcano|화산|Jeju has a famous volcano.|제주에는 유명한 화산이 있어요.
syrup|시럽|A latte with less syrup, please.|시럽을 적게 넣은 라떼 주세요.
predictable|뻔한|The story was predictable.|이야기가 뻔했어요.
dispatch|보내다, 파견하다|Your order was dispatched today.|주문하신 물건이 오늘 발송됐습니다.
recycling|재활용|Recycling is easy here.|여기는 재활용하기 쉬워요.
bind|묶다|Bind the papers together.|종이를 함께 묶으세요.
specification|사양|Check the specifications.|사양을 확인하세요.
retailer|소매업자|They're a big online retailer.|그곳은 큰 온라인 소매업체예요.
violate|위반하다|He violated the rules.|그는 규칙을 어겼어요.
eighty|여든|She's over eighty.|그녀는 여든이 넘었어요.
greedy|욕심 많은|Don't be greedy.|욕심부리지 마세요.
noticeable|눈에 띄는|The change is noticeable.|변화가 눈에 띄어요.
perfume|향수|I like your perfume.|향수 냄새가 좋네요.
pyramid|피라미드|We saw the pyramids in Egypt.|이집트에서 피라미드를 봤어요.
splendid|훌륭한|What a splendid view!|정말 훌륭한 전망이에요!
telescope|망원경|We saw the moon through a telescope.|망원경으로 달을 봤어요.
unreasonable|불합리한|That's an unreasonable request.|무리한 부탁이에요.
unsure|확신이 없는|I'm unsure what to do.|어떻게 해야 할지 모르겠어요.
vivid|생생한|I have a vivid memory of it.|그것을 생생하게 기억해요.
attach|첨부하다|I attached the file.|파일을 첨부했어요.
thickness|두께|Check the thickness of the paper.|종이 두께를 확인하세요.
tray|쟁반, 트레이|Put your bag in the tray.|가방을 쟁반에 넣으세요.
gallon|갤런|A gallon is about 3.8 liters.|1갤런은 약 3.8리터예요.
ingredient|재료|What are the ingredients?|재료가 뭐예요?
initiate|시작하다|Who initiated the conversation?|누가 먼저 대화를 시작했어요?
arrogant|거만한|He sounds arrogant.|그는 거만하게 들려요.
baggage|수하물|Where's the baggage claim?|수하물 찾는 곳이 어디예요?
comfortably|편안하게|We can sit comfortably here.|여기 편하게 앉을 수 있어요.
whisper|속삭이다|She whispered in my ear.|그녀가 제 귀에 속삭였어요.
understandable|이해할 수 있는|That's understandable.|그럴 만해요.
cereal|시리얼|I have cereal for breakfast.|아침으로 시리얼을 먹어요.
folder|폴더|Could you open the folder for me?|그 폴더 좀 열어 주시겠어요?
thirsty|목마른|I'm so thirsty.|너무 목말라요.
anticipate|예상하다|We don't anticipate any delays.|지연은 없을 것으로 예상해요.
renew|갱신하다|I need to renew my passport.|여권을 갱신해야 해요.
rumor|소문|I heard a rumor about you.|당신에 대한 소문을 들었어요.
warranty|품질 보증|Yes, a one-year warranty is included.|네, 1년 보증이 포함돼 있어요.
popcorn|팝콘|Let's get some popcorn.|팝콘 사요.
notify|통지하다|Please notify me by text.|문자로 알려 주세요.
shrink|줄어들다|My sweater shrank in the wash.|스웨터가 세탁하다 줄었어요.
greet|인사하다|He greeted me with a smile.|그는 웃으며 인사했어요.
integrate|통합하다|We integrated the two systems.|두 시스템을 통합했어요.
perceive|인식하다|How do others perceive you?|다른 사람들은 당신을 어떻게 보나요?
bleed|피가 나다|Your nose is bleeding.|코피가 나요.
condemn|비난하다|Everyone condemned the attack.|모두가 그 공격을 비난했어요.
thrill|신나게 하다, 짜릿함|I was thrilled by the news.|그 소식에 정말 신났어요.
steer|조종하다|He steered the boat to shore.|그는 배를 물가로 몰았어요.
obstacle|장애물|We overcame every obstacle.|우리는 모든 장애물을 넘었어요.
rug|깔개|The cat is sleeping on the rug.|고양이가 깔개 위에서 자고 있어요.
sunglasses|선글라스|I forgot my sunglasses.|선글라스를 깜빡했어요.
nationality|국적|What's your nationality?|국적이 어디세요?
hallway|복도|The bathroom is down the hallway.|화장실은 복도 끝에 있어요.
aisle|통로|I'd like an aisle seat.|통로 쪽 좌석으로 주세요.
downstairs|아래층|The kitchen is downstairs.|부엌은 아래층에 있어요.
feasible|실행 가능한|Is that feasible?|그게 가능할까요?
accuse|비난하다, 고발하다|He accused me of lying.|그는 제가 거짓말했다고 비난했어요.
illustrate|보여 주다, 삽화를 넣다|This chart illustrates the problem.|이 도표는 문제를 보여 줘요.
tactic|전술|That tactic didn't work.|그 전술은 안 통했어요.
limitation|한계|Every method has its limitations.|모든 방법에는 한계가 있어요.
distract|주의를 흩뜨리다|My phone distracts me.|휴대전화 때문에 집중이 안 돼요.
mug|머그잔|This is my favorite mug.|제가 가장 좋아하는 머그잔이에요.
grilled|구운|Our grilled salmon is very popular tonight.|오늘은 연어구이가 아주 인기 있어요.
stove|가스레인지, 난로|The camping stove is in the bag.|휴대용 버너는 가방에 있어요.
outdoors|실외에서|This picture was taken outdoors.|이 사진은 실외에서 찍었습니다.
appoint|임명하다|She was appointed manager.|그녀는 관리자로 임명됐어요.
emission|배출|We must cut carbon emissions.|탄소 배출을 줄여야 해요.
deploy|배치하다|They deployed more police.|경찰을 더 배치했어요.
haircut|이발|I need a haircut.|머리를 잘라야 해요.
stain|얼룩|There's a stain on my shirt.|셔츠에 얼룩이 있어요.
overlap|겹침, 겹치다|Our vacations overlap.|우리 휴가가 겹쳐요.
troop|부대, 무리|The troops came home.|부대가 돌아왔어요.
trait|특성|Patience is a good trait.|인내심은 좋은 특성이에요.
neighbour|이웃 (영국식 철자)|My neighbour has a dog.|제 이웃은 개를 키워요.
feather|깃털|The pillow is full of feathers.|베개가 깃털로 가득해요.
lipstick|립스틱|She's wearing red lipstick.|그녀는 빨간 립스틱을 발랐어요.
squirrel|다람쥐|A squirrel ran up the tree.|다람쥐가 나무 위로 뛰어 올라갔어요.
inconvenience|불편|Sorry for the inconvenience.|불편을 드려 죄송합니다.
suspend|중단하다, 매달다|Train service is suspended.|열차 운행이 중단됐어요.
drown|물에 빠지다|He nearly drowned in the lake.|그는 호수에서 익사할 뻔했어요.
honeymoon|신혼여행|We went to Bali for our honeymoon.|신혼여행으로 발리에 갔어요.
sidewalk|인도, 보도|Please walk on the sidewalk.|인도로 걸으세요.
sleepy|졸린|I'm so sleepy.|너무 졸려요.
defect|결함|The phone had a defect.|그 전화기에 결함이 있었어요.
courier|배송 기사|The courier left it outside.|배송 기사가 밖에 두고 갔어요.
skeptical|회의적인|I'm skeptical about it.|저는 그것에 회의적이에요.
cite|인용하다|Cite your sources.|출처를 밝히세요.
govern|통치하다|The same party governed for years.|같은 당이 여러 해 통치했어요.
confuse|혼란스럽게 하다|You're confusing me.|저를 헷갈리게 하시네요.
disappoint|실망시키다|I won't disappoint you.|실망시키지 않을게요.
dolphin|돌고래|We saw dolphins from the boat.|배에서 돌고래를 봤어요.
wander|돌아다니다|We wandered around the market.|우리는 시장을 돌아다녔어요.
depart|출발하다|The train departs at six.|기차는 6시에 출발해요.
gardening|정원 가꾸기|My mom loves gardening.|엄마는 정원 가꾸기를 좋아하세요.
intern|인턴|She's a summer intern.|그녀는 여름 인턴이에요.
rash|발진|I have a rash on my arm.|팔에 발진이 났어요.
circumstance|상황, 사정|It depends on the circumstances.|상황에 따라 달라요.
assign|배정하다|I was assigned to a new team.|새 팀에 배정됐어요.
remark|말, 발언|He made a rude remark.|그가 무례한 말을 했어요.
pronounce|발음하다|How do you pronounce this?|이건 어떻게 발음해요?
spur|자극하다|The news spurred him into action.|그 소식이 그를 움직이게 했어요.
forbid|금지하다|My parents forbid it.|부모님이 그걸 금지하세요.
advertise|광고하다|They advertise on TV.|그들은 텔레비전에 광고해요.
bulb|전구|I need to change the bulb.|전구를 갈아야 해요.
cardboard|판지|Put it in a cardboard box.|종이 상자에 넣으세요.
chew|씹다|Chew your food slowly.|음식을 천천히 씹으세요.
daytime|낮 시간|It's warm in the daytime.|낮에는 따뜻해요.
disagreement|의견 차이|We had a small disagreement.|의견이 조금 달랐어요.
downhill|내리막으로|It's all downhill from here.|여기서부터는 다 내리막이에요.
dreadful|끔찍한|The weather is dreadful.|날씨가 끔찍해요.
erase|지우다|Please erase the board.|칠판을 지워 주세요.
extinct|멸종한|Dinosaurs are extinct.|공룡은 멸종했어요.
freezer|냉동실|The ice is in the freezer.|얼음은 냉동실에 있어요.
nerd|괴짜, 공부벌레|I'm a bit of a computer nerd.|저는 컴퓨터만 아는 편이에요.
optimism|낙관|I like your optimism.|당신의 긍정적인 마음이 좋아요.
repay|갚다|I'll repay you next week.|다음 주에 갚을게요.
tilt|기울이다|Tilt your head back.|머리를 뒤로 젖히세요.
knit|뜨개질하다|My grandmother taught me to knit.|할머니가 뜨개질을 가르쳐 주셨어요.
refresh|상쾌하게 하다, 새로 고치다|Refresh the page.|페이지를 새로 고치세요.
lobster|바닷가재|I've never tried lobster.|바닷가재는 먹어 본 적이 없어요.
loneliness|외로움|Loneliness is hard.|외로움은 힘들어요.
maze|미로|The old town is like a maze.|구시가지는 미로 같아요.
posture|자세|I have bad posture.|저는 자세가 안 좋아요.
spaghetti|스파게티|I made spaghetti tonight.|오늘 밤 스파게티를 만들었어요.
bamboo|대나무|Pandas eat bamboo.|판다는 대나무를 먹어요.
fashionable|유행하는|She's always fashionable.|그녀는 항상 세련됐어요.
fetch|가져오다|The dog fetched the ball.|개가 공을 물어 왔어요.
seafood|해산물|I love seafood.|저는 해산물을 좋아해요.
furnished|가구가 딸린|Is the apartment furnished?|아파트에 가구가 있나요?
vacancy|빈방|Do you have any vacancies tonight?|오늘 밤 빈방 있나요?
courtyard|안뜰|We had tea in the courtyard.|안뜰에서 차를 마셨어요.
symptom|증상|What are your symptoms?|증상이 어떠세요?
assemble|조립하다, 모이다|It's easy to assemble.|조립하기 쉬워요.
applicant|지원자|We had fifty applicants.|지원자가 50명이었어요.
brew|끓이다, 양조하다|I'll brew some coffee.|커피를 내릴게요.
camel|낙타|We rode camels in the desert.|사막에서 낙타를 탔어요.
checkout|계산대, 퇴실|What time is checkout?|퇴실이 몇 시예요?
chunk|덩어리|Cut the meat into chunks.|고기를 덩어리로 자르세요.
cocoa|코코아|I want a cup of hot cocoa.|따뜻한 코코아 한 잔 마시고 싶어요.
kitten|새끼 고양이|The kitten is so cute.|새끼 고양이가 너무 귀여워요.
pedal|페달|My foot can't reach the pedal.|발이 페달에 안 닿아요.
salesman|판매원|The salesman was friendly.|판매원이 친절했어요.
stitch|바늘땀, 꿰매다|I needed five stitches.|다섯 바늘 꿰매야 했어요.
thirst|갈증|Water is best for thirst.|갈증에는 물이 가장 좋아요.
tuna|참치|I'd like a tuna sandwich.|참치 샌드위치 주세요.
vinegar|식초|Add a little vinegar.|식초를 조금 넣으세요.
wig|가발|Is he wearing a wig?|그 사람 가발 쓴 거예요?
handmade|손으로 만든|These are all handmade.|모두 손으로 만든 거예요.
cozy|아늑한|Your home is so cozy.|집이 정말 아늑하네요.
quarantine|격리하다, 격리|He's in quarantine.|그는 격리 중이에요.
criticize|비판하다|Don't criticize him so much.|그를 너무 비판하지 마세요.
accessory|장신구, 부속품|She wears simple accessories.|그녀는 단순한 장신구를 해요.
portray|묘사하다|The film portrays rural life.|그 영화는 시골 생활을 그려요.
align|맞추다, 정렬하다|Align the text to the left.|글을 왼쪽에 맞추세요.
yogurt|요구르트|I eat yogurt every morning.|매일 아침 요구르트를 먹어요.
plead|간청하다|She pleaded for help.|그녀는 도움을 간청했어요.
astronomy|천문학|He loves astronomy.|그는 천문학을 아주 좋아해요.
attic|다락방|The old photos are in the attic.|옛 사진은 다락방에 있어요.
comfy|편안한|This chair is so comfy.|이 의자는 정말 편해요.
edible|먹을 수 있는|Is this flower edible?|이 꽃 먹을 수 있나요?
funky|개성 있는, 색다른|I like your funky hat.|개성 있는 모자가 마음에 들어요.
gigantic|거대한|The whale was gigantic.|고래가 거대했어요.
groom|신랑|The groom looked nervous.|신랑이 긴장해 보였어요.
lizard|도마뱀|A lizard ran up the wall.|도마뱀이 벽을 타고 올라갔어요.
peacefully|평화롭게|The baby slept peacefully.|아기가 평화롭게 잤어요.
seldom|좀처럼 ~ 않다|I seldom watch TV.|저는 텔레비전을 거의 안 봐요.
squash|으깨다, 호박|I accidentally squashed the bread.|실수로 빵을 찌그러뜨렸어요.
unavailable|이용할 수 없는|This number is unavailable.|이 번호는 연결되지 않습니다.
unlucky|운 없는|I've been unlucky today.|오늘은 운이 없었어요.
inspect|검사하다|They inspected our bags.|그들이 우리 가방을 검사했어요.
blossom|꽃, 꽃이 피다|The blossoms are beautiful.|꽃이 아름다워요.
donkey|당나귀|The donkey won't move.|당나귀가 꼼짝도 안 해요.
faulty|결함 있는|The switch is faulty.|스위치에 결함이 있어요.
generosity|너그러움|Thank you for your generosity.|베풀어 주셔서 감사합니다.
gorilla|고릴라|The gorilla is very strong.|고릴라는 아주 힘이 세요.
barbecue|바비큐|We had a barbecue by the lake.|우리는 호숫가에서 바비큐를 했어요.
beforehand|미리|Let me know beforehand.|미리 알려 주세요.
disgust|혐오감|She looked at it in disgust.|그녀는 역겹다는 듯이 그것을 봤어요.
sibling|형제자매|Do you have any siblings?|형제자매가 있나요?
interrupt|방해하다, 말을 끊다|Sorry to interrupt.|말씀 중에 죄송해요.
soak|담그다|Soak the beans overnight.|콩을 밤새 불리세요.
waiter|종업원|The waiter was very kind.|종업원이 아주 친절했어요.
refrigerator|냉장고|Put it in the refrigerator.|냉장고에 넣으세요.
mosquito|모기|I got a mosquito bite.|모기에 물렸어요.
lantern|손전등, 랜턴|Bring a lantern in case it gets dark.|어두워질 경우를 대비해 랜턴을 가져와요.
motivate|동기를 부여하다|Good teachers motivate students.|좋은 교사는 학생에게 의욕을 줘요.
accusation|비난, 고발|That's a serious accusation.|그건 심각한 비난이에요.
flaw|결점|The plan has one flaw.|그 계획에는 결점이 하나 있어요.
curly|곱슬한|She has curly hair.|그녀는 곱슬머리예요.
allergy|알레르기|I have a food allergy.|음식 알레르기가 있어요.
indoors|실내에서|Let's stay indoors today.|오늘은 실내에 있어요.
rib|갈비|I'd like the grilled ribs.|갈비구이로 주세요.
outgoing|활발한|She's very outgoing.|그녀는 아주 활발해요.
similarity|비슷한 점|I see the similarity.|비슷한 점이 보여요.
rotate|회전하다|Rotate the photo to the right.|사진을 오른쪽으로 돌리세요.
shampoo|샴푸|I ran out of shampoo.|샴푸가 떨어졌어요.
drip|뚝뚝 떨어지다|The faucet keeps dripping.|수도꼭지에서 물이 계속 떨어져요.
nominate|후보로 추천하다|She was nominated for the award.|그녀는 그 상의 후보에 올랐어요.
invent|발명하다|Who invented the telephone?|전화는 누가 발명했나요?
traveler|여행자|She's an experienced traveler.|그녀는 경험 많은 여행자예요.
discourage|낙담시키다|Don't let it discourage you.|그 일로 낙담하지 마세요.
cashier|계산원|Ask the cashier.|계산원에게 물어보세요.
swollen|부은|My foot is swollen.|발이 부었어요.
offend|불쾌하게 하다|I didn't mean to offend you.|기분 상하게 할 생각은 없었어요.
follower|추종자, 팔로워|She has a million followers.|그녀는 팔로워가 백만 명이에요.
convict|유죄를 선고하다|He was convicted of theft.|그는 절도죄로 유죄를 받았어요.
implication|영향, 암시|Think about the implications.|미칠 영향을 생각해 보세요.
disturb|방해하다|Sorry to disturb you.|방해해서 죄송합니다.
induce|유도하다|This tea induces sleep.|이 차는 잠이 오게 해요.
scanner|스캐너|The scanner isn't working.|스캐너가 안 돼요.
commute|통근하다, 통근|My commute is an hour long.|제 통근 시간은 한 시간이에요.
calculator|계산기|Can I use a calculator?|계산기를 써도 되나요?
heater|난방기|Turn on the heater, please.|난방기를 켜 주세요.
waterproof|방수의|Is this jacket waterproof?|이 재킷 방수되나요?
spoiler|스포일러|No spoilers, please!|스포일러는 하지 마세요!
suitcase|여행 가방|My suitcase is heavy.|제 여행 가방은 무거워요.
blur|흐려짐|The photo is just a blur.|사진이 온통 흐릿해요.
kite|연|I want a kite.|연을 갖고 싶어요.
expire|만료되다|My passport expires in June.|제 여권은 6월에 만료돼요.
pea|완두콩|My son doesn't like peas.|아들은 완두콩을 안 좋아해요.
vase|꽃병|Put the flowers in the vase.|꽃을 꽃병에 꽂으세요.
fireplace|벽난로|The fireplace is so warm.|벽난로가 정말 따뜻해요.
downside|단점|What's the downside?|단점이 뭐예요?
yummy|맛있는|Yummy! Can I have more?|맛있어요! 더 먹어도 돼요?
devote|바치다|She devotes her time to her family.|그녀는 가족에게 시간을 바쳐요.
overlook|간과하다, 내려다보다|Our room overlooks the sea.|우리 방은 바다가 내려다보여요.
vomit|토하다|I feel like I'm going to vomit.|토할 것 같아요.
sneakers|운동화|I need new sneakers.|새 운동화가 필요해요.
subscriber|구독자|The channel has many subscribers.|그 채널은 구독자가 많아요.
inherit|물려받다|She inherited the house.|그녀는 그 집을 물려받았어요.
beginner|초보자|I'm still a beginner.|저는 아직 초보예요.
derive|유래하다|The word derives from Latin.|그 단어는 라틴어에서 유래했어요.
prohibit|금지하다|Smoking is prohibited here.|여기서는 흡연이 금지됩니다.
stripe|줄무늬|I like the blue stripes.|파란 줄무늬가 마음에 들어요.
descend|내려가다|The plane is descending.|비행기가 하강하고 있어요.
equip|갖추다|The kitchen is fully equipped.|부엌에 모든 것이 갖춰져 있어요.
allegation|혐의, 주장|He denied the allegations.|그는 혐의를 부인했어요.
doorstep|문 앞|The box is on your doorstep.|상자는 문 앞에 있어요.
microscope|현미경|Look through the microscope.|현미경으로 보세요.
dine|식사하다|We dined by the sea.|우리는 바닷가에서 식사했어요.
ancestor|조상|My ancestors were farmers.|제 조상은 농부였어요.
dissolve|녹다|Sugar dissolves in water.|설탕은 물에 녹아요.
unforgettable|잊을 수 없는|The trip was unforgettable.|잊을 수 없는 여행이었어요.
wrestle|씨름하다|The brothers wrestled on the floor.|형제가 바닥에서 씨름했어요.
kidnap|납치하다|The child was kidnapped.|그 아이는 납치됐어요.
rinse|헹구다|Rinse the cup, please.|컵을 헹궈 주세요.
revise|수정하다|I revised my essay.|에세이를 수정했어요.
teamwork|협동|Success depends on teamwork.|성공은 팀워크에 달려 있어요.
postpone|연기하다|The game was postponed.|경기가 연기됐어요.
foreigner|외국인|Many foreigners live here.|외국인이 여기 많이 살아요.
voucher|이용권|I have a meal voucher.|식사권이 있어요.
compose|작곡하다, 구성하다|He composed this song.|그가 이 노래를 작곡했어요.
annoy|짜증 나게 하다|That sound annoys me.|저 소리는 짜증 나요.
iced|얼음을 넣은|An iced coffee, please.|아이스커피 주세요.
tram|전차|Take the tram to the beach.|해변까지 전차를 타세요.
liter|리터|I drink two liters of water a day.|하루에 물을 2리터 마셔요.
flashlight|손전등|Bring a flashlight.|손전등을 가져오세요.
bangs|앞머리|Do you want to keep your bangs?|앞머리는 그대로 둘까요?
bathtub|욕조|Does the room have a bathtub?|방에 욕조가 있나요?
timetable|시간표|Check the train timetable.|기차 시간표를 확인하세요.
karaoke|노래방|Let's go to karaoke.|노래방 가요.
dizzy|어지러운|I feel dizzy when I stand up.|일어설 때 어지러워요.
stumble|비틀거리다|I stumbled on the stairs.|계단에서 발을 헛디뎠어요.
standby|대기|I'm on standby for the next flight.|다음 비행기 대기 중이에요.
diagnose|진단하다|She was diagnosed with the flu.|그녀는 독감 진단을 받았어요.
embarrass|당황하게 하다|You're embarrassing me.|저를 창피하게 하고 있어요.
carve|새기다, 조각하다|He carved his name on the tree.|그는 나무에 이름을 새겼어요.
spacious|넓은|The room is spacious.|방이 넓어요.
classify|분류하다|How do you classify these?|이것들은 어떻게 분류하나요?
scatter|흩뿌리다|Toys were scattered everywhere.|장난감이 사방에 흩어져 있었어요.
prescribe|처방하다|The doctor prescribed some pills.|의사가 알약을 처방했어요.
authorize|승인하다|Who authorized this payment?|누가 이 결제를 승인했나요?
elevate|높이다|Elevate your leg on a pillow.|다리를 베개 위에 올리세요.
leftovers|남은 음식|We had leftovers for lunch.|점심에 남은 음식을 먹었어요.
uphill|오르막으로|Walk uphill until you see the church.|교회가 보일 때까지 오르막으로 걸으세요.
toothbrush|칫솔|Where is my toothbrush?|제 칫솔 어디 있어요?
stun|깜짝 놀라게 하다|I was stunned by the news.|그 소식에 깜짝 놀랐어요.
designate|지정하다|Smoke only in designated areas.|지정된 곳에서만 담배를 피우세요.
eyebrow|눈썹|He raised his eyebrows.|그는 눈썹을 치켜올렸어요.
toothpaste|치약|We're out of toothpaste.|치약이 떨어졌어요.
tiring|피곤하게 하는|Today was tiring.|오늘은 피곤했어요.
reuse|다시 쓰다|I reuse shopping bags.|저는 장바구니를 다시 써요.
infect|감염시키다|The cut became infected.|상처가 감염됐어요.
handshake|악수|He has a firm handshake.|그는 악수를 힘 있게 해요.
apron|앞치마|Put on an apron.|앞치마를 두르세요.
decorate|꾸미다|We decorated the room.|방을 꾸몄어요.
muffin|머핀|Can I get a blueberry muffin?|블루베리 머핀 하나 주시겠어요?
goggles|물안경, 보안경|I need my swimming goggles.|물안경이 필요해요.
shortcut|지름길|I know a shortcut.|지름길을 알아요.
recycle|재활용하다|Do you recycle plastic?|플라스틱을 재활용하세요?
itchy|가려운|My eyes are itchy.|눈이 가려워요.
roundabout|회전 교차로|Go straight at the roundabout.|회전 교차로에서 직진하세요.
voicemail|음성 메시지|I left you a voicemail.|음성 메시지를 남겼어요.
giraffe|기린|A giraffe has a long neck.|기린은 목이 길어요.
complication|합병증, 문제|There were no complications.|합병증은 없었어요.
instruct|지시하다, 가르치다|He instructed us to wait.|그는 우리에게 기다리라고 지시했어요.
allocate|할당하다|We allocated more time to practice.|연습에 시간을 더 배정했어요.
latte|라떼|Here's your hot latte.|따뜻한 라떼 나왔습니다.
zipper|지퍼|The zipper is broken.|지퍼가 고장 났어요.
reassure|안심시키다|He tried to reassure me.|그는 저를 안심시키려고 했어요.
coworker|동료|My coworkers are friendly.|동료들이 친절해요.
hardworking|성실한|People say I'm hardworking.|사람들이 저보고 성실하다고 해요.
specialize|전문으로 하다|We specialize in seafood.|저희는 해산물 전문이에요.
refine|다듬다|Let's refine the plan.|계획을 다듬어 봅시다.
invoice|송장, 청구서|The invoice will be emailed today.|송장은 오늘 이메일로 보내질 것입니다.
outweigh|~보다 더 크다|The advantages outweigh the disadvantages.|장점이 단점보다 큽니다.
refill|다시 채움, 리필|Can I get a refill?|리필 되나요?
bandage|붕대, 반창고|Do I need a bandage?|붕대를 감아야 하나요?
subtitle|자막|Can we turn on the subtitles?|자막을 켤 수 있을까요?
mislead|오해하게 하다|The ad is misleading.|그 광고는 오해를 불러일으켜요.
tempt|유혹하다|The cake is tempting.|케이크가 먹고 싶게 생겼어요.
shatter|산산조각 나다|The glass shattered on the floor.|유리가 바닥에서 산산조각 났어요.
crunchy|바삭한|I like crunchy apples.|저는 아삭한 사과를 좋아해요.
drawback|단점|The price is the only drawback.|가격이 유일한 단점이에요.
detour|우회로|We had to take a detour.|돌아가야 했어요.
sneeze|재채기하다|I can't stop sneezing.|재채기가 멈추지 않아요.
carton|상자|I bought a carton of milk.|우유 한 팩을 샀어요.
meetup|모임|I went to an English meetup.|영어 모임에 갔어요.
napkin|냅킨|Does it come with a napkin?|냅킨도 같이 주나요?
firewood|장작|We need more firewood.|장작이 더 필요해요.
starry|별이 가득한|We slept under a starry sky.|별이 가득한 하늘 아래서 잤어요.
screwdriver|드라이버|Hand me the screwdriver.|드라이버 좀 건네줘요.
discontinue|단종하다, 중단하다|This model was discontinued.|이 모델은 단종됐어요.
refrigerated|냉장된|Keep it refrigerated.|냉장 보관하세요.
campfire|모닥불|We sat around the campfire.|모닥불 주위에 둘러앉았어요.
campsite|야영지|We found a nice campsite.|좋은 야영지를 찾았어요.
faucet|수도꼭지|Turn off the faucet.|수도꼭지를 잠그세요.
doorbell|초인종|I didn't hear the doorbell.|초인종 소리를 못 들었어요.
secondhand|중고의|I like secondhand books.|저는 헌책을 좋아해요.
crayon|크레용|Yay! I have a red crayon.|야호! 저 빨간 크레용 있어요.
escalator|에스컬레이터|The escalator is broken.|에스컬레이터가 고장 났어요.
refreshments|다과|Refreshments are on the table.|다과는 탁자 위에 있어요.
handout|나눠 주는 자료|Please take a handout.|자료를 한 장씩 가져가세요.
bottleneck|병목|There's a bottleneck on this road.|이 길에는 병목 구간이 있어요.
extinguisher|소화기|Where's the fire extinguisher?|소화기가 어디 있어요?
reschedule|일정을 다시 잡다|Can we reschedule?|일정을 다시 잡을 수 있을까요?
appetizer|전채|Let's share an appetizer.|전채를 나눠 먹어요.
notepad|메모장|Write it on the notepad.|메모장에 적으세요.
painkiller|진통제|I took a painkiller.|진통제를 먹었어요.
raincoat|비옷|Should we bring raincoats?|비옷을 챙겨야 할까?
crosswalk|횡단보도|Cross at the crosswalk.|횡단보도에서 건너세요.
stapler|스테이플러|Can I borrow your stapler?|스테이플러 좀 빌려주시겠어요?
resend|다시 보내다|Could you resend the email?|이메일을 다시 보내 주시겠어요?
rebook|다시 예약하다|Can I rebook my flight?|항공편을 다시 예약할 수 있나요?
`.trim().split("\n").map((l,i)=>{const[w,ko,en,ek]=l.split("|");return {i,w,ko,en,ek}});
