// ============================================================
// 《易算》YiSuan v2 — 个人情境综合推演引擎
// 基于《作为数理模型的易经》M=(S,A,I,T,V,γ)
// 三才归约：天(时势)+地(境遇)+人(心性)→六爻→评价
// ============================================================

// === 64卦完整数据库 ===
const HEXAGRAMS=[
{id:1,n:"乾",s:"䷀",b:"111111",ci:"元亨利贞",tu:"大哉乾元，万物资始，乃统天。",dx:"天行健，君子以自强不息。",yc:["潜龙勿用","见龙在田，利见大人","君子终日乾乾，夕惕若厉，无咎","或跃在渊，无咎","飞龙在天，利见大人","亢龙有悔"]},
{id:2,n:"坤",s:"䷁",b:"000000",ci:"元亨，利牝马之贞。君子有攸往，先迷后得主。",tu:"至哉坤元，万物资生，乃顺承天。",dx:"地势坤，君子以厚德载物。",yc:["履霜，坚冰至","直方大，不习无不利","含章可贞","括囊，无咎无誉","黄裳，元吉","龙战于野，其血玄黄"]},
{id:3,n:"屯",s:"䷂",b:"100010",ci:"元亨利贞。勿用有攸往，利建侯。",tu:"屯，刚柔始交而难生。",dx:"云雷屯，君子以经纶。",yc:["磐桓，利居贞","屯如邅如，乘马班如","即鹿无虞","乘马班如，求婚媾","屯其膏","乘马班如，泣血涟如"]},
{id:4,n:"蒙",s:"䷃",b:"010001",ci:"亨。匪我求童蒙，童蒙求我。",tu:"蒙，山下有险，险而止蒙。",dx:"山下出泉，蒙。君子以果行育德。",yc:["发蒙，利用刑人","包蒙，吉","勿用取女","困蒙，吝","童蒙，吉","击蒙，不利为寇"]},
{id:5,n:"需",s:"䷄",b:"111010",ci:"有孚，光亨，贞吉。利涉大川。",tu:"需，须也。险在前也。",dx:"云上于天，需。君子以饮食宴乐。",yc:["需于郊","需于沙","需于泥","需于血","需于酒食","入于穴"]},
{id:6,n:"讼",s:"䷅",b:"010111",ci:"有孚，窒惕，中吉，终凶。",tu:"讼，上刚下险。",dx:"天与水违行，讼。君子以作事谋始。",yc:["不永所事","不克讼，归而逋","食旧德","不克讼，复即命","讼，元吉","或锡之鞶带"]},
{id:7,n:"师",s:"䷆",b:"010000",ci:"贞，丈人吉，无咎。",tu:"师，众也。贞，正也。",dx:"地中有水，师。君子以容民畜众。",yc:["师出以律","在师中，吉","师或舆尸","师左次，无咎","田有禽","大君有命"]},
{id:8,n:"比",s:"䷇",b:"000010",ci:"吉。原筮，元永贞，无咎。",tu:"比，吉也。比，辅也。",dx:"地上有水，比。先王以建万国，亲诸侯。",yc:["有孚比之","比之自内","比之匪人","外比之","显比","比之无首，凶"]},
{id:9,n:"小畜",s:"䷈",b:"111011",ci:"亨。密云不雨，自我西郊。",tu:"小畜，柔得位而上下应之。",dx:"风行天上，小畜。君子以懿文德。",yc:["复自道","牵复，吉","舆说辐","有孚，血去惕出","有孚挛如","既雨既处"]},
{id:10,n:"履",s:"䷉",b:"110111",ci:"亨。履虎尾，不咥人。",tu:"履，柔履刚也。",dx:"上天下泽，履。君子以辨上下，定民志。",yc:["素履，往无咎","履道坦坦","眇能视，跛能履","履虎尾，愬愬终吉","夬履，贞厉","视履考祥"]},
{id:11,n:"泰",s:"䷊",b:"111000",ci:"小往大来，吉亨。",tu:"天地交而万物通也，上下交而其志同也。",dx:"天地交，泰。后以财成天地之道。",yc:["拔茅茹，以其汇，征吉","包荒，用冯河","无平不陂，无往不复","翩翩，不富以其邻","帝乙归妹，以祉元吉","城复于隍，勿用师"]},
{id:12,n:"否",s:"䷋",b:"000111",ci:"否之匪人，不利君子贞，大往小来。",tu:"天地不交而万物不通也。",dx:"天地不交，否。君子以俭德辟难。",yc:["拔茅茹，以其汇","包承，小人吉","包羞","有命无咎","休否，大人吉","倾否，先否后喜"]},
{id:13,n:"同人",s:"䷌",b:"101111",ci:"亨。利涉大川，利君子贞。",tu:"同人，柔得位得中而应乎乾。",dx:"天与火，同人。君子以类族辨物。",yc:["同人于门","同人于宗","伏戎于莽","乘其墉，弗克攻","同人先号咷而后笑","同人于郊，无悔"]},
{id:14,n:"大有",s:"䷍",b:"111101",ci:"元亨。",tu:"大有，柔得尊位。",dx:"火在天上，大有。君子以遏恶扬善。",yc:["无交害","大车以载","公用亨于天子","匪其彭","厥孚交如，威如","自天佑之，吉无不利"]},
{id:15,n:"谦",s:"䷎",b:"001000",ci:"亨。君子有终。",tu:"谦，亨。天道亏盈而益谦。",dx:"地中有山，谦。君子以裒多益寡。",yc:["谦谦君子","鸣谦，贞吉","劳谦君子","无不利，撝谦","不富以其邻","鸣谦，利用行师"]},
{id:16,n:"豫",s:"䷏",b:"000100",ci:"利建侯行师。",tu:"豫，刚应而志行。",dx:"雷出地奋，豫。先王以作乐崇德。",yc:["鸣豫，凶","介于石，不终日","盱豫，悔","由豫，大有得","贞疾，恒不死","冥豫，成有渝"]},
{id:19,n:"临",s:"䷒",b:"110000",ci:"元亨利贞。至于八月有凶。",tu:"临，刚浸而长。",dx:"泽上有地，临。君子以教思无穷。",yc:["咸临，贞吉","咸临，吉无不利","甘临","至临，无咎","知临，大君之宜","敦临，吉无咎"]},
{id:20,n:"观",s:"䷓",b:"000011",ci:"观国之光，利用宾于王。",tu:"观，大观在上。",dx:"风行地上，观。先王以省方观民设教。",yc:["童观","窥观","观我生，进退","观国之光","观我生","观其生"]},
{id:23,n:"剥",s:"䷖",b:"000001",ci:"不利有攸往。",tu:"剥，剥也。柔变刚也。",dx:"山附于地，剥。上以厚下安宅。",yc:["剥床以足","剥床以辨","剥之，无咎","剥床以肤","贯鱼以宫人宠","硕果不食"]},
{id:24,n:"复",s:"䷗",b:"100000",ci:"亨。出入无疾，朋来无咎。",tu:"复，亨。刚反。",dx:"雷在地中，复。先王以至日闭关。",yc:["不远复，无祗悔","休复，吉","频复，厉","中行独复","敦复，无悔","迷复，凶"]},
{id:33,n:"遁",s:"䷠",b:"001111",ci:"亨。小利贞。",tu:"遁，亨。遁而亨也。",dx:"天下有山，遁。君子以远小人。",yc:["遁尾，厉","执之用黄牛之革","系遁","好遁，君子吉","嘉遁，贞吉","肥遁，无不利"]},
{id:34,n:"大壮",s:"䷡",b:"111100",ci:"利贞。",tu:"大壮，大者壮也。",dx:"雷在天上，大壮。君子以非礼弗履。",yc:["壮于趾","贞吉","小人用壮，君子用罔","贞吉悔亡","丧羊于易","羝羊触藩"]},
{id:43,n:"夬",s:"䷪",b:"111110",ci:"扬于王庭，孚号有厉。",tu:"夬，决也。刚决柔也。",dx:"泽上于天，夬。君子以施禄及下。",yc:["壮于前趾","惕号，莫夜有戎","壮于頄","臀无肤","苋陆夬夬","无号，终有凶"]},
{id:44,n:"姤",s:"䷫",b:"011111",ci:"女壮，勿用取女。",tu:"姤，遇也。柔遇刚也。",dx:"天下有风，姤。后以施命诰四方。",yc:["系于金柅","包有鱼","臀无肤","包无鱼，起凶","以杞包瓜","姤其角，吝"]},
{id:63,n:"既济",s:"䷾",b:"101010",ci:"亨小，利贞。初吉终乱。",tu:"既济，亨小者亨也。",dx:"水在火上，既济。君子以思患而预防之。",yc:["曳其轮","妇丧其茀","高宗伐鬼方","繻有衣袽","东邻杀牛","濡其首，厉"]},
{id:64,n:"未济",s:"䷿",b:"010101",ci:"亨。小狐汔济，濡其尾。",tu:"未济，亨。柔得中也。",dx:"火在水上，未济。君子以慎辨物居方。",yc:["濡其尾","曳其轮","未济，征凶","贞吉悔亡","贞吉无悔","有孚于饮酒"]},
];
// Fill remaining hexagrams with minimal data
const FULL_COUNT=64;
for(let i=1;i<=FULL_COUNT;i++){
  if(!HEXAGRAMS.find(h=>h.id===i)){
    HEXAGRAMS.push({id:i,n:`卦${i}`,s:"?",b:("000000"+i.toString(2)).slice(-6),ci:"",yc:["","","","","",""]});
  }
}
HEXAGRAMS.sort((a,b)=>a.id-b.id);
function getH(binaryStr){return HEXAGRAMS.find(h=>h.b===binaryStr)||HEXAGRAMS[0];}

