import { cookies } from 'next/headers';

export type Lang = 'en' | 'ar';

const en = {
  appName: 'BubbleGrade AI',
  tagline: 'Grade bubble sheets from a phone photo.',
  nav: { tests: 'Tests', signOut: 'Sign out', language: 'العربية' },
  trial: { left: '{n} of {m} free sheets left', paid: 'Paid plan', empty: 'Free sheets used up' },
  login: {
    signInTitle: 'Sign in', signUpTitle: 'Create your account', email: 'Email', password: 'Password',
    fullName: 'Full name', signIn: 'Sign in', signUp: 'Create account', toSignUp: 'New here? Create an account',
    toSignIn: 'Already have an account? Sign in', checkEmail: 'Check your email to confirm your account, then sign in.',
    working: 'Please wait…', passwordHint: 'At least 8 characters',
  },
  tests: {
    title: 'Your tests', newTest: 'New test', emptyTitle: 'No tests yet',
    emptyBody: 'Create a test and enter its answer key. Then you can print the sheet and start grading.',
    questions: 'questions', sheets: 'sheets graded', created: 'Created',
  },
  newTest: {
    title: 'New test', testTitle: 'Test title', testTitlePlaceholder: 'e.g. Microbiology quiz 2', numQuestions: 'Number of questions (1–50)',
    answerKey: 'Answer key', keyHint: 'Tap a bubble, or focus a row and type A, B, C or D.',
    paste: 'Paste a whole key (e.g. ABCDDA…)', apply: 'Apply', missing: '{n} answers still missing',
    complete: 'Key complete', save: 'Save test', saving: 'Saving…', keyInvalid: 'The key can only contain A, B, C or D.',
    titleRequired: 'Enter a title for the test.', cancel: 'Cancel',
  },
  detail: {
    back: 'All tests', key: 'Answer key', submissions: 'Graded sheets', noSubmissions: 'No sheets yet',
    noSubmissionsBody: 'Scanning is the next step in development. Graded sheets will appear here.',
    delete: 'Delete test', deleting: 'Deleting…',
    confirmDelete: 'Delete this test, all its graded sheets and their photos? This cannot be undone.',
    student: 'Student', score: 'Score', status: 'Status', notFound: 'This test does not exist.',
    status_graded: 'Graded', status_needs_review: 'Needs review', status_reviewed: 'Reviewed',
  },
  errors: { generic: 'Something went wrong. Try again.', trialLimit: 'The free trial limit has been reached.' },
};

export type Dict = typeof en;

const ar: Dict = {
  appName: 'BubbleGrade AI',
  tagline: 'صحّح أوراق الإجابة من صورة بالهاتف.',
  nav: { tests: 'الاختبارات', signOut: 'تسجيل الخروج', language: 'English' },
  trial: { left: 'تبقّى {n} من {m} ورقة مجانية', paid: 'خطة مدفوعة', empty: 'انتهت الأوراق المجانية' },
  login: {
    signInTitle: 'تسجيل الدخول', signUpTitle: 'إنشاء حساب', email: 'البريد الإلكتروني', password: 'كلمة المرور',
    fullName: 'الاسم الكامل', signIn: 'دخول', signUp: 'إنشاء الحساب', toSignUp: 'مستخدم جديد؟ أنشئ حسابًا',
    toSignIn: 'لديك حساب؟ سجّل الدخول', checkEmail: 'تحقق من بريدك الإلكتروني لتأكيد الحساب، ثم سجّل الدخول.',
    working: 'يرجى الانتظار…', passwordHint: '8 أحرف على الأقل',
  },
  tests: {
    title: 'اختباراتك', newTest: 'اختبار جديد', emptyTitle: 'لا توجد اختبارات بعد',
    emptyBody: 'أنشئ اختبارًا وأدخل مفتاح الإجابة، ثم اطبع ورقة الإجابة وابدأ التصحيح.',
    questions: 'سؤالًا', sheets: 'ورقة مصححة', created: 'أُنشئ في',
  },
  newTest: {
    title: 'اختبار جديد', testTitle: 'عنوان الاختبار', testTitlePlaceholder: 'مثال: اختبار الأحياء الدقيقة 2', numQuestions: 'عدد الأسئلة (1–50)',
    answerKey: 'مفتاح الإجابة', keyHint: 'اضغط على الدائرة، أو ضع المؤشر على السطر واكتب A أو B أو C أو D.',
    paste: 'الصق المفتاح كاملًا (مثل ABCDDA…)', apply: 'تطبيق', missing: 'تبقّى {n} إجابة بلا اختيار',
    complete: 'المفتاح مكتمل', save: 'حفظ الاختبار', saving: 'جارٍ الحفظ…', keyInvalid: 'يجب أن يحتوي المفتاح على الأحرف A أو B أو C أو D فقط.',
    titleRequired: 'أدخل عنوانًا للاختبار.', cancel: 'إلغاء',
  },
  detail: {
    back: 'كل الاختبارات', key: 'مفتاح الإجابة', submissions: 'الأوراق المصححة', noSubmissions: 'لا توجد أوراق بعد',
    noSubmissionsBody: 'المسح الضوئي هو الخطوة التالية في التطوير. ستظهر الأوراق المصححة هنا.',
    delete: 'حذف الاختبار', deleting: 'جارٍ الحذف…',
    confirmDelete: 'حذف هذا الاختبار وكل أوراقه المصححة وصورها؟ لا يمكن التراجع عن ذلك.',
    student: 'الطالب', score: 'الدرجة', status: 'الحالة', notFound: 'هذا الاختبار غير موجود.',
    status_graded: 'مصححة', status_needs_review: 'تحتاج مراجعة', status_reviewed: 'روجعت',
  },
  errors: { generic: 'حدث خطأ. حاول مرة أخرى.', trialLimit: 'تم الوصول إلى حد الأوراق المجانية.' },
};

export function getLang(): Lang {
  return cookies().get('lang')?.value === 'ar' ? 'ar' : 'en';
}
export function getDict(lang: Lang = getLang()): Dict { return lang === 'ar' ? ar : en; }

export { fmt } from './fmt';
