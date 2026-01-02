// Enhanced booking form with validation and Google Apps Script integration

const scriptURL = 'https://script.google.com/macros/s/AKfycbwLNweIn8S99g31eqaZBTsJKBUrqu7aEwsBdrAxio_Xu2T5XtKqI62mu-uTC_a5EVcs/exec';

function generateTimeSlots() {
    const timeSelect = document.getElementById('time');
    timeSelect.innerHTML = '<option value="">اختر الوقت</option>';

    for (let hour = 8; hour < 20; hour++) {
        for (let minute = 0; minute < 60; minute += 30) {
            const timeString = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
            const displayTime = `${timeString} ${hour < 12 ? 'ص' : 'م'}`;
            const option = document.createElement('option');
            option.value = timeString;
            option.textContent = displayTime;
            timeSelect.appendChild(option);
        }
    }
}

// Set minimum date to today
function setMinDate() {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('date').min = today;
}

// Enhanced validation
function validateForm() {
    let isValid = true;
    const errors = {};

    document.querySelectorAll('.error-message').forEach(el => el.textContent = '');
    document.querySelectorAll('input, select').forEach(el => el.style.borderColor = '#ddd');

    const name = document.getElementById('name').value.trim();
    if (!name || name.length < 2) {
        errors.name = 'الاسم مطلوب (حرفان على الأقل)';
        isValid = false;
    }

    const email = document.getElementById('email').value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
        errors.email = 'البريد الإلكتروني غير صحيح';
        isValid = false;
    }

    const phone = document.getElementById('phone').value.trim();
    const phoneRegex = /^(\+213|0)?[5-7][0-9]{8}$/;
    if (!phone || !phoneRegex.test(phone)) {
        errors.phone = 'رقم الهاتف غير صحيح';
        isValid = false;
    }

    const service = document.getElementById('service').value;
    if (!service) {
        errors.service = 'اختر نوع الخدمة';
        isValid = false;
    }

    const date = document.getElementById('date').value;
    if (!date) {
        errors.date = 'اختر التاريخ';
        isValid = false;
    }

    const time = document.getElementById('time').value;
    if (!time) {
        errors.time = 'اختر الوقت';
        isValid = false;
    }

    Object.keys(errors).forEach(field => {
        document.getElementById(`${field}Error`).textContent = errors[field];
        document.getElementById(field).style.borderColor = '#d32f2f';
    });

    return isValid;
}

// Generate appointment number
function generateAppointmentNumber() {
    return 'APP' + Date.now().toString().slice(-6);
}

// Submit booking
async function submitBooking(formData) {
    const submitBtn = document.getElementById('submitBtn');
    submitBtn.disabled = true;
    submitBtn.textContent = 'جاري الحجز...';

    try {
        const response = await fetch(scriptURL, {
            method: 'POST',
            body: JSON.stringify(formData)
        });

        // حتى لو لم يرجع JSON صريح
        showSuccessMessage(generateAppointmentNumber(), formData);

    } catch (error) {
        console.error(error);
        showErrorMessage('فشل الاتصال بالخادم');
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'احجز الموعد';
    }
}

// Show success message
function showSuccessMessage(appointmentNumber, data) {
    document.getElementById('responseMessage').innerHTML = `
        <div style="background:#e8f5e9;padding:15px;border-radius:8px;color:#2e7d32;font-weight:bold;">
            ✅ تم الحجز بنجاح <br>
            📞 سنتصل بك قريبًا لتأكيد الموعد
        </div>
    `;

    document.getElementById('appointmentDetails').document.getElementById('appointmentDetails').style.display = 'block';

    document.getElementById('bookingForm').reset();
}

// Show error message
function showErrorMessage(message) {
    document.getElementById('responseMessage').innerHTML =
        `<div style="color:red;font-weight:bold;">❌ ${message}</div>`;
}

// Initialize
document.addEventListener('DOMContentLoaded', function () {
    generateTimeSlots();
    setMinDate();
});

document.getElementById('bookingForm').addEventListener('submit', function (e) {
    e.preventDefault();

    if (validateForm()) {
const formData = {
    name: document.getElementById('name').value.trim(),
    email: document.getElementById('email').value.trim(),
    phone: document.getElementById('phone').value.trim(),
    age: document.getElementById('age').value || '',
    service: document.getElementById('service').value,
    date: document.getElementById('date').value,
    time: document.getElementById('time').value,
    notes: document.getElementById('notes').value.trim()
};
        submitBooking(formData);
    }
});