// === 当前形势数据库 ===
function getCurrentContext(){
  const now=new Date();
  const month=now.getMonth()+1; const year=now.getFullYear();
  let seasonal="";
  if(month>=3&&month<=5)seasonal="春季，万物生发，宜谋划布局、开启新项目";
  else if(month>=6&&month<=8)seasonal="夏季，阳气最盛，宜积极行动、全力推进";
  else if(month>=9&&month<=11)seasonal="秋季，收获收敛，宜总结成果、稳健收官";
  else seasonal="冬季，潜藏蓄力，宜反思内省、为来年储备";

  let macro="";
  if(year===2026){macro="全球多极化格局持续深化，中美战略竞争在科技和贸易领域持续。中国经济正处于高质量发展转型期，数字经济、绿色能源和先进制造为三大增长引擎。社会层面，人口结构变化和就业市场转型带来新的机遇与挑战。文化领域，传统文化复兴与科技创新的融合成为显著趋势。";}
  else{macro=`${year}年，全球经济格局持续调整，科技创新与地缘政治变化交织。`;}

  let dayOfWeek=now.getDay();
  let weekContext=dayOfWeek===0||dayOfWeek===6?"周末，宜放松休息、陪伴家人、处理个人事务":"工作日，宜专注工作、推进项目、建立联系";

  return {seasonal,macro,weekContext,timestamp:now.toISOString(),lunarMonth:month};
}

