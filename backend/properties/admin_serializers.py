from rest_framework import serializers
from django.contrib.auth import get_user_model
from .models import Property, Booking, Review

User = get_user_model()

class AdminUserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = [
            "id",
            "email",
            "first_name",
            "last_name",
            "phone",
            "role",
            "is_active",
            "is_id_verified",
            "verification_status",
            "verification_note",
            "date_joined",
        ]
        read_only_fields = ["id", "date_joined"]


class AdminPropertySerializer(serializers.ModelSerializer):
    owner_email = serializers.EmailField(source="owner.email", read_only=True)
    owner_name = serializers.CharField(read_only=True)
    booking_count = serializers.SerializerMethodField()

    class Meta:
        model = Property
        fields = [
            "id",
            "title",
            "property_type",
            "gender",
            "rent",
            "available_rooms",
            "is_available",
            "city",
            "address",
            "image",
            "owner",
            "owner_email",
            "owner_name",
            "verification_status",
            "verified_at",
            "verification_notes",
            "booking_count",
            "created_at",
        ]
        read_only_fields = ["id", "created_at"]

    def get_booking_count(self, obj):
        return obj.bookings.count()


class AdminBookingSerializer(serializers.ModelSerializer):
    property_title = serializers.CharField(source="property.title", read_only=True)
    student_email = serializers.EmailField(source="student.email", read_only=True)
    owner_name = serializers.CharField(source="property.owner_name", read_only=True)

    class Meta:
        model = Booking
        fields = [
            "id",
            "property",
            "property_title",
            "student",
            "student_email",
            "owner_name",
            "status",
            "created_at",
        ]
        read_only_fields = ["id", "created_at"]


class AdminReviewSerializer(serializers.ModelSerializer):
    property_title = serializers.CharField(source="property.title", read_only=True)
    user_email = serializers.EmailField(source="user.email", read_only=True)

    class Meta:
        model = Review
        fields = [
            "id",
            "property",
            "property_title",
            "user",
            "user_email",
            "rating",
            "is_verified_stay",
            "comment",
            "created_at",
        ]
        read_only_fields = ["id", "created_at"]
