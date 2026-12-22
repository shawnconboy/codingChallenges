 // variables
let billAmount = 0
let tipRate = 0
let tipTotal = 0
let total = 0
let tipResult = ""
let totalResult = ""
const calculateButton = document.getElementById("calculateButton")

// on click of calculate tip button, take the bill amount, tip rate, and
// calculate totals. show the user the results.

calculateButton.addEventListener("click", () => {

    // log that the button has been clicked type shit.
    console.log("button clicked")

    // get the value from the input fields
    billAmount = document.getElementById("billAmount").value
    tipRate = document.getElementById("tipRate").value

    // log the values for clairty
    console.log(billAmount)
    console.log(tipRate)

    // calculate tip value
    tipTotal = billAmount * (tipRate / 100)

    // calculate total value
    total = parseFloat(billAmount) + parseFloat(tipTotal)

    // print tip total to user
    document.getElementById("tipResult").textContent = tipTotal.toFixed(2)

    // print bill total to user
    document.getElementById("totalResult").textContent = total.toFixed(2)

})


