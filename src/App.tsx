import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, ArrowLeft, ArrowRight } from 'lucide-react';
import { slides, SlideData } from './data/slides';

interface Theme {
  id: string;
  bgGrid: string[];
  cardBg: string;
  cardBorder: string;
  textMain: string;
  textAccent: string;
  textSub: string;
  iconBg: string;
  iconText: string;
  navBg: string;
  navButtons: string;
  navActive: string;
}

const THEMES: Theme[] = [
  {
    id: 'blue',
    bgGrid: ['#002776', '#009b3a', '#fedf00', '#0052cc', '#ffffff', '#002776', '#009b3a', '#ffffff', '#fedf00', '#0052cc', '#ffffff', '#009b3a'],
    cardBg: 'bg-[#ffffff]/95',
    cardBorder: 'border-[#002776]/20',
    textMain: 'text-[#002776]',
    textAccent: 'text-[#009b3a]',
    textSub: 'text-[#0052cc]',
    iconBg: 'from-[#002776] to-[#0052cc]',
    iconText: 'text-white',
    navBg: 'bg-[#ffffff]/90',
    navButtons: 'text-[#002776] hover:bg-[#f0f0f0]',
    navActive: 'bg-[#009b3a]'
  },
  {
    id: 'green',
    bgGrid: ['#009b3a', '#001a4f', '#009b3a', '#fedf00', '#0052cc', '#fedf00', '#ffffff', '#0052cc', '#0052cc', '#ffffff', '#0052cc', '#001a4f'],
    cardBg: 'bg-[#001a4f]/95',
    cardBorder: 'border-[#009b3a]/50',
    textMain: 'text-white',
    textAccent: 'text-[#fedf00]',
    textSub: 'text-[#009b3a]',
    iconBg: 'from-[#009b3a] to-[#0052cc]',
    iconText: 'text-white',
    navBg: 'bg-[#001a4f]/90',
    navButtons: 'text-white hover:bg-[#002776]',
    navActive: 'bg-[#fedf00]'
  },
  {
    id: 'yellow',
    bgGrid: ['#fedf00', '#002776', '#ffffff', '#009b3a', '#fedf00', '#009b3a', '#fedf00', '#0052cc', '#001a4f', '#ffffff', '#fedf00', '#002776'],
    cardBg: 'bg-[#009b3a]/95',
    cardBorder: 'border-[#fedf00]/50',
    textMain: 'text-white',
    textAccent: 'text-[#fedf00]',
    textSub: 'text-[#001a4f]',
    iconBg: 'from-[#fedf00] to-[#002776]',
    iconText: 'text-[#fedf00]',
    navBg: 'bg-[#009b3a]/90',
    navButtons: 'text-white hover:bg-[#007a2e]',
    navActive: 'bg-[#fedf00]'
  },
  {
    id: 'white',
    bgGrid: ['#ffffff', '#009b3a', '#ffffff', '#fedf00', '#002776', '#ffffff', '#0052cc', '#ffffff', '#009b3a', '#fedf00', '#ffffff', '#001a4f'],
    cardBg: 'bg-[#002776]/95',
    cardBorder: 'border-[#ffffff]/30',
    textMain: 'text-white',
    textAccent: 'text-[#fedf00]',
    textSub: 'text-[#009b3a]',
    iconBg: 'from-[#ffffff] to-[#fedf00]',
    iconText: 'text-[#001a4f]',
    navBg: 'bg-[#002776]/90',
    navButtons: 'text-white hover:bg-[#001a4f]',
    navActive: 'bg-[#fedf00]'
  }
];

const GeometricBackground = ({ colors }: { colors: string[] }) => {
  return (
    <svg className="absolute inset-0 w-full h-full object-cover" preserveAspectRatio="none" viewBox="0 0 1200 800">
      <defs>
        <clipPath id="grid-clip">
          <rect width="1200" height="800" />
        </clipPath>
      </defs>
      <g clipPath="url(#grid-clip)">
        {colors.map((color, i) => {
          const x = (i % 4) * 300;
          const y = Math.floor(i / 4) * 267;
          return <rect key={`rect-${i}`} x={x} y={y} width="300" height="268" fill={color} className="transition-all duration-1000 ease-in-out" />;
        })}
        {/* Curvas decorativas inspiradas no design Bauhaus/Copa */}
        <path d="M 0,133 Q 150,133 150,0" stroke="#001a4f" strokeWidth="24" fill="none" />
        <path d="M 450,0 Q 450,133 600,133 M 750,267 Q 750,133 900,133" stroke="#fedf00" strokeWidth="24" fill="none" />
        <path d="M 900,0 Q 900,133 1050,133 M 1050,133 Q 1200,133 1200,267" stroke="#0052cc" strokeWidth="24" fill="none" />
        
        <path d="M 150,267 Q 300,267 300,400 Q 300,534 150,534 M 600,267 Q 600,400 750,400" stroke="#ffffff" strokeWidth="24" fill="none" />
        <path d="M 600,534 Q 600,400 450,400" stroke="#009b3a" strokeWidth="24" fill="none" />
        <path d="M 900,267 Q 900,400 1050,400 Q 1200,400 1200,534" stroke="#fedf00" strokeWidth="24" fill="none" />
        
        <path d="M 0,667 Q 150,667 150,800 M 300,534 Q 300,667 450,667 M 750,534 Q 750,667 600,667" stroke="#001a4f" strokeWidth="24" fill="none" />
        <path d="M 750,800 Q 750,667 900,667" stroke="#ffffff" strokeWidth="24" fill="none" />
        <path d="M 1050,534 Q 1050,667 1200,667" stroke="#001a4f" strokeWidth="24" fill="none" />
        <path d="M 1050,800 Q 1050,667 1200,667" stroke="#009b3a" strokeWidth="24" fill="none" />
      </g>
    </svg>
  );
};

