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

// HN กรอกได้ 9 ตัว
const hnInput = document.getElementById('hn-input');

if (hnInput) {
    hnInput.addEventListener('input', function(e) {
        // กรองเอาเฉพาะตัวเลขเท่านั้น ถ้ามีตัวอักษรอื่นโผล่มาจะถูกลบทิ้งทันทีจ้ะ
        this.value = this.value.replace(/[^0-9]/g, '');
        
        // ตรวจสอบเผื่อกรณีการก๊อปปี้มาวางไม่ให้เกิน 9 หลักจ้ะ
        if (this.value.length > 9) {
            this.value = this.value.slice(0, 9);
        }
    });
}

// ใบสั่ง Lab
function openLabOrderModal() {
    document.getElementById('labOrderModal').style.display = 'flex';
}

function closeLabOrderModal() {
    document.getElementById('labOrderModal').style.display = 'none';
}

// แถม: ปิด Modal เมื่อคลิกพื้นที่ข้างนอกจ้ะ
window.onclick = function(event) {
    const labModal = document.getElementById('labOrderModal');
    const postponeModal = document.getElementById('postponeModal');
    if (event.target == labModal) {
        closeLabOrderModal();
    }
    if (event.target == postponeModal) {
        closePostpone();
    }
}

// Folder Tab
function switchTab(element, mode, color) {
    // 1. เปลี่ยนสถานะปุ่ม Tab
    document.querySelectorAll('.tab-item').forEach(tab => {
        tab.classList.remove('active');
        tab.style.backgroundColor = ""; // รีเซ็ตสีพื้นหลัง Tab อื่น
    });
    element.classList.add('active');

    // 2. เปลี่ยนสีหัวตารางตามโหมด
    const tableHead = document.querySelectorAll('#table-head th');
    tableHead.forEach(th => {
        th.style.backgroundColor = color;
    });

    // 3. แจ้งเตือนจำลองการโหลดข้อมูล (ในอนาคตเอาไปดึง API ได้จ้ะ)
    console.log("เปลี่ยนโหมดข้อมูลเป็น: " + mode);
}

// ฟังก์ชันสำหรับเปิด-ปิด Modal รายงาน Lab
function openReportModal() {
    document.getElementById('reportModal').style.display = 'flex';
}

function closeReportModal() {
    document.getElementById('reportModal').style.display = 'none';
}

// ปรับปรุงฟังก์ชันปิด Modal เมื่อคลิกข้างนอกให้รองรับหน้าต่างใหม่ด้วยจ้ะ
window.onclick = function(event) {
    const labModal = document.getElementById('labOrderModal');
    const postponeModal = document.getElementById('postponeModal');
    const reportModal = document.getElementById('reportModal');
    
    if (event.target == labModal) closeLabOrderModal();
    if (event.target == postponeModal) closePostpone();
    if (event.target == reportModal) closeReportModal();
}