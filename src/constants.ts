// App configuration
// Note: If you change BRAND_NAME, also update the `title` field in main.wasp
export const BRAND_NAME = 'AkhamaeCare';
export const SMS_PAGINATION_SIZE = 100;
export const TIMEZONE = 'Asia/Yangon' as const;
export const CLINICIAN_LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'fr', name: 'Français' }
] as const;

// System users
export const SYSTEM_USER = { name: 'System', role: 'system' as const } as const;
export const SMS_SERVICE_USER = { name: 'SMS Service', role: 'system' as const } as const;
export const ADMIN = { name: 'Admin', role: 'admin' as const, canHaveAvailability: false } as const;
export const SYSTEM_USERS = [SYSTEM_USER, SMS_SERVICE_USER] as const;

// Seeding data
export const EXAMPLE_CLINICIANS = [
  { name: 'Dr. Sarah Johnson', role: 'clinician' as const },
  { name: 'Dr. Michael Chen', role: 'clinician' as const }
] as const;

export const DEFAULT_CONFIG = {
  consultationDurationMinutes: 10,
  breakDurationMinutes: 5,
  bufferTimeMinutes: 5,
  consultationSmsTemplates: [
    { name: 'English', body: 'Your consultation is scheduled for {consultationTime}.' },
    { name: 'Burmese', body: 'သင့်အား ဆရာဝန်မှ {consultationTime} တွင် ဆက်သွယ်ပါမည်။' }
  ]
};

export const STATIC_CONSULTATION_REQUESTS = [
  {
    phoneNumber: '+951234567890',
    description: 'အသက် ၃၅ - မ - ဖျားနေတာ ၃ ရက်ရှိပါပြီ။ အဖျားမကျလို့ပါ။ ကိုယ်လက်တွေလည်း ကိုက်ခဲနေပါတယ်။'
  },
  {
    phoneNumber: '+951987654321',
    description: 'အသက် ၄၂ - ကျား - ခန္ဓာကိုယ်မှာ အဖုအပိန့်တွေ ထွက်လာလို့ပါ။ ယားလည်း ယားပါတယ်။ အစားမှားတာမျိုးလည်း မရှိပါဘူး။'
  }
];
