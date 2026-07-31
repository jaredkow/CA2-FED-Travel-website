const form = document.getElementById("contactUs")

form.addEventListener("submit", function(event){

    event.preventDefault();

    const name = document.getElementById("name").value;
    const phoneNumber = document.getElementById("phoneNumber").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;
    

    const payment = document.querySelector(
        'input[name="payment"]:checked'
    );

    if(name === ""){
        alert("Please enter your name.");
        return;
    }

    if(phoneNumber === ""){
        alert("Please enter your phone number.");
        return;
    }
    
    if(email === ""){
        alert("Please enter your email.");
        return;
    }
    

    alert(
        "Details successfully entered\n\n" +
        "Name: " + name +
        "\nPhone Number: " + phoneNumber +
        "\nEmail: " + email +
        "\nMessage: " + message 
    );

});