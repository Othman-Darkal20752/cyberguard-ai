# 3. The serializers.py file
# This file defines how the Scan model is converted to JSON format when we send it to the frontend. It specifies which fields of the Scan model should be included in the API response. In this case, we include all relevant fields such as scan type, risk score, risk level, summary, reasons, and creation time. This allows the frontend to display detailed information about each scan performed by the user.
from rest_framework import serializers
from .models import Scan


class ScanSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source="user.username", read_only=True)

    class Meta:
        model = Scan
        fields = [
            "id",
            "username",
            "scan_type",
            "input_text",
            "risk_score",
            "risk_level",
            "result_summary",
            "ai_report",
            "reasons",
            "created_at",
        ]
#Serializer acts as a bridge between the database and the API. It converts Python/Django data into JSON format that the frontend can understand. In this case, we are telling the serializer to include all the fields of the Scan model when we return scan data to the frontend. This way, when the frontend requests scan results, it gets all the necessary information to display to the user.