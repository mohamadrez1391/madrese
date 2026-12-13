from rest_framework import permissions

class IsAdminRole(permissions.BasePermission):
    """
    Allows access only to Admin users or Django superusers.
    """
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated and (request.user.is_admin_role or request.user.is_superuser))


class IsVicePrincipalOrAdmin(permissions.BasePermission):
    """
    Allows access to Vice Principals and Admins.
    """
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated and (request.user.is_admin_role or request.user.is_vice_principal))


class IsTeacher(permissions.BasePermission):
    """
    Allows access only to Teachers.
    """
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated and request.user.is_teacher)


class IsStudent(permissions.BasePermission):
    """
    Allows access only to Students.
    """
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated and request.user.is_student)


class IsParent(permissions.BasePermission):
    """
    Allows access only to Parents.
    """
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated and request.user.is_parent)


class IsSupport(permissions.BasePermission):
    """
    Allows access only to Support staff.
    """
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated and (request.user.is_support or request.user.is_admin_role))


class IsStaffMember(permissions.BasePermission):
    """
    Allows access to Admin, Vice Principal, Teacher, or Support.
    """
    def has_permission(self, request, view):
        if not (request.user and request.user.is_authenticated):
            return False
        return request.user.role in ['ADMIN', 'VICE_PRINCIPAL', 'TEACHER', 'SUPPORT'] or request.user.is_superuser
