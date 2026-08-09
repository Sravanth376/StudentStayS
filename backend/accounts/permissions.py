from rest_framework.permissions import BasePermission

class IsPlatformSuperuser(BasePermission):
    """
    Grants access strictly to Platform Superusers who have both is_superuser and is_staff flags.
    """
    def has_permission(self, request, view):
        return (
            request.user
            and request.user.is_authenticated
            and request.user.is_superuser
            and request.user.is_staff
        )

class IsPlatformAdmin(BasePermission):
    """
    Grants access to both Platform Superusers and Business Admins.
    """
    def has_permission(self, request, view):
        return (
            request.user
            and request.user.is_authenticated
            and (
                request.user.is_superuser
                or request.user.is_staff
                or request.user.role == "admin"
            )
        )
