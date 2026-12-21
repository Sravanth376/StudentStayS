from django.urls import path
from .admin_views import (
    AdminStatsAPIView,
    AdminUserListAPIView,
    AdminUserDetailAPIView,
    AdminUserToggleActiveAPIView,
    AdminUserVerifyAPIView,
    AdminPropertyListAPIView,
    AdminPropertyDetailAPIView,
    AdminPropertyVerifyAPIView,
    AdminBookingListAPIView,
    AdminBookingApproveAPIView,
    AdminBookingRejectAPIView,
    AdminReviewListAPIView,
    AdminReviewDetailAPIView,
    AdminSettingsAPIView,
)

urlpatterns = [
    path("stats/", AdminStatsAPIView.as_view(), name="admin-stats"),
    path("users/", AdminUserListAPIView.as_view(), name="admin-users-list"),
    path("users/<int:pk>/", AdminUserDetailAPIView.as_view(), name="admin-users-detail"),
    path("users/<int:pk>/toggle-active/", AdminUserToggleActiveAPIView.as_view(), name="admin-users-toggle-active"),
    path("users/<int:pk>/verify/", AdminUserVerifyAPIView.as_view(), name="admin-users-verify"),
    path("properties/", AdminPropertyListAPIView.as_view(), name="admin-properties-list"),
    path("properties/<int:pk>/", AdminPropertyDetailAPIView.as_view(), name="admin-properties-detail"),
    path("properties/<int:pk>/verify/", AdminPropertyVerifyAPIView.as_view(), name="admin-properties-verify"),
    path("bookings/", AdminBookingListAPIView.as_view(), name="admin-bookings-list"),
    path("bookings/<int:pk>/approve/", AdminBookingApproveAPIView.as_view(), name="admin-bookings-approve"),
    path("bookings/<int:pk>/reject/", AdminBookingRejectAPIView.as_view(), name="admin-bookings-reject"),
    path("reviews/", AdminReviewListAPIView.as_view(), name="admin-reviews-list"),
    path("reviews/<int:pk>/", AdminReviewDetailAPIView.as_view(), name="admin-reviews-detail"),
    path("settings/", AdminSettingsAPIView.as_view(), name="admin-settings"),
]
