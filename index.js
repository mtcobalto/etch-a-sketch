const container = document.getElementById("container");
const sizeButton = document.getElementById("grid-size")
let initialOpacity = 0.1;
let currentlyDrawing = false;
let coloringColor="black";


createGrid(16);
sizeButton.addEventListener("click",function(){
    let size = prompt("Elige el tamaño de 1 al 100",16);
    while (size>100||size<0){
        size = prompt("Estas loco men? Elige de nuevo, 1 al 100")
    }
    while (container.firstChild) {
        container.removeChild(container.firstChild);
    }
    createGrid(size);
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
    const boxes = document.querySelectorAll(".box");
    boxes.forEach( element=>{
    element.addEventListener("mouseenter",function(){
        element.style.backgroundColor=coloringColor;
    });
    element.addEventListener("mouseleave",function(){
        element.style.backgroundColor="white";
    });
    });
}





container.addEventListener("click",function(){
    currentlyDrawing=!currentlyDrawing;
    const boxes = document.querySelectorAll(".box");
    boxes.forEach( element=>{
        const computedStyle = window.getComputedStyle(element);
        const backgroundColor = computedStyle.getPropertyValue('background-color');

        element.addEventListener("mouseenter",function (){ 
            element.style.backgroundColor=coloringColor;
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




