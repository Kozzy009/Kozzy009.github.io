import {positionNames} from './position-names.js';

export const sources = [
  ['星座の区分（Britannica）', 'https://packs.eb.com/social-studies/custom/download/pack/pdf/208786#page=7'],
  ['血液型による性格占いの紹介（外務省 Web Japan）', 'https://web-japan.org/nipponia/nipponia29/en/wonders/index.html'],
  ['月の満ち欠け（NASA）', 'https://science.nasa.gov/moon/moon-phases/'],
  ['十二支の動物（国際交流基金）', 'https://yg.jpf.go.jp/wp-content/uploads/2024/02/Lesson-04_S.pdf#page=22'],
  ['一部の漢字の筆画を照合（KanjiVG）', 'https://kanjivg.tagaini.net/svg-format.html'],
  ['四十八手の名称の参考（ロコペリ）', 'https://www.locoperi.jp/kimochi/48te/'],
  ['四十八手の名称の参考（『四十八手の極意』収録名）', 'https://www.suruga-ya.jp/kaitori/kaitori_detail/151115011'],
];

const zodiac = [
  ['山羊座',19,'steady'],['水瓶座',18,'odd'],['魚座',20,'soft'],['牡羊座',19,'bold'],
  ['牡牛座',20,'steady'],['双子座',21,'quick'],['蟹座',22,'soft'],['獅子座',22,'bold'],
  ['乙女座',22,'steady'],['天秤座',23,'quick'],['蠍座',21,'odd'],['射手座',21,'bold'],
];
const animals = [
  ['帳簿ねずみ','quick'],['居残りうし','steady'],['二次会とら','bold'],['夜ふかしうさぎ','soft'],
  ['承認待ちりゅう','odd'],['聞き耳へび','odd'],['先走りうま','bold'],['世話焼きひつじ','soft'],
  ['口八丁ざる','quick'],['早起きにわとり','steady'],['律儀ないぬ','soft'],['突撃いのしし','bold'],
];
const bloodTypes = {A:'steady', B:'odd', O:'bold', AB:'quick'};
const phases = [
  ['新月','odd'],['満ち始め','quick'],['上弦','bold'],['満月前','steady'],
  ['満月','bold'],['欠け始め','soft'],['下弦','steady'],['新月前','odd'],
];
const profiles = {
  steady: [
    ['地獄の経理を司る星','助けを求める者を見捨てられぬ。貸した恩まできっちり帳簿に載せるので、地獄の閻魔より取り立てが細かい。','しっかり者と思われておる。毎回ギリギリで帳尻を合わせていることを、誰も知らぬ。','集合場所の地図に赤丸をつける者。おぬしに段取りを褒められると、翌週も幹事を買って出る。','「あとで割り勘しよう」を本気で忘れる者。おぬしの請求の速さに怯えておる。'],
    ['枕元で腐る明けの明星','粘り強さは天性じゃ。目覚ましを四つ殺した朝でも、遅刻の言い訳だけは一から仕立てる。','何を頼んでも間に合う人。仕事にかかる前の十八分を見せたら、評価は割れよう。','真夜中の作業に、お茶と塩気のある菓子を黙って置いていく者。','「ざっくりでいいよ」と言いながら、ほんとうに数字を一桁間違える者。'],
  ],
  odd: [
    ['禁札の裏に潜む星','好奇心が強い。「絶対に触るな」の札の裏までめくる。祟りが起きても、ひとまず仕組みは確かめる。','発想が面白い人。共同作業の相手からは、議題を三つ増やす人。','変な土産屋を素通りできず、買った物の使い道まで一緒に考える者。','旅行のしおりを分刻みで作る者。最初の寄り道の時点で意見が割れる。'],
    ['夜中の通知灯','一人にすると突然力を出す。誰も頼んでいないことを、妙な精度で仕上げてくる。','落ち着いていて秘密を守りそう。うっかり黙っていると、勝手に何か企んでいると思われる。','薄暗い喫茶店で、話のオチが来るまで黙って聞ける者。','返事が三十分ないだけで「怒ってる？」と聞いてくる者。'],
  ],
  soft: [
    ['冷蔵庫の残り物を照らす月','人に優しい。人に譲った最後のプリンについては、翌朝まで覚えておる。','相談しやすい人。実際、聞くのがうまい。聞き終わったあと一人で疲れ果てる。','帰り際に「今日はありがとう」ともう一度だけ言いに来る者。','大勢の前でおぬしの親切を説明する者。照れ隠しを本気の不機嫌だと思っておる。'],
    ['毛布に絡まる流星','場の空気を読み、誰かが困る前に動く。自分の空気だけは読めず、帰宅した途端に電池が切れる。','穏やかで余裕がありそう。予約した布団があるときだけ、本当に余裕がある。','同じ部屋で本を読んで、沈黙をわざわざ埋めない者。','急にスピーカー通話に切り替えて友人の輪に放り込む者。'],
  ],
  bold: [
    ['始発を逃した太陽','決断が速い。集合をかけた時点で店を決めていないことについては、天界でも議論中じゃ。','景気がよくて頼もしい。財布を開く速度まで見習うべきかは意見が割れておる。','冗談を振ると、それより一段くだらない冗談を返す者。','「今日は軽く」と言ったら、本当に一杯で帰りたい者。'],
    ['二軒目まで燃える火星','場を動かすのが得意。解散の直前に「そういえば」と言って、それからが長い。','知り合いが多そう。実際は名前を覚える前に、とりあえず乾杯しておる。','思いつきで誘われても、財布と上着だけ持って出てくる者。','予定の変更を、前の週までに知らせてほしい者。'],
  ],
  quick: [
    ['既読の流れ星','話を回すのがうまい。話が軽快すぎて、自分で出した宿題まで忘れておる。','何でも知る人と思われておる。中身は調べる速さと知った顔である。神であるわしと商売がかぶる。','おぬしの長文に「了解！」と返し、翌朝には全部覚えている者。','会話の途中で話題を変えると、元に戻るまで指を一本立てて待つ者。'],
    ['給湯室の水星','誰とでも話せる。会議の結論より、自販機の当たりが出た話をよく覚えておる。','顔が広い。道で会った三人のうち、最後の一人は向こうもおぬしの名前を知らぬ。','話の腰を折らず、最高のタイミングで余計な一言を足す者。','脱線した雑談にも議事録を要求する者。'],
  ],
};

