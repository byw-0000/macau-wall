'use client'

import { motion, useSpring, useMotionValue, useScroll } from 'framer-motion'
import { useState, useEffect } from 'react'
import Image from 'next/image'
import data from './data.json'
import { MapPin, FileText, ArrowDown, Database, MousePointer2, ArrowUp } from 'lucide-react'

export default function Home() {
  const [activeItem, setActiveItem] = useState(data[0])
  const [showTopBtn, setShowTopBtn] = useState(false)

  // --- 新增功能 1：获取页面滚动的进度 (0 ~ 1) ---
  const { scrollYProgress } = useScroll()
  // 让进度条有一个平滑的弹簧动画，而不是生硬地跳动
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  // 回到顶部逻辑
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 1000) setShowTopBtn(true)
      else setShowTopBtn(false)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="bg-[#1a1a1a] min-h-screen font-mono text-white/90 selection:bg-green-500/90 selection:text-black cursor-none relative">
      
      {/* 涂鸦光标 */}
      <CustomCursor />

      {/* ========================================================
          新增功能 2：全屏噪点覆盖层 (Noise Overlay)
          pointer-events-none: 保证鼠标能穿透它点击下面的东西
          mix-blend-overlay: 让噪点和背景融合
         ======================================================== */}
      <div 
        className="fixed inset-0 z-[40] pointer-events-none opacity-[0.05] mix-blend-overlay"
        style={{
            // 使用一个 SVG 数据作为噪点源，不需要加载外部图片
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />

      {/* ========================================================
          新增功能 3：顶部阅读进度条 (Progress Bar)
          fixed top-0: 固定在最顶端
          origin-left: 从左往右长
         ======================================================== */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-green-500 z-[100]"
        style={{ scaleX, transformOrigin: "0%" }}
      />


      {/* 回到顶部按钮 */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: showTopBtn ? 1 : 0, scale: showTopBtn ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        onClick={scrollToTop}
        style={{ pointerEvents: showTopBtn ? 'auto' : 'none' }}
        className="fixed bottom-8 right-8 z-50 w-12 h-12 bg-green-500 text-black rounded-full flex items-center justify-center hover:bg-white hover:scale-110 transition-all shadow-[0_0_20px_rgba(34,197,94,0.5)] cursor-none"
      >
        <ArrowUp size={24} strokeWidth={3} />
      </motion.button>

      {/* =========================================
          PART 1: INDEX 索引目录 
         ========================================= */}
      <IndexGrid />

      {/* 过渡带 */}
      <div className="w-full h-32 bg-gradient-to-b from-[#1a1a1a] to-[#0f0f0f] flex justify-center items-center z-30 relative border-t border-white/5">
         <div className="flex flex-col items-center gap-3 opacity-50 animate-bounce">
            <ArrowDown size={14} />
            <span className="text-[10px] tracking-[0.4em] uppercase font-bold text-green-500">Scroll to Explore</span>
         </div>
      </div>

      {/* =========================================
          PART 2: READING ROOM (正文阅读)
         ========================================= */}
      <div className="flex relative border-t border-white/10">
        
        {/* 左侧文字 */}
        <div className="w-[45%] relative z-10 border-r border-white/5 bg-[#111]">
          <div className="pb-[50vh]">
            {data.map((item) => (
              <motion.div 
                key={item.id}
                id={`section-${item.id}`} 
                onViewportEnter={() => setActiveItem(item)}
                viewport={{ margin: "-45% 0px -45% 0px" }}
                className="min-h-screen flex items-center justify-center p-8 md:p-12 border-b border-white/5"
              >
                <TextContent text={item.text} id={item.id} desc={item.desc} type={item.type} />
              </motion.div>
            ))}
          </div>
        </div>

        {/* 右侧图片 */}
        <div className="w-[55%] h-screen sticky top-0 flex items-center justify-center bg-[#0a0a0a] overflow-hidden">
          <div className="absolute inset-0 opacity-5 overflow-hidden pointer-events-none break-all text-[12px] leading-4 text-white select-none font-black">
             {Array(100).fill("MACAU WALL ARCHIVE ").join("")}
          </div>
          
          <div className="absolute inset-0 opacity-50 blur-[100px] scale-125 transition-all duration-700">
             {activeItem && (
               <Image src={activeItem.url} alt="bg" fill className="object-cover" unoptimized />
             )}
          </div>

          <div className="relative w-[85%] h-[85%] z-10">
            {activeItem && (
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, scale: 0.98, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.5, ease: "circOut" }}
                className="relative w-full h-full shadow-2xl bg-[#1a1a1a] border border-white/10 p-2"
              >
                <div className="relative w-full h-full overflow-hidden bg-[#050505]">
                    <Image 
                      src={activeItem.url} 
                      alt={activeItem.text}
                      fill
                      className="object-contain"
                      priority 
                      unoptimized 
                    />
                </div>
                <div className="absolute bottom-4 right-4 text-[10px] text-white/50 bg-black/80 px-2 py-1 backdrop-blur-md">
                   ARCHIVE_REF: {String(activeItem.id).padStart(4, '0')}
                </div>
              </motion.div>
            )}
          </div>
        </div>

      </div>
    </div>
  )
}

