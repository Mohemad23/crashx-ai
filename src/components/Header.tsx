import React, { useState } from 'react';
import { Download, Menu, X, Zap, Send, Youtube } from 'lucide-react';
import { APP_CONFIG } from '../config';

interface HeaderProps {
  onOpenDownloadModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenDownloadModal }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header
      id="main-header"
      className="sticky top-0 z-50 backdrop-blur-xl transition-colors duration-300 border-b bg-slate-950/80 border-slate-800/80 text-slate-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="relative flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 p-0.5 shadow-lg shadow-cyan-500/20 group-hover:shadow-cyan-500/40 transition-all duration-300">
            <div className="w-full h-full rounded-[10px] flex items-center justify-center bg-slate-950">
              <Zap className="w-6 h-6 text-cyan-400 fill-cyan-400/20 group-hover:scale-110 transition-transform duration-300" />
            </div>
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-cyan-400 rounded-full animate-ping opacity-75" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-cyan-400 rounded-full" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-black tracking-tight bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                {APP_CONFIG.appName}
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                {APP_CONFIG.version}
              </span>
            </div>
            <span className="text-[11px] font-medium text-slate-400">
              تطبيق التحليل والذكاء الاصطناعي
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <a
            href="#hero"
            className="text-sm font-semibold transition-colors hover:text-cyan-400 text-slate-300"
          >
            الرئيسية
          </a>
          <a
            href="#features"
            className="text-sm font-semibold transition-colors hover:text-cyan-400 text-slate-300"
          >
            المميزات
          </a>
          <a
            href="#social"
            className="text-sm font-semibold transition-colors hover:text-cyan-400 text-slate-300"
          >
            مجتمعنا (تيليجرام)
          </a>
          <a
            href="#faq"
            className="text-sm font-semibold transition-colors hover:text-cyan-400 text-slate-300"
          >
            الأسئلة الشائعة
          </a>
        </nav>

        {/* Action Controls */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Social Quick Links */}
          <a
            href={APP_CONFIG.telegram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 transition-all duration-300"
            title="قناة التيليجرام"
          >
            <Send className="w-5 h-5" />
          </a>

          {/* Prominent Download Button */}
          <button
            id="header-download-btn"
            onClick={onOpenDownloadModal}
            className="relative group overflow-hidden rounded-xl px-5 py-2.5 bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 text-white font-bold text-sm shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center gap-2 cursor-pointer"
          >
            <span className="relative z-10 flex items-center gap-2">
              <Download className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
              تحميل التطبيق
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            id="mobile-menu-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="القائمة"
            className="p-2 rounded-lg border bg-slate-900 border-slate-800 text-slate-200"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="sm:hidden border-b px-4 py-6 space-y-4 animate-in slide-in-from-top-2 duration-200 bg-slate-950 border-slate-800">
          <a
            href="#hero"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-base font-bold text-slate-200"
          >
            الرئيسية
          </a>
          <a
            href="#features"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-base font-bold text-slate-200"
          >
            المميزات الرئيسية
          </a>
          <a
            href="#social"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-base font-bold text-slate-200"
          >
            مجتمعنا (تيليجرام ويوتيوب)
          </a>
          <a
            href="#faq"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-base font-bold text-slate-200"
          >
            الأسئلة الشائعة
          </a>

          <div className="pt-4 border-t border-slate-800/50 flex flex-col gap-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDownloadModal();
              }}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-center shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2"
            >
              <Download className="w-5 h-5" />
              تحميل {APP_CONFIG.appName} ({APP_CONFIG.version})
            </button>

            <div className="grid grid-cols-2 gap-2 pt-2">
              <a
                href={APP_CONFIG.telegram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 font-semibold text-xs flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                التيليجرام ({APP_CONFIG.telegram.subscribersCount})
              </a>
              <a
                href={APP_CONFIG.youtube.url}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3 rounded-xl bg-red-500/10 text-red-400 border border-red-500/30 font-semibold text-xs flex items-center justify-center gap-2"
              >
                <Youtube className="w-4 h-4" />
                اليوتيوب
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