const secrets = [
  'ふだんは一歩も引かぬおぬしが、寝所で「仰せのままに」と言うときだけ、じつに信心深い顔をする。',
  '寝所で相手と目が合うと、先に目をそらすまいとする。惜しいな。先に赤くなるのは毎度おぬしのほうだ。',
  '耳もとで名前を一度だけ呼ばれると、天界より先に布団の中で神を信じる。二度目までは、わざと聞き返す相がある。',
  'おぬしが弱いのは、低い声で名を呼ばれたあとの沈黙じゃ。「まだ」と一言止められると妙に素直。日頃もその程度に聞き分けがよければな。',
  '目隠しの行に縁がある。先に二人で中断の合図を決めておきながら、合図を確認する相手の真剣な声で、とっくにその気になっておる。',
  '大層な衣装にはさほど興味がない。きっちり締めたネクタイが一段だけ緩む、その手つきにめっぽう弱い。あとでネクタイの柄だけ覚えて帰る。',
  '夜だけ「殿」と呼ばれたい星が出ておる。呼び捨てのほうが好きだと昼は言い張るが、寝室で敬称を外されると聞こえなかったふりをする。',
  '褒められるのも悪くはないが、冗談が通じる相手に「お行儀が悪い」と囁かれるほうが堪える。直す気がある者は、同じことを二度せぬ。',
  'ふだんは抱き寄せるふりでごまかすが、両手を預けて相手の言葉を待つ役のほうが好きじゃ。目が合うと強がるから、灯りは自分から消す。',
  '服のまま隣に座っている時間が長いほど弱い。一線を越える合図を二人で決めたのに、先に出しそうになって手元の茶を三杯も飲む。',
  '人前では強気でも、夜は先に姿勢を変えさせられるのが好きじゃ。とりわけ「そこにおれ」と礼儀正しく言われると、おぬしの反骨心は有給を取る。',
  '好きな相手の脱いだ上着を一人で羽織り、袖口の匂いを覚える相がある。ポケットから割引券が出てきたので、一瞬だけ正気に戻る。',
];

const positionChance = 0.30;

const climaxWords = [
  'あっ、もう……ご利益、きた。',
  'イク……神さま、そこだけは聞いて。',
  'もう無理。いまの、神託に書かないで。',
  'あっ……今日だけ信じる。',
  'イク……いまの顔、忘れて。',
  '待って……いや、待たなくていい。',
  'もう……名前、もう一回呼んで。',
  'あっ、イク……お賽銭はあとで。',
  'いまだけ……敬語、やめて。',
  'あっ……そこは天国で合ってる。',
  'だめ、イク……明日のことは明日で。',
  'もう……罰ならあとで受けます。',
];
const climaxWordsChance = 0.30;

const preferredLengths = [10,11,12,13,14,15,16,17,18,19,20];
const preferredDiameters = [2.8,3.0,3.2,3.4,3.6,3.8,4.0,4.2,4.4,4.6,4.8];
const secretDetailChance = 0.03;