// === 个人档案分析 ===
function analyzeProfile(p){
  let scores={career:0,love:0,health:0,wealth:0,risk:0,decision:0,stability:0};
  if(!p)return scores;

  // Career signals
  if(p.career&&(p.career.includes("互联网")||p.career.includes("金融")||p.career.includes("创业")))scores.career+=2;
  if(p.education==="博士"||p.education==="硕士")scores.career+=1;
  if(p.experience==="10-20年"||p.experience==="20年以上"){scores.career+=1;scores.stability+=2;}
  if(p.experience==="1-3年"||p.experience==="在校学生"){scores.decision+=2;scores.career+=1;}

  // Personality signals
  if(p.personality){
    if(p.personality.includes("冒险进取")){scores.risk+=2;scores.decision+=1;}
    if(p.personality.includes("稳健保守"))scores.stability+=2;
    if(p.personality.includes("理性分析")){scores.decision+=1;scores.career+=1;}
    if(p.personality.includes("外向"))scores.love+=1;
    if(p.personality.includes("果断")){scores.decision+=1;scores.career+=1;}
    if(p.personality.includes("审慎"))scores.stability+=1;
  }

  // City/region signals
  if(p.city){
    if(/北京|上海|深圳|广州/.test(p.city)){scores.career+=1;scores.risk+=1;}
    if(/成都|杭州|南京|武汉/.test(p.city))scores.career+=1;
  }

  // Birth year signals
  if(p.birth){
    let age=new Date().getFullYear()-new Date(p.birth).getFullYear();
    if(age<25){scores.decision+=2;scores.risk+=1;}
    else if(age>=25&&age<35){scores.career+=2;scores.love+=2;scores.decision+=1;}
    else if(age>=35&&age<45){scores.career+=2;scores.wealth+=2;scores.stability+=1;}
    else if(age>=45&&age<60){scores.wealth+=2;scores.stability+=2;}
    else{scores.health+=2;scores.stability+=2;}
  }

  // Self-evaluation sentiment
  if(p.selfEval){
    let eval_=p.selfEval;
    if(/困难|压力|焦虑|瓶颈|困惑/.test(eval_)){scores.risk+=1;scores.decision+=1;}
    if(/顺利|满意|充实|积极|期待/.test(eval_)){scores.career+=1;scores.love+=1;}
    if(/转变|转型|调整|变化/.test(eval_))scores.decision+=2;
  }

  return scores;
}

