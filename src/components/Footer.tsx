import React from 'react';
import { Zap, Send, Youtube, ArrowUp } from 'lucide-react';
import { APP_CONFIG } from '../config';

interface FooterProps {
  onOpenDownloadModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenDownloadModal }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t transition-colors duration-300 bg-slate-950 border-slate-800 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-12">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 p-0.5">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <Zap className="w-5 h-5 text-cyan-400" />
                </div>
              </div>
              <span className="text-2xl font-black bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                {APP_CONFIG.appName}
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              التطبيق المتقدم للتحليل والبيانات باستخدام أحدث خوارزميات الذكاء الاصطناعي لتوفير إشارات ومؤشرات فائقة السرعة والدقة.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={APP_CONFIG.telegram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 transition-colors"
                title="تيليجرام"
              >
                <Send className="w-5 h-5" />
              </a>
              <a
                href={APP_CONFIG.youtube.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 transition-colors"
                title="يوتيوب"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">روابط سريعة</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <a href="#hero" className="hover:text-cyan-400 transition-colors">الرئيسية</a>
              </li>
              <li>
                <a href="#features" className="hover:text-cyan-400 transition-colors">مميزات التطبيق</a>
              </li>
              <li>
                <a href="#social" className="hover:text-cyan-400 transition-colors">قنواتنا الرسمية (تيليجرام)</a>
              </li>
              <li>
                <a href="#faq" className="hover:text-cyan-400 transition-colors">الأسئلة الشائعة</a>
              </li>
            </ul>
          </div>

          {/* Download & Support */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">التحميل والتواصل</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              احصل على أحدث إصدار {APP_CONFIG.version} برابط مباشر واستفد من التحليلات الفورية.
            </p>
            <button
              onClick={onOpenDownloadModal}
              className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm shadow-lg shadow-cyan-500/20 cursor-pointer transition-colors"
            >
              تحميل تطبيق {APP_CONFIG.appName} (APK)
            </button>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} {APP_CONFIG.appName}. جميع الحقوق محفوظة | مجتمع Police Ban الرسمي
          </div>
          <div className="flex items-center gap-4">
            <a
              href={APP_CONFIG.telegram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 transition-colors"
            >
              {APP_CONFIG.telegram.handle} ({APP_CONFIG.telegram.subscribersCount} مشترك)
            </a>
            <span>•</span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors flex items-center gap-1 cursor-pointer"
            >
              <span>للأعلى</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};

