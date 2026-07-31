import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FaqItem } from '../types';
import { APP_CONFIG } from '../config';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FaqItem[] = [
    {
      question: `هل تطبيق ${APP_CONFIG.appName} مجاني للتنزيل والاستخدام؟`,
      answer: `نعم، التطبيق مجاني 100% ويمكنك تحميله برابط مباشر عبر الزر المخصص في هذه الصفحة أو عبر قناتنا الرسمية على التيليجرام (${APP_CONFIG.telegram.handle}) بدون أي رسوم خفية.`,
    },
    {
      question: `كيف تعمل خوارزميات التحليل في تطبيق ${APP_CONFIG.appName}؟`,
      answer: 'يستخدم التطبيق محرك ذكاء اصطناعي تقوم بتحليل الأنماط والبيانات اللحظية واستخلاص التحليلات البرمجية والتقرير الأنسب للمستخدم.',
    },
    {
      question: `هل يحتاج التطبيق إلى روت (Root) أو صلاحيات خاصّة؟`,
      answer: `لا على الإطلاق! يعمل تطبيق ${APP_CONFIG.appName} على أي هاتف يعمل بنظام أندرويد (${APP_CONFIG.compatibility}) كملف APK قياسي دون الحاجة لروت أو أي تعديلات معقدة.`,
    },
    {
      question: 'كيف أتأكد من الحصول على آخر التحديثات الرسمية؟',
      answer: `ننصحك بشدة بالانضمام إلى قناتنا على التيليجرام (${APP_CONFIG.telegram.handle} - بها ${APP_CONFIG.telegram.subscribersCount} مشترك) وقناة اليوتيوب (${APP_CONFIG.youtube.handle}) حيث يتم نشر التحديثات والشروحات فور صدورها.`,
    },
    {
      question: `ما مدى أمان تطبيق ${APP_CONFIG.appName} على هاتفي؟`,
      answer: 'التطبيق آمن ونظيف تماماً من الإعلانات المزعجة والبرمجيات الخبيثة. يتم فحص كل إصدار بعناية قبل رفعه للمستخدمين.',
    },
  ];

  return (
    <section id="faq" className="py-16 md:py-24 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>الأسئلة الشائعة</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            إجابات لكافة استفساراتك حول <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">{APP_CONFIG.appName}</span>
          </h2>
          <p className="text-base font-medium text-slate-300">
            كل ما تحتاج معرفته عن كيفية التنزيل والاستخدام والاشتراك في قنواتنا.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="rounded-2xl border transition-all duration-300 overflow-hidden bg-slate-900/60 border-slate-800"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full p-5 text-right flex items-center justify-between gap-4 font-bold text-base sm:text-lg cursor-pointer transition-colors"
                >
                  <span className={isOpen ? 'text-cyan-400 font-black' : ''}>{faq.question}</span>
                  <div className={`p-1.5 rounded-lg transition-transform duration-300 ${isOpen ? 'rotate-180 bg-cyan-500/10 text-cyan-400' : 'text-slate-400'}`}>
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-sm leading-relaxed border-t border-slate-800/60 text-slate-300">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

