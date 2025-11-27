const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight - 60;

let drawing = false;
let brushColor = "#000000";
let brushSize = 5;
let isEraser = false;

// Tool selectors
document.getElementById("colorPicker").onchange = (e) => brushColor = e.target.value;
document.getElementById("brushSize").oninput = (e) => brushSize = e.target.value;

document.getElementById("penBtn").onclick = () => isEraser = false;
document.getElementById("eraserBtn").onclick = () => isEraser = true;

// Clear canvas
document.getElementById("clearBtn").onclick = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
};

// Save drawing
document.getElementById("saveBtn").onclick = () => {
    const link = document.createElement("a");
    link.download = "drawing.png";
    link.href = canvas.toDataURL();
    link.click();
};

// DRAWING LOGIC
canvas.addEventListener("mousedown", (e) => {
    drawing = true;


    ctx.beginPath();

    let x = e.clientX;
    let y = e.clientY - 60;

    ctx.moveTo(x, y);
});

canvas.addEventListener("mousemove", (e) => {
    if (!drawing) return;

    let x = e.clientX;
    let y = e.clientY - 60;

    ctx.lineWidth = brushSize;
    ctx.lineCap = "round";
    ctx.strokeStyle = isEraser ? "white" : brushColor;

    ctx.lineTo(x, y);
    ctx.stroke();
});

canvas.addEventListener("mouseup", () => {
    drawing = false;

    ctx.beginPath();
});


canvas.addEventListener("dblclick", (e) => {
    e.preventDefault();
});