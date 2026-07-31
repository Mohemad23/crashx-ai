import React from 'react';
import { Download, Send, Youtube, ShieldCheck, Zap, Sparkles, TrendingUp, CheckCircle2, Star, Cpu } from 'lucide-react';
import { APP_CONFIG } from '../config';

interface HeroProps {
  onOpenDownloadModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenDownloadModal }) => {
  return (
    <section id="hero" className="relative overflow-hidden py-12 md:py-20 lg:py-24">
      {/* Background Glowing Lights */}
      <div className="absolute top-1/4 right-1/2 translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 left-10 w-[350px] h-[350px] bg-blue-600/15 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Right Column: Hero Content & CTA (RTL Primary) */}
          <div className="lg:col-span-7 text-right space-y-6">
            
            {/* Top Announcement Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-cyan-400 animate-ping" />
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>الإصدار المحدث {APP_CONFIG.version} متوفر الآن برابط مباشر</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-[1.2] tracking-tight">
              تطبيق <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent drop-shadow-sm">{APP_CONFIG.appName}</span> <br />
              الذكاء الاصطناعي الأقوى للتحليل والبيانات
            </h1>

            {/* Sub-headline / Description */}
            <p className="text-base sm:text-lg lg:text-xl font-medium leading-relaxed max-w-2xl text-slate-300">
              حمل التطبيق الآن برابط مباشر واستفد من خوارزميات التحليل المتقدمة. تابع التحديثات اليومية وانضم لقناتنا الرسمية على التيليجرام ({APP_CONFIG.telegram.subscribersCount} مشترك).
            </p>

            {/* Key Value Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 py-2">
              <div className="flex items-center gap-2 p-2.5 rounded-xl border bg-slate-900/60 border-slate-800">
                <ShieldCheck className="w-5 h-5 text-cyan-400 shrink-0" />
                <span className="text-xs font-bold">آمن 100% وبدون إعلانات</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl border bg-slate-900/60 border-slate-800">
                <TrendingUp className="w-5 h-5 text-emerald-400 shrink-0" />
                <span className="text-xs font-bold">خوارزميات فائقة السرعة</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl border col-span-2 sm:col-span-1 bg-slate-900/60 border-slate-800">
                <Zap className="w-5 h-5 text-amber-400 shrink-0" />
                <span className="text-xs font-bold">تحديثات مستمرة 24/7</span>
              </div>
            </div>

            {/* Download CTA Buttons & Social Links */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                id="hero-download-btn"
                onClick={onOpenDownloadModal}
                className="relative group overflow-hidden px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 text-white font-black text-base shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-3 cursor-pointer"
              >
                <Download className="w-6 h-6 group-hover:translate-y-1 transition-transform duration-300" />
                <span>تحميل التطبيق مجاناً (APK)</span>
                <span className="bg-white/20 text-white text-xs px-2.5 py-0.5 rounded-full font-bold">
                  {APP_CONFIG.fileSize}
                </span>
              </button>

              <div className="flex items-center gap-3">
                <a
                  href={APP_CONFIG.telegram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-none px-5 py-4 rounded-2xl font-bold text-sm border flex items-center justify-center gap-2 transition-all duration-300 bg-slate-900 border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-500/50"
                >
                  <Send className="w-5 h-5 text-cyan-400" />
                  <span>التيليجرام ({APP_CONFIG.telegram.subscribersCount})</span>
                </a>

                <a
                  href={APP_CONFIG.youtube.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-none px-5 py-4 rounded-2xl font-bold text-sm border flex items-center justify-center gap-2 transition-all duration-300 bg-slate-900 border-red-500/30 text-red-400 hover:bg-red-500/10 hover:border-red-500/50"
                >
                  <Youtube className="w-5 h-5 text-red-500" />
                  <span>اليوتيوب</span>
                </a>
              </div>
            </div>

            {/* User Rating & Download Counter */}
            <div className="flex items-center gap-6 pt-4 border-t border-slate-800/40">
              <div className="flex items-center gap-2">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <span className="text-sm font-extrabold">{APP_CONFIG.rating}</span>
              </div>
              <div className="h-4 w-[1px] bg-slate-800" />
              <div className="text-xs font-semibold text-slate-400">
                أكثر من <span className="text-cyan-400 font-extrabold">{APP_CONFIG.activeUsers}</span> مستخدم
              </div>
            </div>

          </div>

          {/* Left Column: Interactive App Frame Graphic */}
          <div className="lg:col-span-5 relative flex justify-center">
            
            {/* Outer Decorative Ring */}
            <div className="relative w-full max-w-[340px] sm:max-w-[380px] rounded-[40px] p-4 bg-gradient-to-b from-cyan-500/30 via-blue-600/20 to-slate-900/80 border border-cyan-500/30 shadow-2xl shadow-cyan-500/20 glow-cyan animate-float">
              
              {/* Phone Bezel Frame */}
              <div className="w-full rounded-[32px] overflow-hidden border bg-slate-950 border-slate-800 p-4 space-y-4 shadow-inner">
                
                {/* Phone Top Notch Bar */}
                <div className="flex items-center justify-between px-2 pt-1 pb-2 border-b border-slate-800/80 text-[11px] text-slate-400">
                  <span className="font-mono text-cyan-400 font-bold">{APP_CONFIG.appName} {APP_CONFIG.version}</span>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-emerald-400 font-bold">جاهز للتحميل</span>
                  </div>
                </div>

                {/* AI Processing Engine Card */}
                <div className="relative p-4 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-cyan-500/30 overflow-hidden">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Cpu className="w-5 h-5 text-cyan-400 animate-spin" style={{ animationDuration: '8s' }} />
                      <span className="text-xs font-bold text-slate-200">محرك التحليل الذكي</span>
                    </div>
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full font-extrabold border border-emerald-500/30">
                      محسن v2.4
                    </span>
                  </div>

                  {/* Multiplier Output Display */}
                  <div className="text-center py-4 bg-slate-950/80 rounded-xl border border-slate-800 my-2">
                    <span className="text-xs text-slate-400 block mb-1">CrashX AI APK</span>
                    <span className="text-2xl sm:text-3xl font-black bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent font-mono">
                      تنزيل مباشر
                    </span>
                    <div className="mt-2 text-[11px] text-emerald-400 flex items-center justify-center gap-1 font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      نسخة موثوقة ومفحوصة
                    </div>
                  </div>

                  {/* Waveform Visualizer Bar */}
                  <div className="flex items-end justify-between h-12 gap-1 pt-2">
                    {[35, 55, 40, 75, 90, 60, 85, 100, 70, 95, 80, 60, 88].map((h, i) => (
                      <div
                        key={i}
                        className="w-full rounded-t-sm bg-gradient-to-t from-cyan-600 to-cyan-400 opacity-80"
                        style={{
                          height: `${h}%`,
                          animation: `pulse 2s ease-in-out infinite ${i * 0.15}s`
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Telegram & YouTube Quick Access Card */}
                <div className="p-3 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
                  <div className="text-[11px] text-slate-400 font-semibold flex items-center justify-between">
                    <span>قناة التيليجرام الرسمية</span>
                    <span className="text-cyan-400">{APP_CONFIG.telegram.subscribers}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <a
                      href={APP_CONFIG.telegram.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-bold flex items-center justify-center gap-1.5 hover:bg-cyan-500/20"
                    >
                      <Send className="w-3.5 h-3.5" />
                      التيليجرام
                    </a>
                    <a
                      href={APP_CONFIG.youtube.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 font-bold flex items-center justify-center gap-1.5 hover:bg-red-500/20"
                    >
                      <Youtube className="w-3.5 h-3.5" />
                      اليوتيوب
                    </a>
                  </div>
                </div>

                {/* Direct Download Status Indicator */}
                <button
                  onClick={onOpenDownloadModal}
                  className="w-full py-2.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-cyan-300 font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  <Download className="w-4 h-4 text-cyan-400" />
                  تحميل الملف APK مباشرة {APP_CONFIG.version}
                </button>

              </div>
            </div>

            {/* Floating Tech Badge 1 */}
            <div className="hidden sm:flex absolute -bottom-4 -right-4 p-3 rounded-2xl bg-slate-900/95 border border-cyan-500/40 text-white shadow-xl items-center gap-3">
              <div className="p-2 rounded-xl bg-cyan-500/20 text-cyan-400">
                <Zap className="w-5 h-5" />
              </div>
              <div className="text-right">
                <div className="text-xs font-bold text-slate-200">سرعة وأداء</div>
                <div className="text-[10px] text-cyan-400">استجابة فائقة السرعة</div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

