let horas = document.getElementById("horas")
let min = document.getElementById("min")
let seg = document.getElementById("seg")
let atu = document.getElementById("atu")

setInterval(function () {
 


const hr = new Date().getHours().toString().padStart(2, "0")
horas.innerHTML = `${hr}`

const mn = new Date().getMinutes().toString().padStart(2, "0")
min.innerHTML = `${mn}`
 
const sg = new Date().getSeconds().toString().padStart(2, "0")
seg.innerHTML =`${sg}`

    //atu.innerHTML = "Atualizando";
}, 1000);
