let percentage = prompt("Enter your percentage...")

console.log(percentage)

// greater than 100 ============> invalid percentage
// less than 0 =================> invalid percentage
// greater than equals to 90 ===> A+
// greater than equals to 80 ===> A
// greater than equals to 70 ===> B
// greater than equals to 60 ===> C
// greater than equals to 50 ===> D
// greater than equals to 40 ===> E
// less than 40 ================> F

if (percentage > 100) {
    alert("Invalid Percentage")

} else if (percentage < 0) {
    alert("Invalid Percentage")

} else if (percentage >= 90) {
    alert("A+ Grade")

} else if (percentage >= 80) {
    alert("A Grade")

} else if (percentage >= 70) {
    alert("B Grade")

} else if (percentage >= 60) {
    alert("C Grade")

} else if (percentage >= 50) {
    alert("D Grade")

} else if (percentage >= 40) {
    alert("E Grade")

} else {
    alert("You are Failed")
    
}

