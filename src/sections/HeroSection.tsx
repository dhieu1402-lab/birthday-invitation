import React from 'react';
import { Envelope } from '../components/Envelope';
import { Sparkles, Clock, MapPin, ChevronDown } from 'lucide-react';
import { useInvitation } from '../context/useInvitation';

interface HeroSectionProps {
  isOpened: boolean;
  onOpen: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ isOpened, onOpen }) => {
  const { config } = useInvitation();
  const { club, event } = config;

  if (!isOpened) {
    return <Envelope onOpen={onOpen} />;
  }

  return (
    <section className="relative min-h-[85vh] sm:min-h-screen flex flex-col items-center justify-center text-center px-4 pt-16 pb-16 overflow-hidden sn2-hero-bg">
      {/* Ambient sky-blue glow with subtle scroll parallax */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] sm:w-[650px] h-[360px] sm:h-[650px] bg-gradient-to-tr from-[#38bdf8]/25 via-[#88cef4]/15 to-[#f5c542]/10 rounded-full blur-3xl pointer-events-none"
        style={{ transform: 'translate3d(0, calc(var(--scroll-y, 0px) * 0.22), 0)' }}
      ></div>

      {/* Floating Sparkles */}
      <div className="absolute top-16 left-8 animate-float-slow text-[#f5c542] opacity-80">
        <Sparkles className="w-6 h-6" />
      </div>
      <div className="absolute top-32 right-10 animate-float-slow text-[#88cef4] opacity-80" style={{ animationDelay: '1.5s' }}>
        <Sparkles className="w-7 h-7" />
      </div>

      <div className="relative z-10 w-full max-w-3xl mx-auto flex flex-col items-center animate-fade-in">
        {/* Main Event Banner */}
        <div className="w-full mb-7 rounded-2xl sm:rounded-3xl overflow-hidden border-2 border-[#f5c542]/50 bg-white/12 p-1.5 sm:p-2 shadow-[0_24px_60px_rgba(4,31,61,0.5)] backdrop-blur-sm">
          <img
            src="./images/banner-horizon-18.jpg"
            alt={`${club.name} (${club.shortName}) - ${event.theme || event.editionLine2}`}
            className="w-full h-auto rounded-xl sm:rounded-2xl object-cover block"
          />
        </div>

        {/* Quick Start-Time Reminder & Venue Badges */}
        <div className="flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm text-white mb-8 font-display">
          <span className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#041f3d]/55 border border-white/25 backdrop-blur-md shadow">
            <Clock className="w-4 h-4 text-[#f5c542]" />
            Bắt đầu: {event.startTime} • {event.dateDisplay}
          </span>
          <span className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#041f3d]/55 border border-white/25 backdrop-blur-md shadow">
            <MapPin className="w-4 h-4 text-[#7dd3fc]" />
            {event.venue}
          </span>
        </div>

        {/* Scroll indicator */}
        <a
          href="#invitation"
          className="group inline-flex flex-col items-center gap-2 text-xs font-semibold font-display text-white/95 hover:text-white transition-colors"
        >
          <span className="drop-shadow-sm">Xem thiệp mời chi tiết</span>
          <div className="p-2.5 rounded-full bg-white text-[#0284c7] shadow-lg group-hover:scale-105 transition-all animate-bounce">
            <ChevronDown className="w-4 h-4" />
          </div>
        </a>
      </div>
    </section>
  );
};
