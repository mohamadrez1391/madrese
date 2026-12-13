from django.db import models
from django.contrib.auth.models import AbstractUser
from django.utils.translation import gettext_lazy as _

class User(AbstractUser):
    class Role(models.TextChoices):
        ADMIN = 'ADMIN', _('مدیر')
        VICE_PRINCIPAL = 'VICE_PRINCIPAL', _('معاون')
        TEACHER = 'TEACHER', _('معلم')
        STUDENT = 'STUDENT', _('دانش‌آموز')
        PARENT = 'PARENT', _('والدین')
        SUPPORT = 'SUPPORT', _('پشتیبان')

    role = models.CharField(
        max_length=20,
        choices=Role.choices,
        default=Role.STUDENT,
        verbose_name=_('نقش کاربری')
    )
    phone_number = models.CharField(max_length=15, blank=True, null=True, verbose_name=_('شماره تماس'))
    national_id = models.CharField(max_length=10, unique=True, blank=True, null=True, verbose_name=_('کد ملی'))
    avatar = models.ImageField(upload_to='avatars/', blank=True, null=True, verbose_name=_('عکس پروفایل'))
    address = models.TextField(blank=True, null=True, verbose_name=_('آدرس منزل'))
    created_at = models.DateTimeField(auto_now_add=True, verbose_name=_('تاریخ ایجاد'))
    updated_at = models.DateTimeField(auto_now=True, verbose_name=_('تاریخ بروزرسانی'))

    class Meta:
        verbose_name = _('کاربر')
        verbose_name_plural = _('کاربران')
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.get_full_name() or self.username} ({self.get_role_display()})"

    @property
    def is_admin_role(self):
        return self.role == self.Role.ADMIN or self.is_superuser

    @property
    def is_vice_principal(self):
        return self.role == self.Role.VICE_PRINCIPAL

    @property
    def is_teacher(self):
        return self.role == self.Role.TEACHER

    @property
    def is_student(self):
        return self.role == self.Role.STUDENT

    @property
    def is_parent(self):
        return self.role == self.Role.PARENT

    @property
    def is_support(self):
        return self.role == self.Role.SUPPORT


class TeacherProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='teacher_profile', verbose_name=_('کاربر معلم'))
    personnel_code = models.CharField(max_length=20, unique=True, verbose_name=_('کد پرسنلی'))
    degree = models.CharField(max_length=100, verbose_name=_('مدرک تحصیلی'))
    specialty = models.CharField(max_length=150, verbose_name=_('تخصص و رشته تدریس'))
    years_of_experience = models.PositiveIntegerField(default=1, verbose_name=_('سابقه کار (سال)'))
    bio = models.TextField(blank=True, null=True, verbose_name=_('معرفی کوتاه'))

    class Meta:
        verbose_name = _('پروفایل معلم')
        verbose_name_plural = _('پروفایل معلمان')

    def __str__(self):
        return f"استاد {self.user.get_full_name()}"


class StudentProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='student_profile', verbose_name=_('کاربر دانش‌آموز'))
    student_code = models.CharField(max_length=20, unique=True, verbose_name=_('شماره دانش‌آموزی'))
    grade_level = models.CharField(max_length=50, verbose_name=_('پایه تحصیلی'))
    field_of_study = models.CharField(max_length=50, blank=True, null=True, verbose_name=_('رشته تحصیلی (متوسطه دوم)'))
    gpa = models.DecimalField(max_digits=4, decimal_places=2, default=0.00, verbose_name=_('معدل کل'))
    parent_user = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name='children', limit_choices_to={'role': User.Role.PARENT}, verbose_name=_('والدین متصل'))
    enrollment_date = models.DateField(auto_now_add=True, verbose_name=_('تاریخ ثبت‌نام'))

    class Meta:
        verbose_name = _('پروفایل دانش‌آموز')
        verbose_name_plural = _('پروفایل دانش‌آموزان')

    def __str__(self):
        return f"دانش‌آموز {self.user.get_full_name()} ({self.student_code})"
