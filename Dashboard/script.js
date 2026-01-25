// ฟังก์ชันเปิด Modal เลื่อนนัด
function showPostponeModal(name) {
    document.getElementById('patientNameDisplay').value = name;
    document.getElementById('postponeModal').style.display = 'flex';
}

// ฟังก์ชันปิด Modal
function closePostpone() {
    document.getElementById('postponeModal').style.display = 'none';
}

// ฟังก์ชันยืนยัน
function confirmPostpone() {
    const newDate = document.getElementById('newAppointmentDate').value;
    if (newDate) {
        alert("อารา อารา~ เลื่อนนัดเป็นวันที่ " + newDate + " เรียบร้อยแล้วจ้ะ!");
        closePostpone();
    } else {
        alert("กรุณาระบุวันนัดใหม่ก่อนนะจ๊ะเด็กน้อย!");
    }
}

// เปิด-ปิด Side Bar
const toggleBtn = document.getElementById('toggle-btn');
const sidebar = document.getElementById('sidebar');

if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
        sidebar.classList.toggle('collapsed');
        
        // เปลี่ยนไอคอนปุ่มเวลาเปิด-ปิดจ้ะ
        const icon = toggleBtn.querySelector('i');
        if (sidebar.classList.contains('collapsed')) {
            icon.classList.replace('fa-bars', 'fa-chevron-right');
        } else {
            icon.classList.replace('fa-chevron-right', 'fa-bars');
        }
    });
}