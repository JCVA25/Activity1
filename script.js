document.getElementById("submitBtn").addEventListener("click", function () {
    let studentId = document.getElementById("studentId").value;
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let errorMsg = document.getElementById("errorMsg");

    if (studentId === "" || username === "" || password === "") {
        errorMsg.textContent = "Please fill out all fields.";
        return;
    }

    errorMsg.textContent = "";

    alert("Signup successful!\nStudent ID: " + studentId + "\nUsername: " + username);
});
