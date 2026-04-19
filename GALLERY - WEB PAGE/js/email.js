(function () {
    emailjs.init("QdoU6nzBzFhzNoKID");
})();

document.addEventListener("DOMContentLoaded", function () {

    document.getElementById("contactForm").addEventListener("submit", function (event) {
        event.preventDefault();

        const status = document.getElementById("status");
        status.innerHTML = "Sending... ⏳";

        emailjs.send(
            "service_qco76ck",
            "template_6djw8cq",
            {
                name: document.getElementById("name").value,
                email: document.getElementById("email").value,
                subject: document.getElementById("subject").value,
                message: document.getElementById("message").value
            }
        ).then(function () {

            status.innerHTML = "✅ Message sent successfully!";
            document.getElementById("contactForm").reset();

            setTimeout(() => {
                status.innerHTML = "";
            }, 4000);

        }, function (error) {
            status.innerHTML = "❌ Failed to send message. Try again.";
            console.log(error);
        });

    });

});