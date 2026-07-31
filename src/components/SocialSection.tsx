import React from 'react';
import { Send, Youtube, Users, Video, BellRing, ExternalLink, ShieldCheck, Sparkles } from 'lucide-react';
import { APP_CONFIG } from '../config';

export const SocialSection: React.FC = () => {
  return (
    <section id="social" className="py-16 md:py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>مجتمع {APP_CONFIG.appName} الرسمي</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            انضم إلى قنواتنا الرسمية للتحديثات المباشرة
          </h2>
          <p className="text-base sm:text-lg font-medium text-slate-300">
            كن أول من يحصل على التحديثات اليومية، رابط التنزيل المباشر، والشروحات التفصيلية عبر قناتنا على تيليجرام ويوتيوب.
          </p>
        </div>

        {/* Channels Cards Grid */}
        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          
          {/* Telegram Channel Card */}
          <div className="relative rounded-3xl border p-8 transition-all duration-300 hover:border-cyan-500/50 flex flex-col justify-between bg-gradient-to-b from-slate-900/90 to-slate-950 border-slate-800 shadow-2xl shadow-cyan-950/20">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="w-14 h-14 rounded-2xl bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 flex items-center justify-center">
                  <Send className="w-7 h-7" />
                </div>
                <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                  القناة الرسمية
                </span>
              </div>

              <div>
                <h3 className="text-2xl font-black mb-2 flex items-center gap-2">
                  قناة التيليجرام
                  <span className="text-sm font-mono font-bold text-cyan-400">{APP_CONFIG.telegram.handle}</span>
                </h3>
                <p className="text-sm leading-relaxed text-slate-300">
                  القناة الأساسية لنشر التحديثات اليومية، رابط التنزيل المباشر للتطبيق، الرد على الاستفسارات، ومشاركة آخر الأخبار المباشرة.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 py-2 text-xs font-bold">
                <div className="p-3 rounded-xl border flex items-center gap-2 bg-slate-950 border-slate-800">
                  <Users className="w-4 h-4 text-cyan-400" />
                  <span>{APP_CONFIG.telegram.subscribers}</span>
                </div>
                <div className="p-3 rounded-xl border flex items-center gap-2 bg-slate-950 border-slate-800">
                  <BellRing className="w-4 h-4 text-cyan-400" />
                  <span>تحديثات حية يومياً</span>
                </div>
              </div>
            </div>

            <div className="pt-8">
              <a
                href={APP_CONFIG.telegram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-extrabold text-sm shadow-lg shadow-cyan-500/25 flex items-center justify-center gap-2 transition-all group"
              >
                <Send className="w-5 h-5 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                <span>الانضمام لقناة التيليجرام الآن ({APP_CONFIG.telegram.subscribersCount} مشترك)</span>
                <ExternalLink className="w-4 h-4 opacity-70" />
              </a>
            </div>
          </div>

          {/* YouTube Channel Card */}
          <div className="relative rounded-3xl border p-8 transition-all duration-300 hover:border-red-500/50 flex flex-col justify-between bg-gradient-to-b from-slate-900/90 to-slate-950 border-slate-800 shadow-2xl shadow-red-950/20">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="w-14 h-14 rounded-2xl bg-red-500/15 text-red-500 border border-red-500/30 flex items-center justify-center">
                  <Youtube className="w-7 h-7" />
                </div>
                <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-red-500/10 text-red-400 border border-red-500/20 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                  قناة اليوتيوب
                </span>
              </div>

              <div>
                <h3 className="text-2xl font-black mb-2 flex items-center gap-2">
                  قناة اليوتيوب
                  <span className="text-sm font-mono font-bold text-red-400">{APP_CONFIG.youtube.handle}</span>
                </h3>
                <p className="text-sm leading-relaxed text-slate-300">
                  شروحات فيديو تفصيلية تشرح كيفية استخدام التطبيق، تثبيت ملف الـ APK، والاستفادة من التحليلات خطوة بخطوة.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 py-2 text-xs font-bold">
                <div className="p-3 rounded-xl border flex items-center gap-2 bg-slate-950 border-slate-800">
                  <Video className="w-4 h-4 text-red-400" />
                  <span>دروس وشروحات حصرياً</span>
                </div>
                <div className="p-3 rounded-xl border flex items-center gap-2 bg-slate-950 border-slate-800">
                  <ShieldCheck className="w-4 h-4 text-red-400" />
                  <span>محتوى موثوق ومعتمد</span>
                </div>
              </div>
            </div>

            <div className="pt-8">
              <a
                href={APP_CONFIG.youtube.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-extrabold text-sm shadow-lg shadow-red-600/25 flex items-center justify-center gap-2 transition-all group"
              >
                <Youtube className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span>الاشتراك في قناة اليوتيوب</span>
                <ExternalLink className="w-4 h-4 opacity-70" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

