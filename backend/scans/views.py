from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated

from .models import Scan
from .serializers import ScanSerializer
from .security_analyzer import (
    analyze_url,
    check_password_strength,
    analyze_text_phishing,
)
from .ai_report_generator import generate_ai_report


class UrlScanView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        url = request.data.get("url")

        if not url:
            return Response(
                {"error": "URL is required."},
                status=status.HTTP_400_BAD_REQUEST
            )

        result = analyze_url(url)

        ai_report = generate_ai_report(
            scan_type="URL",
            risk_score=result["risk_score"],
            risk_level=result["risk_level"],
            reasons=result["reasons"],
            input_text=url,
        )

        scan = Scan.objects.create(
            user=request.user,
            scan_type="URL",
            input_text=url,
            risk_score=result["risk_score"],
            risk_level=result["risk_level"],
            result_summary=result["summary"],
            ai_report=ai_report,
            reasons=result["reasons"],
        )

        return Response(ScanSerializer(scan).data, status=status.HTTP_201_CREATED)


class PasswordScanView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        password = request.data.get("password")

        if not password:
            return Response(
                {"error": "Password is required."},
                status=status.HTTP_400_BAD_REQUEST
            )

        result = check_password_strength(password)

        ai_report = generate_ai_report(
            scan_type="PASSWORD",
            risk_score=result["risk_score"],
            risk_level=result["risk_level"],
            reasons=result["reasons"],
            input_text=None,
        )

        scan = Scan.objects.create(
            user=request.user,
            scan_type="PASSWORD",
            input_text=None,
            risk_score=result["risk_score"],
            risk_level=result["risk_level"],
            result_summary=result["summary"],
            ai_report=ai_report,
            reasons=result["reasons"],
        )

        return Response(ScanSerializer(scan).data, status=status.HTTP_201_CREATED)


class TextScanView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        text = request.data.get("text")

        if not text:
            return Response(
                {"error": "Text is required."},
                status=status.HTTP_400_BAD_REQUEST
            )

        result = analyze_text_phishing(text)

        ai_report = generate_ai_report(
            scan_type="TEXT",
            risk_score=result["risk_score"],
            risk_level=result["risk_level"],
            reasons=result["reasons"],
            input_text=text,
        )

        scan = Scan.objects.create(
            user=request.user,
            scan_type="TEXT",
            input_text=text,
            risk_score=result["risk_score"],
            risk_level=result["risk_level"],
            result_summary=result["summary"],
            ai_report=ai_report,
            reasons=result["reasons"],
        )

        return Response(ScanSerializer(scan).data, status=status.HTTP_201_CREATED)


class ScanListView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        scans = Scan.objects.filter(user=request.user).order_by("-created_at")
        serializer = ScanSerializer(scans, many=True)
        return Response(serializer.data)


class ScanDetailView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, scan_id):
        try:
            scan = Scan.objects.get(id=scan_id, user=request.user)
        except Scan.DoesNotExist:
            return Response(
                {"error": "Scan not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        return Response(ScanSerializer(scan).data)

    def delete(self, request, scan_id):
        try:
            scan = Scan.objects.get(id=scan_id, user=request.user)
        except Scan.DoesNotExist:
            return Response(
                {"error": "Scan not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        scan.delete()
        return Response(
            {"message": "Scan deleted successfully."},
            status=status.HTTP_200_OK
        )
    
class ScanStatsView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user_scans = Scan.objects.filter(user=request.user)

        total_scans = user_scans.count()

        high_risk = user_scans.filter(risk_level="HIGH").count()
        medium_risk = user_scans.filter(risk_level="MEDIUM").count()
        low_risk = user_scans.filter(risk_level="LOW").count()

        url_scans = user_scans.filter(scan_type="URL").count()
        text_scans = user_scans.filter(scan_type="TEXT").count()
        password_scans = user_scans.filter(scan_type="PASSWORD").count()

        return Response({
            "total_scans": total_scans,
            "risk_levels": {
                "high": high_risk,
                "medium": medium_risk,
                "low": low_risk,
            },
            "scan_types": {
                "url": url_scans,
                "text": text_scans,
                "password": password_scans,
            }
        })