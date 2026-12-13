/**
 * پایگاه داده شبیه‌سازی‌شده و جامع سامانه مدیریت مدرسه ایرانیان سمپاد (Mock Database)
 * شامل اطلاعات واقعی‌گرایانه دانش‌آموزان، اساتید، کلاس‌ها، دروس، نمرات و تیکت‌ها
 */

const SAMPAD_DB = {
  school_info: {
    name: "مدرسه ایرانیان سمپاد (دوره اول و دوم متوسطه)",
    code: "SMP-1403-TEH",
    principal: "مهندس علیرضا سمپادی",
    vice_principal: "دکتر زهرا محبی",
    phone: "۰۲۱-۱۲۳۴۵۶۷۸",
    email: "info@sampadschool.ir",
    address: "تهران، میدان صادقیه، بلوار فردوس، خیابان سمپاد، پلاک ۱۲",
    academic_year: "۱۴۰۳ - ۱۴۰۴"
  },
  
  users: [
    { id: 1, username: "admin", name: "مهندس علیرضا سمپادی", role: "ADMIN", roleDisplay: "مدیر کل مدرسه", avatar: "👨‍💼", phone: "09121112233", email: "admin@sampadschool.ir", status: "فعال", dept: "مدیریت کلان" },
    { id: 2, username: "mohebi", name: "دکتر زهرا محبی", role: "VICE_PRINCIPAL", roleDisplay: "معاونت آموزشی و پژوهشی", avatar: "👩‍🏫", phone: "09122223344", email: "mohebi@sampadschool.ir", status: "فعال", dept: "معاونت تحصیلی" },
    { id: 3, username: "mohamadi", name: "استاد رضا محمدی", role: "TEACHER", roleDisplay: "دبیر المپیاد فیزیک و ریاضیات", avatar: "👨‍🏫", phone: "09123334455", email: "mohamadi@sampadschool.ir", status: "فعال", personnelCode: "T-9801", specialty: "فیزیک و ریاضیات عالی" },
    { id: 4, username: "akbari", name: "دکتر مریم اکبری", role: "TEACHER", roleDisplay: "دبیر شیمی و المپیاد شیمی", avatar: "👩‍🔬", phone: "09124441122", email: "akbari@sampadschool.ir", status: "فعال", personnelCode: "T-9805", specialty: "شیمی آلی و تجزیه" },
    { id: 5, username: "40310125", name: "علی رضایی", role: "STUDENT", roleDisplay: "دانش‌آموز - پایه دهم ریاضی (کلاس ۱۰۱)", avatar: "👦", phone: "09351112233", email: "ali@student.sampad.ir", status: "فعال", studentCode: "40310125", gradeLevel: "دهم ریاضی", gpa: "19.58", parentId: 6 },
    { id: 6, username: "parent_rezaei", name: "دکتر حسین رضایی", role: "PARENT", roleDisplay: "ولی دانش‌آموز (علی رضایی)", avatar: "👨‍👧‍👦", phone: "09124445566", email: "rezaei.p@gmail.com", status: "فعال", childName: "علی رضایی", childCode: "40310125" },
    { id: 7, username: "support", name: "مهندس سارا کریمی", role: "SUPPORT", roleDisplay: "کارشناس آی‌تی و پشتیبانی سامانه", avatar: "👩‍💻", phone: "09125556677", email: "support@sampadschool.ir", status: "فعال", dept: "مرکز فناوری اطلاعات" },
    { id: 8, username: "40310126", name: "امیرحسین کریمی", role: "STUDENT", roleDisplay: "دانش‌آموز - پایه دهم ریاضی (کلاس ۱۰۱)", avatar: "👦", phone: "09362223344", status: "فعال", studentCode: "40310126", gradeLevel: "دهم ریاضی", gpa: "19.20" },
    { id: 9, username: "40310127", name: "محمدجواد احمدی", role: "STUDENT", roleDisplay: "دانش‌آموز - پایه دهم تجربی (کلاس ۱۰۲)", avatar: "👦", phone: "09373334455", status: "فعال", studentCode: "40310127", gradeLevel: "دهم تجربی", gpa: "19.85" }
  ],

  classes: [
    { id: 101, name: "کلاس ۱۰۱ ریاضی و فیزیک", grade: "پایه دهم", homeroomTeacher: "استاد رضا محمدی", studentCount: 32, room: "ساختمان شمالی - کلاس ۱۰۱" },
    { id: 102, name: "کلاس ۱۰۲ علوم تجربی", grade: "پایه دهم", homeroomTeacher: "دکتر مریم اکبری", studentCount: 30, room: "ساختمان شمالی - کلاس ۱۰۲" },
    { id: 111, name: "کلاس ۱۱۱ المپیاد ریاضی", grade: "پایه یازدهم", homeroomTeacher: "استاد رضا محمدی", studentCount: 25, room: "سالن سمینار و پژوهش" },
    { id: 121, name: "کلاس ۱۲۱ آمادگی کنکور", grade: "پایه دوازدهم", homeroomTeacher: "دکتر زهرا محبی", studentCount: 28, room: "ساختمان اصلی - آمفی‌تئاتر" }
  ],

  grades: [
    { id: 1001, student: "علی رضایی", studentCode: "40310125", course: "ریاضیات گسسته و جبر ۱", score: 19.75, type: "پایان‌ترم", teacher: "استاد محمدی", date: "۱۴۰۳/۰۴/۱۰", confirmed: true, note: "عالی و تحسین‌برانگیز" },
    { id: 1002, student: "علی رضایی", studentCode: "40310125", course: "فیزیک ۱ و آزمایشگاه", score: 20.00, type: "میان‌ترم", teacher: "استاد محمدی", date: "۱۴۰۳/۰۴/۰۸", confirmed: true, note: "نمره کامل آزمایشگاه" },
    { id: 1003, student: "علی رضایی", studentCode: "40310125", course: "شیمی ۱ عمومی", score: 18.50, type: "کلاسی", teacher: "دکتر اکبری", date: "۱۴۰۳/۰۴/۰۵", confirmed: true, note: "خوب، نیازمند دقت بیشتر در فرمول‌ها" },
    { id: 1004, student: "علی رضایی", studentCode: "40310125", course: "هندسه تحلیلی", score: 19.50, type: "آزمون مستمر", teacher: "استاد محمدی", date: "۱۴۰۳/۰۴/۱۲", confirmed: false, note: "در انتظار تایید نهایی معاونت" },
    { id: 1005, student: "امیرحسین کریمی", studentCode: "40310126", course: "فیزیک ۱ و آزمایشگاه", score: 19.00, type: "میان‌ترم", teacher: "استاد محمدی", date: "۱۴۰۳/۰۴/۰۸", confirmed: true, note: "بسیار خوب" },
    { id: 1006, student: "محمدجواد احمدی", studentCode: "40310127", course: "شیمی ۱ عمومی", score: 20.00, type: "پایان‌ترم", teacher: "دکتر اکبری", date: "۱۴۰۳/۰۴/۰۹", confirmed: true, note: "ممتاز" }
  ],

  timetables: [
    { id: 1, day: "شنبه", time: "۰۷:۴۵ - ۰۹:۱۵", course: "ریاضیات گسسته و جبر ۱", teacher: "استاد محمدی", room: "کلاس ۱۰۱", grade: "دهم ریاضی" },
    { id: 2, day: "شنبه", time: "۰۹:۳۰ - ۱۱:۰۰", course: "فیزیک ۱ و آزمایشگاه", teacher: "استاد محمدی", room: "آزمایشگاه فیزیک", grade: "دهم ریاضی" },
    { id: 3, day: "یک‌شنبه", time: "۰۷:۴۵ - ۰۹:۱۵", course: "شیمی ۱ عمومی", teacher: "دکتر اکبری", room: "کلاس ۱۰۱", grade: "دهم ریاضی" },
    { id: 4, day: "یک‌شنبه", time: "۰۹:۳۰ - ۱۱:۰۰", course: "هندسه تحلیلی", teacher: "استاد محمدی", room: "کلاس ۱۰۱", grade: "دهم ریاضی" },
    { id: 5, day: "دوشنبه", time: "۰۷:۴۵ - ۱۱:۰۰", course: "کارگاه کامپیوتر و برنامه‌نویسی پایتون", teacher: "مهندس کریمی", room: "سایت کامپیوتر مرکزی", grade: "دهم ریاضی" },
    { id: 6, day: "سه‌شنبه", time: "۰۷:۴۵ - ۰۹:۱۵", course: "ادبیات فارسی و نگارش", teacher: "استاد طاهری", room: "کلاس ۱۰۱", grade: "دهم ریاضی" },
    { id: 7, day: "چهارشنبه", time: "۰۷:۴۵ - ۰۹:۱۵", course: "زبان انگلیسی پیشرفته (TOEFL Prep)", teacher: "دکتر راد", room: "سالن زبان", grade: "دهم ریاضی" }
  ],

  attendances: [
    { id: 1, date: "۱۴۰۳/۰۴/۱۲", day: "چهارشنبه", student: "علی رضایی", course: "زبان انگلیسی", status: "حاضر", statusClass: "badge-success", recordedBy: "دکتر راد" },
    { id: 2, date: "۱۴۰۳/۰۴/۱۱", day: "سه‌شنبه", student: "علی رضایی", course: "ادبیات فارسی", status: "حاضر", statusClass: "badge-success", recordedBy: "استاد طاهری" },
    { id: 3, date: "۱۴۰۳/۰۴/۱۰", day: "دوشنبه", student: "علی رضایی", course: "برنامه‌نویسی", status: "تاخیر ۱۰ دقیقه (موجه)", statusClass: "badge-warning", recordedBy: "مهندس کریمی" },
    { id: 4, date: "۱۴۰۳/۰۴/۰۹", day: "یک‌شنبه", student: "علی رضایی", course: "شیمی ۱", status: "حاضر", statusClass: "badge-success", recordedBy: "دکتر اکبری" }
  ],

  assignments: [
    { id: 501, title: "حل تمرین‌های سری ۴ فیزیک (مبحث دینامیک و قوانین نیوتن)", course: "فیزیک ۱", teacher: "استاد محمدی", dueDate: "۱۴۰۳/۰۴/۱۸ ساعت ۲۳:۵۹", status: "فعال", desc: "لطفاً تمامی مسائل صفحه ۸۵ تا ۹۲ کتاب تکمیلی سمپاد را به همراه نمودارهای آزاد جسم در فایل PDF بارگذاری کنید." },
    { id: 502, title: "پروژه برنامه‌نویسی: الگوریتم‌های مرتب‌سازی با پایتون", course: "کارگاه کامپیوتر", teacher: "مهندس کریمی", dueDate: "۱۴۰۳/۰۴/۲۲ ساعت ۱۷:۰۰", status: "فعال", desc: "پیاده‌سازی الگوریتم‌های Merge Sort و Quick Sort و مقایسه زمان اجرای آن‌ها با کتابخانه time." },
    { id: 503, title: "گزارش کار آزمایشگاه شیمی: تیتراسیون اسید و باز", course: "شیمی ۱", teacher: "دکتر اکبری", dueDate: "۱۴۰۳/۰۴/۱۵ ساعت ۱۴:۰۰", status: "تحویل داده شده", desc: "نگارش کامل هدف، تئوری، نتایج و پاسخ به سوالات پایانی دستور کار آزمایشگاه." }
  ],

  tickets: [
    { id: "TK-401", sender: "دکتر حسین رضایی (والدین)", subject: "درخواست صدور کارنامه چاپی ممهور جهت ارائه به سفارت", dept: "آموزشی و دبیرخانه", status: "در انتظار بررسی", statusClass: "badge-warning", priority: "فوری", date: "۱۴۰۳/۰۴/۱۲" },
    { id: "TK-398", sender: "علی رضایی (دانش‌آموز)", subject: "مشکل در آپلود فایل حجیم پروژه برنامه‌نویسی", dept: "مرکز آی‌تی و سرور", status: "در حال پیگیری", statusClass: "badge-info", priority: "متوسط", date: "۱۴۰۳/۰۴/۱۰" },
    { id: "TK-385", sender: "استاد رضا محمدی (دبیر)", subject: "درخواست رزرو ویدئو‌پروژکتور سالن همایش برای کلاس المپیاد", dept: "معاونت اجرایی", status: "پاسخ داده شده", statusClass: "badge-success", priority: "عادی", date: "۱۴۰۳/۰۴/۰۸" }
  ],

  messages: [
    { id: 1, from: "استاد رضا محمدی", role: "دبیر فیزیک و ریاضی", avatar: "👨‍🏫", time: "۱۰:۳۰ امروز", text: "سلام علی جان، نمره آزمون میان‌ترم فیزیک شما عالی بود. برای مسابقات کشوری خوارزمی حتماً ثبت‌نام کن.", unread: true },
    { id: 2, from: "دکتر زهرا محبی", role: "معاونت آموزشی", avatar: "👩‍🏫", time: "دیروز", text: "جلسه عمومی اولیا و مربیان روز پنج‌شنبه ساعت ۹ صبح در سالن اجتماعات مدرسه برگزار می‌گردد. حضور اولیای محترم الزامی است.", unread: false },
    { id: 3, from: "مهندس سارا کریمی", role: "پشتیبانی آی‌تی", avatar: "👩‍💻", time: "۱۴۰۳/۰۴/۰۹", text: "حساب کاربری شما در سرور محاسباتی مدرسه (Jupyter Hub) با موفقیت فعال شد. رمز عبور اولیه کدملی شماست.", unread: false }
  ],

  news: [
    { id: 1, title: "موفقیت درخشان دانش‌آموزان سمپاد در المپیاد شیمی و فیزیک کشوری", date: "۱۴۰۳/۰۲/۱۰", category: "المپیاد علمی", img: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=600&q=80", views: 452, summary: "کسب ۳ مدال طلا، ۲ مدال نقره و ۱ مدال برنز توسط المپیادی‌های دبیرستان ایرانیان سمپاد در مرحله نهایی المپیادهای علمی." },
    { id: 2, title: "افتتاح کتابخانه دیجیتال و مرکز پژوهش‌های علمی سمپاد", date: "۱۴۰۳/۰۲/۰۵", category: "فرهنگی و پژوهشی", img: "https://images.unsplash.com/photo-1507842229406-31c614b93478?auto=format&fit=crop&w=600&q=80", views: 310, summary: "دسترسی نامحدود دانش‌آموزان و دبیران به بیش از ۲۰ هزار عنوان کتاب تخصصی، مقالات IEEE و منابع المپیادی در بستر آنلاین." },
    { id: 3, title: "برگزاری اردوی علمی رصد ستارگان در کویر مرنجاب", date: "۱۴۰۳/۰۱/۲۸", category: "اردو و رویداد", img: "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=600&q=80", views: 580, summary: "برنامه‌ریزی اردوی ۳ روزه نجوم، رصد آسمان شب و کارگاه جهت‌یابی در طبیعت ویژه دانش‌آموزان پایه‌های دهم و یازدهم." }
  ]
};

// دریافت اطلاعات از localStorage یا بازگرداندن مقدار پیش‌فرض
function getDB(table) {
  const saved = localStorage.getItem(`sampad_db_${table}`);
  return saved ? JSON.parse(saved) : SAMPAD_DB[table];
}

function saveDB(table, data) {
  localStorage.setItem(`sampad_db_${table}`, JSON.stringify(data));
}
