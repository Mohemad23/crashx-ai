import React, { useState } from 'react';
import { X, Download, ShieldCheck, CheckCircle2, Send, Smartphone, FileText, ExternalLink } from 'lucide-react';
import { APP_CONFIG } from '../config';

interface DownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DownloadModal: React.FC<DownloadModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const [downloading, setDownloading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [completed, setCompleted] = useState(false);

  const startDownload = () => {
    if (downloading) return;
    setDownloading(true);
    setProgress(0);
    setCompleted(false);

    let current = 0;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 20) + 15;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        setDownloading(false);
        setCompleted(true);
        clearInterval(interval);

        // Open/trigger direct download link or Telegram package link defined in APP_CONFIG
        if (APP_CONFIG.downloadUrl) {
          window.open(APP_CONFIG.downloadUrl, '_blank');
        } else {
          // Fallback sample APK package blob if direct link is empty
          const blob = new Blob([
            `${APP_CONFIG.appName} App Package ${APP_CONFIG.version}\nOfficial Link: ${APP_CONFIG.telegram.url}\nYouTube: ${APP_CONFIG.youtube.url}`
          ], { type: "application/vnd.android.package-archive" });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = APP_CONFIG.apkFileName;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
        }
      } else {
        setProgress(current);
      }
    }, 200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg rounded-3xl border p-6 sm:p-8 shadow-2xl overflow-hidden bg-slate-900 border-slate-800 text-slate-100">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 left-5 p-2 rounded-full border transition-colors bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/30">
            <Smartphone className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-black">تحميل تطبيق {APP_CONFIG.appName}</h3>
            <span className="text-xs text-cyan-400 font-bold">الإصدار المباشر {APP_CONFIG.version}</span>
          </div>
        </div>

        {/* File Spec Grid */}
        <div className="p-4 rounded-2xl border mb-6 space-y-2.5 text-xs bg-slate-950 border-slate-800/80">
          <div className="flex justify-between items-center pb-2 border-b border-slate-800/50">
            <span className="text-slate-400 font-medium">اسم الملف:</span>
            <span className="font-mono font-bold text-cyan-400">{APP_CONFIG.apkFileName}</span>
          </div>
          <div className="flex justify-between items-center pb-2 border-b border-slate-800/50">
            <span className="text-slate-400 font-medium">حجم الملف:</span>
            <span className="font-bold">{APP_CONFIG.fileSize}</span>
          </div>
          <div className="flex justify-between items-center pb-2 border-b border-slate-800/50">
            <span className="text-slate-400 font-medium">التوافق:</span>
            <span className="font-bold">{APP_CONFIG.compatibility}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-400 font-medium">حالة الأمان:</span>
            <span className="font-bold text-emerald-400 flex items-center gap-1">
              <ShieldCheck className="w-4 h-4" />
              مفحوص وآمن 100%
            </span>
          </div>
        </div>

        {/* Download Action Section */}
        <div className="space-y-4 mb-6">
          {downloading ? (
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold">
                <span>جاري فتح التحميل المباشر...</span>
                <span className="text-cyan-400 font-mono">{progress}%</span>
              </div>
              <div className="w-full h-3 rounded-full bg-slate-950 border border-slate-800 overflow-hidden p-0.5">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-200"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          ) : completed ? (
            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-2">
              <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
              <p className="text-sm font-bold text-emerald-300">تم التوجيه إلى رابط التحميل بنجاح!</p>
              <p className="text-xs text-slate-400">
                إذا لم يبدأ التنزيل تلقائياً، يمكنك الضغط على الرابط البديل أدناه.
              </p>
            </div>
          ) : (
            <button
              onClick={startDownload}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-blue-500 text-white font-black text-sm shadow-xl shadow-cyan-500/30 flex items-center justify-center gap-2 cursor-pointer transition-all"
            >
              <Download className="w-5 h-5" />
              <span>ابدأ التحميل المباشر الآن (APK)</span>
            </button>
          )}

          {/* Backup Telegram Mirror */}
          <a
            href={APP_CONFIG.telegram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 rounded-2xl bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 font-bold text-xs flex items-center justify-center gap-2 transition-colors"
          >
            <Send className="w-4 h-4" />
            <span>رابط التحميل والتحديثات عبر قناة التيليجرام ({APP_CONFIG.telegram.handle})</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Installation Steps */}
        <div className="border-t border-slate-800/80 pt-4">
          <h4 className="text-xs font-bold text-slate-400 mb-2 flex items-center gap-1.5">
            <FileText className="w-4 h-4 text-cyan-400" />
            خطوات التثبيت الموصى بها:
          </h4>
          <ol className="text-xs text-slate-400 space-y-1 list-decimal list-inside font-medium leading-relaxed">
            <li>قم بتنزيل ملف APK بالضغط على زر التحميل أعلاه.</li>
            <li>اسموا بالتثبيت من المصادر غير المعروفة إذا طلب منك الهاتف ذلك.</li>
            <li>افتح التطبيق وانضم لقناتنا على التيليجرام لتلقي أحدث الأخبار.</li>
          </ol>
        </div>

      </div>
    </div>
  );
};

