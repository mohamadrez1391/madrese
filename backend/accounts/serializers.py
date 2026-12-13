from rest_framework import serializers
from django.contrib.auth import get_user_model
from .models import TeacherProfile, StudentProfile

User = get_user_model()

class UserSerializer(serializers.ModelSerializer):
    role_display = serializers.CharField(source='get_role_display', read_only=True)
    full_name = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = [
            'id', 'username', 'email', 'first_name', 'last_name', 'full_name',
            'role', 'role_display', 'phone_number', 'national_id', 'avatar',
            'address', 'is_active', 'date_joined'
        ]
        read_only_fields = ['id', 'date_joined']

    def get_full_name(self, obj):
        return obj.get_full_name() or obj.username


class UserCreateSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, required=True, style={'input_type': 'password'})

    class Meta:
        model = User
        fields = [
            'username', 'password', 'email', 'first_name', 'last_name',
            'role', 'phone_number', 'national_id'
        ]

    def create(self, validated_data):
        password = validated_data.pop('password')
        user = User.objects.create_user(**validated_data)
        user.set_password(password)
        user.save()
        return user


class TeacherProfileSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)

    class Meta:
        model = TeacherProfile
        fields = ['id', 'user', 'personnel_code', 'degree', 'specialty', 'years_of_experience', 'bio']


class StudentProfileSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    parent_info = serializers.SerializerMethodField()

    class Meta:
        model = StudentProfile
        fields = [
            'id', 'user', 'student_code', 'grade_level', 'field_of_study',
            'gpa', 'parent_user', 'parent_info', 'enrollment_date'
        ]

    def get_parent_info(self, obj):
        if obj.parent_user:
            return {
                'id': obj.parent_user.id,
                'name': obj.parent_user.get_full_name() or obj.parent_user.username,
                'phone': obj.parent_user.phone_number
            }
        return None
