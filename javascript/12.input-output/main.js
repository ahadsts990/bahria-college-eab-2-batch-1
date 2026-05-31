function calculateGrade() {
    let percentage = document.getElementById("percentage-input").value

    if (percentage > 100) {
        document.getElementById("result").innerText = "Invalid Percentage"

    } else if (percentage < 0) {
        document.getElementById("result").innerText = "Invalid Percentage"

    } else if (percentage >= 90) {
        document.getElementById("result").innerText = "A+ Grade"

    } else if (percentage >= 80) {
        document.getElementById("result").innerText = "A Grade"

    } else if (percentage >= 70) {
        document.getElementById("result").innerText = "B Grade"

    } else if (percentage >= 60) {
        document.getElementById("result").innerText = "C Grade"

    } else if (percentage >= 50) {
        document.getElementById("result").innerText = "D Grade"

    } else if (percentage >= 40) {
        document.getElementById("result").innerText = "E Grade"

    } else {
        document.getElementById("result").innerText = "Failed"

    }

}
