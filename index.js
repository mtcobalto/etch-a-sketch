const container = document.getElementById("container");
const sizeButton = document.getElementById("grid-size");
const rainbowButton = document.getElementById("rainbow");
const singleColorButton= document.getElementById("single-color");
const progDarkButton = document.getElementById("prog-dark");
let currentlyDrawing = true;
let rainbowMode=false;
let initialOpacity = 0.1;
let coloringColor="black";


sizeButton.addEventListener("click",function(){
    let size = prompt("Elige el tamaño de 1 al 100",16);
    while (size>100||size<0){
        size = prompt("Estas loco men? Elige de nuevo, 1 al 100")
    }
    while (container.firstChild) {
        container.removeChild(container.firstChild);
    }
    createGrid(size);
    currentlyDrawing=true;
    container.click();
});

rainbowButton.addEventListener("click",function(){
    rainbowMode=true;
});

singleColorButton.addEventListener("click",function(){
    rainbowMode=false;
    coloringColor="black";
});

progDarkButton.addEventListener("click",function(){

});


function createGrid(size){
    for ( let i=0 ; i< size ; i++ ){
        let column = document.createElement("div");
        column.classList.add("column")
        for (let j=0 ; j<size ; j++){
            const row = document.createElement("div");
            row.classList.add("box")
            column.appendChild(row);
        }
        container.appendChild(column);
    }
}

container.addEventListener("click",function(){
    currentlyDrawing=!currentlyDrawing;
    const boxes = document.querySelectorAll(".box");
    boxes.forEach( element=>{
        const computedStyle = window.getComputedStyle(element);
        const backgroundColor = computedStyle.getPropertyValue('background-color');
       
        element.addEventListener("mouseenter",function (){
            if(rainbowMode){
                coloringColor=generateRandomColor();    
            }
            element.style.backgroundColor=coloringColor;
            element.style.opacity=initialOpacity;
            initialOpacity=+0.1;
        });

        if (currentlyDrawing){
            element.addEventListener("mouseleave",function(){
                element.style.backgroundColor=coloringColor;
                
            });
        }
        else{
            element.addEventListener("mouseleave",function(){
                element.style.backgroundColor=backgroundColor;
            });
        }
    });    
});

function generateRandomColor() {
  const randomColor = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
  return randomColor;
}



createGrid(16);
container.click();