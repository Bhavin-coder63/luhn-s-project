function checkCard() {
    let num = document.getElementById("cardNumber").value.replace(/\s+/g, '');
    if (!num) {
        document.getElementById("result").innerText = "Please enter a number";
        return;
    }
    
    let sum = 0;
    let shouldDouble = false;

    for (let i = num.length - 1; i >= 0; i--) {
        let digit = parseInt(num[i]);

        if (shouldDouble) {
            digit *= 2;
            if (digit > 9) digit -= 9;
        }

        sum += digit;
        shouldDouble = !shouldDouble;
    }

    if (sum % 10 === 0) {
        document.getElementById("result").innerText = "Valid Number ✅";
    } else {
        document.getElementById("result").innerText = "Invalid Number ❌";
    }
}
