from rest_framework import generics, status
from rest_framework.views import APIView
from rest_framework.response import Response
from django.contrib.auth import get_user_model
from django.db.models import Q
from django.utils import timezone
from datetime import timedelta
import calendar

from .models import Property, Booking, Review
from accounts.permissions import IsPlatformAdmin
from accounts.audit_service import (
    log_administrative_action,
    ACTION_DELETION,
    ACTION_CHANGE,
)
from .admin_serializers import (
    AdminUserSerializer,
    AdminPropertySerializer,
    AdminBookingSerializer,
    AdminReviewSerializer,
)

User = get_user_model()

class AdminStatsAPIView(APIView):
    permission_classes = [IsPlatformAdmin]

    def get(self, request):
        now = timezone.now()
        
        # 1. Total counts
        total_users = User.objects.count()
        total_students = User.objects.filter(role="student").count()
        total_owners = User.objects.filter(role="owner").count()
        total_properties = Property.objects.count()
        total_bookings = Booking.objects.count()
        total_reviews = Review.objects.count()
        
        # Junction favorites count
        total_wishlist = User.favorite_properties.through.objects.count()

        # 2. Last 6 months analytics trends
        analytics = []
        for i in range(5, -1, -1):
            # Target month calculations
            target_date = now - timedelta(days=30 * i)
            year = target_date.year
            month = target_date.month
            month_name = calendar.month_name[month][:3]

            # Date boundaries
            start_date = timezone.make_aware(timezone.datetime(year, month, 1))
            last_day = calendar.monthrange(year, month)[1]
            end_date = timezone.make_aware(timezone.datetime(year, month, last_day, 23, 59, 59, 999999))

            user_growth = User.objects.filter(date_joined__gte=start_date, date_joined__lte=end_date).count()
            property_growth = Property.objects.filter(created_at__gte=start_date, created_at__lte=end_date).count()
            booking_growth = Booking.objects.filter(created_at__gte=start_date, created_at__lte=end_date).count()

            analytics.append({
                "month": f"{month_name} {year}",
                "users": user_growth,
                "properties": property_growth,
                "bookings": booking_growth,
            })

        return Response({
            "metrics": {
                "total_users": total_users,
                "total_students": total_students,
                "total_owners": total_owners,
                "total_properties": total_properties,
                "total_bookings": total_bookings,
                "total_reviews": total_reviews,
                "total_wishlist": total_wishlist,
            },
            "analytics": analytics
        })


class AdminUserListAPIView(generics.ListAPIView):
    serializer_class = AdminUserSerializer
    permission_classes = [IsPlatformAdmin]

    def get_queryset(self):
        queryset = User.objects.all().order_by("-date_joined")
        search = self.request.query_params.get("search")
        role = self.request.query_params.get("role")

        if search:
            queryset = queryset.filter(
                Q(email__icontains=search) |
                Q(first_name__icontains=search) |
                Q(last_name__icontains=search) |
                Q(phone__icontains=search)
            )
        if role and role != "ALL":
            queryset = queryset.filter(role=role)
        return queryset


class AdminUserDetailAPIView(generics.DestroyAPIView):
    queryset = User.objects.all()
    serializer_class = AdminUserSerializer
    permission_classes = [IsPlatformAdmin]

    def perform_destroy(self, instance):
        log_administrative_action(
            user=self.request.user,
            object_id=instance.id,
            object_repr=f"Deleted User: {instance.email}",
            action_flag=ACTION_DELETION,
            change_message="Deleted user account from admin dashboard"
        )
        instance.delete()


class AdminUserToggleActiveAPIView(APIView):
    permission_classes = [IsPlatformAdmin]

    def post(self, request, pk):
        user = generics.get_object_or_404(User, pk=pk)
        user.is_active = not user.is_active
        user.save()

        # Log status toggling action
        log_administrative_action(
            user=request.user,
            object_id=user.id,
            object_repr=f"Toggled User status: {user.email}",
            action_flag=ACTION_CHANGE,
            change_message=f"Toggled user active status to {user.is_active}"
        )

        return Response({
            "id": user.id,
            "email": user.email,
            "is_active": user.is_active,
            "message": f"User status set to {'active' if user.is_active else 'inactive'}."
        }, status=status.HTTP_200_OK)


