const kmInput = document.getElementById("kmInput");
const convertBtn = document.getElementById("convertBtn");
const clearBtn = document.getElementById("clearBtn");
const result = document.getElementById("result");
const error = document.getElementById("error");

convertBtn.addEventListener("click", function () {
    const km = parseFloat(kmInput.value);

    result.textContent = "";
    error.textContent = "";

    if (isNaN(km) || km < 0) {
        error.textContent = "Please enter a valid positive number.";
        return;
    }

    const miles = km * 0.621371;
    result.textContent = `${km} km = ${miles.toFixed(2)} miles`;
});

clearBtn.addEventListener("click", function () {
    kmInput.value = "";
    result.textContent = "";
    error.textContent = "";
});
