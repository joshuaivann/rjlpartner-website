function sendMessage() {
        var firstName = document.getElementById("firstName").value;
        var lastName = document.getElementById("lastName").value;
        var email = document.getElementById("email").value;
        var phone = document.getElementById("phone").value;
        var message = document.getElementById("message").value;

        // Email validation using regex
        var emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

        // Phone number validation to start with '08'
        var phonePattern = /^08[0-9]{8,}$/;

        // Validate email and phone number
        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        if (!phonePattern.test(phone)) {
            alert("Please enter a valid phone number that starts with 08.");
            return;
        }

        // Format message for WhatsApp
        var whatsappMessage = "*Contact Form Submission:*\n\n" +
                              "*First Name:* " + firstName + "\n" +
                              (lastName !== "" ? "*Last Name:* " + lastName + "\n" : "") +
                              "*Email:* " + email + "\n" +
                              "*Phone Number:* " + phone + "\n" +
                              "*Message:* " + message;

        // Encode message for URL
        var encodedMessage = encodeURIComponent(whatsappMessage);

        // Open WhatsApp with pre-filled message to the specified number
        var whatsappUrl = "https://wa.me/6281292898871111?text=" + encodedMessage;
        window.open(whatsappUrl, "_blank");
    }