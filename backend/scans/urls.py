# scans/urls.py
# This file defines the URL patterns for the scans app. Each pattern maps a specific URL path to a view that handles the corresponding API endpoint. The views are responsible for processing incoming requests, performing the necessary analysis using functions from security_analyzer.py, and returning the results in JSON format to the frontend. The URL patterns include endpoints for scanning URLs, passwords, and text, as well as listing all scans and retrieving/deleting specific scans by ID.
from django.urls import path
from .views import (
    UrlScanView,
    PasswordScanView,
    TextScanView,
    ScanListView,
    ScanDetailView,
    ScanStatsView,
)


urlpatterns = [
    path("url/", UrlScanView.as_view(), name="url-scan"),
    path("password/", PasswordScanView.as_view(), name="password-scan"),
    path("text/", TextScanView.as_view(), name="text-scan"),
    path("", ScanListView.as_view(), name="scan-list"),
    path("<int:scan_id>/", ScanDetailView.as_view(), name="scan-detail"),
    path("stats/", ScanStatsView.as_view(), name="scan-stats"),
]

# urls.py specifies which API link goes to which view, similar to routing in React or Express. For example, when the frontend sends a POST request to /api/scans/url/, it will be handled by the UrlScanView, which processes the URL scan and returns the result. The ScanListView allows the frontend to retrieve a list of all scans, while the ScanDetailView allows retrieving or deleting a specific scan by its ID.


# Full Flow Summary

# When you send this request:

# POST /api/scans/url/

# The following happens:

# 1. Django receives the request

# 2. urls.py routes the request to UrlScanView
# 3. UrlScanView reads the URL from the request body
# 4. It calls analyze_url()
# 5. analyze_url calculates the risk_score and reasons
# 6. UrlScanView saves the result to the Scan table
# 7. Serializer converts the result to JSON
# 8. Django returns the response to the user