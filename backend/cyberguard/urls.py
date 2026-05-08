from django.contrib import admin
from django.urls import path, include


urlpatterns = [
    path("admin/", admin.site.urls), #This URL pattern maps the /admin/ endpoint to the Django admin interface, which allows site administrators to manage users, scans, and other data models through a web-based interface. This is a built-in feature of Django that provides an easy way to perform CRUD operations on the database without needing to create custom views or API endpoints for administrative tasks.
    path("api/auth/", include("accounts.urls")), #This URL pattern includes the URL patterns defined in the accounts app. It maps any request that starts with /api/auth/ to the corresponding views in the accounts app, which handle user registration, login, and token refresh functionality. For example, a POST request to /api/auth/register/ will be routed to the RegisterView in accounts/views.py, allowing new users to create an account.
    path("api/scans/", include("scans.urls")), #This URL pattern includes the URL patterns defined in the scans app. It maps any request that starts with /api/scans/ to the corresponding views in the scans app, which handle various scan-related API endpoints such as scanning URLs, passwords, and text, as well as listing and retrieving scan results. For example, a POST request to /api/scans/url/ will be routed to the UrlScanView in scans/views.py, which processes the URL scan and returns the result.
]

# eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoicmVmcmVzaCIsImV4cCI6MTc3ODMwOTc4NywiaWF0IjoxNzc4MjIzMzg3LCJqdGkiOiJhZDU1MDUyODczMWU0ZTkwYjUyMTdiZGU
