// Admin panel functionality

const adminPassword = 'admin123'; // Change this to a secure password
const scriptURL = 'https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec'; // Replace with your actual script URL

document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const password = document.getElementById('password').value;

    if (password === adminPassword) {
        document.getElementById('login').style.display = 'none';
        document.getElementById('adminPanel').style.display = 'block';
        loadAppointments();
    } else {
        alert('كلمة المرور غير صحيحة');
    }
});

function loadAppointments() {
    fetch(scriptURL)
        .then(response => response.json())
        .then(data => {
            const appointmentsList = document.getElementById('appointmentsList');
            
            if (!Array.isArray(data) || data.length === 0) {
                appointmentsList.innerHTML = '<p>لا توجد مواعيد محجوزة حالياً.</p>';
                return;
            }
            
            let html = '<table><thead><tr><th>الاسم</th><th>البريد</th><th>الهاتف</th><th>العمر</th><th>الخدمة</th><th>التاريخ</th><th>الوقت</th><th>الحالة</th></tr></thead><tbody>';
            
            data.forEach(appointment => {
                html += `<tr>
                    <td>${appointment.name}</td>
                    <td>${appointment.email}</td>
                    <td>${appointment.phone}</td>
                    <td>${appointment.age || '-'}</td>
                    <td>${appointment.service}</td>
                    <td>${appointment.date}</td>
                    <td>${appointment.time}</td>
                    <td>${appointment.status}</td>
                </tr>`;
            });
            
            html += '</tbody></table>';
            appointmentsList.innerHTML = html;
        })
        .catch(error => {
            console.error('Error:', error);
            document.getElementById('appointmentsList').innerHTML = '<p>حدث خطأ في تحميل البيانات.</p>';
        });
}