#!/usr/bin/env python3
import requests
import json

# بيانات اختبار للحجز
test_data = {
    "name": "اختبار من GitHub Copilot",
    "phone": "01234567890",
    "email": "test@example.com",
    "service": "فحص شامل",
    "date": "2026-01-15",
    "time": "10:00",
    "notes": "هذا اختبار تلقائي"
}

# رابط Google Apps Script
api_url = "https://script.google.com/macros/s/AKfycbwGkyiIpY_07Z_vJ_5JUU1noGu0mq9ul9MIgSLc-u_lRaHvtSW8ZLm2XYk3vwu9sO4c/exec"

print("🚀 بدء اختبار إرسال البيانات إلى Google Sheets...")
print(f"📊 البيانات المرسلة: {json.dumps(test_data, ensure_ascii=False, indent=2)}")

try:
    response = requests.post(api_url, json=test_data, timeout=30)

    print(f"📡 حالة الاستجابة: {response.status_code}")
    print(f"📨 محتوى الاستجابة: {response.text}")

    if response.status_code == 200:
        result = response.json()
        print("✅ نجح الإرسال!"        print(f"📋 النتيجة: {json.dumps(result, ensure_ascii=False, indent=2)}")
    else:
        print("❌ فشل الإرسال!")

except Exception as e:
    print(f"💥 خطأ: {e}")

print("\n🔍 تحقق من Google Sheets لرؤية البيانات الجديدة!")