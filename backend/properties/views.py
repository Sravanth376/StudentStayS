from django.core.exceptions import ValidationError as DjangoValidationError
from django.db.models import Avg, Q
from django.shortcuts import get_object_or_404
from django.utils import timezone
from rest_framework import generics, status
from rest_framework.exceptions import ValidationError
from rest_framework.parsers import FormParser, MultiPartParser
from rest_framework.permissions import AllowAny, IsAuthenticated, IsAuthenticatedOrReadOnly
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Booking, Property, PropertyImage, Review
from .permissions import IsOwnerOrReadOnly
from .serializers import (
    BookingSerializer,
    PropertyImageSerializer,
    PropertySerializer,
    ReviewSerializer,
)
from .utils import CAMPUS_PRESETS, DEFAULT_CAMPUS, calculate_distance


class PropertyListCreateAPIView(generics.ListCreateAPIView):
    serializer_class = PropertySerializer

    def get_permissions(self):
        if self.request.method == "POST":
            return [IsAuthenticated()]
        return [IsAuthenticatedOrReadOnly()]

    def _get_ref_coords(self):
        lat = self.request.query_params.get("lat")
        lng = self.request.query_params.get("lng")
        if lat and lng:
            try:
                return float(lat), float(lng)
            except ValueError:
                pass
        return DEFAULT_CAMPUS["lat"], DEFAULT_CAMPUS["lng"]

    def get_queryset(self):
        queryset = (
            Property.objects.select_related("owner")
            .prefetch_related("reviews", "images")
            .annotate(avg_rating_val=Avg("reviews__rating"))
            .all()
        )

        search = self.request.query_params.get("search")
        city = self.request.query_params.get("city")
        property_type = self.request.query_params.get("property_type")
        gender = self.request.query_params.get("gender")
        min_rent = self.request.query_params.get("min_rent")
        max_rent = self.request.query_params.get("max_rent")
        verified = self.request.query_params.get("verified")
        amenities = self.request.query_params.get("amenities")
        min_rating = self.request.query_params.get("min_rating")
        max_distance_km = self.request.query_params.get("max_distance_km")

        if search:
            queryset = queryset.filter(
                Q(title__icontains=search)
                | Q(city__icontains=search)
                | Q(address__icontains=search)
            )

        if city:
            queryset = queryset.filter(city__iexact=city)

        if property_type:
            queryset = queryset.filter(property_type=property_type)

        if gender:
            queryset = queryset.filter(gender=gender)

        if min_rent:
            queryset = queryset.filter(rent__gte=min_rent)

        if max_rent:
            queryset = queryset.filter(rent__lte=max_rent)

        if verified in ("true", "1", "VERIFIED"):
            queryset = queryset.filter(verification_status="VERIFIED")

        if min_rating:
            try:
                queryset = queryset.filter(avg_rating_val__gte=float(min_rating))
            except ValueError:
                pass

        ordering = self.request.query_params.get("ordering")
        allowed_ordering = ["rent", "-rent", "created_at", "-created_at"]
        if ordering in allowed_ordering:
            queryset = queryset.order_by(ordering)
        elif ordering == "rating":
            queryset = queryset.order_by("-avg_rating_val", "-created_at")

        # Filter by amenities or distance in Python for SQLite + Postgres compatibility
        if amenities or max_distance_km or ordering == "distance":
            ref_lat, ref_lng = self._get_ref_coords()
            req_amenities = [
                a.strip().lower() for a in (amenities or "").split(",") if a.strip()
            ]
            max_dist = None
            if max_distance_km:
                try:
                    max_dist = float(max_distance_km)
                except ValueError:
                    max_dist = None

            items = list(queryset)
            filtered = []
            for prop in items:
                prop_amenities = [str(a).lower() for a in (prop.amenities or [])]
                if req_amenities and not all(a in prop_amenities for a in req_amenities):
                    continue
                if max_dist is not None:
                    if prop.latitude is None or prop.longitude is None:
                        continue
                    dist = calculate_distance(
                        ref_lat, ref_lng, float(prop.latitude), float(prop.longitude)
                    )
                    if dist > max_dist:
                        continue
                filtered.append(prop)

            if ordering == "distance":
                filtered.sort(
                    key=lambda p: (
                        calculate_distance(ref_lat, ref_lng, float(p.latitude), float(p.longitude))
                        if p.latitude is not None and p.longitude is not None
                        else float("inf")
                    )
                )
            return filtered

        return queryset

    def perform_create(self, serializer):
        prop = serializer.save(owner=self.request.user)
        gallery_files = self.request.FILES.getlist("gallery_images")
        for idx, img_file in enumerate(gallery_files):
            PropertyImage.objects.create(
                property=prop,
                image=img_file,
                is_cover=(idx == 0 and not prop.image),
            )


