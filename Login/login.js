const loginForm = document.getElementById('login-form');
const loginBox = document.querySelector('.login-box');

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // เพิ่มอนิเมชั่นตอนกด Submit จ้ะ
    loginBox.style.transform = "scale(0.95)";
    
    setTimeout(() => {
        alert("อารา อารา~ ยินดีต้อนรับบุคลากรโรงพยาบาลดอกคำใต้นะจ๊ะ!");
        window.location.href = "../Dashboard/main.html"; // ลิงก์ไปหน้า Dashboard
    }, 300);
});

// ลูกเล่นเล็กๆ: เมื่อขยับเมาส์ไปมาในหน้าจอ กล่อง Login จะเอียงตามนิดๆ
document.addEventListener('mousemove', (e) => {
    let xAxis = (window.innerWidth / 2 - e.pageX) / 25;
    let yAxis = (window.innerHeight / 2 - e.pageY) / 25;
    loginBox.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
});