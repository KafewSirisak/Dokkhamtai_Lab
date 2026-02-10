// ==========================================
// 🏥 ส่วนของระบบหลัก (น้องกาฟิว)
// ==========================================

// เปิด-ปิด Side Bar
const toggleBtn = document.getElementById('toggle-btn');
const sidebar = document.getElementById('sidebar');

if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
        sidebar.classList.toggle('collapsed');
        const icon = toggleBtn.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-chevron-right');
    });
}

// ควบคุมการกรอก HN ให้เป็นตัวเลข 9 หลัก
const hnInput = document.getElementById('hn-input');
if (hnInput) {
    hnInput.addEventListener('input', function() {
        this.value = this.value.replace(/[^0-9]/g, '').slice(0, 9);
    });
}

// ระบบ Modal เลื่อนนัด
function showPostponeModal(name) {
    document.getElementById('patientNameDisplay').value = name;
    document.getElementById('postponeModal').style.display = 'flex';
}

function closePostpone() {
    document.getElementById('postponeModal').style.display = 'none';
}

function confirmPostpone() {
    const newDate = document.getElementById('newAppointmentDate').value;
    if (newDate) {
        alert("เลื่อนนัดเรียบร้อย");
        closePostpone();
    } else {
        alert("กรุณาระบุวันนัด");
    }
}

// ระบบ Folder Tab เปลี่ยนสีหัวตาราง
function switchTab(element, mode, color) {
    document.querySelectorAll('.tab-item').forEach(tab => {
        tab.classList.remove('active');
        tab.style.backgroundColor = "";
    });
    element.classList.add('active');
    document.querySelectorAll('#table-head th').forEach(th => th.style.backgroundColor = color);
    console.log("เปลี่ยนโหมดเป็น: " + mode);
}

// ==========================================
// 🔐 ส่วนของระบบ Authen (เชื่อมกับของเพื่อน)
// ==========================================

// ฟังก์ชันแสดง/ซ่อน แจ้งเตือนสิทธิ
function showAccessDenied() {
    document.getElementById("accessModal").style.display = "flex";
}

function hideAccessDenied() {
    document.getElementById("accessModal").style.display = "none";
}

// ฟังก์ชันเปิดใบสั่ง Lab แบบเช็กสิทธิ
function openLabOrderModal() {
    const isAuthorized = true; // กำหนดสิทธิ
    if (isAuthorized) {
        document.getElementById('labOrderModal').style.display = 'flex';
    } else {
        showAccessDenied(); // เรียกใช้ระบบเตือนของเพื่อนจ้ะ
    }
}

// ฟังก์ชันสำหรับเปิด-ปิด Modal รายงาน Lab
function openReportModal() {
    document.getElementById('reportModal').style.display = 'flex';
}

function closeReportModal() {
    document.getElementById('reportModal').style.display = 'none';
}

function closeLabOrderModal() {
    document.getElementById('labOrderModal').style.display = 'none';
}

// รวมเหตุการณ์คลิกปิดและปิดเมื่อคลิกข้างนอก
window.onclick = function(event) {
    const modals = {
        'labOrderModal': closeLabOrderModal,
        'postponeModal': closePostpone,
        'reportModal': closeReportModal,
        'accessModal': hideAccessDenied
    };
    
    for (let id in modals) {
        if (event.target == document.getElementById(id)) {
            modals[id]();
        }
    }
}

// ผูก Event ให้ปุ่มปิดของเพื่อนเมื่อโหลดหน้าเสร็จ
document.addEventListener("DOMContentLoaded", () => {
    const closeAccessBtn = document.getElementById("closeAccessBtn");
    const accessCloseX = document.querySelector(".access-close");
    
    if (closeAccessBtn) closeAccessBtn.addEventListener("click", hideAccessDenied);
    if (accessCloseX) accessCloseX.addEventListener("click", hideAccessDenied);
});

function updateClock() {
    const now = new Date();
    
    // ตั้งค่าการแสดงผลแบบไทย (วันที่ เดือน ปี เวลา)
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric', 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit' 
    };
    
    const formatter = new Intl.DateTimeFormat('th-TH', options);
    document.getElementById('current-time').innerText = formatter.format(now);
}

// สั่งให้ฟังก์ชันทำงานทุกๆ 1 วินาที (1000 มิลลิวินาที)
setInterval(updateClock, 1000);

// เรียกใช้ครั้งแรกทันทีที่โหลดหน้าจอ
updateClock();

// แก้ไขฟังก์ชันเดิมให้รับค่า hn จ้ะ
function openReportModal(hn) {
    const reportIframe = document.getElementById('toReport');
    if (reportIframe && hn) {
        // เปลี่ยน src ของ iframe ให้ไปที่ route ใหม่ที่เราสร้างไว้จ้ะ
        reportIframe.src = `/report/${hn}`;
    }
    document.getElementById('reportModal').style.display = 'flex';
}