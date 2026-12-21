from rest_framework import serializers
from .models import User, UserProfile
import re

class UserRegistrationSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = [
            "email",
            "password",
            "first_name",
            "last_name",
            "phone",
            "role",
        ]

    def validate_role(self, value):
        if value not in ("student", "owner"):
            raise serializers.ValidationError("Role must be either 'student' or 'owner'.")
        return value

    def validate_email(self, value):
        normalized_email = value.strip().lower()
        if User.objects.filter(email__iexact=normalized_email).exists():
            raise serializers.ValidationError(
                "Email is already registered."
            )
        return normalized_email

    def validate_phone(self, value):
        phone_stripped = value.strip()
        if not re.match(r"^\+?[0-9]{10,15}$", phone_stripped):
            raise serializers.ValidationError(
                "Phone number must contain only digits and be between 10 to 15 digits long."
            )
        return phone_stripped

    def validate_password(self, value):
        if len(value) < 8:
            raise serializers.ValidationError(
                "Password must be at least 8 characters long."
            )
        if not any(char.isupper() for char in value):
            raise serializers.ValidationError(
                "Password must contain at least one uppercase letter."
            )
        if not any(char.islower() for char in value):
            raise serializers.ValidationError(
                "Password must contain at least one lowercase letter."
            )
        if not any(char.isdigit() or not char.isalnum() for char in value):
            raise serializers.ValidationError(
                "Password must contain at least one digit or special character."
            )
        return value

    def validate(self, attrs):
        # Ensure email is lowercased and stripped before saving to database
        email = attrs.get("email")
        if email:
            attrs["email"] = email.strip().lower()
        return attrs

    def create(self, validated_data):
        password = validated_data.pop("password")
        user = User.objects.create_user(
            password=password,
            **validated_data
        )
        return user


class UserProfileSerializer(serializers.ModelSerializer):
    avatar_url = serializers.SerializerMethodField()

    class Meta:
        model = UserProfile
        fields = [
            "avatar",
            "avatar_url",
            "gender",
            "date_of_birth",
            "address",
            "city",
            "state",
            "country",
            "postal_code",
            "bio",
        ]
        extra_kwargs = {
            "avatar": {"write_only": True, "required": False},
        }

    def get_avatar_url(self, obj):
        if obj.avatar:
            request = self.context.get("request")
            if request:
                return request.build_absolute_uri(obj.avatar.url)
            return obj.avatar.url
        return None


class UserDetailedProfileSerializer(serializers.ModelSerializer):
    profile = UserProfileSerializer()
    role_metadata = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = [
            "id",
            "email",
            "role",
            "first_name",
            "last_name",
            "phone",
            "date_joined",
            "last_login",
            "is_superuser",
            "is_staff",
            "is_active",
            "is_email_verified",
            "is_id_verified",
            "verification_status",
            "verification_note",
            "profile",
            "role_metadata",
        ]
        read_only_fields = [
            "id",
            "email",
            "role",
            "date_joined",
            "last_login",
            "is_superuser",
            "is_staff",
            "is_active",
            "is_email_verified",
            "is_id_verified",
            "verification_status",
            "verification_note",
            "role_metadata",
        ]

    def update(self, instance, validated_data):
        profile_data = validated_data.pop("profile", {})
        
        # Update core User fields
        instance.first_name = validated_data.get("first_name", instance.first_name)
        instance.last_name = validated_data.get("last_name", instance.last_name)
        
        phone = validated_data.get("phone", instance.phone)
        if phone:
            phone_stripped = phone.strip()
            if not re.match(r"^\+?[0-9]{10,15}$", phone_stripped):
                raise serializers.ValidationError({"phone": "Phone number must contain 10-15 digits."})
            instance.phone = phone_stripped
            
        instance.save()
        
        # Update nested UserProfile fields
        profile, _ = UserProfile.objects.get_or_create(user=instance)
        for attr, val in profile_data.items():
            setattr(profile, attr, val)
        profile.save()
        
        return instance

    def get_role_metadata(self, obj):
        from properties.models import Property, Booking, Review
        from django.db.models import Avg
        from django.contrib.admin.models import LogEntry

        role = obj.role
        
        if obj.is_superuser:
            return {
                "audit_logs_count": LogEntry.objects.count(),
                "total_users": User.objects.count(),
                "total_properties": Property.objects.count(),
                "total_bookings": Booking.objects.count(),
            }
            
        if role == "student":
            return {
                "wishlist_count": obj.favorite_properties.count(),
                "bookings_count": Booking.objects.filter(student=obj).count(),
                "approved_bookings": Booking.objects.filter(student=obj, status="APPROVED").count(),
            }
        elif role == "owner":
            avg_rating = Review.objects.filter(property__owner=obj).aggregate(Avg('rating'))['rating__avg']
            return {
                "properties_listed": Property.objects.filter(owner=obj).count(),
                "active_properties": Property.objects.filter(owner=obj, is_available=True).count(),
                "bookings_received": Booking.objects.filter(property__owner=obj).count(),
                "average_rating": round(avg_rating, 2) if avg_rating else 0.0,
            }
        elif role == "admin":
            return {
                "managed_users": User.objects.filter(is_superuser=False, is_staff=False).count(),
                "managed_listings": Property.objects.count(),
                "reports_processed": Review.objects.count(),
            }
        return {}


class ChangePasswordSerializer(serializers.Serializer):
    current_password = serializers.CharField(required=True, write_only=True)
    new_password = serializers.CharField(required=True, write_only=True)
    confirm_password = serializers.CharField(required=True, write_only=True)

    def validate_current_password(self, value):
        user = self.context["request"].user
        if not user.check_password(value):
            raise serializers.ValidationError("Current password is incorrect.")
        return value

    def validate_new_password(self, value):
        if len(value) < 8:
            raise serializers.ValidationError("Password must be at least 8 characters long.")
        if not any(char.isupper() for char in value):
            raise serializers.ValidationError("Password must contain at least one uppercase letter.")
        if not any(char.islower() for char in value):
            raise serializers.ValidationError("Password must contain at least one lowercase letter.")
        if not any(char.isdigit() or not char.isalnum() for char in value):
            raise serializers.ValidationError("Password must contain at least one digit or special character.")
        return value

    def validate(self, data):
        if data["new_password"] != data["confirm_password"]:
            raise serializers.ValidationError({"confirm_password": "New passwords do not match."})
        return data