from rest_framework import generics
from rest_framework.permissions import AllowAny
from .serializers import RegisterSerializer


class RegisterView(generics.CreateAPIView):
    serializer_class = RegisterSerializer #This view handles user registration by using the RegisterSerializer to validate incoming data and create new user accounts. It inherits from generics.CreateAPIView, which provides a built-in implementation for handling POST requests to create new resources. By setting the serializer_class to RegisterSerializer, we ensure that the registration data is processed correctly, and new users are created in the database with hashed passwords for security.
    permission_classes = [AllowAny] #This allows anyone to access the registration endpoint without needing to be authenticated. This is necessary because new users will not have an account or authentication token yet, so we need to allow unauthenticated access to this endpoint to enable user registration.