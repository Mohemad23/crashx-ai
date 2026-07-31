/**
 * CrashX AI - Central Configuration File
 * ملف الإعدادات والروابط المركزي لموقع CrashX AI
 *
 * ------------------------------------------------------------------
 * 📌 أين تضع رابط التحميل إذا تغير؟ (Where to change the download link?)
 * ------------------------------------------------------------------
 * يمكنك تعديل الرابط في المتغير `DOWNLOAD_URL` أدناه بسهولة.
 * You can edit the download link in the `DOWNLOAD_URL` constant below!
 */

export const APP_CONFIG = {
  // اسم التطبيق
  appName: 'CrashX AI',

  // الإصدار الحالي
  version: 'v2.4.0',

  // حجم الملف
  fileSize: '28.4 MB',

  // رابط التنزيل المباشر (تستطيع تغيير هذا الرابط في أي وقت)
  // Direct Download Link (APK / File URL)
  downloadUrl: 'https://t.me/xpolice_ban', // ضع رابط التنزيل المباشر هنا (e.g. 'https://example.com/CrashX-AI.apk')

  // اسم ملف الـ APK الافتراضي عند التنزيل
  apkFileName: 'CrashX-AI-v2.4.0.apk',

  // معلومات القنوات الرسمية
  telegram: {
    handle: '@xpolice_ban',
    url: 'https://t.me/xpolice_ban',
    subscribers: '1,300 مشترك', // تم التحديث بناءً على طلبك: 1300 مشترك
    subscribersCount: '1,300',
  },

  youtube: {
    handle: '@Police_Ban',
    url: 'http://www.youtube.com/@Police_Ban',
  },

  // مواصفات التطبيق
  compatibility: 'Android 7.0 (Nougat) وأحدث',
  rating: '4.9 / 5.0',
  activeUsers: '+10,000',
};
