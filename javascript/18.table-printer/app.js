function printTable() {
    let tableNum = document.getElementById("tableNum").value
    document.getElementById("result").innerHTML = ""

    for (let num = 1; num <= 10; num++) {
        let tableLine = `${tableNum} X ${num} = ${tableNum * num}`
        document.getElementById("result").innerHTML += tableLine + "<br/>"
    }

}