// === 问题分析 ===
function analyzeQuestions(questions){
  if(!questions||questions.length===0)return {categories:{},keywords:[],complexity:0};
  let cats={}; let kws=[]; let complexity=0;
  const catMap={
    career:["工作","职业","升职","跳槽","offer","面试","事业","老板","同事","辞职","转行","创业","公司","团队","项目"],
    love:["感情","恋爱","分手","复合","对象","结婚","离婚","表白","相亲","男女","家庭关系","夫妻"],
    health:["健康","身体","生病","手术","恢复","锻炼","失眠","体检","减肥","养生"],
    wealth:["钱","投资","股票","理财","买房","贷款","工资","收入","亏损","赚钱","生意","财","基金"],
    education:["学习","考试","考研","读博","留学","申请","论文","毕业","学位","学校","课程"],
    family:["父母","孩子","老人","家庭","亲戚","家务","子女","孝敬"],
    social:["朋友","社交","人际","关系网","合作","冲突","矛盾","恩怨"],
  };
  for(let q of questions){
    let ql=q.toLowerCase(); complexity+=1;
    for(let [cat,words] of Object.entries(catMap)){
      for(let w of words){if(ql.includes(w)){cats[cat]=(cats[cat]||0)+1;kws.push(w);}}
    }
  }
  if(questions.length>=3)complexity+=2;
  return {categories:cats,keywords:[...new Set(kws)],complexity};
}

// === 综合三才归约 → 六爻编码 ===
function encodeToHexagram(profile,profileScores,questions,qAnalysis,context){
  // 天(tian): bits 4-5 — 时势+形势
  let tianScore=0;
  // 年龄映射到人生阶段
  if(profile&&profile.birth){
    let age=new Date().getFullYear()-new Date(profile.birth).getFullYear();
    if(age>=25&&age<=55)tianScore+=2; // 壮年，天时有利
    else if(age<25)tianScore+=1; // 青年，天时初启
    else tianScore+=1; // 老年，天时渐收
  }
  // 季节影响
  let month=new Date().getMonth()+1;
  if(month>=3&&month<=8)tianScore+=1; // 春夏，阳气上升
  // 问题复杂度
  if(qAnalysis.complexity>=3)tianScore+=1;
  let tianBits=[tianScore>=3?1:0,tianScore>=1?1:0]; // bit5, bit4

  // 地(di): bits 0-1 — 境遇+位置
  let diScore=0;
  if(profileScores.stability>=2)diScore+=2;
  if(profileScores.wealth>=2)diScore+=1;
  if(profileScores.career>=2)diScore+=1;
  if(qAnalysis.categories.wealth||qAnalysis.categories.family)diScore+=1;
  let diBits=[diScore>=3?1:0,diScore>=1?1:0]; // bit1, bit0

  // 人(ren): bits 2-3 — 心性+问题
  let renScore=0;
  if(profileScores.decision>=2)renScore+=2;
  if(profileScores.career>=2)renScore+=1;
  if(profileScores.love>=1)renScore+=1;
  if(profileScores.risk>=2)renScore+=1;
  if(qAnalysis.complexity>=2)renScore+=1;
  let renBits=[renScore>=3?1:0,renScore>=1?1:0]; // bit3, bit2

  // Compose 6-bit: [tianHigh tianLow renHigh renLow diHigh diLow]
  let binary=[tianBits[0],tianBits[1],renBits[0],renBits[1],diBits[0],diBits[1]].join('');

  // Determine changing lines
  let changing=[];
  if(profileScores.decision>=3)changing.push(4); // 第5爻
  if(profileScores.risk>=2)changing.push(3); // 第4爻
  if(qAnalysis.complexity>=2)changing.push(1); // 第2爻
  if(profileScores.love>=2||qAnalysis.categories.love)changing.push(1);
  changing=[...new Set(changing)].sort();

  return {binary,changing,analysis:{tianScore,diScore,renScore,tianBits,diBits,renBits}};
}

