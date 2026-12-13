from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django.db.models import Avg
from .models import ClassRoom, Course, Timetable, Attendance, Grade, Assignment
from .serializers import (
    ClassRoomSerializer, CourseSerializer, TimetableSerializer,
    AttendanceSerializer, GradeSerializer, AssignmentSerializer
)
from accounts.permissions import IsStaffMember, IsTeacher, IsVicePrincipalOrAdmin

class ClassRoomViewSet(viewsets.ModelViewSet):
    queryset = ClassRoom.objects.all()
    serializer_class = ClassRoomSerializer
    permission_classes = [permissions.IsAuthenticated]
    filterset_fields = ['grade_level', 'academic_year']

    def get_queryset(self):
        user = self.request.user
        if user.is_student:
            return ClassRoom.objects.filter(students=user)
        elif user.is_teacher:
            return ClassRoom.objects.filter(homeroom_teacher=user) | ClassRoom.objects.filter(timetables__teacher=user).distinct()
        elif user.is_parent:
            return ClassRoom.objects.filter(students__in=user.children.all()).distinct()
        return super().get_queryset()


class CourseViewSet(viewsets.ModelViewSet):
    queryset = Course.objects.all()
    serializer_class = CourseSerializer
    permission_classes = [permissions.IsAuthenticated]
    search_fields = ['title', 'code']


class TimetableViewSet(viewsets.ModelViewSet):
    queryset = Timetable.objects.all()
    serializer_class = TimetableSerializer
    permission_classes = [permissions.IsAuthenticated]
    filterset_fields = ['classroom', 'teacher', 'day_of_week']

    def get_queryset(self):
        user = self.request.user
        if user.is_student:
            return Timetable.objects.filter(classroom__students=user)
        elif user.is_teacher:
            return Timetable.objects.filter(teacher=user)
        elif user.is_parent:
            return Timetable.objects.filter(classroom__students__in=user.children.all()).distinct()
        return super().get_queryset()


class AttendanceViewSet(viewsets.ModelViewSet):
    queryset = Attendance.objects.all()
    serializer_class = AttendanceSerializer
    permission_classes = [permissions.IsAuthenticated]
    filterset_fields = ['student', 'classroom', 'course', 'date', 'status']

    def get_queryset(self):
        user = self.request.user
        if user.is_student:
            return Attendance.objects.filter(student=user)
        elif user.is_parent:
            return Attendance.objects.filter(student__in=user.children.all())
        elif user.is_teacher:
            return Attendance.objects.filter(recorded_by=user) | Attendance.objects.filter(course__timetables__teacher=user).distinct()
        return super().get_queryset()

    def perform_create(self, serializer):
        serializer.save(recorded_by=self.request.user)


class GradeViewSet(viewsets.ModelViewSet):
    queryset = Grade.objects.all()
    serializer_class = GradeSerializer
    permission_classes = [permissions.IsAuthenticated]
    filterset_fields = ['student', 'course', 'exam_type', 'is_confirmed']

    def get_queryset(self):
        user = self.request.user
        if user.is_student:
            return Grade.objects.filter(student=user, is_confirmed=True)
        elif user.is_parent:
            return Grade.objects.filter(student__in=user.children.all(), is_confirmed=True)
        elif user.is_teacher:
            return Grade.objects.filter(teacher=user)
        return super().get_queryset()

    def perform_create(self, serializer):
        serializer.save(teacher=self.request.user)

    @action(detail=True, methods=['post'], permission_classes=[IsVicePrincipalOrAdmin])
    def confirm(self, request, pk=None):
        """Vice Principal confirms student score"""
        grade = self.get_object()
        grade.is_confirmed = True
        grade.save()
        return Response({'status': 'نمره با موفقیت تایید شد'})

    @action(detail=False, methods=['get'], permission_classes=[permissions.IsAuthenticated])
    def report_card(self, request):
        """Generates student GPA and report card summary"""
        student_id = request.query_params.get('student_id')
        user = request.user
        
        if user.is_student:
            target_student = user
        elif user.is_parent and student_id:
            target_student = user.children.filter(id=student_id).first()
        elif (user.is_admin_role or user.is_vice_principal or user.is_teacher) and student_id:
            from django.contrib.auth import get_user_model
            target_student = get_user_model().objects.filter(id=student_id).first()
        else:
            return Response({'error': 'شناسه دانش‌آموز نامعتبر است'}, status=status.HTTP_400_BAD_REQUEST)

        if not target_student:
            return Response({'error': 'دانش‌آموز یافت نشد'}, status=status.HTTP_404_NOT_FOUND)

        grades = Grade.objects.filter(student=target_student, is_confirmed=True)
        avg_score = grades.aggregate(Avg('score'))['score__avg'] or 0.00
        
        return Response({
            'student_name': target_student.get_full_name() or target_student.username,
            'total_courses_evaluated': grades.values('course').distinct().count(),
            'gpa_average': round(float(avg_score), 2),
            'grades_list': GradeSerializer(grades, many=True).data
        })


class AssignmentViewSet(viewsets.ModelViewSet):
    queryset = Assignment.objects.all()
    serializer_class = AssignmentSerializer
    permission_classes = [permissions.IsAuthenticated]
    filterset_fields = ['course', 'classroom']

    def get_queryset(self):
        user = self.request.user
        if user.is_student:
            return Assignment.objects.filter(classroom__students=user)
        elif user.is_parent:
            return Assignment.objects.filter(classroom__students__in=user.children.all()).distinct()
        elif user.is_teacher:
            return Assignment.objects.filter(teacher=user)
        return super().get_queryset()

    def perform_create(self, serializer):
        serializer.save(teacher=self.request.user)
