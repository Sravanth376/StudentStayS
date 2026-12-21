import json
from django.db.models import Avg
from rest_framework import serializers

from .models import Booking, Property, PropertyImage, Review
from .utils import DEFAULT_CAMPUS, calculate_distance, estimate_travel_times


class PropertyImageSerializer(serializers.ModelSerializer):
    image_url = serializers.SerializerMethodField()

    class Meta:
        model = PropertyImage
        fields = ["id", "image", "image_url", "caption", "is_cover", "created_at"]
        read_only_fields = ["id", "created_at"]

    def get_image_url(self, obj):
        if not obj.image:
            return None
        request = self.context.get("request")
        return request.build_absolute_uri(obj.image.url) if request else obj.image.url


class PropertySerializer(serializers.ModelSerializer):
    owner = serializers.PrimaryKeyRelatedField(read_only=True)
    owner_name = serializers.SerializerMethodField()
    owner_verified = serializers.BooleanField(source="owner.is_id_verified", read_only=True)
    owner_is_top_host = serializers.SerializerMethodField()

    is_verified = serializers.SerializerMethodField()
    images = PropertyImageSerializer(many=True, read_only=True)

    distance = serializers.SerializerMethodField()
    walk_minutes = serializers.SerializerMethodField()
    bike_minutes = serializers.SerializerMethodField()
    average_rating = serializers.SerializerMethodField()
    total_reviews = serializers.SerializerMethodField()
    rating_breakdown = serializers.SerializerMethodField()

    class Meta:
        model = Property
        fields = [
            "id",
            "owner",
            "owner_name",
            "owner_verified",
            "owner_is_top_host",
            "title",
            "description",
            "city",
            "address",
            "property_type",
            "gender",
            "amenities",
            "house_rules",
            "verification_status",
            "is_verified",
            "verified_at",
            "verification_notes",
            "available_rooms",
            "is_available",
            "rent",
            "image",
            "images",
            "latitude",
            "longitude",
            "distance",
            "walk_minutes",
            "bike_minutes",
            "average_rating",
            "total_reviews",
            "rating_breakdown",
            "created_at",
        ]
        read_only_fields = [
            "owner",
            "verification_status",
            "verified_at",
            "verified_by",
            "verification_notes",
        ]

    def validate_amenities(self, value):
        if isinstance(value, str):
            try:
                parsed = json.loads(value)
                if isinstance(parsed, list):
                    return [str(item).strip() for item in parsed if str(item).strip()]
            except json.JSONDecodeError:
                return [item.strip() for item in value.split(",") if item.strip()]
        if isinstance(value, list):
            return [str(item).strip() for item in value if str(item).strip()]
        return []

    def _get_reference_coords(self):
        request = self.context.get("request")
        if request:
            lat_param = request.query_params.get("lat")
            lng_param = request.query_params.get("lng")
            if lat_param and lng_param:
                try:
                    return float(lat_param), float(lng_param)
                except ValueError:
                    pass
        return DEFAULT_CAMPUS["lat"], DEFAULT_CAMPUS["lng"]

    def get_owner_name(self, obj):
        return obj.owner_name

    def get_owner_is_top_host(self, obj):
        stats = Review.objects.filter(property__owner=obj.owner).aggregate(
            avg=Avg("rating")
        )
        review_count = Review.objects.filter(property__owner=obj.owner).count()
        avg_rating = stats["avg"] or 0
        return review_count >= 2 and avg_rating >= 4.5

    def get_is_verified(self, obj):
        return obj.verification_status == "VERIFIED"

    def get_distance(self, obj):
        if obj.latitude is None or obj.longitude is None:
            return None
        ref_lat, ref_lng = self._get_reference_coords()
        return calculate_distance(
            ref_lat,
            ref_lng,
            float(obj.latitude),
            float(obj.longitude),
        )

    def get_walk_minutes(self, obj):
        return estimate_travel_times(self.get_distance(obj))["walk_minutes"]

    def get_bike_minutes(self, obj):
        return estimate_travel_times(self.get_distance(obj))["bike_minutes"]

    def get_average_rating(self, obj):
        reviews = list(obj.reviews.all())
        if not reviews:
            return 0
        return round(sum(r.rating for r in reviews) / len(reviews), 1)

    def get_total_reviews(self, obj):
        return obj.reviews.count()

    def get_rating_breakdown(self, obj):
        reviews = list(obj.reviews.all())
        total = len(reviews)
        distribution = {"5": 0, "4": 0, "3": 0, "2": 0, "1": 0}
        if total == 0:
            return {
                "average": 0,
                "total": 0,
                "categories": {
                    "cleanliness": 0,
                    "safety": 0,
                    "location_score": 0,
                    "value_for_money": 0,
                    "communication": 0,
                },
                "distribution": distribution,
            }

        for r in reviews:
            key = str(r.rating)
            if key in distribution:
                distribution[key] += 1

        return {
            "average": round(sum(r.rating for r in reviews) / total, 1),
            "total": total,
            "categories": {
                "cleanliness": round(sum(r.cleanliness for r in reviews) / total, 1),
                "safety": round(sum(r.safety for r in reviews) / total, 1),
                "location_score": round(sum(r.location_score for r in reviews) / total, 1),
                "value_for_money": round(sum(r.value_for_money for r in reviews) / total, 1),
                "communication": round(sum(r.communication for r in reviews) / total, 1),
            },
            "distribution": distribution,
        }