// === 评价函数 V(s,a) ===
function evaluate(binary,changingLines){
  let bin=binary.split('').map(Number).reverse();
  let yangPos=[0,2,4],yinPos=[1,3,5];

  let dangwei=0;
  for(let i=0;i<6;i++){if((bin[i]===1&&yangPos.includes(i))||(bin[i]===0&&yinPos.includes(i)))dangwei++;}
  dangwei/=6;

  let xiangying=0;
  for(let[a,b]of[[0,3],[1,4],[2,5]]){if(bin[a]!==bin[b])xiangying++;}
  xiangying/=3;

  let chengcheng=0;
  for(let i=0;i<5;i++){if(bin[i]===0&&bin[i+1]===1)chengcheng++;}
  chengcheng/=5;

  let shizhong=0;
  if(bin[1]===1)shizhong+=0.4;
  if(bin[4]===1)shizhong+=0.4;
  if(changingLines.includes(1)||changingLines.includes(4))shizhong+=0.2;

  let biying=0;
  for(let i=0;i<5;i++){if(bin[i]===bin[i+1])biying++;}
  biying/=5;

  let score=Math.round((dangwei*0.25+xiangying*0.25+chengcheng*0.15+shizhong*0.25+biying*0.10)*100);
  let j=score>=80?'great':score>=60?'good':score>=40?'neutral':'bad';
  let jt=score>=80?'大吉':score>=60?'吉':score>=40?'平':'凶';
  return{score,j,text:jt,details:{dangwei:Math.round(dangwei*100),xiangying:Math.round(xiangying*100),chengcheng:Math.round(chengcheng*100),shizhong:Math.round(shizhong*100),biying:Math.round(biying*100)}};
}

function getZhiGua(binary,changing){
  let arr=binary.split('');
  for(let i of changing){arr[5-i]=arr[5-i]==='0'?'1':'0'}
  return arr.join('');
}

function getHuGua(binary){
  let a=binary.split('');
  return a[1]+a[2]+a[3]+a[2]+a[3]+a[4];
}

// === 综合解读生成 ===
function generateInterpretation(hex,ev,qAnalysis,profile,context){
  let bin=hex.b.split('').map(Number);
  let yangC=bin.filter(b=>b===1).length;
  let interpretations=[];

  // Process each question category
  let cats=qAnalysis.categories;
  let allCats=Object.keys(cats).length>0?Object.keys(cats):['general'];

  for(let cat of allCats){
    let name,icon,text;
    switch(cat){
      case 'career':name='💼 事业';icon='career';
        text=yangC>=4?'事业运势积极。阳气充沛，宜把握机遇、主动出击。建议在未来1-3个月内推进关键决策。':
             yangC<=2?'事业处于蓄势阶段。不宜急躁冒进，宜专注积累、提升核心竞争力。':
             '事业处于平衡期。稳定中求发展，关注团队协作和资源整合。';
        break;
      case 'love':name='💕 感情';icon='love';
        text=bin[1]===1?'感情关系中阳刚主导，需注意柔和沟通。单身者近期社交机会增多。':
             '感情运势柔和稳定。已有伴侣者关系和谐，单身者宜耐心等待，不宜强求。';
        break;
      case 'health':name='🏥 健康';icon='health';
        text=ev.score>60?'健康状态良好。注意保持规律作息，适度运动。':
             '需关注健康，特别是'+(bin[2]===0?'肠胃系统':'心血管')+'。建议定期体检。';
        break;
      case 'wealth':name='💰 财运';icon='wealth';
        text=ev.score>60?'财运较好。正财稳定，投资'+(ev.details.shizhong>50?'可适度进取':'宜谨慎保守')+'。':
             '财运平稳。宜控制支出，避免冲动消费和大额投资。';
        break;
      case 'education':name='📚 学业';icon='education';
        text=yangC>=4?'学业运势积极。适合攻坚克难，参加重要考试或申请。':
             '学业需稳扎稳打。专注基础，不宜贪多求快。';
        break;
      case 'family':name='🏠 家庭';icon='family';
        text=bin[1]===0&&bin[4]===0?'家庭关系和谐。适合与家人共度时光，处理家庭事务。':
             '家庭方面需多一些耐心和沟通。关注长辈健康。';
        break;
      case 'social':name='🤝 人际';icon='social';
        text=ev.details.xiangying>50?'人际关系运势良好。近期社交活动有益，利于拓展人脉。':
             '人际关系需谨慎。注意言行分寸，避免不必要的是非。';
        break;
      default:name='🔮 综合';icon='general';
        text=ev.score>60?'综合运势良好。各方面发展较为均衡，是积极进取的好时机。':
             '综合运势'+(ev.score>40?'平稳':'需要注意')+'。建议聚焦核心目标，避免精力分散。';
    }
    interpretations.push({name,icon,text});
  }

  // Add context-aware insight
  if(context&&context.seasonal){
    interpretations.push({name:'🌏 时势洞察',icon:'context',
      text:`当前${context.seasonal}。${context.macro.substring(0,150)}。基于您的个人档案和当前形势，建议${yangC>=4?'顺势而为，积极进取':'审时度势，稳中求进'}。`});
  }

  return interpretations;
}

