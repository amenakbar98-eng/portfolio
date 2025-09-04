function sendMail() {
    let parms = {
        from_name: document.getElementById("Name").value,
        reply_to: document.getElementById("Email").value,
        message: document.getElementById("Message").value,
    };

    emailjs.send("service_1n2j09h", "template_p0yg4n4", parms)
    .then(function(response) {
        alert("✅ Email Sent!");
        document.getElementById("contactForm").reset(); 
    })
    .catch(function(error) {
        alert("❌ Failed to send email: " + JSON.stringify(error));
        console.error("EmailJS error:", error);
    });
}
