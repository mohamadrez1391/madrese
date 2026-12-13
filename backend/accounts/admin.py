from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from .models import User, TeacherProfile, StudentProfile

@admin.register(User)
class UserAdmin(BaseUserAdmin):
    list_display = ('username', 'get_full_name', 'role', 'phone_number', 'national_id', 'is_active')
    list_filter = ('role', 'is_active', 'is_staff')
    fieldsets = BaseUserAdmin.fieldsets + (
        ('اطلاعات تکمیلی مدرسه سمپاد', {'fields': ('role', 'phone_number', 'national_id', 'avatar', 'address')}),
    )
    search_fields = ('username', 'first_name', 'last_name', 'national_id', 'phone_number')

@admin.register(TeacherProfile)
class TeacherProfileAdmin(admin.ModelAdmin):
    list_display = ('user', 'personnel_code', 'degree', 'specialty', 'years_of_experience')
    search_fields = ('personnel_code', 'specialty', 'user__first_name', 'user__last_name')

@admin.register(StudentProfile)
class StudentProfileAdmin(admin.ModelAdmin):
    list_display = ('user', 'student_code', 'grade_level', 'field_of_study', 'gpa', 'parent_user')
    list_filter = ('grade_level', 'field_of_study')
    search_fields = ('student_code', 'user__first_name', 'user__last_name')
