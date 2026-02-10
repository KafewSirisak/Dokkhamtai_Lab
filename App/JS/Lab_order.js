document.addEventListener('DOMContentLoaded', () => {

  const selectAllBtn = document.getElementById('selectAll');
  const clearAllBtn  = document.getElementById('clearAll');
  const checkboxes  = document.querySelectorAll('.lab-checkbox');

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

});