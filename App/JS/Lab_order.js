document.addEventListener('DOMContentLoaded', () => {

  const selectAllBtn = document.getElementById('selectAll');
  const clearAllBtn  = document.getElementById('clearAll');

  // เลือก checkbox ทั้งหมดจาก name
  const checkboxes = document.querySelectorAll(
    'input[name="lab_test_ids[]"]'
  );

  if (selectAllBtn) {
    selectAllBtn.addEventListener('click', () => {
      checkboxes.forEach(cb => cb.checked = true);
    });
  }

  if (clearAllBtn) {
    clearAllBtn.addEventListener('click', () => {
      checkboxes.forEach(cb => cb.checked = false);
    });
  }

  // ---------- clock ----------
  function updateTime() {
      const now = new Date();

      const year = now.getFullYear();
      const month = String(now.getMonth() + 1).padStart(2, '0');
      const day = String(now.getDate()).padStart(2, '0');
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      const seconds = String(now.getSeconds()).padStart(2, '0');

      const formatted = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;

      const clockEl = document.getElementById("current-time");
      const hiddenInput = document.getElementById("order_datetime");

      if (clockEl) clockEl.textContent = formatted;
      if (hiddenInput) hiddenInput.value = formatted;
  }

  setInterval(updateTime, 1000);
  updateTime();

});
