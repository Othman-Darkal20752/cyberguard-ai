# 1. The models.py file
# This file represents a table in the database.
from django.db import models
from django.contrib.auth.models import User


class Scan(models.Model): # This means: We created a table called Scan. Every scan, whether it's a URL, password, or text scan, will be stored as a line in this table.
    SCAN_TYPES = [
        ("TEXT", "Text / Email"),
        ("URL", "URL"),
        ("PASSWORD", "Password"),
    ]

    RISK_LEVELS = [
        ("LOW", "Low"),
        ("MEDIUM", "Medium"),
        ("HIGH", "High"),
    ]

    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        null=True,
        blank=True
    )

    ai_report = models.TextField(blank=True, null=True) #This field is for storing the full AI analysis report if we want to show it in the future. For now, we mainly use the risk_score, risk_level, summary, and reasons fields to display results on the frontend.
    scan_type = models.CharField(max_length=20, choices=SCAN_TYPES)
    input_text = models.TextField(blank=True, null=True) #This stores what the user checked.For example, in URL Analyzer, it stores the URL.But in Password Checker, we'll set it to null because we don't want to store the password itself.

    risk_score = models.IntegerField(default=0) #This stores the risk number from 0 to 100.
    risk_level = models.CharField(max_length=20, choices=RISK_LEVELS) #This stores the risk level:LOW MEDIUM HIGH

    result_summary = models.TextField()
    reasons = models.JSONField(default=list, blank=True) #This stores the reasons why a URL is risky or why a password is weak. We use JSONField to store a list of reasons.

    created_at = models.DateTimeField(auto_now_add=True) #This automatically stores when the scan was created.  

    def __str__(self):
        return f"{self.scan_type} - {self.risk_level} - {self.created_at}"
    
#The Scan table stores every scan performed by the user, such as scanning a link, message, or password. We store the scan type, result, risk level, reason, and scan time. For passwords, we do not store the password itself for security reasons.