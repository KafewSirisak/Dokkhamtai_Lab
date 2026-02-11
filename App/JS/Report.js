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

function getFlag(testId, val) {
  val = parseFloat(val);
  if (isNaN(val)) return 'N';

  if (testId == 1) { // WBC
    if (val < 5000) return 'L';
    if (val > 10000) return 'H';
  }
  if (testId == 2) { // Hb
    if (val < 11) return 'L';
    if (val > 16) return 'H';
  }
  if (testId == 3 || testId == 4) { // Hct
    if (val < 40) return 'L';
    if (val > 54) return 'H';
  }
  if (testId == 5) { // Neutrophil
    if (val < 40) return 'L';
    if (val > 70) return 'H';
  }
  if (testId == 6) { // Lymphocyte
    if (val < 20) return 'L';
    if (val > 45) return 'H';
  }

  return 'N';
}

document.querySelectorAll("input[name='labAction1'], input[name='labAction2']")
  .forEach(radio => {
    radio.addEventListener("change", () => {
      console.log("เลือก action:", radio.value);
    });
  });

document.querySelector(".save-btn").addEventListener("click", function() {

    const hn = document.getElementById("patient-hn").textContent.trim();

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
        }
    })
    .catch(err => console.error("Error:", err));
});

document.querySelectorAll(".result-input").forEach(input => {
  input.addEventListener("input", () => {
    const testId = input.dataset.testid;
    const flag = getFlag(testId, input.value);

    const row = input.closest("tr");
    const statusCell = row.children[5]; // column status

    input.classList.remove("border-danger");
    statusCell.innerHTML = "Normal";

    if (flag === "H") {
      input.classList.add("border-danger");
      statusCell.innerHTML = "<span class='text-danger'>High</span>";
    }

    if (flag === "L") {
      input.classList.add("border-danger");
      statusCell.innerHTML = "<span class='text-primary'>Low</span>";
    }
  });
});
