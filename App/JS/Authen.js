const accessModal = document.getElementById("accessModal");
const closeBtn = document.querySelector(".access-close");
const closeAccessBtn = document.getElementById("closeAccessBtn");

function showAccessDenied() {
  accessModal.style.display = "flex";
}

function hideAccessDenied() {
  accessModal.style.display = "none";
}

closeBtn.addEventListener("click", hideAccessDenied);
closeAccessBtn.addEventListener("click", hideAccessDenied);

// ปิดเมื่อคลิกพื้นที่มืดด้านนอก
window.addEventListener("click", (e) => {
  if (e.target === accessModal) {
    hideAccessDenied();
  }
});