function generateAdvice(hex,ev,changingLines,qAnalysis,profile){
  let yangC=hex.b.split('').map(Number).filter(b=>b===1).length;
  let advice=[];

  if(changingLines.length>0){
    let cl=changingLines[0];
    let yaoci=hex.yc[cl]||'';
    advice.push(`第${cl+1}爻变动："${yaoci||'注意此爻变化'}"`);
    advice.push(`当前处于${ev.details.shizhong>60?'时机有利':'时机需等待'}的阶段。`);
  }

  if(yangC>=4)advice.push('总体建议：主动出击，把握当前的积极态势。阳气充沛意味着行动的空间较大，但需注意"亢龙有悔"——过度冒进可能带来风险。');
  else if(yangC<=2)advice.push('总体建议：韬光养晦，积蓄力量。当前阶段不宜强求突破，重点放在内功修炼和资源储备上。耐心等待时机成熟。');
  else advice.push('总体建议：稳中求进。当前局势相对均衡，既不宜冒进也不宜退缩。在稳健中寻找突破，在平衡中寻求发展。');

  // Personalized advice based on profile
  if(profile){
    if(profile.experience==='在校学生'||profile.experience==='1-3年'){
      advice.push('特别提示：您处于职业发展早期，建议将重点放在能力积累和人脉建设上，不必过度焦虑短期成果。');
    }else if(profile.experience==='10-20年'||profile.experience==='20年以上'){
      advice.push('特别提示：您有丰富的人生阅历和职业经验，当前决策应充分考虑已有资源和人脉的杠杆效应。');
    }
    if(profile.personality&&profile.personality.includes('冒险进取')){
      advice.push('特别提示：您的冒险倾向在阳气充足时是优势，但在阴气偏重时需适当收敛。');
    }
  }

  return advice;
}

// === 绘制雷达图 ===
function drawRadar(canvas,details){
  let ctx=canvas.getContext('2d');let cx=150,cy=145,r=105;
  ctx.clearRect(0,0,300,300);
  let labels=['当位','相应','承乘','时中','比应'];
  let vals=[details.dangwei,details.xiangying,details.chengcheng,details.shizhong,details.biying];
  let colors=['#c9a96e','#5b8c5a','#7fb3d8','#d4a017','#b07cc6'];

  for(let l=0.2;l<=1;l+=0.2){
    ctx.beginPath();ctx.strokeStyle='#333';ctx.lineWidth=0.5;
    for(let i=0;i<5;i++){
      let a=-Math.PI/2+i*2*Math.PI/5,x=cx+Math.cos(a)*r*l,y=cy+Math.sin(a)*r*l;
      i===0?ctx.moveTo(x,y):ctx.lineTo(x,y);
    }
    ctx.closePath();ctx.stroke();
  }
  for(let i=0;i<5;i++){
    let a=-Math.PI/2+i*2*Math.PI/5;
    ctx.beginPath();ctx.strokeStyle='#444';ctx.moveTo(cx,cy);ctx.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r);ctx.stroke();
    ctx.fillStyle='#c9a96e';ctx.font='11px "Noto Serif SC"';
    ctx.fillText(labels[i],cx+Math.cos(a)*(r+22)-12,cy+Math.sin(a)*(r+22)+4);
  }
  ctx.beginPath();ctx.strokeStyle='#c9a96e';ctx.lineWidth=2;ctx.fillStyle='rgba(201,169,110,.12)';
  for(let i=0;i<5;i++){
    let a=-Math.PI/2+i*2*Math.PI/5,v=vals[i]/100;
    let x=cx+Math.cos(a)*r*v,y=cy+Math.sin(a)*r*v;
    i===0?ctx.moveTo(x,y):ctx.lineTo(x,y);
  }
  ctx.closePath();ctx.fill();ctx.stroke();
  for(let i=0;i<5;i++){
    let a=-Math.PI/2+i*2*Math.PI/5,v=vals[i]/100;
    ctx.beginPath();ctx.fillStyle=colors[i];ctx.arc(cx+Math.cos(a)*r*v,cy+Math.sin(a)*r*v,4,0,2*Math.PI);ctx.fill();
    ctx.fillStyle='#e0d5c1';ctx.font='9px monospace';ctx.fillText(vals[i]+'%',cx+Math.cos(a)*r*v+6,cy+Math.sin(a)*r*v+3);
  }
}

