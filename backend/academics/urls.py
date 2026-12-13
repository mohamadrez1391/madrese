from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    ClassRoomViewSet, CourseViewSet, TimetableViewSet,
    AttendanceViewSet, GradeViewSet, AssignmentViewSet
)

router = DefaultRouter()
router.register(r'classes', ClassRoomViewSet, basename='classroom')
router.register(r'courses', CourseViewSet, basename='course')
router.register(r'timetables', TimetableViewSet, basename='timetable')
router.register(r'attendances', AttendanceViewSet, basename='attendance')
router.register(r'grades', GradeViewSet, basename='grade')
router.register(r'assignments', AssignmentViewSet, basename='assignment')

urlpatterns = [
    path('', include(router.urls)),
]