class ReviewSerializer(serializers.ModelSerializer):
    user = serializers.StringRelatedField(read_only=True)
    user_id = serializers.IntegerField(source="user.id", read_only=True)
    user_name = serializers.SerializerMethodField()
    user_verified = serializers.BooleanField(source="user.is_id_verified", read_only=True)
    rating = serializers.IntegerField(min_value=1, max_value=5, required=False)

    class Meta:
        model = Review
        fields = [
            "id",
            "user",
            "user_id",
            "user_name",
            "user_verified",
            "rating",
            "cleanliness",
            "safety",
            "location_score",
            "value_for_money",
            "communication",
            "is_verified_stay",
            "comment",
            "owner_reply",
            "replied_at",
            "created_at",
            "updated_at",
        ]
        read_only_fields = [
            "user",
            "user_id",
            "user_verified",
            "is_verified_stay",
            "owner_reply",
            "replied_at",
            "created_at",
            "updated_at",
        ]

    def get_user_name(self, obj):
        full_name = f"{obj.user.first_name} {obj.user.last_name}".strip()
        return full_name if full_name else obj.user.email.split("@")[0]

    def validate(self, attrs):
        sub_keys = [
            "cleanliness",
            "safety",
            "location_score",
            "value_for_money",
            "communication",
        ]
        has_subs = any(k in attrs for k in sub_keys)
        if "rating" not in attrs:
            if has_subs:
                vals = [attrs.get(k, getattr(self.instance, k, 5) if self.instance else 5) for k in sub_keys]
                attrs["rating"] = max(1, min(5, round(sum(vals) / len(vals))))
            elif self.instance is None:
                raise serializers.ValidationError({"rating": "Provide an overall rating or category ratings."})
        elif not has_subs and self.instance is None:
            for k in sub_keys:
                attrs.setdefault(k, attrs["rating"])
        return attrs


class BookingSerializer(serializers.ModelSerializer):
    student = serializers.StringRelatedField(read_only=True)
    student_email = serializers.EmailField(source="student.email", read_only=True)
    property_title = serializers.CharField(
        source="property.title",
        read_only=True,
    )

    class Meta:
        model = Booking
        fields = [
            "id",
            "student",
            "student_email",
            "property",
            "property_title",
            "status",
            "move_in_date",
            "duration_months",
            "notes",
            "created_at",
        ]
        read_only_fields = [
            "student",
            "student_email",
            "property",
            "status",
            "created_at",
        ]
