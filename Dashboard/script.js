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