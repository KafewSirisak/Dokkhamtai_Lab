// ฟังก์ชันการนัดหมาย
function showAlert() {
    alert("ระบบกำลังนำคุณไปยังหน้าจองคิวนัดหมายแพทย์ออนไลน์...");
}

// ระบบเปลี่ยน Dark Mode (โหมดถนอมสายตา)
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    
    if (body.classList.contains('dark-mode')) {
        themeToggle.textContent = 'โหมดปกติ';
        themeToggle.style.backgroundColor = '#334155';
        themeToggle.style.color = '#fff';
    } else {
        themeToggle.textContent = 'โหมดถนอมสายตา';
        themeToggle.style.backgroundColor = '#f1f5f9';
        themeToggle.style.color = '#000';
    }
});

console.log("Hospital Management System - Ready");