import React from 'react';
import { SlideData } from '../types/presentation';
import { Wind, Flame, MountainSnow, Diamond, Droplets, ImageOff } from 'lucide-react';

// Common text styles tuned to fit exactly within a 810px height container constraint (16:9)
const textTitle = "text-5xl md:text-6xl font-serif text-[rgb(44,44,44)] mb-8 tracking-[0.2em] leading-normal font-bold";
const textBody = "text-2xl md:text-3xl font-serif text-[rgb(60,60,60)] leading-relaxed tracking-wide space-y-6";
const textHighlight = "text-3xl md:text-4xl font-serif text-[rgb(44,44,44)] my-4 tracking-widest font-bold inline-block border-b-2 border-[rgb(180,180,180)] pb-2";

export const slides: SlideData[] = [
  // Slide 1
  {
    id: 1,
    content: (
      <div className="flex flex-col items-center justify-center text-center -mt-8">
        <h1 className="text-5xl md:text-6xl font-serif text-[rgb(30,30,30)] tracking-[0.25em] mb-12 leading-tight font-bold">
          五律归元 · 五音疗愈雅集
        </h1>
        <div className="h-[2px] w-48 bg-[rgb(180,180,180)] mb-10"></div>
        <h2 className="text-4xl font-serif text-[rgb(60,60,60)] tracking-widest mb-10">
          古琴 · 五行 · 身心调律
        </h2>
        <p className="text-2xl font-serif text-[rgb(100,100,100)] tracking-widest mt-8 bg-[rgba(0,0,0,0.03)] px-8 py-4 rounded-md">
          用声音重新调和身体的五根弦
        </p>
      </div>
    )
  },
  // Slide 2
  {
    id: 2,
    partName: "第一部分：引言",
    content: (
      <div className="max-w-5xl mx-auto flex flex-col justify-center text-center">
        <h2 className={textTitle}>为什么音乐可以疗愈</h2>
        <div className={textBody}>
          <p>中国古人认为：<br/><span className={textHighlight}>音可以入脏</span></p>
          <p className="mt-6">音乐不仅是艺术，<br />也是一种调理身体与情绪的方法。</p>
          <div className="mt-8 text-[rgb(120,120,120)] border-l-[4px] border-[rgb(180,180,180)] pl-8 text-left mx-auto max-w-2xl bg-[rgba(0,0,0,0.02)] py-6 pr-8 rounded-r-2xl">
            《黄帝内经》中就记载：<br/>
            五音可以调和五脏之气。
          </div>
        </div>
      </div>
    )
  },
  // Slide 3
  {
    id: 3,
    partName: "第一部分：引言",
    content: (
      <div className="max-w-5xl mx-auto flex flex-col justify-center items-center text-center">
        <h2 className={textTitle}>“樂”与“藥”</h2>
        <p className={textBody}>在汉字中，有一个非常有意思的现象：</p>
        
        <div className="flex items-center justify-center gap-12 my-8 bg-[rgb(255,255,255)] px-16 py-8 rounded-2xl shadow-custom border border-[rgb(235,235,235)]">
          <div className="flex flex-col items-center">
            <div className="text-[7rem] leading-none font-serif text-[rgb(44,44,44)]">樂</div>
            <div className="text-2xl text-[rgb(140,140,140)] mt-4 tracking-widest">（乐）</div>
          </div>
          
          <div className="flex flex-col items-center">
            <div className="text-4xl text-[rgb(150,150,150)] mb-8 tracking-widest">+ 草字头 =</div>
          </div>
          
          <div className="flex flex-col items-center">
            <div className="text-[7rem] leading-none font-serif text-[rgb(44,44,44)]">藥</div>
            <div className="text-2xl text-[rgb(140,140,140)] mt-4 tracking-widest">（药）</div>
          </div>
        </div>
        
        <p className={textBody}>古人认为，声音本身就具有疗愈的力量。</p>
      </div>
    )
  },
  // Slide 4
  {
    id: 4,
    partName: "第一部分：引言",
    content: (
      <div className="max-w-4xl mx-auto flex flex-col justify-center items-center text-center">
        <h2 className={textTitle}>五行体系</h2>
        <div className={textBody}>
          <p>中国传统思想中有一个基础模型：<br/><span className={textHighlight}>五行</span></p>
          <div className="flex justify-center flex-wrap gap-10 my-8 text-4xl font-bold tracking-[0.5em] text-[rgb(44,44,44)] border-y-2 border-[rgb(200,200,200)] py-6">
            <span>木</span> <span>火</span> <span>土</span> <span>金</span> <span>水</span>
          </div>
          <p>它描述的是<br/>自然与生命运行的五种能量。</p>
        </div>
      </div>
    )
  },
  // Slide 5
  {
    id: 5,
    partName: "第一部分：引言",
    content: (
      <div className="max-w-5xl mx-auto flex flex-col items-center">
        <h2 className={textTitle}>五行与人体</h2>
        <p className={`${textBody} text-center mb-8`}>在中医体系中<br/>五行与人体五脏相对应：</p>
        
        <div className="w-full max-w-xl mb-8 border-[2px] border-[rgb(220,220,220)] rounded-xl overflow-hidden shadow-custom">
          <div className="grid grid-cols-2 bg-[rgb(240,240,240)] border-b-[2px] border-[rgb(220,220,220)]">
            <div className="py-3 text-center font-bold text-2xl text-[rgb(60,60,60)] font-serif">五行</div>
            <div className="py-3 text-center font-bold text-2xl text-[rgb(60,60,60)] font-serif border-l-[2px] border-[rgb(220,220,220)]">脏腑</div>
          </div>
          {[['木', '肝'], ['火', '心'], ['土', '脾'], ['金', '肺'], ['水', '肾']].map(([element, organ], idx) => (
            <div key={element} className={`grid grid-cols-2 ${idx % 2 === 0 ? 'bg-[rgb(255,255,255)]' : 'bg-[rgb(250,250,250)]'} border-b-[2px] last:border-b-0 border-[rgb(230,230,230)]`}>
              <div className="py-3 text-center text-2xl text-[rgb(80,80,80)] font-serif">{element}</div>
              <div className="py-3 text-center text-2xl text-[rgb(80,80,80)] font-serif border-l-[2px] border-[rgb(230,230,230)]">{organ}</div>
            </div>
          ))}
        </div>
        
        <p className="text-2xl font-serif text-[rgb(120,120,120)] text-center tracking-widest">五脏的状态会影响情绪、精神和身体能量。</p>
      </div>
    )
  },
  // Slide 6
  {
    id: 6,
    partName: "第一部分：引言",
    content: (
      <div className="max-w-5xl mx-auto flex flex-col items-center">
        <h2 className={textTitle}>五行与五音</h2>
        <p className={`${textBody} text-center mb-8`}>在中国古代音乐体系中：<br/>五行对应 五音</p>
        
        <div className="w-full max-w-2xl mb-8 border-[2px] border-[rgb(220,220,220)] rounded-xl overflow-hidden shadow-custom">
          <div className="grid grid-cols-3 bg-[rgb(240,240,240)] border-b-[2px] border-[rgb(220,220,220)]">
            <div className="py-3 text-center font-bold text-2xl text-[rgb(60,60,60)] font-serif">五音</div>
            <div className="py-3 text-center font-bold text-2xl text-[rgb(60,60,60)] font-serif border-l-[2px] border-[rgb(220,220,220)]">五行</div>
            <div className="py-3 text-center font-bold text-2xl text-[rgb(60,60,60)] font-serif border-l-[2px] border-[rgb(220,220,220)]">脏腑</div>
          </div>
          {[['角', '木', '肝'], ['徵', '火', '心'], ['宫', '土', '脾'], ['商', '金', '肺'], ['羽', '水', '肾']].map(([tone, element, organ], idx) => (
            <div key={tone} className={`grid grid-cols-3 ${idx % 2 === 0 ? 'bg-[rgb(255,255,255)]' : 'bg-[rgb(250,250,250)]'} border-b-[2px] last:border-b-0 border-[rgb(230,230,230)]`}>
              <div className="py-3 text-center text-2xl text-[rgb(80,80,80)] font-serif">{tone}</div>
              <div className="py-3 text-center text-2xl text-[rgb(80,80,80)] font-serif border-l-[2px] border-[rgb(230,230,230)]">{element}</div>
              <div className="py-3 text-center text-2xl text-[rgb(80,80,80)] font-serif border-l-[2px] border-[rgb(230,230,230)]">{organ}</div>
            </div>
          ))}
        </div>
        
        <p className="text-2xl font-serif text-[rgb(120,120,120)] text-center tracking-widest">不同音高会影响不同的气机。</p>
      </div>
    )
  },
  // Slide 7
  {
    id: 7,
    partName: "第一部分：引言",
    content: (
      <div className="max-w-4xl mx-auto flex flex-col justify-center items-center text-center">
        <h2 className={textTitle}>五音疗愈的原理</h2>
        <div className={textBody}>
          <p>可以把人体想象成一件乐器。</p>
          <div className="my-8 text-[rgb(120,120,120)] tracking-[0.5em] text-3xl block bg-[rgb(255,255,255)] p-8 shadow-custom rounded-2xl border border-[rgb(240,240,240)] w-full">
            <span className="font-bold text-[rgb(44,44,44)] text-4xl">肝心脾肺肾</span><br/>
            <span className="text-xl mt-4 block">就像五根弦</span>
          </div>
          <p>当压力、情绪、疲劳出现时，<br/>这些弦可能会失调。</p>
          <div className="my-6 h-[2px] w-32 bg-[rgb(200,200,200)] mx-auto"></div>
          <p className="mt-4 font-bold text-[rgb(44,44,44)] text-4xl tracking-widest text-[#856d4d]">声音可以帮助重新调音。</p>
        </div>
      </div>
    )
  },
  // Slide 8
  {
    id: 8,
    partName: "第二部分：测算",
    content: (
      <div className="max-w-5xl mx-auto flex flex-col justify-center items-center w-full">
        <h2 className={textTitle}>五行能量测算</h2>
        <div className={textBody + " w-full text-center"}>
          <p className="mb-2">请使用微信扫码，通过 <span className="font-bold text-[rgb(44,44,44)]">灵运猫</span> 测算。</p>
          
          <div className="flex flex-row items-center justify-center gap-12 my-8 bg-[rgb(255,255,255)] px-12 py-8 rounded-3xl shadow-custom border border-[rgb(230,230,230)]">
            {/* QR Code Container */}
            <div className="shrink-0 flex flex-col items-center border-[2px] border-[rgb(245,245,245)] rounded-2xl p-4 bg-white shadow-sm relative">
              <img 
                src="https://raw.githubusercontent.com/edwardzhengsiyuan/PPT/main/qrcode.png" 
                alt="QR Code" 
                className="w-[200px] h-[200px] min-w-[200px] object-contain block z-10"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = 'none';
                  const fallback = document.getElementById('qr-error-fallback');
                  if (fallback) fallback.style.display = 'flex';
                }}
              />
              {/* Fallback Display if the Pixso URL expires */}
              <div 
                id="qr-error-fallback" 
                className="hidden w-[200px] h-[200px] flex-col items-center justify-center text-center p-3 border-2 border-dashed border-[rgb(220,220,220)] rounded-lg bg-[rgb(250,250,250)] absolute top-4 left-4 right-4 z-0"
              >
                <div className="text-[rgb(180,180,180)] mb-3">
                  <ImageOff size={40} strokeWidth={1.5} />
                </div>
                <p className="text-[rgb(120,120,120)] text-base font-serif leading-relaxed">图片链接已过期<br/>请重新上传替换<br/>您的系统二维码</p>
              </div>
              <p className="text-lg text-[rgb(130,130,130)] tracking-widest mt-6 font-bold z-10">微信扫一扫体验</p>
            </div>
            
            <div className="text-left font-serif text-[rgb(60,60,60)] pl-6 border-l-[3px] border-[rgb(240,240,240)]">
              <p className="font-bold text-3xl mb-4 text-[rgb(44,44,44)] tracking-widest border-b-[2px] border-[rgb(240,240,240)] pb-2 inline-block">操作指引：</p>
              <ol className="list-decimal pl-8 space-y-4 text-2xl leading-snug marker:font-bold marker:text-[rgb(160,160,160)]">
                <li>注册登录</li>
                <li>填写资料注册八字命盘</li>
                <li>分析进度100%完成后，<br/>
                    点击屏幕下方圆形，进入聊天<br/>
                    <span className="text-[#856d4d] font-bold text-2xl mt-2 block bg-[rgb(250,250,250)] px-4 py-3 rounded-lg border border-[rgb(240,240,240)]">提问：“我喜用什么五行”</span>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    )
  },
  // Slide 9
  {
    id: 9,
    partName: "第三部分：介绍嘉宾",
    content: (
      <div className="max-w-[1000px] mx-auto flex flex-col justify-center items-center self-center w-full">
        <h2 className={`${textTitle} text-center`}>命理师介绍</h2>
        <div className="w-full mt-4 bg-[rgb(255,255,255)] rounded-2xl shadow-custom border border-[rgb(240,240,240)] p-10 md:p-12">
          <div className="text-[1.35rem] font-serif text-[rgb(80,80,80)] leading-relaxed space-y-3">
            <div className="flex flex-col items-center mb-8 border-b-2 border-[rgb(240,240,240)] pb-6">
              <p className="text-5xl font-bold text-[rgb(44,44,44)] tracking-wider">郑斯元</p>
            </div>
            <ul className="list-none space-y-4 text-center">
              <li>本科毕业于武汉大学，硕士毕业于美国密歇根大学。</li>
              <li>安徽省朱子书院首席国学讲师。武汉大学校友会国学分会会员。</li>
              <li>曾在武大总图书馆举办《命理玄学浅谈》个人讲座，获得主讲人证书。<br/>参与微软“MS玄学”社群、香港AI玄学“MirrorAI”公司。</li>
              <li>研究命理（四柱八字+紫微斗数+占星）十年经验，<br/>在六爻，堪舆，相学等领域亦有造诣。在多地举办个人讲座。</li>
              <li>致力于通过东西方交叉验证，结合数学与人工智能科学揭示玄学真谛。<br/>发表全球第一篇AI大语言模型+八字的论文。</li>
            </ul>
          </div>
        </div>
      </div>
    )
  },
  // Slide 10
  {
    id: 10,
    partName: "第三部分：介绍嘉宾",
    content: (
      <div className="max-w-[1000px] mx-auto flex flex-col justify-center items-center self-center w-full">
        <h2 className={`${textTitle} text-center`}>古琴老师介绍</h2>
        <div className="w-full mt-4 bg-[rgb(255,255,255)] rounded-2xl shadow-custom border border-[rgb(240,240,240)] p-10 md:p-12">
          <div className="text-[1.35rem] font-serif text-[rgb(80,80,80)] leading-relaxed space-y-3">
            <div className="flex flex-col items-center mb-8 border-b-2 border-[rgb(240,240,240)] pb-6">
              <p className="text-5xl font-bold text-[rgb(44,44,44)] tracking-wider">兰岫山园园长</p>
            </div>
            <ul className="list-none space-y-4 text-center">
              <li>古琴艺术非遗传承人(中国传统文化促进会)</li>
              <li>古琴职业认证(高级)</li>
              <li>中国民族管弦乐学会古琴专业委员会(中国琴会)会员</li>
              <li>中国传统文化促进会古琴职业认证考点武汉地区负责人</li>
              <li>湖北省兰花学会理事</li>
              <li>中国国际丝绸博览会(杭州)“礼乐美少年”特邀评委</li>
              <li className="mt-6 text-[rgb(120,120,120)]">习琴十六年，古琴师承王晓春老师和台湾李孔元先生，<br/>请益于天津音乐学院李凤云教授与中央音乐学院赵家珍教授。</li>
            </ul>
          </div>
        </div>
      </div>
    )
  },
  // Slide 11
  {
    id: 11,
    partName: "第四部分：进入体验",
    content: (
      <div className="max-w-4xl mx-auto flex flex-col justify-center items-center text-center">
        <h2 className={textTitle}>调息</h2>
        <div className={textBody}>
          <p>接下来，请轻轻闭上眼睛<br/>做三次深呼吸：</p>
          <div className="my-16 flex flex-col items-center gap-8 text-5xl text-[rgb(100,100,100)] tracking-[0.4em] font-light">
            <div className="animate-pulse text-[rgb(40,40,40)]">吸气 ——</div>
            <div className="opacity-70">停留 ——</div>
            <div className="opacity-40">呼气</div>
          </div>
          <p className="text-[rgb(120,120,120)] text-3xl">让身体慢慢安静下来。</p>
        </div>
      </div>
    )
  },
  // Slide 12
  {
    id: 12,
    partName: "第四部分：进入体验",
    content: (
      <div className="max-w-4xl mx-auto flex flex-col justify-center items-center text-center w-full">
        <h2 className={textTitle}>观想五行</h2>
        <div className={textBody}>
          <p className="mb-2">在呼吸中<br/>可以在心中观想一种颜色：</p>
          
          <div className="flex flex-col gap-6 my-8 text-left bg-[rgb(255,255,255)] px-20 py-10 shadow-custom rounded-2xl mx-auto w-fit border border-[rgb(240,240,240)] text-3xl tracking-widest">
            <div className="flex items-center gap-8"><div className="w-8 h-8 rounded-full bg-[rgb(46,139,87)] shadow-inner"></div><span className="w-24">青色</span><span className="text-[rgb(200,200,200)] mr-4">——</span><span className="font-bold">木</span></div>
            <div className="flex items-center gap-8"><div className="w-8 h-8 rounded-full bg-[rgb(178,34,34)] shadow-inner"></div><span className="w-24">红色</span><span className="text-[rgb(200,200,200)] mr-4">——</span><span className="font-bold">火</span></div>
            <div className="flex items-center gap-8"><div className="w-8 h-8 rounded-full bg-[rgb(218,165,32)] shadow-inner"></div><span className="w-24">黄色</span><span className="text-[rgb(200,200,200)] mr-4">——</span><span className="font-bold">土</span></div>
            <div className="flex items-center gap-8"><div className="w-8 h-8 rounded-full border-[1.5px] border-[rgb(200,200,200)] bg-[rgb(255,255,255)] shadow-inner"></div><span className="w-24">白色</span><span className="text-[rgb(200,200,200)] mr-4">——</span><span className="font-bold">金</span></div>
            <div className="flex items-center gap-8"><div className="w-8 h-8 rounded-full bg-[rgb(40,40,40)] shadow-inner"></div><span className="w-24">黑色</span><span className="text-[rgb(200,200,200)] mr-4">——</span><span className="font-bold">水</span></div>
          </div>
          
          <p className="text-[rgb(120,120,120)] text-2xl">哪一种颜色自然出现，就停留在那里。</p>
        </div>
      </div>
    )
  },
  // Slide 13 (Wood)
  {
    id: 13,
    partName: "第五部分：五音体验",
    bgTint: "rgba(46, 139, 87, 0.04)",
    content: (
      <div className="max-w-4xl mx-auto flex flex-col justify-center items-center text-center">
        <Wind className="mb-8 text-[rgb(46,139,87)] opacity-40 bg-[rgba(255,255,255,0.5)] rounded-full p-6 shadow-sm" size={100} strokeWidth={1} />
        <h2 className="text-5xl font-serif text-[rgb(46,139,87)] mb-10 tracking-widest font-bold">角音 · 木 · 肝</h2>
        <div className="space-y-8 text-2xl md:text-3xl font-serif text-[rgb(60,60,60)] tracking-widest">
          <div className="bg-[rgba(255,255,255,0.6)] px-10 py-6 rounded-2xl border border-[rgba(255,255,255,0.8)] shadow-sm">
            <span className="text-[rgb(130,130,130)] text-xl block mb-3 uppercase tracking-[0.3em]">关键词</span>
            <span className="text-5xl font-bold tracking-[0.2em]">舒展</span>
          </div>
          <p className="text-[rgb(80,80,80)] leading-loose">角音像春风，帮助气机流动。<br/>疏解肝气，缓解压抑。</p>
        </div>
      </div>
    )
  },
  // Slide 14 (Fire)
  {
    id: 14,
    partName: "第五部分：五音体验",
    bgTint: "rgba(178, 34, 34, 0.04)",
    content: (
      <div className="max-w-4xl mx-auto flex flex-col justify-center items-center text-center">
        <Flame className="mb-8 text-[rgb(178,34,34)] opacity-40 bg-[rgba(255,255,255,0.5)] rounded-full p-6 shadow-sm" size={100} strokeWidth={1} />
        <h2 className="text-5xl font-serif text-[rgb(178,34,34)] mb-10 tracking-widest font-bold">徵音 · 火 · 心</h2>
        <div className="space-y-8 text-2xl md:text-3xl font-serif text-[rgb(60,60,60)] tracking-widest">
          <div className="bg-[rgba(255,255,255,0.6)] px-10 py-6 rounded-2xl border border-[rgba(255,255,255,0.8)] shadow-sm">
            <span className="text-[rgb(130,130,130)] text-xl block mb-3 uppercase tracking-[0.3em]">关键词</span>
            <span className="text-5xl font-bold tracking-[0.2em]">温暖</span>
          </div>
          <p className="text-[rgb(80,80,80)] leading-loose">徵音像阳光，带来温度与活力。<br/>温养心气，恢复精神能量。</p>
        </div>
      </div>
    )
  },
  // Slide 15 (Earth)
  {
    id: 15,
    partName: "第五部分：五音体验",
    bgTint: "rgba(218, 165, 32, 0.05)",
    content: (
      <div className="max-w-4xl mx-auto flex flex-col justify-center items-center text-center">
        <MountainSnow className="mb-8 text-[rgb(180,140,20)] opacity-40 bg-[rgba(255,255,255,0.5)] rounded-full p-6 shadow-sm" size={100} strokeWidth={1} />
        <h2 className="text-5xl font-serif text-[rgb(180,140,20)] mb-10 tracking-widest font-bold">宫音 · 土 · 脾</h2>
        <div className="space-y-8 text-2xl md:text-3xl font-serif text-[rgb(60,60,60)] tracking-widest">
          <div className="bg-[rgba(255,255,255,0.6)] px-10 py-6 rounded-2xl border border-[rgba(255,255,255,0.8)] shadow-sm">
            <span className="text-[rgb(130,130,130)] text-xl block mb-3 uppercase tracking-[0.3em]">关键词</span>
            <span className="text-5xl font-bold tracking-[0.2em]">稳定</span>
          </div>
          <p className="text-[rgb(80,80,80)] leading-loose">宫音沉稳，像大地一样安定。<br/>安抚脾胃，缓解焦虑与思虑。</p>
        </div>
      </div>
    )
  },
  // Slide 16 (Metal)
  {
    id: 16,
    partName: "第五部分：五音体验",
    bgTint: "rgba(160, 160, 160, 0.08)",
    content: (
      <div className="max-w-4xl mx-auto flex flex-col justify-center items-center text-center">
        <Diamond className="mb-8 text-[rgb(120,120,120)] opacity-40 bg-[rgba(255,255,255,0.5)] rounded-full p-6 shadow-sm" size={100} strokeWidth={1} />
        <h2 className="text-5xl font-serif text-[rgb(100,100,100)] mb-10 tracking-widest font-bold">商音 · 金 · 肺</h2>
        <div className="space-y-8 text-2xl md:text-3xl font-serif text-[rgb(60,60,60)] tracking-widest">
          <div className="bg-[rgba(255,255,255,0.6)] px-10 py-6 rounded-2xl border border-[rgba(255,255,255,0.8)] shadow-sm">
            <span className="text-[rgb(130,130,130)] text-xl block mb-3 uppercase tracking-[0.3em]">关键词</span>
            <span className="text-5xl font-bold tracking-[0.2em]">净化</span>
          </div>
          <p className="text-[rgb(80,80,80)] leading-loose">商音清亮，像秋天的空气。<br/>宣发肺气，清散悲伤与压力。</p>
        </div>
      </div>
    )
  },
  // Slide 17 (Water)
  {
    id: 17,
    partName: "第五部分：五音体验",
    bgTint: "rgba(25, 25, 112, 0.04)",
    content: (
      <div className="max-w-4xl mx-auto flex flex-col justify-center items-center text-center">
        <Droplets className="mb-8 text-[rgb(25,25,112)] opacity-40 bg-[rgba(255,255,255,0.5)] rounded-full p-6 shadow-sm" size={100} strokeWidth={1} />
        <h2 className="text-5xl font-serif text-[rgb(25,25,112)] mb-10 tracking-widest font-bold">羽音 · 水 · 肾</h2>
        <div className="space-y-8 text-2xl md:text-3xl font-serif text-[rgb(60,60,60)] tracking-widest">
          <div className="bg-[rgba(255,255,255,0.6)] px-10 py-6 rounded-2xl border border-[rgba(255,255,255,0.8)] shadow-sm">
            <span className="text-[rgb(130,130,130)] text-xl block mb-3 uppercase tracking-[0.3em]">关键词</span>
            <span className="text-5xl font-bold tracking-[0.2em]">归藏</span>
          </div>
          <p className="text-[rgb(80,80,80)] leading-loose">羽音低沉而深远，像流水与深海。<br/>滋养肾水，找回本源的能量。</p>
        </div>
      </div>
    )
  },
  // Slide 18
  {
    id: 18,
    partName: "第六部分：古琴疗愈",
    content: (
      <div className="max-w-4xl mx-auto flex flex-col justify-center items-center text-center">
        <h2 className={textTitle}>进入疗愈音乐</h2>
        <div className={textBody}>
          <p>接下来<br/>是古琴的沉浸式疗愈演奏。</p>
          <div className="h-[2px] w-32 bg-[rgb(200,200,200)] mx-auto my-8"></div>
          <p>你不需要刻意去寻找旋律，<br/>只需要去感受声音在你体内的振动。</p>
          <p className="text-[rgb(120,120,120)] mt-8 bg-[rgba(0,0,0,0.03)] px-8 py-4 rounded-lg inline-block border border-[rgba(0,0,0,0.05)]">如果想闭眼，就让自己安静休息。</p>
        </div>
      </div>
    )
  },
  // Slide 19
  {
    id: 19,
    partName: "第六部分：古琴疗愈",
    content: (
      <div className="flex flex-col items-center justify-center text-center">
        <p className="text-4xl font-serif text-[rgb(80,80,80)] tracking-[0.4em] leading-loose">
          闭上眼睛，<br/><br/>让身体随着琴声流动。
        </p>
      </div>
    )
  },
  // Slide 20
  {
    id: 20,
    partName: "结束",
    content: (
      <div className="max-w-4xl mx-auto flex flex-col justify-center items-center text-center">
        <h2 className="text-5xl font-serif text-[rgb(44,44,44)] mb-10 tracking-[0.3em] font-bold">听音结束</h2>
        <div className={textBody}>
          <p>请慢慢睁开眼睛，</p>
          <p>喝一口五行茶，让意识重新回到当下。</p>
        </div>
        <div className="mt-12 pt-10 border-t-[2px] border-[rgb(210,210,210)] w-full max-w-xl">
          <p className="text-4xl font-serif text-[rgb(44,44,44)] tracking-[0.5em] mb-4 font-bold text-[#856d4d]">愿五气调和</p>
          <p className="text-4xl font-serif text-[rgb(44,44,44)] tracking-[0.5em] mt-3 font-bold text-[#856d4d]">身心安定</p>
        </div>
      </div>
    )
  }
];