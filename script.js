savedColors = []
const inputEl = document.getElementById("input-el")
const savedBtn = document.getElementById("save-clr")
const divContainer = document.getElementById("div-container")
const deleteBtn = document.getElementById("delete-btn")
const leadsFromLocalStorage = JSON.parse(localStorage.getItem("savedColors"))

if(leadsFromLocalStorage) {
    savedColors = leadsFromLocalStorage
    render(savedColors)
}

savedBtn.addEventListener("click", function() {
    const color = inputEl.value.trim();
    if (!savedColors)                               // If no input return
        return;

    if (!isValidColor(inputEl.value)) {             // If not a valid color alert and return
        alert("Invalid Color")
        return;
    }

    if (savedColors.includes(color)) {              // If already have a copy return
        alert("Color already saved!");
        return;
    }

    savedColors.push(inputEl.value)
    inputEl.value = ""
    localStorage.setItem("savedColors", JSON.stringify(savedColors))

    render(savedColors);
})

deleteBtn.addEventListener("dblclick", function(){
    localStorage.clear()
    savedColors = []
    render(savedColors)
})

function render(colors) {                           
    divContainer.innerHTML = ""
    for (let i = 0; i < colors.length; i++) {
        const div = document.createElement("div")
        div.className = "color-box"
        div.style.background = `${colors[i]}`
        div.title = colors[i]

        const label = document.createElement("span")
        label.textContent = colors[i]
        div.appendChild(label)

        divContainer.appendChild(div)
    }
}


function isValidColor(color) {
    const style = document.createElement("div").style;           
    style.color = color;                        
    return style.color !== '';
}