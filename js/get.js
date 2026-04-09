document.getElementById("membership-send-button").addEventListener("click", function() {
        var emailInput = document.getElementById("membership-email").value;
        
        // Regular expression to validate email format
        var emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        
        if (emailPattern.test(emailInput)) {
            var mailtoLink = "mailto:infinity@rjlpartner.com?subject=Inquiry&body=Hello, I would like to know more about your services.";
            window.location.href = mailtoLink;
        } else {
            alert("Please enter a valid email address.");
        }
    });