class AdminUserVerifyAPIView(APIView):
    permission_classes = [IsPlatformAdmin]

    def post(self, request, pk):
        user = generics.get_object_or_404(User, pk=pk)
        new_status = (request.data.get("status") or "VERIFIED").upper()
        notes = (request.data.get("notes") or "").strip()

        if new_status not in ("VERIFIED", "REJECTED", "PENDING", "UNVERIFIED"):
            return Response(
                {"error": "Invalid verification status."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        user.verification_status = new_status
        user.is_id_verified = new_status == "VERIFIED"
        if notes:
            user.verification_note = notes[:255]
        user.save()

        log_administrative_action(
            user=request.user,
            object_id=user.id,
            object_repr=f"User verification {new_status}: {user.email}",
            action_flag=ACTION_CHANGE,
            change_message=f"Set user verification status to {new_status}",
        )

        return Response(
            {
                "id": user.id,
                "verification_status": user.verification_status,
                "is_id_verified": user.is_id_verified,
                "message": f"User verification set to {new_status}.",
            },
            status=status.HTTP_200_OK,
        )


class AdminPropertyListAPIView(generics.ListAPIView):
    serializer_class = AdminPropertySerializer
    permission_classes = [IsPlatformAdmin]

    def get_queryset(self):
        # Optimization: select_related('owner') to avoid N+1 queries on owner details
        queryset = Property.objects.select_related("owner").all().order_by("-created_at")
        search = self.request.query_params.get("search")
        property_type = self.request.query_params.get("property_type")
        gender = self.request.query_params.get("gender")

        if search:
            queryset = queryset.filter(
                Q(title__icontains=search) |
                Q(city__icontains=search) |
                Q(address__icontains=search)
            )
        if property_type and property_type != "ALL":
            queryset = queryset.filter(property_type=property_type)
        if gender and gender != "ALL":
            queryset = queryset.filter(gender=gender)
        return queryset


class AdminPropertyDetailAPIView(generics.DestroyAPIView):
    queryset = Property.objects.all()
    serializer_class = AdminPropertySerializer
    permission_classes = [IsPlatformAdmin]

    def perform_destroy(self, instance):
        log_administrative_action(
            user=self.request.user,
            object_id=instance.id,
            object_repr=f"Deleted Property: {instance.title}",
            action_flag=ACTION_DELETION,
            change_message=f"Removed property listing. Owner: {instance.owner.email}"
        )
        instance.delete()


class AdminPropertyVerifyAPIView(APIView):
    permission_classes = [IsPlatformAdmin]

    def post(self, request, pk):
        prop = generics.get_object_or_404(Property, pk=pk)
        new_status = (request.data.get("status") or "VERIFIED").upper()
        notes = (request.data.get("notes") or "").strip()

        if new_status not in ("VERIFIED", "REJECTED", "PENDING"):
            return Response(
                {"error": "Invalid verification status. Use VERIFIED, REJECTED, or PENDING."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        prop.verification_status = new_status
        prop.verification_notes = notes
        if new_status == "VERIFIED":
            prop.verified_at = timezone.now()
            prop.verified_by = request.user
        else:
            prop.verified_at = None
            prop.verified_by = None
        prop.save()

        log_administrative_action(
            user=request.user,
            object_id=prop.id,
            object_repr=f"Property {new_status}: {prop.title}",
            action_flag=ACTION_CHANGE,
            change_message=f"Set property verification status to {new_status}. Notes: {notes}",
        )

        return Response(
            {
                "id": prop.id,
                "verification_status": prop.verification_status,
                "verified_at": prop.verified_at,
                "verification_notes": prop.verification_notes,
                "message": f"Property marked as {new_status}.",
            },
            status=status.HTTP_200_OK,
        )


class AdminBookingListAPIView(generics.ListAPIView):
    serializer_class = AdminBookingSerializer
    permission_classes = [IsPlatformAdmin]

    def get_queryset(self):
        # Optimization: select_related('property', 'student') to prevent N+1 queries
        queryset = Booking.objects.select_related("property", "student").all().order_by("-created_at")
        search = self.request.query_params.get("search")
        status = self.request.query_params.get("status")

        if search:
            queryset = queryset.filter(
                Q(property__title__icontains=search) |
                Q(student__email__icontains=search)
            )
        if status and status != "ALL":
            queryset = queryset.filter(status=status)
        return queryset


class AdminBookingApproveAPIView(APIView):
    permission_classes = [IsPlatformAdmin]

    def post(self, request, pk):
        booking = generics.get_object_or_404(Booking, pk=pk)
        if booking.status != "PENDING":
            return Response({"error": "Only pending bookings can be approved."}, status=status.HTTP_400_BAD_REQUEST)
        booking.approve()

        # Log booking approval action
        log_administrative_action(
            user=request.user,
            object_id=booking.id,
            object_repr=f"Approved Booking: {booking.property.title} by {booking.student.email}",
            action_flag=ACTION_CHANGE,
            change_message=f"Admin approved booking override. Property: {booking.property.title}, Student: {booking.student.email}"
        )

        return Response({"message": "Booking approved by administrator.", "status": booking.status}, status=status.HTTP_200_OK)


class AdminBookingRejectAPIView(APIView):
    permission_classes = [IsPlatformAdmin]

    def post(self, request, pk):
        booking = generics.get_object_or_404(Booking, pk=pk)
        if booking.status != "PENDING":
            return Response({"error": "Only pending bookings can be rejected."}, status=status.HTTP_400_BAD_REQUEST)
        booking.reject()

        # Log booking rejection action
        log_administrative_action(
            user=request.user,
            object_id=booking.id,
            object_repr=f"Rejected Booking: {booking.property.title} by {booking.student.email}",
            action_flag=ACTION_CHANGE,
            change_message=f"Admin rejected booking override. Property: {booking.property.title}, Student: {booking.student.email}"
        )

        return Response({"message": "Booking rejected by administrator.", "status": booking.status}, status=status.HTTP_200_OK)


class AdminReviewListAPIView(generics.ListAPIView):
    serializer_class = AdminReviewSerializer
    permission_classes = [IsPlatformAdmin]

    def get_queryset(self):
        # Optimization: select_related('property', 'user') to prevent N+1 queries
        queryset = Review.objects.select_related("property", "user").all().order_by("-created_at")
        search = self.request.query_params.get("search")

        if search:
            queryset = queryset.filter(
                Q(comment__icontains=search) |
                Q(property__title__icontains=search) |
                Q(user__email__icontains=search)
            )
        return queryset


class AdminReviewDetailAPIView(generics.DestroyAPIView):
    queryset = Review.objects.all()
    serializer_class = AdminReviewSerializer
    permission_classes = [IsPlatformAdmin]

    def perform_destroy(self, instance):
        log_administrative_action(
            user=self.request.user,
            object_id=instance.id,
            object_repr=f"Deleted Review on {instance.property.title} by {instance.user.email}",
            action_flag=ACTION_DELETION,
            change_message=f"Deleted user review. Comment snippet: '{instance.comment[:40]}...'"
        )
        instance.delete()


class AdminSettingsAPIView(APIView):
    permission_classes = [IsPlatformAdmin]

    def get(self, request):
        return Response({
            "platform_name": "StudentStay Portal",
            "version": "1.2.0-stable",
            "environment": "production" if not request.META.get("HTTP_HOST", "").startswith("localhost") else "development",
            "db_stats": {
                "total_users": User.objects.count(),
                "total_properties": Property.objects.count(),
                "total_bookings": Booking.objects.count(),
                "total_reviews": Review.objects.count(),
            }
        })