class PropertyDetailAPIView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Property.objects.select_related("owner").prefetch_related("reviews", "images")
    serializer_class = PropertySerializer
    permission_classes = [
        IsAuthenticatedOrReadOnly,
        IsOwnerOrReadOnly,
    ]


class PropertyImageUploadAPIView(APIView):
    permission_classes = [IsAuthenticated]
    parser_classes = [MultiPartParser, FormParser]

    def post(self, request, pk):
        prop = get_object_or_404(Property, pk=pk)
        if prop.owner != request.user:
            return Response(
                {"error": "Only the property owner can upload gallery photos."},
                status=status.HTTP_403_FORBIDDEN,
            )

        files = request.FILES.getlist("images") or request.FILES.getlist("image")
        if not files:
            return Response(
                {"error": "No image files provided."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        created = []
        for img_file in files:
            obj = PropertyImage.objects.create(
                property=prop,
                image=img_file,
                caption=request.data.get("caption", ""),
                is_cover=str(request.data.get("is_cover", "")).lower() == "true",
            )
            created.append(PropertyImageSerializer(obj, context={"request": request}).data)

        return Response(created, status=status.HTTP_201_CREATED)


class PropertyImageDeleteAPIView(generics.DestroyAPIView):
    queryset = PropertyImage.objects.all()
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return PropertyImage.objects.filter(property__owner=self.request.user)


class CampusPresetsAPIView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        return Response({"campuses": CAMPUS_PRESETS, "default": DEFAULT_CAMPUS})


class ToggleFavoriteAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, pk):
        prop = get_object_or_404(Property, pk=pk)
        prop.favorites.add(request.user)
        return Response(
            {"message": "Property added to favorites."},
            status=status.HTTP_200_OK,
        )

    def delete(self, request, pk):
        prop = get_object_or_404(Property, pk=pk)
        prop.favorites.remove(request.user)
        return Response(
            {"message": "Property removed from favorites."},
            status=status.HTTP_200_OK,
        )


class FavoritePropertyListAPIView(generics.ListAPIView):
    serializer_class = PropertySerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return (
            self.request.user.favorite_properties.select_related("owner")
            .prefetch_related("reviews", "images")
            .all()
        )


class ReviewListCreateAPIView(generics.ListCreateAPIView):
    serializer_class = ReviewSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]

    def get_queryset(self):
        return (
            Review.objects.select_related("user")
            .filter(property_id=self.kwargs["pk"])
            .order_by("-created_at")
        )

    def perform_create(self, serializer):
        property_obj = get_object_or_404(Property, pk=self.kwargs["pk"])

        if property_obj.owner == self.request.user:
            raise ValidationError(
                {"error": "You cannot review your own property."}
            )

        if Review.objects.filter(
            property=property_obj,
            user=self.request.user,
        ).exists():
            raise ValidationError(
                {"error": "You have already reviewed this property."}
            )

        is_verified_stay = Booking.objects.filter(
            property=property_obj,
            student=self.request.user,
            status="APPROVED",
        ).exists()

        serializer.save(
            user=self.request.user,
            property=property_obj,
            is_verified_stay=is_verified_stay,
        )


class ReviewDetailAPIView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = ReviewSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Review.objects.filter(user=self.request.user)


class ReviewReplyAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, pk):
        review = get_object_or_404(Review.objects.select_related("property"), pk=pk)
        if review.property.owner != request.user:
            return Response(
                {"error": "Only the property owner can reply to this review."},
                status=status.HTTP_403_FORBIDDEN,
            )

        reply_text = (request.data.get("owner_reply") or "").strip()
        if not reply_text:
            return Response(
                {"error": "Reply text cannot be empty."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        review.owner_reply = reply_text
        review.replied_at = timezone.now()
        review.save()
        return Response(
            ReviewSerializer(review, context={"request": request}).data,
            status=status.HTTP_200_OK,
        )


class MyPropertiesAPIView(generics.ListAPIView):
    serializer_class = PropertySerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        queryset = (
            Property.objects.select_related("owner")
            .prefetch_related("reviews", "images")
            .filter(owner=self.request.user)
        )

        search = self.request.query_params.get("search")
        property_type = self.request.query_params.get("property_type")
        availability = self.request.query_params.get("availability")
        gender = self.request.query_params.get("gender")
        ordering = self.request.query_params.get("ordering")

        if search:
            queryset = queryset.filter(
                Q(title__icontains=search)
                | Q(city__icontains=search)
                | Q(address__icontains=search)
            )

        if property_type and property_type != "ALL":
            queryset = queryset.filter(property_type=property_type)

        if availability and availability != "ALL":
            is_available = availability == "AVAILABLE"
            if is_available:
                queryset = queryset.filter(is_available=True, available_rooms__gt=0)
            else:
                queryset = queryset.filter(Q(is_available=False) | Q(available_rooms=0))

        if gender and gender != "ALL":
            queryset = queryset.filter(gender=gender)

        allowed_ordering = {
            "NEWEST": "-created_at",
            "OLDEST": "created_at",
            "RENT_LOW_HIGH": "rent",
            "RENT_HIGH_LOW": "-rent",
        }

        if ordering in allowed_ordering:
            queryset = queryset.order_by(allowed_ordering[ordering])
        else:
            queryset = queryset.order_by("-created_at")

        return queryset


class BookingCreateAPIView(generics.CreateAPIView):
    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticated]

    def perform_create(self, serializer):
        property_obj = get_object_or_404(Property, pk=self.kwargs["pk"])

        if property_obj.owner == self.request.user:
            raise ValidationError(
                {"error": "You cannot book your own property."}
            )

        if not property_obj.is_available or property_obj.available_rooms <= 0:
            raise ValidationError(
                {"error": "No rooms are available for this property."}
            )

        if Booking.objects.filter(
            property=property_obj,
            student=self.request.user,
        ).exists():
            raise ValidationError(
                {"error": "You have already booked this property."}
            )

        serializer.save(
            student=self.request.user,
            property=property_obj,
        )


class MyBookingsAPIView(generics.ListAPIView):
    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return (
            Booking.objects.select_related("property", "student")
            .filter(student=self.request.user)
            .order_by("-created_at")
        )


class OwnerBookingsAPIView(generics.ListAPIView):
    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return (
            Booking.objects.select_related("property", "student")
            .filter(property__owner=self.request.user)
            .order_by("-created_at")
        )


class OwnerDashboardAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        properties = Property.objects.filter(owner=request.user)
        bookings = Booking.objects.filter(property__owner=request.user)

        data = {
            "total_properties": properties.count(),
            "verified_properties": properties.filter(verification_status="VERIFIED").count(),
            "total_bookings": bookings.count(),
            "pending_bookings": bookings.filter(status="PENDING").count(),
            "approved_bookings": bookings.filter(status="APPROVED").count(),
            "rejected_bookings": bookings.filter(status="REJECTED").count(),
            "available_properties": properties.filter(is_available=True, available_rooms__gt=0).count(),
            "occupied_properties": properties.filter(Q(is_available=False) | Q(available_rooms=0)).count(),
            "average_rent": round(properties.aggregate(Avg("rent"))["rent__avg"] or 0),
        }

        return Response(data)


class ApproveBookingAPIView(generics.GenericAPIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, pk):
        booking = get_object_or_404(Booking, pk=pk)

        if booking.property.owner != request.user:
            return Response(
                {"error": "You are not allowed to approve this booking."},
                status=status.HTTP_403_FORBIDDEN,
            )
        if booking.status != "PENDING":
            return Response(
                {"error": "Only pending bookings can be approved."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            booking.approve()
        except DjangoValidationError as exc:
            return Response(
                {"error": exc.messages[0] if hasattr(exc, "messages") else str(exc)},
                status=status.HTTP_400_BAD_REQUEST,
            )

        return Response(
            {"message": "Booking approved successfully."},
            status=status.HTTP_200_OK,
        )


class RejectBookingAPIView(generics.GenericAPIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, pk):
        booking = get_object_or_404(Booking, pk=pk)

        if booking.property.owner != request.user:
            return Response(
                {"error": "You are not allowed to reject this booking."},
                status=status.HTTP_403_FORBIDDEN,
            )

        if booking.status != "PENDING":
            return Response(
                {"error": "Only pending bookings can be rejected."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        booking.reject()

        return Response(
            {"message": "Booking rejected successfully."},
            status=status.HTTP_200_OK,
        )


class BookingContactAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, pk):
        booking = get_object_or_404(Booking, pk=pk)

        if booking.student != request.user:
            return Response(
                {"error": "You do not have permission to view contact info for this booking."},
                status=status.HTTP_403_FORBIDDEN,
            )

        if booking.status != "APPROVED":
            return Response(
                {"error": "Contact details are only available for approved bookings."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        owner = booking.property.owner
        return Response({
            "owner_name": f"{owner.first_name} {owner.last_name}".strip() or owner.email.split("@")[0],
            "owner_email": owner.email,
            "owner_phone": getattr(owner, "phone", ""),
        })
