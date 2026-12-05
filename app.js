const form = document.getElementById("entryForm");
const tableBody = document.getElementById("entryTableBody");
const filter = document.getElementById("statusFilter");

let entries = [];

/* ---------- QR SCANNER ---------- */

const startScan = document.getElementById("startScan");

startScan.addEventListener("click", () => {
  const qr = new Html5Qrcode("reader");

  qr.start(
    { facingMode: "environment" },
    { fps: 10, qrbox: 250 },
    text => {
      document.getElementById("studentId").value = text;
      qr.stop();
      document.getElementById("reader").innerHTML = "";
      alert("QR scanned successfully!");
    }
  );
});

/* ---------- FORM SUBMIT ---------- */

form.addEventListener("submit", e => {
  e.preventDefault();

  const entry = {
    id: document.getElementById("studentId").value,
    name: document.getElementById("studentName").value,
    reason: document.getElementById("reason").value,
    late: document.getElementById("lateMinutes").value,
    time: new Date().toLocaleTimeString(),
    status: "PENDING"
  };

  entries.push(entry);
  render();
  form.reset();
});

/* ---------- RENDER TABLE ---------- */

function render() {
  tableBody.innerHTML = "";

  const selected = filter.value;

  entries
    .filter(e => selected === "ALL" || e.status === selected)
    .forEach((e, i) => {
      const row = document.createElement("tr");

      row.innerHTML = `
        <td>${e.id}</td>
        <td>${e.name}</td>
        <td>${e.reason}</td>
        <td>${e.late} min</td>
        <td>${e.time}</td>
        <td>${e.status}</td>
        <td>
          <button onclick="updateStatus(${i}, 'APPROVED')">✔</button>
          <button onclick="updateStatus(${i}, 'REJECTED')">✖</button>
        </td>
      `;

      tableBody.appendChild(row);
    });
}

/* ---------- UPDATE STATUS ---------- */

function updateStatus(index, status) {
  entries[index].status = status;
  render();
}

filter.addEventListener("change", render);