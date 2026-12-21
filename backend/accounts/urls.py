from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView

from .views import (
    UserRegistrationAPIView,
    EmailLoginAPIView,
    CurrentUserProfileAPIView,
    UserDetailedProfileAPIView,
    ChangePasswordAPIView,
    UploadAvatarAPIView,
    RequestVerificationAPIView,
)

urlpatterns = [
    path("register/", UserRegistrationAPIView.as_view(), name="register"),

    path("login/", EmailLoginAPIView.as_view(), name="login"),

    path("refresh/", TokenRefreshView.as_view(), name="token_refresh"),

    path("me/", CurrentUserProfileAPIView.as_view(), name="user-me"),

    path("profile/", UserDetailedProfileAPIView.as_view(), name="profile"),

    path("change-password/", ChangePasswordAPIView.as_view(), name="change-password"),

    path("upload-avatar/", UploadAvatarAPIView.as_view(), name="upload-avatar"),

    path("verify-request/", RequestVerificationAPIView.as_view(), name="verify-request"),
]