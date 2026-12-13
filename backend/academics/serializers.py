from rest_framework import serializers
from .models import ClassRoom, Course, Timetable, Attendance, Grade, Assignment

class CourseSerializer(serializers.ModelSerializer):
    class Meta:
        model = Course
        fields = '__all__'


class ClassRoomSerializer(serializers.ModelSerializer):
    homeroom_teacher_name = serializers.SerializerMethodField()
    students_count = serializers.IntegerField(source='students.count', read_only=True)

    class Meta:
        model = ClassRoom
        fields = ['id', 'name', 'grade_level', 'academic_year', 'homeroom_teacher', 'homeroom_teacher_name', 'students', 'students_count']

    def get_homeroom_teacher_name(self, obj):
        if obj.homeroom_teacher:
            return obj.homeroom_teacher.get_full_name() or obj.homeroom_teacher.username
        return "تخصیص نیافته"


class TimetableSerializer(serializers.ModelSerializer):
    course_name = serializers.CharField(source='course.title', read_only=True)
    teacher_name = serializers.SerializerMethodField()
    day_display = serializers.CharField(source='get_day_of_week_display', read_only=True)
    classroom_name = serializers.CharField(source='classroom.name', read_only=True)

    class Meta:
        model = Timetable
        fields = ['id', 'classroom', 'classroom_name', 'course', 'course_name', 'teacher', 'teacher_name', 'day_of_week', 'day_display', 'start_time', 'end_time']

    def get_teacher_name(self, obj):
        return obj.teacher.get_full_name() or obj.teacher.username


class AttendanceSerializer(serializers.ModelSerializer):
    student_name = serializers.SerializerMethodField()
    status_display = serializers.CharField(source='get_status_display', read_only=True)

    class Meta:
        model = Attendance
        fields = ['id', 'student', 'student_name', 'classroom', 'course', 'date', 'status', 'status_display', 'recorded_by', 'note']
        read_only_fields = ['recorded_by']

    def get_student_name(self, obj):
        return obj.student.get_full_name() or obj.student.username


class GradeSerializer(serializers.ModelSerializer):
    student_name = serializers.SerializerMethodField()
    course_name = serializers.CharField(source='course.title', read_only=True)
    exam_type_display = serializers.CharField(source='get_exam_type_display', read_only=True)

    class Meta:
        model = Grade
        fields = ['id', 'student', 'student_name', 'course', 'course_name', 'teacher', 'exam_type', 'exam_type_display', 'score', 'is_confirmed', 'created_at']
        read_only_fields = ['created_at', 'teacher']

    def get_student_name(self, obj):
        return obj.student.get_full_name() or obj.student.username


class AssignmentSerializer(serializers.ModelSerializer):
    course_name = serializers.CharField(source='course.title', read_only=True)
    teacher_name = serializers.SerializerMethodField()
    classroom_name = serializers.CharField(source='classroom.name', read_only=True)

    class Meta:
        model = Assignment
        fields = ['id', 'title', 'course', 'course_name', 'classroom', 'classroom_name', 'teacher', 'teacher_name', 'description', 'due_date', 'attachment_file', 'created_at']
        read_only_fields = ['created_at', 'teacher']

    def get_teacher_name(self, obj):
        return obj.teacher.get_full_name() or obj.teacher.username
