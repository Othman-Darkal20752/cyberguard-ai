from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from .views import RegisterView


urlpatterns = [
    path("register/", RegisterView.as_view(), name="register"), #This URL pattern maps the /register/ endpoint to the RegisterView, which handles user registration. When a POST request is sent to this endpoint with the required user data (username, email, and password), the RegisterView will validate the data using the RegisterSerializer and create a new user account in the database if the data is valid.
    path("login/", TokenObtainPairView.as_view(), name="token_obtain_pair"), #This URL pattern maps the /login/ endpoint to the TokenObtainPairView, which is provided by the djangorestframework-simplejwt package. This view handles user authentication by validating the provided username and password. If the credentials are correct, it returns a JSON response containing an access token and a refresh token. The access token is used for authenticating subsequent API requests, while the refresh token can be used to obtain a new access token when the current one expires.
    path("token/refresh/", TokenRefreshView.as_view(), name="token_refresh"), #This URL pattern maps the /token/refresh/ endpoint to the TokenRefreshView, which is also provided by the djangorestframework-simplejwt package. This view allows clients to refresh their access token using a valid refresh token. When a POST request is sent to this endpoint with a valid refresh token, it returns a new access token in the response. This is useful for maintaining user authentication without requiring them to log in again when their access token expires.
]