function IntroSlide({ slide, theme }: { slide: SlideData; theme: Theme }) {
  return (
    <div className="flex flex-col items-center justify-center text-center w-full max-w-5xl mx-auto px-2">
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`mb-6 md:mb-8 ${theme.cardBg} backdrop-blur-2xl p-6 md:p-12 rounded-[2rem] md:rounded-[2.5rem] border ${theme.cardBorder} shadow-2xl w-full relative overflow-hidden`}
      >
        <span className={`inline-block py-1.5 px-4 md:px-5 rounded-full border ${theme.cardBorder} ${theme.textAccent} font-mono text-xs md:text-sm font-bold tracking-[0.2em] uppercase mb-6 md:mb-8 shadow-sm bg-black/5`}>
          Treinamento de Equipe
        </span>
        <h1 className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black ${theme.textAccent} mb-4 md:mb-6 uppercase tracking-tight leading-[1.1] drop-shadow-sm`}>
          {slide.title}
        </h1>
        {slide.subtitle && (
          <h2 className={`text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold ${theme.textMain} max-w-4xl mx-auto leading-snug mt-4 md:mt-6 opacity-90`}>
            {slide.subtitle}
          </h2>
        )}
      </motion.div>

      {slide.content && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className={`mt-2 md:mt-4 w-full ${theme.cardBg} border ${theme.cardBorder} backdrop-blur-2xl p-6 md:p-10 rounded-[1.5rem] md:rounded-[2rem] max-w-4xl shadow-xl`}
        >
          <p className={`text-base sm:text-lg md:text-xl ${theme.textMain} leading-relaxed font-medium z-10 relative opacity-90`}>
            {slide.content}
          </p>
        </motion.div>
      )}
    </div>
  );
}

function SplitSlide({ slide, theme }: { slide: SlideData; theme: Theme }) {
  return (
    <div className="flex flex-col w-full max-w-7xl mx-auto px-2 justify-center">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className={`mb-6 md:mb-10 text-center ${theme.cardBg} backdrop-blur-2xl p-6 md:p-10 rounded-[2rem] md:rounded-[2.5rem] border ${theme.cardBorder} shadow-2xl max-w-5xl mx-auto w-full`}
      >
        <h2 className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black ${theme.textAccent} mb-3 md:mb-4 tracking-tight drop-shadow-sm uppercase`}>
          {slide.title}
        </h2>
        {slide.subtitle && (
          <p className={`text-base sm:text-lg md:text-2xl ${theme.textMain} font-semibold max-w-4xl mx-auto opacity-90`}>
            {slide.subtitle}
          </p>
        )}
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 w-full mt-2">
        {slide.items?.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            className={`group flex flex-col relative ${theme.cardBg} border ${theme.cardBorder} p-6 md:p-8 lg:p-10 rounded-[1.5rem] md:rounded-[2.5rem] backdrop-blur-2xl hover:scale-[1.02] transition-transform duration-300 shadow-xl`}
          >
            <div className={`p-4 md:p-5 self-start bg-gradient-to-br ${theme.iconBg} rounded-[1rem] md:rounded-[1.5rem] ${theme.iconText} mb-6 shadow-lg border border-white/20 ring-4 ring-black/5`}>
              {item.icon}
            </div>
            <h3 className={`text-xl md:text-2xl lg:text-3xl font-black ${theme.textAccent} mb-3 leading-tight tracking-tight`}>
              {item.title}
            </h3>
            <p className={`${theme.textMain} leading-relaxed text-sm sm:text-base md:text-lg font-medium opacity-90`}>
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function OutroSlide({ slide, theme }: { slide: SlideData; theme: Theme }) {
  return (
    <div className="flex flex-col items-center justify-center text-center w-full max-w-5xl mx-auto px-2">
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`${theme.cardBg} backdrop-blur-2xl p-8 md:p-16 lg:p-20 rounded-[2rem] md:rounded-[3rem] border ${theme.cardBorder} shadow-2xl w-full`}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, type: "spring", bounce: 0.4, delay: 0.2 }}
          className={`flex justify-center mb-6 md:mb-8 ${theme.textAccent} drop-shadow-[0_0_25px_rgba(254,223,0,0.5)]`}
        >
          <div className={`p-5 md:p-6 lg:p-8 bg-gradient-to-br ${theme.iconBg} rounded-[1.5rem] md:rounded-[2rem] text-white shadow-xl border border-white/20`}>
            <Trophy className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24" />
          </div>
        </motion.div>

        <h1 className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black ${theme.textAccent} mb-4 md:mb-6 uppercase tracking-tight leading-tight drop-shadow-sm`}>
          {slide.title}
        </h1>
        
        {slide.subtitle && (
          <h2 className={`text-lg sm:text-xl md:text-2xl lg:text-3xl ${theme.textMain} mb-6 md:mb-8 font-bold opacity-90`}>
            {slide.subtitle}
          </h2>
        )}

        {slide.content && (
          <div className={`mt-6 md:mt-10 pt-6 md:pt-10 border-t ${theme.cardBorder}`}>
            <p className={`text-base sm:text-xl md:text-2xl ${theme.textMain} leading-relaxed font-medium max-w-3xl mx-auto opacity-90`}>
              {slide.content}
            </p>
          </div>
        )}
      </motion.div>
    </div>
  );
}

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const theme = THEMES[currentIndex % THEMES.length];

  const goToNextSlide = useCallback(() => {
    if (currentIndex < slides.length - 1) {
      setDirection(1);
      setCurrentIndex((prev) => prev + 1);
    }
  }, [currentIndex]);

  const goToPrevSlide = useCallback(() => {
    if (currentIndex > 0) {
      setDirection(-1);
      setCurrentIndex((prev) => prev - 1);
    }
  }, [currentIndex]);

  const goToSlide = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        goToNextSlide();
      } else if (e.key === 'ArrowLeft') {
        goToPrevSlide();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToNextSlide, goToPrevSlide]);

  const currentSlide = slides[currentIndex];

  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
      scale: 0.95
    }),
    center: { zIndex: 1, x: 0, opacity: 1, scale: 1 },
    exit: (dir: number) => ({
      zIndex: 0,
      x: dir < 0 ? 100 : -100,
      opacity: 0,
       scale: 0.95
    })
  };

  const renderSlideContent = () => {
    if (!currentSlide) return null;
    switch (currentSlide.layout) {
      case 'intro':
        return <IntroSlide slide={currentSlide} theme={theme} />;
      case 'split':
        return <SplitSlide slide={currentSlide} theme={theme} />;
      case 'outro':
        return <OutroSlide slide={currentSlide} theme={theme} />;
      default:
        return null;
    }
  };

  return (
    <div className="relative w-full min-h-screen h-[100dvh] flex flex-col overflow-hidden font-sans selection:bg-black/20">
      
      {/* Dynamic Geometric Background */}
      <GeometricBackground colors={theme.bgGrid} />

      {/* Main Slide Area */}
      <div className="relative z-10 flex-grow w-full overflow-hidden">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="absolute inset-0 w-full h-full overflow-y-auto overflow-x-hidden pointer-events-auto"
          >
            <div className="w-full min-h-full flex flex-col p-4 sm:p-6 md:p-8 lg:p-10">
              <div className="m-auto w-full flex-shrink-0">
                {renderSlideContent()}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Controls (Bottom Bar) */}
      <div className={`relative z-20 flex items-center justify-between px-6 py-5 ${theme.navBg} backdrop-blur-xl border-t border-black/10 transition-colors duration-700 shadow-[0_-10px_40px_rgba(0,0,0,0.1)]`}>
        <div className="hidden md:flex gap-3">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => goToSlide(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 min-w-8 ${
                idx === currentIndex 
                  ? `w-16 ${theme.navActive} shadow-md` 
                  : 'w-4 bg-black/20 hover:bg-black/30'
              }`}
              aria-label={`Ir para slide ${idx + 1}`}
            />
          ))}
        </div>

        <div className={`md:hidden ${theme.textMain} text-sm font-mono tracking-widest bg-black/5 px-4 py-1.5 rounded-full border border-black/10 font-bold`}>
          MÓDULO {currentIndex + 1} / {slides.length}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={goToPrevSlide}
            disabled={currentIndex === 0}
            className={`p-3.5 rounded-full flex items-center justify-center transition-all ${
              currentIndex === 0 
                ? 'opacity-30 cursor-not-allowed bg-black/5 text-black' 
                : `${theme.navButtons} shadow-sm active:scale-95`
            }`}
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          
          <button
            onClick={goToNextSlide}
            disabled={currentIndex === slides.length - 1}
            className={`p-3.5 rounded-full flex items-center justify-center transition-all ${
              currentIndex === slides.length - 1 
                ? 'opacity-30 cursor-not-allowed bg-black/5 text-black' 
                : `${theme.navButtons} shadow-sm active:scale-95`
            }`}
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

