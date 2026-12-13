from django.contrib import admin
from .models import ClassRoom, Course, Timetable, Attendance, Grade, Assignment

@admin.register(ClassRoom)
class ClassRoomAdmin(admin.ModelAdmin):
    list_display = ('name', 'grade_level', 'academic_year', 'homeroom_teacher')
    list_filter = ('grade_level', 'academic_year')
    search_fields = ('name', 'grade_level')
    filter_horizontal = ('students',)

@admin.register(Course)
class CourseAdmin(admin.ModelAdmin):
    list_display = ('title', 'code', 'units')
    search_fields = ('title', 'code')

@admin.register(Timetable)
class TimetableAdmin(admin.ModelAdmin):
    list_display = ('classroom', 'course', 'teacher', 'day_of_week', 'start_time', 'end_time')
    list_filter = ('day_of_week', 'classroom')

@admin.register(Attendance)
class AttendanceAdmin(admin.ModelAdmin):
    list_display = ('student', 'classroom', 'course', 'date', 'status', 'recorded_by')
    list_filter = ('status', 'date', 'classroom')
    search_fields = ('student__first_name', 'student__last_name', 'student__username')

@admin.register(Grade)
class GradeAdmin(admin.ModelAdmin):
    list_display = ('student', 'course', 'exam_type', 'score', 'is_confirmed', 'teacher', 'created_at')
    list_filter = ('exam_type', 'is_confirmed', 'course')
    search_fields = ('student__first_name', 'student__last_name')

@admin.register(Assignment)
class AssignmentAdmin(admin.ModelAdmin):
    list_display = ('title', 'course', 'classroom', 'teacher', 'due_date')
    list_filter = ('course', 'classroom')
