const startDate = document.getElementById("startDate");
const endDate = document.getElementById("endDate");
const button = document.querySelector(".btn");
const result = document.querySelector(".result");

button.addEventListener("click", function () {
    calculateAge();
});

function calculateAge() {
        
    if (startDate.value === "") {
        result.classList.add("result-error");
        result.innerHTML = "Please select start date";        
        return;
    }

    const start = new Date(startDate.value);
    result.classList.remove("result-error");
    result.innerText = "";
    let end;

    if (endDate.value === "") {
        end = new Date();        
    } else {
        end = new Date(endDate.value);        
    }

    if (start > end) {
        result.classList.add("result-error");
        result.innerHTML = "Start date cannot be greater than end date";
        return;
    } else {
    result.classList.remove("result-error");
    result.innerText = "";
}



    let years = end.getFullYear() - start.getFullYear();
    let months = end.getMonth() - start.getMonth();
    let days = end.getDate() - start.getDate();

    if (days < 0) {
        months--;
        const prevMonth = new Date(end.getFullYear(), end.getMonth(), 0);
        days += prevMonth.getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    result.innerHTML = `
        <strong>Your Age is:</strong><br>
        ${years} Years, ${months} Months, ${days} Days
    `;
}
