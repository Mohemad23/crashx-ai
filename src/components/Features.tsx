import React from 'react';
import { Cpu, ShieldCheck, Zap, Bell, Sparkles, Smartphone, BarChart3 } from 'lucide-react';
import { FeatureItem } from '../types';
import { APP_CONFIG } from '../config';

export const Features: React.FC = () => {
  const features: FeatureItem[] = [
    {
      id: 'ai-engine',
      title: 'خوارزميات الذكاء الاصطناعي الفائقة',
      description: `يعتمد تطبيق ${APP_CONFIG.appName} على نماذج التعلم العميق وتحليل السلاسل الزمنية الحركية لتوفير تحليلات سريعة ومتقدمة.`,
      icon: 'Cpu',
      badge: 'دقة متقدمة',
    },
    {
      id: 'instant-signals',
      title: 'تحليل فوري وسريع',
      description: 'استلم التنبيهات والبيانات الحية فوراً برابط مباشر عبر التطبيق لتتمكن من متابعة التحديثات أولاً بأول.',
      icon: 'Zap',
      badge: 'سرعة فائقة',
    },
    {
      id: 'security',
      title: 'أمان كامل وحماية الخصوصية',
      description: 'التطبيق آمن بنسبة 100%، خالي تماماً من الإعلانات المزعجة أو البرمجيات الخبيثة، مع تشفير كامل لبياناتك.',
      icon: 'ShieldCheck',
      badge: 'حماية 100%',
    },
    {
      id: 'telegram-sync',
      title: 'تكامل مباشر مع التيليجرام',
      description: `ربط سلس وسريع مع قناة التيليجرام الرسمية (${APP_CONFIG.telegram.subscribersCount} مشترك) للحصول على أحدث الإصدارات.`,
      icon: 'Bell',
      badge: 'تحديث مستمر',
    },
    {
      id: 'user-interface',
      title: 'واجهة استخدام حديثة وسلسة',
      description: 'تصميم أنيق بالوضع الداكن المحسن ومريح للعين لتوفير أفضل تجربة استخدام على جميع الهواتف والأجهزة.',
      icon: 'Smartphone',
      badge: 'سهولة الاستخدام',
    },
    {
      id: 'analytics',
      title: 'إحصائيات وتحليلات شاملة',
      description: 'شاشات تحليلية دقيقة توضح تقارير الأداء المباشر لكل خوارزمية بشكل شفاف وسهل القراءة.',
      icon: 'BarChart3',
      badge: 'تقارير دقيقة',
    },
  ];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Cpu':
        return <Cpu className="w-6 h-6 text-cyan-400" />;
      case 'Zap':
        return <Zap className="w-6 h-6 text-amber-400" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-emerald-400" />;
      case 'Bell':
        return <Bell className="w-6 h-6 text-blue-400" />;
      case 'Smartphone':
        return <Smartphone className="w-6 h-6 text-indigo-400" />;
      case 'BarChart3':
        return <BarChart3 className="w-6 h-6 text-purple-400" />;
      default:
        return <Sparkles className="w-6 h-6 text-cyan-400" />;
    }
  };

  return (
    <section id="features" className="py-16 md:py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>مميزات استثنائية</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            لماذا يفضل الآلاف تطبيق <span className="bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">{APP_CONFIG.appName}</span>؟
          </h2>
          <p className="text-base sm:text-lg font-medium text-slate-300">
            تم تطوير التطبيق بأحدث التقنيات ليوفر لك تجربة تحليل فريدة تجمع بين السرعة والدقة وسهولة الاستخدام.
          </p>
        </div>

        {/* Features Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="group relative rounded-3xl border p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1.5 bg-slate-900/60 border-slate-800/80 hover:border-cyan-500/40 hover:bg-slate-900/90 shadow-xl shadow-slate-950/50"
            >
              {/* Badge */}
              {feature.badge && (
                <span className="absolute top-6 left-6 text-[10px] font-extrabold px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  {feature.badge}
                </span>
              )}

              {/* Icon Container */}
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-slate-950 to-slate-900 border border-slate-800 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-cyan-500/40 transition-all duration-300 shadow-md">
                {getIcon(feature.icon)}
              </div>

              {/* Title & Description */}
              <h3 className="text-xl font-bold mb-3 tracking-tight group-hover:text-cyan-400 transition-colors">
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

