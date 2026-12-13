from django.db import models
from django.conf import settings
from django.utils.translation import gettext_lazy as _

class NewsArticle(models.Model):
    class Category(models.TextChoices):
        OLYMPIAD = 'OLYMPIAD', _('المپیاد و مسابقات')
        ACADEMIC = 'ACADEMIC', _('اخبار آموزشی')
        EVENT = 'EVENT', _('رویدادها و اردوها')
        GENERAL = 'GENERAL', _('عمومی و اطلاعیه')

    title = models.CharField(max_length=200, verbose_name=_('عنوان خبر'))
    slug = models.SlugField(max_length=200, unique=True, allow_unicode=True, verbose_name=_('شناسه لینک (اسلاگ)'))
    category = models.CharField(max_length=20, choices=Category.choices, default=Category.GENERAL, verbose_name=_('دسته‌بندی'))
    summary = models.TextField(verbose_name=_('خلاصه خبر'))
    content = models.TextField(verbose_name=_('متن کامل خبر'))
    cover_image = models.ImageField(upload_to='news_covers/', blank=True, null=True, verbose_name=_('تصویر اصلی خبر'))
    author = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        limit_choices_to={'role__in': ['ADMIN', 'VICE_PRINCIPAL']},
        verbose_name=_('نویسنده')
    )
    is_published = models.BooleanField(default=True, verbose_name=_('منتشر شده'))
    views_count = models.PositiveIntegerField(default=0, verbose_name=_('تعداد بازدید'))
    created_at = models.DateTimeField(auto_now_add=True, verbose_name=_('تاریخ انتشار'))
    updated_at = models.DateTimeField(auto_now=True, verbose_name=_('تاریخ ویرایش'))

    class Meta:
        verbose_name = _('خبر و مقاله')
        verbose_name_plural = _('اخبار و مقالات')
        ordering = ['-created_at']

    def __str__(self):
        return self.title


class Notice(models.Model):
    class TargetAudience(models.TextChoices):
        ALL = 'ALL', _('همه کاربران')
        STUDENTS = 'STUDENTS', _('فقط دانش‌آموزان')
        TEACHERS = 'TEACHERS', _('فقط معلمان')
        PARENTS = 'PARENTS', _('فقط والدین')

    title = models.CharField(max_length=150, verbose_name=_('عنوان اطلاعیه'))
    body = models.TextField(verbose_name=_('متن اطلاعیه'))
    target_audience = models.CharField(max_length=15, choices=TargetAudience.choices, default=TargetAudience.ALL, verbose_name=_('مخاطبین هدف'))
    is_important = models.BooleanField(default=False, verbose_name=_('اطلاعیه مهم (هایلایت قرمز/زرد)'))
    created_by = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, verbose_name=_('ثبت‌کننده'))
    created_at = models.DateTimeField(auto_now_add=True, verbose_name=_('زمان ثبت'))
    expires_at = models.DateTimeField(blank=True, null=True, verbose_name=_('تاریخ انقضا'))

    class Meta:
        verbose_name = _('اطلاعیه')
        verbose_name_plural = _('اطلاعیه‌ها')
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.title} ({self.get_target_audience_display()})"


class GalleryCategory(models.Model):
    name = models.CharField(max_length=100, verbose_name=_('نام دسته‌بندی (مثلاً اردوی شمال، المپیاد شیمی)'))
    description = models.TextField(blank=True, null=True, verbose_name=_('توضیحات'))

    class Meta:
        verbose_name = _('دسته‌بندی گالری')
        verbose_name_plural = _('دسته‌بندی‌های گالری')

    def __str__(self):
        return self.name


class GalleryImage(models.Model):
    category = models.ForeignKey(GalleryCategory, on_delete=models.CASCADE, related_name='images', verbose_name=_('دسته‌بندی'))
    title = models.CharField(max_length=150, verbose_name=_('عنوان تصویر'))
    image_file = models.ImageField(upload_to='gallery/', verbose_name=_('فایل عکس'))
    description = models.CharField(max_length=255, blank=True, null=True, verbose_name=_('توضیح کوتاه'))
    uploaded_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = _('تصویر گالری')
        verbose_name_plural = _('تصاویر گالری')
        ordering = ['-uploaded_at']

    def __str__(self):
        return f"{self.title} ({self.category.name})"
