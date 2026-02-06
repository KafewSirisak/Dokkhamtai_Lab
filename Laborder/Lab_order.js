document.addEventListener("DOMContentLoaded", () => {

  const btnSelectAll = document.getElementById("btnSelectAll");
  const btnClearAll = document.getElementById("btnClearAll");
  // const btnClearSelected = document.getElementById("btnClearSelected");

  btnSelectAll.addEventListener("click", selectAll);
  btnClearAll.addEventListener("click", clearAll);
  // btnClearSelected.addEventListener("click", clearSelected);

});

/* ===== เลือก checkbox ทั้งหมด ===== */
function selectAll() {
  const checkboxes = document.querySelectorAll(".checkbox-list input[type='checkbox']");
  checkboxes.forEach(cb => {
    cb.checked = true;
  });
}

/* ===== ยกเลิก checkbox ทั้งหมด ===== */
function clearAll() {
  const checkboxes = document.querySelectorAll(".checkbox-list input[type='checkbox']");
  checkboxes.forEach(cb => {
    cb.checked = false;
  });
}

/* ===== ยกเลิกเฉพาะที่ติ๊กอยู่ ===== */
// function clearSelected() {
//   const checkboxes = document.querySelectorAll(".checkbox-list input[type='checkbox']");
//   checkboxes.forEach(cb => {
//     if (cb.checked) cb.checked = false;
//   });
// }

/* ===== ปุ่มปิด Modal ===== */
function closeLabModal() {
  document.getElementById("labModal").style.display = "none";
}

// date
document.addEventListener("DOMContentLoaded", () => {
    const date = document.getElementById("date");
    if (date) {
        const today = new Date();
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        dateElement.innerText = "วันที่: " + today.toLocaleDateString('th-TH', options);
    }
});