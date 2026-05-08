from django.contrib.auth.models import User
from rest_framework import serializers


class RegisterSerializer(serializers.ModelSerializer): #This serializer is responsible for handling user registration. It defines the fields that are required for creating a new user, such as username, email, and password. The password field is set to write-only to ensure that it is not included in API responses for security reasons. The create method is overridden to use Django's built-in create_user method, which handles password hashing and user creation securely. This serializer will be used in the registration API endpoint to validate incoming data and create new user accounts in the database.
    password = serializers.CharField(write_only=True, min_length=8) #This defines the password field as a character field that is write-only, meaning it will not be included in API responses. The min_length argument ensures that the password must be at least 8 characters long for security reasons.

    class Meta:
        model = User
        fields = ["id", "username", "email", "password"] #This specifies that the serializer should include the id, username, email, and password fields from the User model. The id field is included to provide a unique identifier for the user in API responses, while the username and email fields are necessary for user registration and authentication.

    def create(self, validated_data):
        user = User.objects.create_user( #This method creates a new user using Django's built-in create_user method, which takes care of hashing the password and saving the user to the database securely. We pass the username, email, and password from the validated data to this method. The created user object is then returned, which can be used in the registration API endpoint to confirm successful user creation.
            username=validated_data["username"],
            email=validated_data.get("email", ""),
            password=validated_data["password"],
        )
        return user