const names = [
  ['御利益院','金太郎','ごりやくいん きんたろう','人に奢らせる運',[12,7,10,10,8,4,9]],
  ['福袋','大吉','ふくぶくろ だいきち','外れくじを当たりに見せる運',[13,11,3,6]],
  ['天照','光一','あまてらす こういち','寝坊しても間に合う運',[4,13,6,1]],
  ['万福','黄金','まんぷく こがね','小銭を大金のように見せる運',[3,13,11,8]],
  ['開運','宝子','かいうん たからこ','呪いの壺を半額で仕入れる運',[12,12,8,3]],
  ['神田','福丸','かんだ ふくまる','席替えで端を引く運',[9,5,13,3]],
  ['金札','縁','かねふだ ゆかり','元恋人の隣の席だけは引かぬ運',[8,5,15]],
  ['松竹','梅乃','まつたけ うめの','頼んだ料理が先に届く運',[8,6,10,2]],
];
const knownStrokes = Object.assign({}, ...names.map(([family,given,,,counts]) =>
  Object.fromEntries([...family+given].map((character,index)=>[character,counts[index]]))
), {山:3,川:3,口:3,中:4,木:4,林:8,森:12,太:4,花:7,鈴:13,佐:7,藤:18,伊:6,子:3,郎:9,高:10,橋:16,翔:12,美:9,愛:13,一:1,二:2,三:3,優:17,大:3,介:4,本:5,小:3,野:11,洋:9,真:10,人:2,空:8,海:9,陽:12,日:4,月:4,井:4});

const futures = [
  ['海辺の町で「愚痴の査定所」を営む。上司の実名入りは倍額。領収書の但し書きだけは丁寧に「供養代」。','あの供養代、まだ経費で落ちるかのう。','領収書の宛名欄','今世、人の名前を聞き返しすぎた','夕方の海辺の商店街、狭い相談窓口、手書きの領収書と小さな卓上ベル'],
  ['駅前で「忘れ物を忘れさせる店」を開く。売り物は余計な記憶まで抜けそうなミント飴。','その鍵は返すな。お前に開けられて困る部屋がある。','駅の忘れ物札','肝心なことばかり置いて去った','終電後の駅前、ミント飴を並べた木棚、蛍光灯に照らされる小さな路面店'],
  ['山の展望台で、双眼鏡に硬貨を入れる係をしている。雲の日だけ、代わりに近所の噂を話す。','今の話、百円ぶんは聞いたか？','雲に隠れる鉄塔','町内の修羅場を展望台から実況しすぎた','雲の多い山の展望台、古い硬貨式双眼鏡、片手に小銭を乗せた人物'],
  ['商店街の福引機を任される。特賞だけは毎年抜いておき、誰もいない閉店後に自分へ盛大に鐘を鳴らす。','今のは鳴らしてくれ。当たりの音だ。','福引のハズレ玉','一度くらい、他人を本気で当てさせるため','夕暮れの商店街、六角形の木製福引機、金色の玉と赤い紙飾り'],
  ['場末のスナックで「沈黙」を一分単位で売る。元恋人同士が鉢合わせした夜だけ、気まずさで一晩じゅう満席じゃ。','最後の一分は、つけといて。','カラオケの消音ボタン','喋りすぎた人に、たまには静かな時間を贈るため','古いスナックのカウンター、空のグラス、緑と赤のネオン、壁掛け時計'],
  ['海のない県で海の家を開く。砂は本物、波の音はスマホ、焼きそばの値段だけは江ノ島並み。','波、止めといて。充電がもったいない。','焼きそばの紅しょうが','最後の最後まで、目立つ所に乗りたかった','山あいの空き地、屋台の小さな青いのれん、砂と焼きそばの鉄板'],
  ['町内会の苦情係を辞め、拍手だけ代行する会社を作る。名刺には「無言で承認」と印刷してある。','今のは遺言じゃ。義理でも拍手をくれ。','議長席の卓上ベル','場を締める仕事を今世で覚えた','集会所の木目の机、卓上ベル、束になった名刺、温かな蛍光灯'],
  ['野良猫専門の不動産屋になる。物件は自販機の裏、物置の上、暖かい車のボンネット。','日当たりだけは、間違いなかった。','南向きの植木鉢','誰かが安心して昼寝できる場所を用意するため','午後の裏路地、自販機と植木鉢、古い物件ファイル、足元に丸まる猫'],
];

export const titles = ['生まれの星','性格','世間から見た評価','好かれるタイプの人','嫌われるタイプの人','実は隠している性癖','運勢が一番良くなる姓名','10年後の姿','最後の時に呟く言葉','来世に生まれ変わるもの'];

const mod = (number, divisor) => ((number % divisor) + divisor) % divisor;
const pick = (entries, random) => entries[Math.floor(random() * entries.length)];
const dayMs = 86_400_000;

