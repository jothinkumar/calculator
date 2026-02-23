function calculate() {
    const form=document.getElementById("form")
    const amnt=parseFloat(form.elements.amnt.value)
    const tip=parseInt(form.elements.tipp.value)
    const tot=((amnt*(100+tip))/100).toFixed(2)
    document.getElementById("ans").innerText="Pay "+tot+" rupees"
}