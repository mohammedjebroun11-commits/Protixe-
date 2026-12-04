export type Lang = 'ar' | 'en';

const strings = {
  appName: { ar: 'كودر', en: 'Koodr' },
  tagline: { ar: 'تعلّم البرمجة ف 5 دقايق ف اليوم', en: 'Learn to code 5 minutes a day' },
  home: { ar: 'الرئيسية', en: 'Home' },
  profile: { ar: 'الملف', en: 'Profile' },
  paths: { ar: 'المسارات', en: 'Paths' },
  dailyGoal: { ar: 'الهدف اليومي', en: 'Daily goal' },
  dailyGoalDone: { ar: 'كمّلت الهدف اليومي! 🎉', en: 'Daily goal complete! 🎉' },
  streak: { ar: 'سلسلة الأيام', en: 'Day streak' },
  xp: { ar: 'نقطة', en: 'XP' },
  continue: { ar: 'كمل', en: 'Continue' },
  start: { ar: 'بدا', en: 'Start' },
  review: { ar: 'عاود', en: 'Review' },
  locked: { ar: 'مقفول', en: 'Locked' },
  completed: { ar: 'مكمّل', en: 'Completed' },
  chapter: { ar: 'الدرس', en: 'Lesson' },
  check: { ar: 'تحقق', en: 'Check' },
  next: { ar: 'التالي', en: 'Next' },
  finish: { ar: 'سالي', en: 'Finish' },
  correct: { ar: 'مزيان! ✅', en: 'Correct! ✅' },
  incorrect: { ar: 'ماشي هكاك ❌', en: 'Not quite ❌' },
  lessonComplete: { ar: 'كمّلت الدرس!', en: 'Lesson complete!' },
  xpEarned: { ar: 'ربحت', en: 'You earned' },
  backHome: { ar: 'رجع للرئيسية', en: 'Back home' },
  exitLesson: { ar: 'واش بغيت تخرج من الدرس؟ التقدم ديالك غادي يتسجل.', en: 'Leave this lesson? Your progress so far is saved.' },
  stay: { ar: 'بقا', en: 'Stay' },
  leave: { ar: 'خرج', en: 'Leave' },
  language: { ar: 'اللغة', en: 'Language' },
  theme: { ar: 'المظهر', en: 'Theme' },
  light: { ar: 'فاتح', en: 'Light' },
  dark: { ar: 'غامق', en: 'Dark' },
  auto: { ar: 'تلقائي', en: 'Auto' },
  tapToStart: { ar: 'بدا معايا دابا', en: 'Start learning now' },
  welcomeTitle: { ar: 'مرحبا بيك ف كودر 👋', en: 'Welcome to Koodr 👋' },
  welcomeBody: {
    ar: 'دروس قصيرة وتفاعلية باش تتعلم البرمجة من الصفر. اختار المسار اللي بغيت وبدا!',
    en: 'Bite-sized interactive lessons to take you from zero to coder. Pick a path and start!',
  },
  arrangeHint: { ar: 'رتّب السطور باش تشكل برنامج صحيح', en: 'Tap the lines in the right order' },
  fillHint: { ar: 'عمّر الفراغ', en: 'Fill in the blank' },
  mcqHint: { ar: 'اختار الجواب الصحيح', en: 'Choose the correct answer' },
  outputQuestion: { ar: 'شنو كيخرج هاد الكود؟', en: 'What does this code print?' },
  progress: { ar: 'التقدم', en: 'Progress' },
  lessonsDone: { ar: 'دروس مكمّلين', en: 'Lessons done' },
  resetProgress: { ar: 'صفّر التقدم', en: 'Reset progress' },
  resetConfirm: { ar: 'واش متأكد؟ غادي تمحي كل التقدم.', en: 'Are you sure? This erases all progress.' },
  cancel: { ar: 'إلغاء', en: 'Cancel' },
  confirm: { ar: 'أكيد', en: 'Confirm' },
  chapterN: { ar: 'فصل', en: 'Chapter' },
} as const;

export type StringKey = keyof typeof strings;

export function t(key: StringKey, lang: Lang): string {
  return strings[key][lang];
}
