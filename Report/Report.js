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

// Unlock buttons
document.querySelectorAll(".unlock-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const row = btn.closest("tr");
    const input = row.querySelector(".result-input");
    input.disabled = !input.disabled;
    btn.textContent = input.disabled ? "Unlock" : "Lock";
  });
});

document.querySelectorAll("input[name='labAction1'], input[name='labAction2']")
  .forEach(radio => {
    radio.addEventListener("change", () => {
      console.log("เลือก action:", radio.value);
    });
  });

