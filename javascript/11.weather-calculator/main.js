// >= 40 ===> Too heat outside
// <0    ===> Too cold
// >= 30 ===> Normal Temperature
// >= 20 ===> Good Temperature
// >= 10 ===> Cold Temperature

let temperature = prompt("Enter the temperature")
console.log(temperature)

if (temperature >= 40) {
    alert("Too heat outside")

} else if (temperature < 0) {
    alert("Too cold outside")

} else if (temperature >= 30) {
    alert("Normal Temperature")

} else if (temperature >= 20) {
    alert("Good Temperature")

} else {
    alert("Cold Temperature")

}
