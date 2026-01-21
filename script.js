// ฟังก์ชันแสดง Alert ง่ายๆ
function showAlert() {
    alert("สวัสดีครับ! ไฟล์ JavaScript ของคุณทำงานแล้ว");
}

// ระบบเปลี่ยน Dark Mode
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    
    // เปลี่ยนข้อความบนปุ่ม
    if (body.classList.contains('dark-mode')) {
        themeToggle.textContent = 'โหมดปกติ';
    } else {
        themeToggle.textContent = 'เปลี่ยนโหมด';
    }
});

console.log("Website Loaded Successfully!");