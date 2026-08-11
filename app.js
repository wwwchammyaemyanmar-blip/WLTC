let students = JSON.parse(localStorage.getItem("WLTC_students")) || [];

function saveStudent() {

    const student = {
        studentNo: document.getElementById("studentNo").value,
        studentName: document.getElementById("studentName").value,
        className: document.getElementById("className").value,
        parentName: document.getElementById("parentName").value,
        birthDate: document.getElementById("birthDate").value,
        gender: document.getElementById("gender").value,
        phone: document.getElementById("phone").value,
        address: document.getElementById("address").value,
        subject: document.getElementById("subject").value,
        startDate: document.getElementById("startDate").value,
        endDate: document.getElementById("endDate").value,
        fee: document.getElementById("fee").value,
        note: document.getElementById("note").value
    };

    if (!student.studentName.trim()) {
        alert("သင်တန်းသားအမည် ထည့်ပေးပါ။");
        return;
    }

    const editIndex = document.getElementById("editIndex").value;

    if (editIndex === "") {
        students.push(student);
        alert("ကျောင်းသားအချက်အလက် သိမ်းပြီးပါပြီ။");
    } else {
        students[editIndex] = student;
        alert("အချက်အလက် ပြင်ဆင်ပြီးပါပြီ။");
    }

    localStorage.setItem(
        "WLTC_students",
        JSON.stringify(students)
    );

    clearForm();
    displayStudents();
}


function displayStudents() {

    const list = document.getElementById("studentList");
    const search = document
        .getElementById("search")
        .value
        .toLowerCase()
        .trim();

    list.innerHTML = "";

    const filtered = students.filter(student => {

        return (
            student.studentName.toLowerCase().includes(search) ||
            student.className.toLowerCase().includes(search) ||
            student.phone.toLowerCase().includes(search)
        );

    });

    if (filtered.length === 0) {
        list.innerHTML =
            '<div class="empty">ကျောင်းသားစာရင်း မရှိသေးပါ။</div>';
        return;
    }

    filtered.forEach((student) => {

        const originalIndex = students.indexOf(student);

        const card = document.createElement("div");

        card.className = "student-card";

        card.innerHTML = `
            <h3>
                ${escapeHTML(student.studentNo)}.
                ${escapeHTML(student.studentName)}
            </h3>

            <p><b>အတန်း:</b> ${escapeHTML(student.className)}</p>
            <p><b>မိဘအမည်:</b> ${escapeHTML(student.parentName)}</p>
            <p><b>မွေးသက္ကရာဇ်:</b> ${escapeHTML(student.birthDate)}</p>
            <p><b>ကျား/မ:</b> ${escapeHTML(student.gender)}</p>
            <p><b>ဖုန်းနံပါတ်:</b> ${escapeHTML(student.phone)}</p>
            <p><b>နေရပ်လိပ်စာ:</b> ${escapeHTML(student.address)}</p>
            <p><b>ဘာသာရပ်:</b> ${escapeHTML(student.subject)}</p>
            <p><b>သင်တန်းစတင်ရက်:</b> ${escapeHTML(student.startDate)}</p>
            <p><b>သင်တန်းပြီးဆုံးရက်:</b> ${escapeHTML(student.endDate)}</p>
            <p><b>သင်တန်းကြေး:</b> ${escapeHTML(student.fee)}</p>
            <p><b>မှတ်ချက်:</b> ${escapeHTML(student.note)}</p>

            <button class="edit-btn"
                onclick="editStudent(${originalIndex})">
                ပြင်မည်
            </button>

            <button class="delete-btn"
                onclick="deleteStudent(${originalIndex})">
                ဖျက်မည်
            </button>
        `;

        list.appendChild(card);
    });
}


function editStudent(index) {

    const student = students[index];

    document.getElementById("editIndex").value = index;

    document.getElementById("studentNo").value = student.studentNo;
    document.getElementById("studentName").value = student.studentName;
    document.getElementById("className").value = student.className;
    document.getElementById("parentName").value = student.parentName;
    document.getElementById("birthDate").value = student.birthDate;
    document.getElementById("gender").value = student.gender;
    document.getElementById("phone").value = student.phone;
    document.getElementById("address").value = student.address;
    document.getElementById("subject").value = student.subject;
    document.getElementById("startDate").value = student.startDate;
    document.getElementById("endDate").value = student.endDate;
    document.getElementById("fee").value = student.fee;
    document.getElementById("note").value = student.note;

    document.getElementById("formTitle").innerText =
        "ကျောင်းသားအချက်အလက် ပြင်ရန်";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


function deleteStudent(index) {

    if (!confirm("ဒီကျောင်းသားကို ဖျက်မှာ သေချာပါသလား?")) {
        return;
    }

    students.splice(index, 1);

    localStorage.setItem(
        "WLTC_students",
        JSON.stringify(students)
    );

    displayStudents();
}


function clearForm() {

    document.getElementById("editIndex").value = "";

    document.getElementById("studentNo").value = "";
    document.getElementById("studentName").value = "";
    document.getElementById("className").value = "";
    document.getElementById("parentName").value = "";
    document.getElementById("birthDate").value = "";
    document.getElementById("gender").value = "";
    document.getElementById("phone").value = "";
    document.getElementById("address").value = "";
    document.getElementById("subject").value = "";
    document.getElementById("startDate").value = "";
    document.getElementById("endDate").value = "";
    document.getElementById("fee").value = "";
    document.getElementById("note").value = "";

    document.getElementById("formTitle").innerText =
        "ကျောင်းသားအသစ်ထည့်ရန်";
}


function escapeHTML(value) {

    return String(value || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}


displayStudents();