// =========================================================
// 组件：IndexGrid 
// =========================================================
function IndexGrid() {
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const scrollToSection = (id: number) => {
    const element = document.getElementById(`section-${id}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#1a1a1a] z-20 relative pt-24 pb-24 px-6 md:px-12">
      <div className="max-w-[1920px] mx-auto mb-12 flex flex-col gap-6 border-b border-white/20 pb-8">
         <div>
            <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-white m-0 leading-none">
               MACAU WALL<br/>MESSAGES
            </h1>
            <h2 className="text-2xl md:text-4xl mt-4 font-serif text-white/80 tracking-widest">
               澳門壁上留言集
            </h2>
         </div>
         <div className="flex justify-between items-end text-xs font-mono text-white/50 uppercase tracking-widest">
            <p className="flex items-center gap-2">
               <Database size={12} className="text-green-500"/>
               Digital Archive of Urban Fragments
            </p>
            <p>
               Items: <span className="text-green-500 text-lg font-bold">{data.length}</span>
            </p>
         </div>
      </div>

      <div className="max-w-[1920px] mx-auto grid grid-cols-10 md:grid-cols-15 lg:grid-cols-20 gap-px bg-[#333] border border-[#333]">
        {data.map((item) => (
          <div 
            key={item.id}
            className={`relative aspect-square group overflow-hidden bg-[#222] transition-colors duration-200 cursor-none
              ${selectedId === item.id ? 'z-10 ring-2 ring-green-500' : ''} 
            `}
            onClick={() => setSelectedId(selectedId === item.id ? null : item.id)}
            onDoubleClick={() => scrollToSection(item.id)}
          >
            <Image 
              src={item.url} 
              alt={item.text}
              fill
              className={`object-cover transition-all duration-300 
                ${selectedId === item.id ? 'opacity-20 grayscale brightness-50' : 'opacity-80 grayscale group-hover:opacity-100 group-hover:grayscale-0 group-hover:scale-125'}
              `}
              sizes="5vw"
              unoptimized
            />
            <div className={`absolute top-0.5 left-0.5 text-[8px] font-mono leading-none p-0.5 pointer-events-none transition-opacity duration-300
               ${selectedId === item.id ? 'text-green-500 opacity-100' : 'text-white/40 opacity-50 group-hover:opacity-100 group-hover:text-white group-hover:bg-black/50'}
            `}>
               {String(item.id).padStart(3, '0')}
            </div>
            {selectedId === item.id && (
               <div className="absolute inset-0 flex flex-col justify-center items-center p-1 text-center animate-in fade-in duration-200 pointer-events-none">
                  <p className="text-[9px] font-bold text-green-400 leading-tight line-clamp-4 overflow-hidden break-all">
                     {item.text.replace(/文字内容|内容|文字|提取|[:：]/g, "").slice(0, 25)}
                  </p>
               </div>
            )}
            {selectedId !== item.id && (
               <div className="absolute inset-0 bg-green-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none" />
            )}
          </div>
        ))}
      </div>
      
      <div className="max-w-[1920px] mx-auto mt-4 text-[10px] text-white/40 text-center uppercase tracking-[0.2em] flex items-center justify-center gap-4">
         <span><span className="text-green-500">[Click]</span> Info</span>
         <span><span className="text-green-500">[Double Click]</span> Jump</span>
      </div>
    </div>
  )
}

function CustomCursor() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springConfig = { damping: 25, stiffness: 700 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);
    };
    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 w-8 h-8 pointer-events-none z-[9999] mix-blend-difference"
      style={{
        translateX: cursorXSpring,
        translateY: cursorYSpring,
      }}
    >
      <div className="relative w-full h-full flex items-center justify-center">
         <div className="absolute w-full h-full border-2 border-green-500 rounded-full opacity-80 animate-spin-slow"></div>
         <div className="w-1 h-1 bg-green-500 rounded-full"></div>
         <div className="absolute w-full h-[1px] bg-green-500/50"></div>
         <div className="absolute h-full w-[1px] bg-green-500/50"></div>
      </div>
    </motion.div>
  );
}

function TextContent({ text, id, desc, type }: any) {
  let content = text;
  let location = "";
  const locationRegex = /(?:地点|地點|地址|位置|拍摄地|拍攝地|拍攝地點|拍摄地点|地区|地區|坐标|坐標|Location)[:：]?\s*/i;
  
  if (locationRegex.test(text)) {
    const parts = text.split(locationRegex);
    if (parts.length > 1) {
      location = parts.pop()?.trim() || "";
      content = parts.join(" "); 
    }
  }

  const dirtyPrefixRegex = /^[\s]*(?:内容|文字内容|文字提取|提取文字|文字|Text|Content|Extracted Text|提取)[:：\s]*/i;
  while (dirtyPrefixRegex.test(content)) {
    content = content.replace(dirtyPrefixRegex, "");
  }
  content = content.trim();

  return (
    <div className="w-full space-y-10">
       <div className="flex items-center gap-4 text-xs text-white/30 tracking-widest uppercase mb-6 border-b border-white/10 pb-4">
          <div className="w-10 h-10 bg-white/5 flex items-center justify-center font-bold text-green-500">
             {String(id).padStart(3, '0')}
          </div>
          <div className="flex flex-col">
             <span>Record Date</span>
             <span className="text-white/70">{desc}</span>
          </div>
       </div>

      <div>
        <div className="flex items-center gap-2 mb-4 text-green-500">
          <FileText size={14} />
          <span className="text-[10px] font-bold tracking-[0.3em] uppercase">Content</span>
        </div>
        <h2 className="text-4xl md:text-6xl font-black leading-[1.1] text-white/95 font-sans break-words whitespace-pre-wrap tracking-tight">
          {content || "No Text Found"}
        </h2>
      </div>

      {location && location.length > 0 && (
        <div className="pt-8 border-t border-white/10">
          <div className="flex items-center gap-2 mb-3 text-blue-400">
            <MapPin size={14} />
            <span className="text-[10px] font-bold tracking-[0.3em] uppercase">Location</span>
          </div>
          <p className="text-2xl text-white/70 font-serif italic">{location}</p>
        </div>
      )}

      <div className="mt-8">
         <span className="px-3 py-1.5 bg-[#222] border border-white/10 text-[10px] text-white/50 uppercase tracking-widest rounded-sm">
            Format: {type}
         </span>
      </div>
    </div>
  )
}