function moonPhase(birth, time, zone) {
  const target = Date.parse(`${birth}T${time || '12:00'}:00Z`);
  let utc = target;
  if (time && zone) {
    const format = new Intl.DateTimeFormat('en-CA', {
      timeZone: zone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric',
    });
    for (let step = 0; step < 3; step++) {
      const local = Object.fromEntries(format.formatToParts(utc).map(({type,value})=>[type,+value]));
      const estimate = Date.UTC(local.year,local.month-1,local.day,local.hour,local.minute);
      utc += target - estimate;
    }
  }
  const sinceNew = mod((utc - Date.UTC(2000,0,6,18,14)) / dayMs,29.53059);
  return phases[Math.round(sinceNew * 8 / 29.53059) % 8];
}

function nameFortune(family, given, random) {
  const characters = [...(family+given).normalize('NFKC')];
  const missing = [...new Set(characters.filter(character => !knownStrokes[character]))];
  const total = characters.reduce((sum, character) => sum + (knownStrokes[character] || 0), 0);
  const target = 18 + mod(missing.length ? total + characters.length * 7 : total, 31);
  const score = counts => 100 - Math.abs(target - counts.reduce((sum, count)=>sum+count,0));
  const best = Math.max(...names.map(entry=>score(entry[4])));
  const [newFamily,newGiven,reading,luck,counts] = pick(names.filter(entry=>score(entry[4])===best),random);
  const original = missing.length ? '入力名には画数表の対象外の文字があるため、候補内のゲーム採点で選んだ。' : `おぬしの今の名は合計${total}画。`;
  return `「${newFamily} ${newGiven}」（${reading}）。合計${counts.reduce((sum,count)=>sum+count,0)}画、候補内の採点で${best}点。${luck}が強い。 ${original}`;
}

function secretFortune(previous, random) {
  const previousBase = previous?.split('\n', 1)[0];
  const base = pick(secrets.filter(line=>line!==previousBase),random);
  const includePosition = random() < positionChance;
  const includeLength = random() < secretDetailChance;
  const includeDiameter = random() < secretDetailChance;
  const includeClimaxWords = random() < climaxWordsChance;

  const lines = [base];
  if (includePosition) lines.push(`好きな体位は「${pick(positionNames,random)}」じゃ。`);
  if (includeLength) lines.push(`寝所の物差しには、長さ${pick(preferredLengths,random)}cmのところに小さな朱印が見える。おぬしの好みはそこじゃ。`);
  if (includeDiameter) lines.push(`太さの好みも出ておる。幅で測って${pick(preferredDiameters,random).toFixed(1)}cmあたり。そこだけ神託を聞き返すでない。`);
  if (includeClimaxWords) lines.push(`達する時の言葉は「${pick(climaxWords,random)}」じゃ。`);
  return lines.join('\n');
}

export function draw(input, palm, previous, random = Math.random) {
  const {family,given,birth,time,zone,blood} = input;
  const [year,month,day] = birth.split('-').map(Number);
  const [sign] = zodiac[day <= zodiac[month-1][1] ? month-1 : month % 12];
  const signTag = zodiac.find(entry=>entry[0]===sign)[2];
  const [animal,animalTag] = animals[mod(year-2020,12)];
  const [moon,moonTag] = moonPhase(birth,time,zone);
  const candidates = [signTag,signTag,animalTag,moonTag];
  if (bloodTypes[blood]) candidates.push(bloodTypes[blood],bloodTypes[blood]);
  if (palm) candidates.push(palm.tag);
  const [star,character,reputation,liked,disliked] = pick(profiles[pick(candidates,random)],random);
  const futurePool = futures.filter(([scene])=>scene!==previous?.lines[7]);
  const [future,last,afterlife,reason,visual] = pick(futurePool,random);
  const secret = secretFortune(previous?.lines[5],random);
  const readings = [sign,animal,`月相（概算）・${moon}`,blood ? `${blood}型` : null,palm ? `手相・${palm.label}` : null].filter(Boolean);
  const prompt = `10年後の架空の人物を描く、縦長4:5の実写風ポートレート。${visual}。大真面目な表情で中央に座る人物、腰から上の中景、背景にも小道具が読み取れる奥行き。古い雑誌の特集写真のような粒子、暖色の横光、少し胡散臭い神々しさ。画面に読める文字・ブランドロゴ・透かしは入れない。`;
  return {
    readings, prompt,
    lines: [`おぬしは《${star}》の下に生まれた。${palm ? `手のひらにも${palm.label}が出ておる。` : ''}`,character,reputation,liked,disliked,secret,nameFortune(family,given,random),future,`「${last}」`,`${afterlife}じゃ。${reason}からのう。`],
  };
}
