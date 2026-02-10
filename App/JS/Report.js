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

document.querySelector(".save-btn").addEventListener("click", function() {
    const hnElement = document.querySelector(".patient-info strong");
    const hn = hnElement ? hnElement.nextSibling.textContent.trim() : "";
    
    const results = {};
    document.querySelectorAll(".result-input").forEach(input => {
        if (input.value !== "") {
            results[input.dataset.testid] = input.value;
        }
    });

    if (Object.keys(results).length === 0) {
        alert("กรุณากรอกข้อมูลก่อนบันทึก");
        return;
    }

    fetch('/save-lab', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ hn: hn, results: results })
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            alert("บันทึกเรียบร้อยแล้ว!");
            window.location.reload();
        }
    })
    .catch(err => console.error("Error:", err));
});