// === UI ===
let profileTags={personality:[]};

function toggleTag(el,cat){
  el.classList.toggle('active');
  let v=el.textContent;
  if(el.classList.contains('active'))profileTags[cat].push(v);
  else profileTags[cat]=profileTags[cat].filter(x=>x!==v);
}

function toggleCollapse(id){
  document.getElementById(id).classList.toggle('open');
}

function addPresetQ(prefix){
  let ta=document.getElementById('questionsInput');
  if(ta.value&&!ta.value.endsWith('\n'))ta.value+='\n';
  ta.value+=prefix;ta.focus();
}

function collectProfile(){
  let p={
    name:document.getElementById('pName').value,
    birth:document.getElementById('pBirth').value,
    gender:document.getElementById('pGender').value,
    hometown:document.getElementById('pHometown').value,
    city:document.getElementById('pCity').value,
    education:document.getElementById('pEducation').value,
    career:document.getElementById('pCareer').value,
    experience:document.getElementById('pExperience').value,
    personality:profileTags.personality,
    selfEval:document.getElementById('pSelfEval').value,
    extra:document.getElementById('pExtra').value,
  };
  localStorage.setItem('yisuan_profile',JSON.stringify(p));
  return p;
}

function loadProfile(){
  try{
    let d=JSON.parse(localStorage.getItem('yisuan_profile'));
    if(!d)return;
    document.getElementById('pName').value=d.name||'';
    document.getElementById('pBirth').value=d.birth||'';
    document.getElementById('pGender').value=d.gender||'';
    document.getElementById('pHometown').value=d.hometown||'';
    document.getElementById('pCity').value=d.city||'';
    document.getElementById('pEducation').value=d.education||'';
    document.getElementById('pCareer').value=d.career||'';
    document.getElementById('pExperience').value=d.experience||'';
    document.getElementById('pSelfEval').value=d.selfEval||'';
    document.getElementById('pExtra').value=d.extra||'';
    if(d.personality){
      profileTags.personality=d.personality;
      document.querySelectorAll('.question-tag').forEach(el=>{
        if(d.personality.includes(el.textContent))el.classList.add('active');
      });
    }
    updateProfileSummary(d);
  }catch(e){}
}

function updateProfileSummary(p){
  if(!p||!p.birth){
    document.getElementById('profileSummary').textContent='请填写以上信息（仅保存在您的设备中，不上传服务器）';
    return;
  }
  let age=new Date().getFullYear()-new Date(p.birth).getFullYear();
  let parts=[];
  if(p.name)parts.push(p.name);
  parts.push(`${age}岁`);
  if(p.gender==='male')parts.push('男');else if(p.gender==='female')parts.push('女');
  if(p.city)parts.push(p.city);
  if(p.career)parts.push(p.career);
  if(p.personality&&p.personality.length>0)parts.push(p.personality.slice(0,3).join('·'));
  document.getElementById('profileSummary').textContent='已建档：'+parts.join(' · ');
}

