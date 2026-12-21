from django.conf import settings
from django.core.exceptions import ValidationError
from django.core.validators import MaxValueValidator, MinValueValidator
from django.db import models, transaction


class Property(models.Model):

    latitude = models.DecimalField(
        max_digits=9,
        decimal_places=6,
        null=True,
        blank=True,
    )

    longitude = models.DecimalField(
        max_digits=9,
        decimal_places=6,
        null=True,
        blank=True,
    )

    PROPERTY_TYPES = [
        ("HOSTEL", "Hostel"),
        ("PG", "PG"),
        ("APARTMENT", "Apartment"),
    ]

    GENDER_CHOICES = [
        ("BOYS", "Boys"),
        ("GIRLS", "Girls"),
        ("UNISEX", "Unisex"),
    ]

    VERIFICATION_STATUS = [
        ("PENDING", "Pending"),
        ("VERIFIED", "Verified"),
        ("REJECTED", "Rejected"),
    ]

    owner = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
    )

    title = models.CharField(max_length=200)
    description = models.TextField()

    city = models.CharField(max_length=100)
    address = models.CharField(max_length=255)

    property_type = models.CharField(
        max_length=20,
        choices=PROPERTY_TYPES,
        default="HOSTEL",
    )

    gender = models.CharField(
        max_length=10,
        choices=GENDER_CHOICES,
        default="UNISEX",
    )

    amenities = models.JSONField(default=list, blank=True)
    house_rules = models.TextField(blank=True)

    verification_status = models.CharField(
        max_length=20,
        choices=VERIFICATION_STATUS,
        default="PENDING",
    )
    verified_at = models.DateTimeField(null=True, blank=True)
    verified_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="verified_properties",
    )
    verification_notes = models.TextField(blank=True)

    favorites = models.ManyToManyField(
        settings.AUTH_USER_MODEL,
        related_name="favorite_properties",
        blank=True,
    )

    available_rooms = models.PositiveIntegerField(default=1)

    is_available = models.BooleanField(default=True)

    rent = models.DecimalField(max_digits=10, decimal_places=2)

    image = models.ImageField(
        upload_to="properties/",
        blank=True,
        null=True,
    )

    created_at = models.DateTimeField(auto_now_add=True)

    @property
    def owner_name(self):
        full_name = f"{self.owner.first_name} {self.owner.last_name}".strip()
        return full_name if full_name else self.owner.email.split("@")[0]

    def __str__(self):
        return self.title


class PropertyImage(models.Model):
    property = models.ForeignKey(
        Property,
        on_delete=models.CASCADE,
        related_name="images",
    )
    image = models.ImageField(upload_to="properties/gallery/")
    caption = models.CharField(max_length=120, blank=True)
    is_cover = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-is_cover", "created_at"]

    def __str__(self):
        return f"Image for {self.property.title}"


class Review(models.Model):
    property = models.ForeignKey(
        Property,
        on_delete=models.CASCADE,
        related_name="reviews",
    )
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="reviews",
    )
    rating = models.PositiveSmallIntegerField(
        validators=[MinValueValidator(1), MaxValueValidator(5)]
    )
    cleanliness = models.PositiveSmallIntegerField(
        validators=[MinValueValidator(1), MaxValueValidator(5)],
        default=5,
    )
    safety = models.PositiveSmallIntegerField(
        validators=[MinValueValidator(1), MaxValueValidator(5)],
        default=5,
    )
    location_score = models.PositiveSmallIntegerField(
        validators=[MinValueValidator(1), MaxValueValidator(5)],
        default=5,
    )
    value_for_money = models.PositiveSmallIntegerField(
        validators=[MinValueValidator(1), MaxValueValidator(5)],
        default=5,
    )
    communication = models.PositiveSmallIntegerField(
        validators=[MinValueValidator(1), MaxValueValidator(5)],
        default=5,
    )
    is_verified_stay = models.BooleanField(default=False)
    comment = models.TextField()
    owner_reply = models.TextField(blank=True)
    replied_at = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at"]
        constraints = [
            models.UniqueConstraint(
                fields=["property", "user"],
                name="unique_review_per_user",
            )
        ]

    def __str__(self):
        return f"{self.user} - {self.property} ({self.rating})"


class Booking(models.Model):
    STATUS_CHOICES = [
        ("PENDING", "Pending"),
        ("APPROVED", "Approved"),
        ("REJECTED", "Rejected"),
    ]

    property = models.ForeignKey(
        Property,
        on_delete=models.CASCADE,
        related_name="bookings",
    )

    student = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="bookings",
    )

    status = models.CharField(
        max_length=10,
        choices=STATUS_CHOICES,
        default="PENDING",
    )

    move_in_date = models.DateField(null=True, blank=True)
    duration_months = models.PositiveSmallIntegerField(
        default=1,
        validators=[MinValueValidator(1), MaxValueValidator(36)],
    )
    notes = models.TextField(blank=True)

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.student} -> {self.property} ({self.status})"

    def approve(self):
        with transaction.atomic():
            booking = Booking.objects.select_for_update().get(pk=self.pk)
            if booking.status != "PENDING":
                return

            property_obj = Property.objects.select_for_update().get(pk=booking.property_id)
            if property_obj.available_rooms <= 0:
                raise ValidationError("No rooms are available to approve this booking.")

            property_obj.available_rooms -= 1
            if property_obj.available_rooms == 0:
                property_obj.is_available = False
            property_obj.save()

            booking.status = "APPROVED"
            booking.save()
            self.status = booking.status

    def reject(self):
        self.status = "REJECTED"
        self.save()
