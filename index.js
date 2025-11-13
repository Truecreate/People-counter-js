// document.getElementById("count-el").innerText = 5;
let saveEl = document.getElementById("save-el")
let countEl = document.getElementById("count-el")
let count = 0;
function incremment() {
    count += 1;
    countEl.innerText = count;
}

function save() {
    let data1 = `${count} - `
    let data2 = saveEl.textContent += data1;
    count = 0;
    countEl.innerText = count
}

