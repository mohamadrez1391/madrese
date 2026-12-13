from django.db import models
from django.conf import settings
from django.utils.translation import gettext_lazy as _

class ClassRoom(models.Model):
    name = models.CharField(max_length=100, verbose_name=_('نام کلاس (مثلاً ۱۰۱ ریاضی)'))
    grade_level = models.CharField(max_length=50, verbose_name=_('پایه تحصیلی'))
    academic_year = models.CharField(max_length=20, default="1403-1404", verbose_name=_('سال تحصیلی'))
    homeroom_teacher = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True, blank=True,
        related_name='homeroom_classes',
        limit_choices_to={'role': 'TEACHER'},
        verbose_name=_('معلم راهنما')
    )
    students = models.ManyToManyField(
        settings.AUTH_USER_MODEL,
        related_name='enrolled_classes',
        limit_choices_to={'role': 'STUDENT'},
        blank=True,
        verbose_name=_('دانش‌آموزان کلاس')
    )

    class Meta:
        verbose_name = _('کلاس درس')
        verbose_name_plural = _('کلاس‌های درس')
        ordering = ['grade_level', 'name']

    def __str__(self):
        return f"{self.name} ({self.grade_level})"


class Course(models.Model):
    title = models.CharField(max_length=100, verbose_name=_('نام درس (مثلاً ریاضی ۱، فیزیک ۲)'))
    code = models.CharField(max_length=20, unique=True, verbose_name=_('کد درس'))
    units = models.PositiveSmallIntegerField(default=3, verbose_name=_('تعداد واحد'))
    description = models.TextField(blank=True, null=True, verbose_name=_('توضیحات سرفصل'))

    class Meta:
        verbose_name = _('درس / ماده درسی')
        verbose_name_plural = _('دروس')

    def __str__(self):
        return self.title


class Timetable(models.Model):
    class DayOfWeek(models.TextChoices):
        SATURDAY = 'SAT', _('شنبه')
        SUNDAY = 'SUN', _('یک‌شنبه')
        MONDAY = 'MON', _('دوشنبه')
        TUESDAY = 'TUE', _('سه‌شنبه')
        WEDNESDAY = 'WED', _('چهارشنبه')
        THURSDAY = 'THU', _('پنج‌شنبه')

    classroom = models.ForeignKey(ClassRoom, on_delete=models.CASCADE, related_name='timetables', verbose_name=_('کلاس'))
    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name='timetables', verbose_name=_('درس'))
    teacher = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='teaching_schedules',
        limit_choices_to={'role': 'TEACHER'},
        verbose_name=_('معلم تدریس‌کننده')
    )
    day_of_week = models.CharField(max_length=3, choices=DayOfWeek.choices, verbose_name=_('روز هفته'))
    start_time = models.TimeField(verbose_name=_('ساعت شروع'))
    end_time = models.TimeField(verbose_name=_('ساعت پایان'))

    class Meta:
        verbose_name = _('برنامه هفتگی')
        verbose_name_plural = _('برنامه‌های هفتگی')
        ordering = ['day_of_week', 'start_time']

    def __str__(self):
        return f"{self.classroom.name} - {self.course.title} ({self.get_day_of_week_display()})"


class Attendance(models.Model):
    class Status(models.TextChoices):
        PRESENT = 'PRESENT', _('حاضر')
        ABSENT = 'ABSENT', _('غایب')
        LATE = 'LATE', _('تاخیر')
        EXCUSED = 'EXCUSED', _('موجه')

    student = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='attendances',
        limit_choices_to={'role': 'STUDENT'},
        verbose_name=_('دانش‌آموز')
    )
    classroom = models.ForeignKey(ClassRoom, on_delete=models.CASCADE, verbose_name=_('کلاس'))
    course = models.ForeignKey(Course, on_delete=models.CASCADE, verbose_name=_('درس'))
    date = models.DateField(verbose_name=_('تاریخ'))
    status = models.CharField(max_length=10, choices=Status.choices, default=Status.PRESENT, verbose_name=_('وضعیت حضور'))
    recorded_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        related_name='recorded_attendances',
        verbose_name=_('ثبت‌کننده (معلم یا معاون)')
    )
    note = models.CharField(max_length=255, blank=True, null=True, verbose_name=_('توضیحات'))

    class Meta:
        verbose_name = _('حضور و غیاب')
        verbose_name_plural = _('حضور و غیاب‌ها')
        unique_together = ['student', 'classroom', 'course', 'date']

    def __str__(self):
        return f"{self.student.get_full_name()} - {self.date} ({self.get_status_display()})"


class Grade(models.Model):
    class ExamType(models.TextChoices):
        MIDTERM = 'MIDTERM', _('میان‌ترم')
        FINAL = 'FINAL', _('پایان‌ترم')
        QUIZ = 'QUIZ', _('کلاسی / مستمر')
        PROJECT = 'PROJECT', _('پروژه / تحقیق')

    student = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='grades',
        limit_choices_to={'role': 'STUDENT'},
        verbose_name=_('دانش‌آموز')
    )
    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name='grades', verbose_name=_('درس'))
    teacher = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        related_name='assigned_grades',
        verbose_name=_('معلم نمره دهنده')
    )
    exam_type = models.CharField(max_length=15, choices=ExamType.choices, default=ExamType.QUIZ, verbose_name=_('نوع آزمون/ارزشیابی'))
    score = models.DecimalField(max_digits=4, decimal_places=2, verbose_name=_('نمره (از ۲۰)'))
    is_confirmed = models.BooleanField(default=False, verbose_name=_('تایید معاونت تحصیلی'))
    created_at = models.DateTimeField(auto_now_add=True, verbose_name=_('تاریخ ثبت'))

    class Meta:
        verbose_name = _('نمره و ارزشیابی')
        verbose_name_plural = _('نمرات')
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.student.get_full_name()} | {self.course.title}: {self.score}"


class Assignment(models.Model):
    title = models.CharField(max_length=150, verbose_name=_('عنوان تکلیف'))
    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name='assignments', verbose_name=_('درس'))
    classroom = models.ForeignKey(ClassRoom, on_delete=models.CASCADE, related_name='assignments', verbose_name=_('کلاس هدف'))
    teacher = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='created_assignments',
        verbose_name=_('معلم مربوطه')
    )
    description = models.TextField(verbose_name=_('شرح تکلیف'))
    due_date = models.DateTimeField(verbose_name=_('مهلت تحویل'))
    attachment_file = models.FileField(upload_to='assignments/', blank=True, null=True, verbose_name=_('فایل ضمیمه'))
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = _('تکلیف')
        verbose_name_plural = _('تکالیف')
        ordering = ['-due_date']

    def __str__(self):
        return f"{self.title} ({self.course.title})"