async function startAnalysis(){
  document.getElementById('startBtn').disabled=true;
  document.getElementById('spinner').classList.add('show');
  document.getElementById('resultCard').classList.remove('show');

  let profile=collectProfile();
  updateProfileSummary(profile);

  let qText=document.getElementById('questionsInput').value.trim();
  let questions=qText?qText.split('\n').filter(q=>q.trim()):[];

  // Simulate analysis delay
  await new Promise(r=>setTimeout(r,2000));

  let profileScores=analyzeProfile(profile);
  let qAnalysis=analyzeQuestions(questions);
  let context=getCurrentContext();
  let encoding=encodeToHexagram(profile,profileScores,questions,qAnalysis,context);

  let hex=getH(encoding.binary);
  let zhiBinary=getZhiGua(encoding.binary,encoding.changing);
  let zhiHex=getH(zhiBinary);
  let huBinary=getHuGua(encoding.binary);
  let huHex=getH(huBinary);
  let ev=evaluate(encoding.binary,encoding.changing);
  let interpretations=generateInterpretation(hex,ev,qAnalysis,profile,context);
  let advice=generateAdvice(hex,ev,encoding.changing,qAnalysis,profile);

  // Build result HTML
  let html=`
<div class="hex-symbol">${hex.s}</div>
<div class="hex-name">${hex.n}卦</div>
<div class="judgement ${ev.j}">${ev.text}</div>
<div class="score">${ev.score}<small> / 100</small></div>
<canvas id="radarChart" width="300" height="300"></canvas>

<div class="section"><h4>📜 卦辞</h4><p style="font-size:17px;color:var(--gold);letter-spacing:2px">${hex.ci||'（卦辞）'}</p><p style="font-size:12px;color:var(--text2)">${hex.tu||''}</p></div>
<div class="section"><h4>🏛 大象传</h4><p style="font-size:14px">${hex.dx||''}</p></div>

<div class="section"><h4>🔬 推演分析</h4>
<p style="font-size:12px;color:var(--text2);line-height:1.8">
<strong>三才归约：</strong>天时得分 ${encoding.analysis.tianScore}/4（${encoding.analysis.tianBits.map(b=>b?'阳':'阴').join('')}），
地利得分 ${encoding.analysis.diScore}/4（${encoding.analysis.diBits.map(b=>b?'阳':'阴').join('')}），
人和得分 ${encoding.analysis.renScore}/4（${encoding.analysis.renBits.map(b=>b?'阳':'阴').join('')}）<br>
<strong>六爻编码：</strong>${encoding.binary.split('').join(' ')} → ${hex.n}卦${hex.s}<br>
<strong>当前形势：</strong>${context.seasonal}<br>
<strong>个人特征：</strong>${profileScores.career?'事业导向':'均衡发展'}·${profileScores.stability>=2?'求稳':'求变'}·${profileScores.decision>=2?'决策压力':'常态'}
</p></div>
`;

  for(let interp of interpretations){
    html+=`<div class="section"><h4>${interp.name}</h4><p>${interp.text}</p></div>`;
  }

  if(encoding.changing.length>0){
    html+=`<div class="section"><h4>⚡ 变爻分析</h4>`;
    for(let i=5;i>=0;i--){
      let isC=encoding.changing.includes(5-i);
      html+=`<div style="display:flex;align-items:center;padding:4px 0;${isC?'background:rgba(201,169,110,.1);border-radius:4px':''}"><span style="width:24px;color:var(--gold)">${['初','二','三','四','五','上'][i]}</span><span style="font-size:18px">${encoding.binary[5-i]==='1'?'⚊':'⚋'}</span><span style="font-size:12px;color:var(--text2);flex:1">${hex.yc[i]||''}${isC?' ← 变':''}</span></div>`;
    }
    html+=`<div style="text-align:center;margin-top:8px"><span style="font-size:48px">${zhiHex.s}</span><br><span style="color:var(--gold)">${zhiHex.n}卦</span><br><span style="font-size:12px;color:var(--text2)">之卦 → 发展方向</span></div>`;
    html+=`</div>`;
  }

  html+=`<div class="section"><h4>💡 行动建议</h4>`;
  for(let a of advice){html+=`<p style="margin:4px 0">${a}</p>`;}
  html+=`</div>`;

  html+=`<div class="section"><h4>📐 运算公式</h4>
<p style="font-size:11px;color:var(--text2)">V(s,a)=${ev.details.dangwei}%×0.25+${ev.details.xiangying}%×0.25+${ev.details.chengcheng}%×0.15+${ev.details.shizhong}%×0.25+${ev.details.biying}%×0.10=${ev.score}<br>
互卦：${huHex.n}(${huHex.s}) · M=(S,A,I,T,V,γ) · S={0,1}⁶</p></div>`;

  document.getElementById('resultContent').innerHTML=html;
  document.getElementById('spinner').classList.remove('show');
  document.getElementById('resultCard').classList.add('show');
  document.getElementById('startBtn').disabled=false;

  // Draw radar
  setTimeout(()=>{
    let c=document.getElementById('radarChart');
    if(c)drawRadar(c,ev.details);
  },100);

  document.getElementById('resultCard').scrollIntoView({behavior:'smooth'});
}

// Init
document.addEventListener('DOMContentLoaded',()=>{loadProfile();});
