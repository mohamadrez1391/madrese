from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.views import APIView
from django.contrib.auth import get_user_model
from rest_framework_simplejwt.views import TokenObtainPairView
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

from .models import TeacherProfile, StudentProfile
from .serializers import UserSerializer, UserCreateSerializer, TeacherProfileSerializer, StudentProfileSerializer
from .permissions import IsAdminRole, IsVicePrincipalOrAdmin

User = get_user_model()

class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
    def validate(self, attrs):
        data = super().validate(attrs)
        # Add extra user info to JWT response
        data['user'] = {
            'id': self.user.id,
            'username': self.user.username,
            'full_name': self.user.get_full_name() or self.user.username,
            'role': self.user.role,
            'role_display': self.user.get_role_display(),
            'phone_number': self.user.phone_number,
            'email': self.user.email,
        }
        return data


class CustomTokenObtainPairView(TokenObtainPairView):
    serializer_class = CustomTokenObtainPairSerializer


class UserViewSet(viewsets.ModelViewSet):
    """
    CRUD endpoints for Users. Admin has full control; users can view/edit their own profile.
    """
    queryset = User.objects.all()
    filterset_fields = ['role', 'is_active']
    search_fields = ['username', 'first_name', 'last_name', 'national_id', 'phone_number']
    ordering_fields = ['created_at', 'username']

    def get_serializer_class(self):
        if self.action == 'create':
            return UserCreateSerializer
        return UserSerializer

    def get_permissions(self):
        if self.action in ['list', 'create', 'destroy']:
            permission_classes = [IsVicePrincipalOrAdmin]
        else:
            permission_classes = [permissions.IsAuthenticated]
        return [permission() for permission in permission_classes]

    @action(detail=False, methods=['get', 'patch', 'put'], permission_classes=[permissions.IsAuthenticated])
    def me(self, request):
        """Get or update currently authenticated user profile"""
        user = request.user
        if request.method == 'GET':
            serializer = self.get_serializer(user)
            return Response(serializer.data)
        elif request.method in ['PATCH', 'PUT']:
            serializer = self.get_serializer(user, data=request.data, partial=(request.method == 'PATCH'))
            if serializer.is_valid():
                serializer.save()
                return Response(serializer.data)
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    @action(detail=False, methods=['get'], permission_classes=[permissions.IsAuthenticated])
    def stats(self, request):
        """Returns overview user statistics for Admin/VicePrincipal dashboard"""
        if not (request.user.is_admin_role or request.user.is_vice_principal):
            return Response({'error': 'عدم دسترسی'}, status=status.HTTP_403_FORBIDDEN)
        
        return Response({
            'total_users': User.objects.count(),
            'students_count': User.objects.filter(role=User.Role.STUDENT).count(),
            'teachers_count': User.objects.filter(role=User.Role.TEACHER).count(),
            'parents_count': User.objects.filter(role=User.Role.PARENT).count(),
            'staff_count': User.objects.filter(role__in=[User.Role.ADMIN, User.Role.VICE_PRINCIPAL, User.Role.SUPPORT]).count(),
        })


class TeacherProfileViewSet(viewsets.ModelViewSet):
    queryset = TeacherProfile.objects.all()
    serializer_class = TeacherProfileSerializer
    permission_classes = [permissions.IsAuthenticated]
    search_fields = ['personnel_code', 'specialty', 'user__first_name', 'user__last_name']


class StudentProfileViewSet(viewsets.ModelViewSet):
    queryset = StudentProfile.objects.all()
    serializer_class = StudentProfileSerializer
    permission_classes = [permissions.IsAuthenticated]
    filterset_fields = ['grade_level', 'field_of_study']
    search_fields = ['student_code', 'user__first_name', 'user__last_name', 'user__national_id']
