from django.urls import path
from .superuser_views import (
    SuperuserAdminManagementAPIView,
    SuperuserAdminDetailAPIView,
    SuperuserSystemHealthAPIView,
    SuperuserAuditLogsAPIView,
)

urlpatterns = [
    path("admin-management/", SuperuserAdminManagementAPIView.as_view(), name="superuser-admin-management"),
    path("admin-management/<int:pk>/", SuperuserAdminDetailAPIView.as_view(), name="superuser-admin-detail"),
    path("admin-management/<int:pk>/demote/", SuperuserAdminDetailAPIView.as_view(), name="superuser-admin-demote"),
    # Demoting utilizes the detail view handler internally
    path("system-health/", SuperuserSystemHealthAPIView.as_view(), name="superuser-system-health"),
    path("audit-logs/", SuperuserAuditLogsAPIView.as_view(), name="superuser-audit-logs"),
]
