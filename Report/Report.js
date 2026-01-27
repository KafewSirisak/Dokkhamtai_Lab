// Select / Unselect All
const selectAllBtn = document.getElementById("selectAllBtn");
const unselectAllBtn = document.getElementById("unselectAllBtn");
const confirmAllBtn = document.getElementById("confirmAllBtn");

const confirmCheckboxes = document.querySelectorAll(".confirm-checkbox");

selectAllBtn.addEventListener("click", () => {
  confirmCheckboxes.forEach(cb => cb.checked = true);
});

unselectAllBtn.addEventListener("click", () => {
  confirmCheckboxes.forEach(cb => cb.checked = false);
});

confirmAllBtn.addEventListener("click", () => {
  confirmCheckboxes.forEach(cb => cb.checked = true);
  alert("ยืนยันผลทั้งหมดเรียบร้อยแล้ว");
});


document.querySelectorAll("input[name='labAction1'], input[name='labAction2']")
  .forEach(radio => {
    radio.addEventListener("change", () => {
      console.log("เลือก action:", radio.value);
    });
  });

