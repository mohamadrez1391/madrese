import random
from datetime import date, time
from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from accounts.models import TeacherProfile, StudentProfile
from academics.models import ClassRoom, Course, Timetable, Attendance, Grade, Assignment
from communication.models import Message, Notification, SupportTicket
from news.models import NewsArticle, Notice

User = get_user_model()

class Command(BaseCommand):
    help = 'Populates the Sampad School database with initial realistic test data (users, classes, courses, grades, news).'

    def handle(self, *args, **options):
        self.stdout.write(self.style.WARNING('Starting Sampad School database population...'))

        # 1. Create Superuser / Admin
        admin_user, created = User.objects.get_or_create(
            username='admin',
            defaults={
                'email': 'admin@sampadschool.ir',
                'first_name': 'علیرضا',
                'last_name': 'سمپادی',
                'role': User.Role.ADMIN,
                'phone_number': '09121112233',
                'national_id': '0011223344',
                'is_staff': True,
                'is_superuser': True
            }
        )
        if created:
            admin_user.set_password('admin12345')
            admin_user.save()
            self.stdout.write(self.style.SUCCESS('Created Admin: admin / admin12345'))

        # 2. Create Vice Principal
        vp_user, created = User.objects.get_or_create(
            username='mohebi',
            defaults={
                'email': 'mohebi@sampadschool.ir',
                'first_name': 'زهرا',
                'last_name': 'محبی',
                'role': User.Role.VICE_PRINCIPAL,
                'phone_number': '09122223344',
                'national_id': '0022334455',
                'is_staff': True
            }
        )
        if created:
            vp_user.set_password('vp12345')
            vp_user.save()
            self.stdout.write(self.style.SUCCESS('Created Vice Principal: mohebi'))

        # 3. Create Teachers
        teachers_data = [
            ('mohamadi', 'رضا', 'محمدی', '09123334455', 'T-9801', 'فیزیک و ریاضیات عالی', 'دکترای فیزیک دانشگاه صنعتی شریف'),
            ('akbari', 'مریم', 'اکبری', '09124441122', 'T-9805', 'شیمی آلی و تجزیه', 'دکترای شیمی دانشگاه تهران'),
            ('taheri', 'سهراب', 'طاهری', '09125552233', 'T-9810', 'ادبیات فارسی و نگارش', 'کارشناسی ارشد زبان و ادبیات فارسی'),
            ('rad', 'کامران', 'راد', '09126663344', 'T-9815', 'زبان انگلیسی المپیاد', 'دکترای آموزش زبان انگلیسی')
        ]
        teachers = []
        for username, fname, lname, phone, code, spec, deg in teachers_data:
            t_user, created = User.objects.get_or_create(
                username=username,
                defaults={
                    'first_name': fname,
                    'last_name': lname,
                    'role': User.Role.TEACHER,
                    'phone_number': phone,
                    'is_staff': True
                }
            )
            if created:
                t_user.set_password('teacher123')
                t_user.save()
                TeacherProfile.objects.create(
                    user=t_user, personnel_code=code, specialty=spec, degree=deg, years_of_experience=random.randint(5, 20)
                )
            teachers.append(t_user)
        self.stdout.write(self.style.SUCCESS(f'Created {len(teachers)} Teachers'))

        # 4. Create Parents
        parent_user, created = User.objects.get_or_create(
            username='parent_rezaei',
            defaults={
                'first_name': 'حسین',
                'last_name': 'رضایی',
                'role': User.Role.PARENT,
                'phone_number': '09124445566'
            }
        )
        if created:
            parent_user.set_password('parent123')
            parent_user.save()

        # 5. Create Students
        students_data = [
            ('40310125', 'علی', 'رضایی', '09351112233', '19.58', parent_user),
            ('40310126', 'امیرحسین', 'کریمی', '09362223344', '19.20', None),
            ('40310127', 'محمدجواد', 'احمدی', '09373334455', '19.85', None),
            ('40310128', 'دانیال', 'موسوی', '09384445566', '18.90', None),
            ('40310129', 'سینا', 'صادقی', '09395556677', '19.45', None),
        ]
        students = []
        for st_code, fname, lname, phone, gpa, parent_ref in students_data:
            s_user, created = User.objects.get_or_create(
                username=st_code,
                defaults={
                    'first_name': fname,
                    'last_name': lname,
                    'role': User.Role.STUDENT,
                    'phone_number': phone
                }
            )
            if created:
                s_user.set_password('student123')
                s_user.save()
                StudentProfile.objects.create(
                    user=s_user, student_code=st_code, grade_level='دهم ریاضی', gpa=float(gpa), parent_user=parent_ref
                )
            students.append(s_user)
        self.stdout.write(self.style.SUCCESS(f'Created {len(students)} Students'))

        # 6. Create Support User
        support_user, created = User.objects.get_or_create(
            username='support',
            defaults={
                'first_name': 'سارا',
                'last_name': 'کریمی',
                'role': User.Role.SUPPORT,
                'phone_number': '09125556677',
                'is_staff': True
            }
        )
        if created:
            support_user.set_password('support123')
            support_user.save()

        # 7. Create Courses & Classes
        c_math, _ = Course.objects.get_or_create(code='MTH101', defaults={'title': 'ریاضیات گسسته و جبر ۱', 'units': 3})
        c_phys, _ = Course.objects.get_or_create(code='PHY101', defaults={'title': 'فیزیک ۱ و آزمایشگاه', 'units': 3})
        c_chem, _ = Course.objects.get_or_create(code='CHM101', defaults={'title': 'شیمی ۱ عمومی', 'units': 3})

        room101, created = ClassRoom.objects.get_or_create(
            name='کلاس ۱۰۱ ریاضی و فیزیک',
            defaults={'grade_level': 'پایه دهم', 'homeroom_teacher': teachers[0]}
        )
        if created:
            room101.students.set(students)

        # 8. Create Sample Grades
        if not Grade.objects.exists():
            for s in students:
                Grade.objects.create(student=s, course=c_math, teacher=teachers[0], exam_type=Grade.ExamType.FINAL, score=random.uniform(18.0, 20.0), is_confirmed=True)
                Grade.objects.create(student=s, course=c_phys, teacher=teachers[0], exam_type=Grade.ExamType.MIDTERM, score=random.uniform(18.5, 20.0), is_confirmed=True)
                Grade.objects.create(student=s, course=c_chem, teacher=teachers[1], exam_type=Grade.ExamType.QUIZ, score=random.uniform(17.5, 20.0), is_confirmed=True)
            self.stdout.write(self.style.SUCCESS('Populated sample student grades.'))

        # 9. Create Sample News
        if not NewsArticle.objects.exists():
            NewsArticle.objects.create(
                title='موفقیت درخشان دانش‌آموزان سمپاد در المپیاد شیمی و فیزیک کشوری',
                slug='olympiad-success-1403',
                category=NewsArticle.Category.OLYMPIAD,
                summary='کسب ۳ مدال طلا و ۲ مدال نقره توسط المپیادی‌های دبیرستان ایرانیان سمپاد.',
                content='در مرحله نهایی المپیادهای علمی دانش‌آموزی کشور، تیم اعزامی دبیرستان استعدادهای درخشان سمپاد با کسب ۳ مدال طلا در رشته‌های فیزیک و شیمی و ۲ مدال نقره در ریاضیات، برگ زرین دیگری بر افتخارات مدرسه افزودند.',
                author=admin_user,
                is_published=True,
                views_count=450
            )
            NewsArticle.objects.create(
                title='افتتاح کتابخانه دیجیتال و مرکز پژوهش‌های علمی سمپاد',
                slug='digital-library-opening',
                category=NewsArticle.Category.ACADEMIC,
                summary='دسترسی نامحدود دانش‌آموزان و دبیران به بیش از ۲۰ هزار عنوان کتاب تخصصی.',
                content='با هدف توسعه زیرساخت‌های پژوهشی و دسترسی آسان دانش‌آموزان به جدیدترین مقالات علمی جهان، کتابخانه دیجیتال سمپاد با قابلیت اتصال به پایگاه‌های اطلاعاتی معتبر بین‌المللی افتتاح گردید.',
                author=vp_user,
                is_published=True,
                views_count=310
            )
            self.stdout.write(self.style.SUCCESS('Populated sample news articles.'))

        self.stdout.write(self.style.SUCCESS('===================================================='))
        self.stdout.write(self.style.SUCCESS('  Sampad School database populated successfully!    '))
        self.stdout.write(self.style.SUCCESS('  Admin login -> username: admin | pwd: admin12345   '))
        self.stdout.write(self.style.SUCCESS('===================================================='))
