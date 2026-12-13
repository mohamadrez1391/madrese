from django.db import models
from django.conf import settings
from django.utils.translation import gettext_lazy as _

class Message(models.Model):
    sender = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='sent_messages',
        verbose_name=_('فرستنده')
    )
    recipient = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='received_messages',
        verbose_name=_('گیرنده')
    )
    subject = models.CharField(max_length=150, blank=True, null=True, verbose_name=_('موضوع پیام'))
    body = models.TextField(verbose_name=_('متن پیام'))
    attachment = models.FileField(upload_to='messages/', blank=True, null=True, verbose_name=_('فایل ضمیمه'))
    is_read = models.BooleanField(default=False, verbose_name=_('خوانده شده'))
    created_at = models.DateTimeField(auto_now_add=True, verbose_name=_('زمان ارسال'))

    class Meta:
        verbose_name = _('پیام داخلی')
        verbose_name_plural = _('پیام‌های داخلی')
        ordering = ['-created_at']

    def __str__(self):
        return f"از {self.sender.username} به {self.recipient.username}: {self.subject or 'بدون موضوع'}"


class Notification(models.Model):
    class Type(models.TextChoices):
        GRADE = 'GRADE', _('نمره جدید')
        ASSIGNMENT = 'ASSIGNMENT', _('تکلیف جدید')
        NOTICE = 'NOTICE', _('اطلاعیه مدرسه')
        MESSAGE = 'MESSAGE', _('پیام جدید')
        SCHEDULE = 'SCHEDULE', _('تغییر برنامه هفتگی/امتحانی')

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='notifications',
        verbose_name=_('کاربر هدف')
    )
    title = models.CharField(max_length=150, verbose_name=_('عنوان اعلان'))
    content = models.TextField(verbose_name=_('متن اعلان'))
    notification_type = models.CharField(max_length=20, choices=Type.choices, default=Type.NOTICE, verbose_name=_('نوع اعلان'))
    is_read = models.BooleanField(default=False, verbose_name=_('مشاهده شده'))
    created_at = models.DateTimeField(auto_now_add=True, verbose_name=_('زمان ایجاد'))

    class Meta:
        verbose_name = _('اعلان سیستم')
        verbose_name_plural = _('اعلان‌ها')
        ordering = ['-created_at']

    def __str__(self):
        return f"[{self.get_notification_type_display()}] {self.title} -> {self.user.username}"


class SupportTicket(models.Model):
    class Priority(models.TextChoices):
        LOW = 'LOW', _('کم')
        MEDIUM = 'MEDIUM', _('متوسط')
        HIGH = 'HIGH', _('فوری')

    class Status(models.TextChoices):
        OPEN = 'OPEN', _('باز / در انتظار بررسی')
        IN_PROGRESS = 'IN_PROGRESS', _('در حال پیگیری')
        ANSWERED = 'ANSWERED', _('پاسخ داده شده')
        CLOSED = 'CLOSED', _('بسته شده')

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='created_tickets',
        verbose_name=_('ایجادکننده تیکت')
    )
    department = models.CharField(max_length=50, default="آموزشی", verbose_name=_('بخش مربوطه (آموزشی، فنی، انضباطی)'))
    subject = models.CharField(max_length=150, verbose_name=_('موضوع تیکت'))
    description = models.TextField(verbose_name=_('شرح مشکل یا درخواست'))
    priority = models.CharField(max_length=10, choices=Priority.choices, default=Priority.MEDIUM, verbose_name=_('اولویت'))
    status = models.CharField(max_length=15, choices=Status.choices, default=Status.OPEN, verbose_name=_('وضعیت'))
    assigned_support = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True, blank=True,
        related_name='assigned_tickets',
        limit_choices_to={'role__in': ['SUPPORT', 'ADMIN']},
        verbose_name=_('پشتیبان پاسخگو')
    )
    admin_response = models.TextField(blank=True, null=True, verbose_name=_('پاسخ پشتیبانی'))
    created_at = models.DateTimeField(auto_now_add=True, verbose_name=_('زمان ثبت'))
    updated_at = models.DateTimeField(auto_now=True, verbose_name=_('آخرین بروزرسانی'))

    class Meta:
        verbose_name = _('تیکت پشتیبانی')
        verbose_name_plural = _('تیکت‌های پشتیبانی')
        ordering = ['-updated_at']

    def __str__(self):
        return f"تیکت #{self.id}: {self.subject} ({self.get_status_display()})"
