// 구동사와 생활 표현 300: 짧은 단어 두세 개가 뭉쳐 새 뜻이 되는 말. 상황별로 열 개가 한 칸이다
// "# 제목"이 한 칸의 시작이고, 그 아래 열 줄은 표현|뜻|예문|예문 뜻. 1~10칸 초급, 11~20칸 중급, 21~30칸 고급
// 학습 기록이 순서에 묶여 있으니 줄을 지우거나 순서를 바꾸지 않는다. 새 칸은 맨 끝에 붙이고 index.html의 COURSE에서 끝 번호를 늘린다
const PHRASE=`
# 아침과 저녁
wake up|잠에서 깨다|I wake up at six.|저는 여섯 시에 깨요.
get up|일어나다|I get up early every day.|저는 매일 일찍 일어나요.
get dressed|옷을 입다|Get dressed and eat breakfast.|옷 입고 아침 먹어요.
go out|외출하다|I don't go out on Mondays.|저는 월요일에는 외출하지 않아요.
come back|돌아오다|I'll come back at seven.|일곱 시에 돌아올게요.
get home|집에 도착하다|I got home late last night.|어젯밤에 집에 늦게 도착했어요.
eat out|외식하다|Let's eat out tonight.|오늘 저녁은 외식해요.
stay up|안 자고 깨어 있다|I stayed up until two.|두 시까지 안 자고 있었어요.
go to bed|잠자리에 들다|What time do you go to bed?|몇 시에 잠자리에 드세요?
sleep in|늦잠을 자다 (일부러)|I sleep in on Sundays.|저는 일요일에는 늦게까지 자요.
# 켜고 끄고 입고 벗고
turn on|켜다|Can you turn on the light?|불 좀 켜 줄래요?
turn off|끄다|Please turn off your phone.|휴대전화를 꺼 주세요.
turn up|소리를 키우다|Could you turn up the volume?|소리 좀 키워 주시겠어요?
turn down|소리를 줄이다|Please turn down the music.|음악 소리 좀 줄여 주세요.
put on|입다, 쓰다|Put on your coat. It's cold.|외투 입어요. 추워요.
take off|벗다|Please take off your shoes.|신발을 벗어 주세요.
try on|입어 보다|Can I try on this shirt?|이 셔츠 입어 봐도 될까요?
plug in|플러그를 꽂다|Did you plug in the charger?|충전기 꽂았어요?
throw away|버리다|Don't throw away the receipt.|영수증을 버리지 마세요.
clean up|치우다|Let's clean up the kitchen.|부엌을 치웁시다.
# 오고 가고 타고 내리고
get on|타다 (버스, 기차)|We got on the wrong bus.|우리는 버스를 잘못 탔어요.
get off|내리다 (버스, 기차)|Where should I get off?|어디에서 내려야 해요?
get in|타다 (승용차, 택시)|Get in the car, please.|차에 타세요.
get out of|나오다, 내리다 (승용차)|He got out of the taxi.|그는 택시에서 내렸어요.
pick up|차로 데리러 가다, 찾아오다|I'll pick you up at five.|다섯 시에 데리러 갈게요.
drop off|내려 주다|Can you drop me off here?|여기에서 내려 주시겠어요?
turn around|뒤로 돌다|Turn around and go straight.|뒤로 돌아서 쭉 가세요.
go past|지나가다|Go past the bank.|은행을 지나가세요.
on foot|걸어서|It's ten minutes on foot.|걸어서 10분이에요.
on the way|가는 길에|I'm on the way home.|집에 가는 길이에요.
# 부탁하고 돕기
give me a hand|나를 도와주다|Can you give me a hand?|저 좀 도와줄래요?
hold on|잠깐 기다리다|Hold on a second, please.|잠깐만 기다려 주세요.
hurry up|서두르다|Hurry up. We're late.|서둘러요. 늦었어요.
slow down|속도를 늦추다|Could you slow down a little?|조금만 천천히 해 주시겠어요?
speak up|더 크게 말하다|Could you speak up, please?|더 크게 말씀해 주시겠어요?
come in|들어오다|Please come in and sit down.|들어와서 앉으세요.
sit down|앉다|You can sit down here.|여기 앉으시면 돼요.
stand up|일어서다|Please stand up for a moment.|잠깐 일어서 주세요.
write down|받아 적다|Can you write down the address?|주소를 적어 주시겠어요?
fill out|서류를 작성하다|I filled out the form online.|온라인으로 양식을 작성했어요.
# 찾고 보고 돌보기
look at|보다|Look at this picture.|이 사진 좀 보세요.
look for|찾다|I'm looking for my keys.|열쇠를 찾고 있어요.
look after|돌보다|She looks after her grandson.|그분은 손자를 돌봐요.
look up|찾아보다 (사전, 인터넷)|I looked up the word.|그 단어를 찾아봤어요.
look around|둘러보다|I'm just looking around, thanks.|그냥 둘러보는 중이에요. 감사합니다.
look out|조심하다|Look out! A car is coming.|조심해요! 차가 와요.
find out|알아내다|I'll find out the price.|가격을 알아볼게요.
wait for|기다리다|I'm waiting for my friend.|친구를 기다리고 있어요.
listen to|듣다|I listen to music at work.|저는 일할 때 음악을 들어요.
think about|생각해 보다|Let me think about it.|한번 생각해 볼게요.
# 사람들과 지내기
hang out|어울려 놀다|I hung out with my friends.|친구들이랑 어울려 놀았어요.
get together|모이다|Let's get together this weekend.|이번 주말에 모여요.
get along|사이좋게 지내다|I get along with my coworkers.|저는 동료들과 잘 지내요.
get married|결혼하다|They got married last year.|그들은 작년에 결혼했어요.
grow up|자라다|I grew up in Busan.|저는 부산에서 자랐어요.
move in|이사해 들어오다|When did you move in?|언제 이사 오셨어요?
come over|집에 놀러 오다|Do you want to come over?|우리 집에 놀러 올래요?
stop by|잠깐 들르다|I'll stop by after work.|퇴근하고 잠깐 들를게요.
say hi to|~에게 안부를 전하다|Say hi to your mother.|어머니께 안부 전해 주세요.
have fun|재미있게 놀다|We had fun at the beach.|바닷가에서 재미있게 놀았어요.
# 대화를 이어 주는 말
by the way|그런데 말이에요|By the way, are you hungry?|그런데, 배고파요?
of course|물론이에요|Of course you can come.|물론 오셔도 돼요.
me too|저도요|I'm tired. Me too.|피곤해요. 저도요.
no problem|괜찮아요, 문제없어요|No problem. I can wait.|괜찮아요. 기다릴 수 있어요.
never mind|신경 쓰지 마세요|Never mind. I found it.|신경 쓰지 마세요. 찾았어요.
that's right|맞아요|That's right. It's on Friday.|맞아요. 금요일이에요.
it depends|상황에 따라 달라요|It depends on the price.|가격에 따라 달라요.
I guess so|그런 것 같아요|Is he busy? I guess so.|그 사람 바빠요? 그런 것 같아요.
no way|말도 안 돼요, 절대 안 돼요|No way! Is that true?|말도 안 돼요! 그게 정말이에요?
what about|~은 어때요?|What about Saturday morning?|토요일 아침은 어때요?
# 시간을 말하는 표현
right now|바로 지금|I'm busy right now.|지금은 바빠요.
right away|당장, 바로|I'll call you right away.|바로 전화할게요.
so far|지금까지|So far, everything is fine.|지금까지는 다 괜찮아요.
at first|처음에는|At first, it was hard.|처음에는 어려웠어요.
at last|마침내|At last, the bus came.|마침내 버스가 왔어요.
from now on|이제부터|From now on, I'll walk.|이제부터는 걸을게요.
once in a while|가끔|I cook once in a while.|저는 가끔 요리해요.
all day long|하루 종일|It rained all day long.|하루 종일 비가 왔어요.
on time|제시간에|The train arrived on time.|기차가 제시간에 도착했어요.
in advance|미리|You should book in advance.|미리 예약하셔야 해요.
# 몸과 건강
catch a cold|감기에 걸리다|I caught a cold last week.|지난주에 감기에 걸렸어요.
lie down|눕다|You should lie down and rest.|누워서 쉬는 게 좋겠어요.
throw up|토하다|The baby threw up this morning.|아기가 오늘 아침에 토했어요.
work out|운동하다|I work out three times a week.|저는 일주일에 세 번 운동해요.
warm up|몸을 풀다, 데우다|Warm up before you run.|뛰기 전에 몸을 푸세요.
cut down on|~을 줄이다|I'm cutting down on coffee.|커피를 줄이고 있어요.
get better|나아지다|I hope you get better soon.|빨리 나으시길 바라요.
pass out|기절하다|He almost passed out.|그는 거의 기절할 뻔했어요.
take a break|잠깐 쉬다|Can we take a short break?|잠깐 쉬어도 될까요?
take medicine|약을 먹다|Did you take medicine today?|오늘 약 드셨어요?
# 사고 먹고 쓰기
pay for|~의 값을 내다|I'll pay for lunch.|점심값은 제가 낼게요.
pay back|돈을 갚다|I'll pay you back tomorrow.|내일 갚을게요.
ask for|달라고 하다|Let's ask for the bill.|계산서를 달라고 합시다.
take out|꺼내다, 포장해 가다|She took out her wallet.|그녀는 지갑을 꺼냈어요.
on sale|할인 중인|These shoes are on sale.|이 신발은 할인 중이에요.
sold out|다 팔린, 매진된|The tickets are sold out.|표가 매진됐어요.
run out of|~이 다 떨어지다|We ran out of milk.|우유가 다 떨어졌어요.
send back|돌려보내다|I want to send back this coat.|이 외투를 돌려보내고 싶어요.
save up|돈을 모으다|I'm saving up for a trip.|여행 가려고 돈을 모으고 있어요.
a couple of|두어 개의|I need a couple of eggs.|달걀이 두어 개 필요해요.
# 계획과 약속
set up|준비하다, 마련하다|Let's set up a meeting.|회의를 잡읍시다.
put off|미루다|Don't put off your homework.|숙제를 미루지 마세요.
call off|취소하다|They called off the game.|경기가 취소됐어요.
show up|나타나다|He didn't show up yesterday.|그는 어제 나타나지 않았어요.
make it|시간에 맞춰 가다, 참석하다|Sorry, I can't make it today.|죄송하지만 오늘은 못 가요.
look forward to|~을 기대하다|I'm looking forward to the trip.|여행이 기대돼요.
plan on|~할 계획이다|I plan on staying two nights.|이틀 밤 묵을 계획이에요.
be about to|막 ~하려고 하다|I was about to call you.|막 전화하려던 참이었어요.
be supposed to|~하기로 되어 있다|We're supposed to meet at six.|우리는 여섯 시에 만나기로 했어요.
sign up for|~을 신청하다|I signed up for a yoga class.|요가 수업을 신청했어요.
# 전화와 연락
call back|다시 전화하다|Can I call you back later?|나중에 다시 전화해도 될까요?
hang up|전화를 끊다|Please don't hang up.|전화 끊지 마세요.
get through|전화가 연결되다|I can't get through to the hotel.|호텔에 전화가 연결되지 않아요.
put through|전화를 바꿔 주다|I'll put you through to sales.|영업부로 연결해 드리겠습니다.
get back to|~에게 나중에 답하다|I'll get back to you soon.|곧 답을 드릴게요.
hear from|~에게 소식을 듣다|Have you heard from Jane?|제인에게서 소식 들었어요?
keep in touch|계속 연락하다|Let's keep in touch.|계속 연락하고 지내요.
break up|목소리가 끊기다, 헤어지다|Your voice is breaking up.|목소리가 끊겨서 들려요.
leave a message|메시지를 남기다|Would you like to leave a message?|메시지를 남기시겠어요?
reach out to|~에게 연락하다|Feel free to reach out to me.|편하게 저에게 연락하세요.
# 여행과 이동
set off|출발하다|We set off before sunrise.|우리는 해 뜨기 전에 출발했어요.
check in|체크인하다|I'd like to check in, please.|체크인하고 싶습니다.
check out|체크아웃하다, 살펴보다|We have to check out by eleven.|열한 시까지 체크아웃해야 해요.
see off|배웅하다|My family saw me off.|가족이 저를 배웅해 줬어요.
get away|벗어나 쉬러 가다|I need to get away for a few days.|며칠 어디 가서 쉬어야겠어요.
get around|돌아다니다|It's easy to get around by subway.|지하철로 돌아다니기 쉬워요.
take the wrong turn|길을 잘못 들다|We took the wrong turn.|우리는 길을 잘못 들었어요.
get lost|길을 잃다|I got lost near the station.|역 근처에서 길을 잃었어요.
pull over|차를 길가에 세우다|Can you pull over here?|여기에 차를 세워 주시겠어요?
fill up|가득 채우다|Let's fill up the tank.|기름을 가득 넣읍시다.
# 물건이 말을 안 들을 때
break down|고장 나다|My car broke down again.|제 차가 또 고장 났어요.
go off|알람이 울리다|My alarm didn't go off.|알람이 울리지 않았어요.
wear out|닳아 떨어지다|My shoes wore out quickly.|신발이 금방 닳았어요.
run out|다 떨어지다|My battery is running out.|배터리가 다 떨어져 가요.
fall apart|부서지다, 망가지다|This chair is falling apart.|이 의자는 망가지고 있어요.
back up|백업하다|Did you back up your photos?|사진을 백업했어요?
log in|로그인하다|I can't log in to my account.|제 계정에 로그인이 안 돼요.
start over|처음부터 다시 하다|Let's start over from the beginning.|처음부터 다시 합시다.
fix up|고쳐 새롭게 하다|They fixed up an old house.|그들은 낡은 집을 고쳤어요.
out of order|고장 난 (기계)|The elevator is out of order.|엘리베이터가 고장 났어요.
# 문제를 다루기
figure out|알아내다, 해결하다|I can't figure out this machine.|이 기계는 어떻게 쓰는지 모르겠어요.
deal with|처리하다, 다루다|I'll deal with it tomorrow.|그건 내일 처리할게요.
take care of|돌보다, 처리하다|I'll take care of the bill.|계산은 제가 처리할게요.
give up|포기하다|Don't give up so easily.|그렇게 쉽게 포기하지 마세요.
keep on|계속하다|Keep on trying. You can do it.|계속 해 보세요. 할 수 있어요.
mix up|혼동하다, 뒤섞다|I mixed up the two dates.|날짜 두 개를 혼동했어요.
leave out|빠뜨리다|You left out one word.|단어 하나를 빠뜨리셨어요.
cross out|줄을 그어 지우다|Cross out the wrong answer.|틀린 답에 줄을 그으세요.
go wrong|잘못되다|Something went wrong with the order.|주문에 뭔가 문제가 생겼어요.
make sure|확실히 하다|Make sure the door is locked.|문이 잠겼는지 꼭 확인하세요.
# 배우고 익히기
catch up|따라잡다|I need to catch up on my work.|밀린 일을 따라잡아야 해요.
keep up with|~에 뒤처지지 않다|It's hard to keep up with the class.|수업을 따라가기 힘들어요.
pick up on|알아차리다|She picked up on my mistake.|그녀는 제 실수를 알아차렸어요.
go over|검토하다, 훑어보다|Let's go over the answers.|답을 같이 검토해 봅시다.
hand in|제출하다|I handed in my report today.|오늘 보고서를 제출했어요.
hand out|나누어 주다|The teacher handed out the books.|선생님이 책을 나눠 주셨어요.
drop out|중퇴하다, 그만두다|He dropped out of college.|그는 대학을 중퇴했어요.
get used to|~에 익숙해지다|I got used to the cold.|추위에 익숙해졌어요.
get the hang of|요령을 익히다|You'll get the hang of it.|곧 요령이 생길 거예요.
learn by heart|외우다|I learned the song by heart.|그 노래를 외웠어요.
# 마음과 반응
cheer up|기운을 내다|Cheer up! It's only a test.|기운 내요! 그냥 시험일 뿐이에요.
calm down|진정하다|Calm down and take a breath.|진정하고 숨을 쉬어 보세요.
freak out|기겁하다|I freaked out when I saw a spider.|거미를 보고 기겁했어요.
let down|실망시키다|I don't want to let you down.|당신을 실망시키고 싶지 않아요.
get over|극복하다, 이겨 내다|It took weeks to get over it.|이겨 내는 데 몇 주 걸렸어요.
be fed up with|~에 질리다|I'm fed up with this traffic.|이 교통 체증에 질렸어요.
feel like|~하고 싶은 기분이다|I feel like eating pizza.|피자가 먹고 싶어요.
care about|마음을 쓰다, 아끼다|He cares about his family.|그는 가족을 아껴요.
make fun of|놀리다|Don't make fun of him.|그를 놀리지 마세요.
be proud of|~을 자랑스러워하다|She's proud of her son.|그녀는 아들을 자랑스러워해요.
# 생각과 결정
make up my mind|마음을 정하다|I can't make up my mind.|마음을 정하지 못하겠어요.
change my mind|생각을 바꾸다|I changed my mind about the trip.|여행에 대한 생각이 바뀌었어요.
come up with|생각해 내다|She came up with a great idea.|그녀가 아주 좋은 생각을 해냈어요.
think over|곰곰이 생각하다|Please think it over tonight.|오늘 밤에 곰곰이 생각해 보세요.
agree with|~에게 동의하다|I agree with most of that.|그 말에 대부분 동의해요.
make sense|말이 되다, 이해되다|That doesn't make sense to me.|저는 그게 이해가 안 돼요.
rather than|~보다는, ~ 대신|Let's walk rather than drive.|운전하기보다는 걸읍시다.
would rather|차라리 ~하고 싶다|I'd rather stay home today.|오늘은 차라리 집에 있고 싶어요.
in my opinion|제 생각에는|In my opinion, it's too expensive.|제 생각에는 너무 비싸요.
on second thought|다시 생각해 보니|On second thought, I'll have tea.|다시 생각해 보니 차를 마실게요.
# 집안일과 생활
do the dishes|설거지하다|I'll do the dishes tonight.|오늘 밤에는 제가 설거지할게요.
do the laundry|빨래하다|I do the laundry on weekends.|저는 주말에 빨래해요.
take out the trash|쓰레기를 내다 버리다|Can you take out the trash?|쓰레기 좀 내다 버려 줄래요?
put away|제자리에 치우다|Put away your toys, please.|장난감을 제자리에 치워 주세요.
fold up|접다|Can you fold up the blanket?|담요 좀 접어 줄래요?
run errands|볼일을 보러 다니다|I ran errands all morning.|오전 내내 볼일을 보러 다녔어요.
get rid of|없애다, 처분하다|I got rid of my old sofa.|낡은 소파를 처분했어요.
wipe off|닦아 내다|Wipe off the table, please.|식탁을 닦아 주세요.
use up|다 써 버리다|We used up all the soap.|비누를 다 써 버렸어요.
heat up|데우다|I'll heat up the soup.|제가 수프를 데울게요.
# 이야기를 자연스럽게
as far as I know|제가 알기로는|As far as I know, it's free.|제가 알기로는 무료예요.
to be honest|솔직히 말하면|To be honest, I didn't like it.|솔직히 말하면 마음에 안 들었어요.
believe it or not|믿기 어렵겠지만|Believe it or not, I'm fifty.|믿기 어렵겠지만 저는 쉰 살이에요.
in other words|다시 말해서|In other words, we need more time.|다시 말해서 시간이 더 필요해요.
on the other hand|반면에|On the other hand, it's cheap.|반면에 값이 싸요.
for example|예를 들어|Try something new, for example, yoga.|새로운 걸 해 보세요. 예를 들면 요가요.
first of all|무엇보다 먼저|First of all, thank you for coming.|먼저 와 주셔서 감사합니다.
after all|결국, 어쨌든|We decided to go after all.|우리는 결국 가기로 했어요.
as a matter of fact|사실은|As a matter of fact, I live nearby.|사실은 제가 근처에 살아요.
speaking of|~ 이야기가 나와서 말인데|Speaking of food, let's have lunch.|음식 이야기가 나와서 말인데, 점심 먹어요.
# 회의와 업무
bring up|이야기를 꺼내다|I'd like to bring up one issue.|한 가지 문제를 이야기하고 싶습니다.
point out|지적하다, 짚어 주다|Thank you for pointing that out.|짚어 주셔서 감사합니다.
follow up on|후속 조치를 하다|I'll follow up on this tomorrow.|이 건은 내일 이어서 챙기겠습니다.
carry out|수행하다, 실행하다|We carried out a customer survey.|우리는 고객 설문 조사를 했습니다.
wrap up|마무리하다|Let's wrap up the meeting.|회의를 마무리합시다.
run by|의견을 물어보려고 보여 주다|Let me run this by my manager.|이걸 상사에게 한번 확인해 보겠습니다.
take over|넘겨받다, 인계받다|She will take over the project.|그녀가 프로젝트를 넘겨받을 겁니다.
fill in for|~을 대신해 일하다|Can you fill in for me on Friday?|금요일에 제 일을 대신해 주실 수 있나요?
look into|조사하다, 살펴보다|We're looking into the problem.|저희가 그 문제를 살펴보고 있습니다.
touch base|잠깐 연락해 상황을 나누다|Let's touch base next week.|다음 주에 잠깐 상황을 나눕시다.
# 일정과 성과
be behind schedule|일정보다 늦다|We are behind schedule.|우리는 일정보다 늦었습니다.
be ahead of schedule|일정보다 빠르다|The team is ahead of schedule.|그 팀은 일정보다 빠릅니다.
meet the deadline|마감을 지키다|We have to meet the deadline.|우리는 마감을 지켜야 합니다.
push back|일정을 뒤로 미루다|They pushed back the launch date.|출시일을 뒤로 미뤘습니다.
move up|일정을 앞당기다|Can we move up the meeting?|회의를 앞당길 수 있을까요?
be in charge of|~을 맡고 있다|She's in charge of marketing.|그녀는 마케팅을 맡고 있습니다.
pay off|노력이 결실을 보다|Your hard work paid off.|열심히 하신 보람이 있네요.
get ahead|앞서가다, 성공하다|She works hard to get ahead.|그녀는 앞서가려고 열심히 일해요.
fall behind|뒤처지다|I don't want to fall behind.|저는 뒤처지고 싶지 않아요.
live up to|~에 부응하다|The product lived up to our expectations.|그 제품은 우리 기대에 부응했습니다.
# 협상과 의견 차이
go along with|~에 따르다, 동의하다|I can't go along with this plan.|저는 이 계획에 따를 수 없습니다.
back down|물러서다|Neither side wants to back down.|양쪽 다 물러서려 하지 않습니다.
give in|마지못해 받아들이다|He finally gave in to our request.|그가 결국 우리 요청을 받아들였어요.
meet halfway|서로 양보하다, 절충하다|Can we meet halfway on the price?|가격을 서로 조금씩 양보할 수 있을까요?
rule out|배제하다, 제외하다|We can't rule out that possibility.|그 가능성을 배제할 수 없습니다.
stick to|~을 고수하다, 지키다|Let's stick to the original plan.|원래 계획대로 갑시다.
settle on|~으로 결정하다|We settled on the blue design.|우리는 파란색 디자인으로 정했습니다.
turn down an offer|제안을 거절하다|He turned down the job offer.|그는 그 일자리 제안을 거절했습니다.
see eye to eye|의견이 같다|We don't always see eye to eye.|우리는 늘 의견이 같지는 않아요.
play it by ear|상황을 봐 가며 하다|Let's play it by ear tomorrow.|내일은 상황을 봐 가며 합시다.
# 원인과 결과
lead to|~으로 이어지다|Stress can lead to health problems.|스트레스는 건강 문제로 이어질 수 있습니다.
result in|~을 낳다, 초래하다|The mistake resulted in a delay.|그 실수로 일정이 늦어졌습니다.
due to|~ 때문에|The flight was canceled due to snow.|눈 때문에 항공편이 취소됐습니다.
thanks to|~ 덕분에|Thanks to you, we finished early.|덕분에 일찍 끝났습니다.
account for|~을 차지하다, 설명하다|Exports account for half of our sales.|수출이 우리 매출의 절반을 차지합니다.
turn out|~으로 드러나다|The rumor turned out to be false.|그 소문은 거짓으로 드러났습니다.
end up|결국 ~하게 되다|We ended up taking a taxi.|우리는 결국 택시를 탔어요.
bring about|가져오다, 일으키다|The new law brought about big changes.|새 법은 큰 변화를 가져왔습니다.
stem from|~에서 비롯되다|The problem stems from poor planning.|그 문제는 부실한 계획에서 비롯됩니다.
in the long run|길게 보면, 결국에는|It saves money in the long run.|길게 보면 돈이 절약됩니다.
# 변화와 추세
go up|오르다|Prices went up again this month.|이번 달에 물가가 또 올랐습니다.
go down|내리다|Sales went down last quarter.|지난 분기에 매출이 내렸습니다.
level off|안정되다, 평평해지다|Growth is starting to level off.|성장세가 안정되기 시작했습니다.
pick up speed|속도가 붙다|The project is picking up speed.|프로젝트에 속도가 붙고 있습니다.
phase out|단계적으로 없애다|They will phase out plastic bags.|그들은 비닐봉지를 단계적으로 없앨 겁니다.
catch on|유행하다, 인기를 얻다|The new app caught on quickly.|새 앱은 금방 인기를 얻었습니다.
die down|잦아들다|The noise died down after midnight.|자정이 지나자 소음이 잦아들었어요.
go through the roof|가격이 치솟다|Rent went through the roof last year.|작년에 월세가 치솟았습니다.
cut back on|~을 줄이다, 삭감하다|We cut back on travel costs.|우리는 출장비를 줄였습니다.
be on the rise|증가하는 추세다|Online shopping is on the rise.|온라인 쇼핑이 증가하는 추세입니다.
# 사람과 관계 깊이
look up to|존경하다|I look up to my father.|저는 아버지를 존경해요.
look down on|얕보다|Never look down on other people.|절대 다른 사람을 얕보지 마세요.
take after|닮다 (가족)|She takes after her mother.|그녀는 어머니를 닮았어요.
count on|믿고 의지하다|You can count on me.|저를 믿으셔도 돼요.
open up|마음을 터놓다|He finally opened up to me.|그가 마침내 저에게 마음을 터놓았어요.
fall out with|~와 사이가 틀어지다|She fell out with her roommate.|그녀는 룸메이트와 사이가 틀어졌어요.
make up with|~와 화해하다|Did you make up with your brother?|형이랑 화해했어요?
stand up for|~의 편을 들다, 옹호하다|Thank you for standing up for me.|제 편을 들어 주셔서 고마워요.
put up with|참다, 견디다|I can't put up with the noise.|그 소음을 참을 수가 없어요.
drift apart|차츰 멀어지다|We drifted apart after college.|우리는 대학 졸업 후 차츰 멀어졌어요.
# 일상에서 쓰는 관용 표현
a piece of cake|아주 쉬운 일|The test was a piece of cake.|그 시험은 아주 쉬웠어요.
under the weather|몸이 좀 안 좋은|I'm feeling under the weather today.|오늘 몸이 좀 안 좋아요.
once in a blue moon|아주 드물게|He calls me once in a blue moon.|그는 아주 드물게 전화해요.
cost an arm and a leg|엄청나게 비싸다|The repair cost an arm and a leg.|수리비가 엄청나게 비쌌어요.
hit the road|길을 나서다|It's late. Let's hit the road.|늦었네요. 이제 출발합시다.
break the ice|어색한 분위기를 풀다|He told a joke to break the ice.|그는 어색한 분위기를 풀려고 농담을 했어요.
call it a day|오늘 일을 그만하다|I'm tired. Let's call it a day.|피곤하네요. 오늘은 여기까지 합시다.
on the same page|생각이 같은, 이해가 같은|Let's make sure we're on the same page.|우리 이해가 같은지 확인합시다.
out of the blue|갑자기, 뜬금없이|She called me out of the blue.|그녀가 갑자기 전화했어요.
keep an eye on|지켜보다|Could you keep an eye on my bag?|제 가방 좀 봐 주시겠어요?
# 생각을 더 섬세하게
take into account|고려하다|We must take the cost into account.|비용을 고려해야 합니다.
take for granted|당연하게 여기다|Don't take your health for granted.|건강을 당연하게 여기지 마세요.
boil down to|결국 ~으로 요약되다|It all boils down to money.|결국은 돈 문제예요.
when it comes to|~에 관해서라면|When it comes to cooking, he's the best.|요리에 관해서라면 그가 최고예요.
as long as|~하는 한, ~하기만 하면|You can stay as long as you're quiet.|조용히 하기만 하면 있어도 돼요.
in case|~할 경우에 대비해|Take an umbrella in case it rains.|비가 올지 모르니 우산을 가져가세요.
no matter what|무슨 일이 있어도|I'll be there no matter what.|무슨 일이 있어도 갈게요.
at the same time|동시에|I can't do both at the same time.|둘 다 동시에 할 수는 없어요.
for the time being|당분간|I'm staying here for the time being.|당분간 여기 있을 거예요.
it's worth it|그럴 만한 가치가 있다|It's expensive, but it's worth it.|비싸지만 그만한 가치가 있어요.
# 위기와 마무리
run into|우연히 만나다, 부딪히다|I ran into my old teacher.|옛날 선생님을 우연히 만났어요.
get away with|벌을 안 받고 넘어가다|He won't get away with lying.|그는 거짓말을 하고 그냥 넘어가지 못할 거예요.
come down with|병에 걸리다|I'm coming down with something.|몸살이 오는 것 같아요.
fall through|계획이 무산되다|Our plans fell through at the last minute.|우리 계획은 막판에 무산됐어요.
make up for|보충하다, 만회하다|I'll make up for the lost time.|잃어버린 시간을 만회할게요.
pull off|어려운 일을 해내다|I can't believe we pulled it off.|우리가 그걸 해냈다니 믿기지 않아요.
burn out|지쳐 버리다|Take a break before you burn out.|지치기 전에 쉬세요.
see through|끝까지 해내다|I want to see this project through.|이 프로젝트를 끝까지 해내고 싶어요.
bounce back|회복하다, 다시 일어서다|She always bounces back quickly.|그녀는 언제나 빨리 다시 일어서요.
so far so good|지금까지는 순조로워요|How's the new job? So far so good.|새 직장은 어때요? 지금까지는 순조로워요.
# 나와 일 소개하기
work for|~에서 일하다 (회사)|I work for a small company.|저는 작은 회사에서 일합니다.
major in|~을 전공하다|I majored in chemistry.|저는 화학을 전공했습니다.
specialize in|~을 전문으로 하다|We specialize in phone repairs.|저희는 휴대전화 수리를 전문으로 합니다.
be good at|~을 잘하다|I'm good at solving problems.|저는 문제 해결을 잘합니다.
be used to|~에 익숙하다|I'm used to working in teams.|저는 팀으로 일하는 데 익숙합니다.
take on|일을 맡다|I'd like to take on a bigger role.|더 큰 역할을 맡고 싶습니다.
come across as|~한 인상을 주다|She comes across as very confident.|그녀는 아주 자신감 있는 인상을 줍니다.
stand out|돋보이다|Your experience really stands out.|경력이 정말 돋보이시네요.
step down|자리에서 물러나다|He stepped down as team leader.|그는 팀장 자리에서 물러났습니다.
be committed to|~에 전념하다|We are committed to quality.|저희는 품질에 전념하고 있습니다.
`.trim().split("\n").reduce((a,l)=>{if(l[0]==="#")a.t.push(l.slice(2));else{const[w,ko,en,ek]=l.split("|");a.w.push({w,ko,en,ek})}return a},{t:[],w:[]});
