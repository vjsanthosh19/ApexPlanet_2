const doctorType = document.getElementById("doctorType");
const doctorName = document.getElementById("doctorName");
const dateInput = document.getElementById("date");
const form = document.getElementById("appointmentForm");
const result = document.getElementById("result");

// Disable past dates
let today = new Date().toISOString().split("T")[0];
dateInput.setAttribute("min", today);

// Dynamic doctor selection
doctorType.addEventListener("change", function () {
    doctorName.innerHTML = "<option value=''>Select Doctor</option>";

    if (this.value === "General") {
        doctorName.innerHTML += "<option>Dr. Rahul</option>";
        doctorName.innerHTML += "<option>Dr. Priya</option>";
    }
    else if (this.value === "Dentist") {
        doctorName.innerHTML += "<option>Dr. Meena</option>";
        doctorName.innerHTML += "<option>Dr. Arjun</option>";
    }
    else if (this.value === "Cardiologist") {
        doctorName.innerHTML += "<option>Dr. Sharma</option>";
        doctorName.innerHTML += "<option>Dr. Kiran</option>";
    }
});

// Form Validation
form.addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name");
    let age = document.getElementById("age");
    let phone = document.getElementById("phone");
    let time = document.getElementById("time");

    let valid = true;

    // Remove previous errors
    document.querySelectorAll("input, select").forEach(el => el.classList.remove("error"));

    if (name.value.trim() === "") {
        name.classList.add("error");
        valid = false;
    }

    if (age.value < 1 || age.value > 100) {
        age.classList.add("error");
        valid = false;
    }

    if (!/^\d{10}$/.test(phone.value)) {
        phone.classList.add("error");
        valid = false;
    }

    if (!doctorType.value || !doctorName.value || !dateInput.value || !time.value) {
        alert("Please fill all fields.");
        valid = false;
    }

    if (!valid) return;

    // Generate Appointment ID
    let appointmentID = "APT" + Math.floor(Math.random() * 10000);

    result.innerHTML = `
        <div class="success">
            <strong>Appointment Confirmed!</strong><br>
            Appointment ID: ${appointmentID}<br>
            Doctor: ${doctorName.value}<br>
            Date: ${dateInput.value}<br>
            Time: ${time.value}
        </div>
    `;

    form.reset();
});