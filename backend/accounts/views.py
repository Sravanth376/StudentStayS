from rest_framework import generics, status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework_simplejwt.views import TokenObtainPairView
from rest_framework.parsers import MultiPartParser, FormParser

from .models import User, UserProfile
from .serializers import (
    UserRegistrationSerializer,
    UserDetailedProfileSerializer,
    ChangePasswordSerializer,
)
from .auth_serializers import EmailTokenObtainPairSerializer


class UserRegistrationAPIView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = UserRegistrationSerializer


class EmailLoginAPIView(TokenObtainPairView):
    serializer_class = EmailTokenObtainPairSerializer


class CurrentUserProfileAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user
        return Response({
            "id": user.id,
            "email": user.email,
            "role": user.role,
            "first_name": user.first_name,
            "last_name": user.last_name,
            "phone": user.phone,
            "is_superuser": user.is_superuser,
            "is_staff": user.is_staff,
            "is_email_verified": user.is_email_verified,
            "is_id_verified": user.is_id_verified,
            "verification_status": user.verification_status,
            "verification_note": user.verification_note,
        })


class UserDetailedProfileAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        # Safeguard: ensure UserProfile exists for this user record
        UserProfile.objects.get_or_create(user=request.user)
        serializer = UserDetailedProfileSerializer(request.user, context={"request": request})
        return Response(serializer.data, status=status.HTTP_200_OK)


class RequestVerificationAPIView(APIView):
    permission_classes = [IsAuthenticated]
    parser_classes = [MultiPartParser, FormParser]

    def post(self, request):
        user = request.user
        note = request.data.get("verification_note", "").strip()
        document = request.FILES.get("verification_document")

        if not document and not note:
            return Response(
                {"error": "Provide a verification document or ID reference note."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        if document:
            user.verification_document = document
        if note:
            user.verification_note = note[:255]

        user.verification_status = "PENDING"
        user.is_id_verified = False
        user.save()

        return Response(
            {
                "message": "Verification request submitted for admin review.",
                "verification_status": user.verification_status,
                "is_id_verified": user.is_id_verified,
            },
            status=status.HTTP_200_OK,
        )

    def put(self, request):
        UserProfile.objects.get_or_create(user=request.user)
        serializer = UserDetailedProfileSerializer(
            request.user, data=request.data, context={"request": request}
        )
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def patch(self, request):
        UserProfile.objects.get_or_create(user=request.user)
        serializer = UserDetailedProfileSerializer(
            request.user, data=request.data, partial=True, context={"request": request}
        )
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class ChangePasswordAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = ChangePasswordSerializer(data=request.data, context={"request": request})
        if serializer.is_valid():
            user = request.user
            user.set_password(serializer.validated_data["new_password"])
            user.save()
            return Response(
                {"message": "Password changed successfully."}, status=status.HTTP_200_OK
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class UploadAvatarAPIView(APIView):
    permission_classes = [IsAuthenticated]
    parser_classes = [MultiPartParser, FormParser]

    def post(self, request):
        profile, _ = UserProfile.objects.get_or_create(user=request.user)
        
        if "avatar" not in request.FILES:
            return Response(
                {"error": "No avatar file provided in upload request."},
                status=status.HTTP_400_BAD_REQUEST
            )
            
        avatar_file = request.FILES["avatar"]
        
        # Validate file extension
        ext = avatar_file.name.split(".")[-1].lower()
        if ext not in ["png", "jpg", "jpeg"]:
            return Response(
                {"error": "Unsupported file format. Please upload PNG, JPG, or JPEG images."},
                status=status.HTTP_400_BAD_REQUEST
            )
            
        # Validate file size (2MB max limit)
        max_size = 2 * 1024 * 1024  # 2MB
        if avatar_file.size > max_size:
            return Response(
                {"error": "Image file size exceeds the 2MB limit."},
                status=status.HTTP_400_BAD_REQUEST
            )
            
        profile.avatar = avatar_file
        profile.save()
        
        serializer = UserDetailedProfileSerializer(request.user, context={"request": request})
        return Response(serializer.data, status=status.HTTP_200_OK)


class RequestVerificationAPIView(APIView):
    permission_classes = [IsAuthenticated]
    parser_classes = [MultiPartParser, FormParser]

    def post(self, request):
        user = request.user
        note = request.data.get("verification_note", "").strip()
        document = request.FILES.get("verification_document")

        if not document and not note:
            return Response(
                {"error": "Provide a verification document or ID reference note."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        if document:
            user.verification_document = document
        if note:
            user.verification_note = note[:255]

        user.verification_status = "PENDING"
        user.is_id_verified = False
        user.save()

        return Response(
            {
                "message": "Verification request submitted for admin review.",
                "verification_status": user.verification_status,
                "is_id_verified": user.is_id_verified,
            },
            status=status.HTTP_200_OK,
        )