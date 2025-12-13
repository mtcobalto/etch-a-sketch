const container = document.getElementById("container");
const sizeButton = document.getElementById("grid-size");
const rainbowButton = document.getElementById("rainbow");
const singleColorButton= document.getElementById("single-color");
const progDarkButton = document.getElementById("prog-dark");
const clearButton = document.getElementById("clear-btn");
const colorPicker=document.getElementById("colorPicker");
let currentlyDrawing = true;
let singleColor=true;
let rainbowMode=false;
let progressiveDarkening=false;
let coloringColor="black";


sizeButton.addEventListener("click",function(){
    let size = prompt("Elige el tamaño de 1 al 100",16);
    while (size>100||size<0){
        size = prompt("Estas loco men? Elige de nuevo, 1 al 100")
    }
    createGrid(size);
});

rainbowButton.addEventListener("click",function(){

    singleColorButton.classList.toggle('active');
    rainbowMode=!rainbowMode;
    this.classList.toggle('active');
});

singleColorButton.addEventListener("click",function(){
    if(rainbowMode){
        rainbowButton.classList.toggle('active');
        this.classList.toggle('active');
    }
    rainbowMode=false;

});

progDarkButton.addEventListener("click",function(){
    progressiveDarkening=!progressiveDarkening;
    this.classList.toggle('active');

});

clearButton.addEventListener("click",function(){
    createGrid(container.childElementCount);
});

colorPicker.addEventListener("input",function(){
    const selectedColor = this.value; 
    coloringColor=selectedColor;

})

function createGrid(size){
    while (container.firstChild) {
        container.removeChild(container.firstChild);
    }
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
    currentlyDrawing=true;
    container.click();
};



container.addEventListener("click",function(){
    currentlyDrawing=!currentlyDrawing;
    const boxes = document.querySelectorAll(".box");
    boxes.forEach( element=>{
        let initialOpacity=0.1;
        const computedStyle = window.getComputedStyle(element);
        const backgroundColor = computedStyle.getPropertyValue('background-color');
        element.addEventListener("mouseenter",function (){
            if(rainbowMode){
                coloringColor=generateRandomColor();    
            };
            if (progressiveDarkening){
                element.style.opacity=initialOpacity;
            }
            else{
                element.style.opacity=1;
            };

            element.style.backgroundColor=coloringColor;
        
        });

        const backOpacity = computedStyle.getPropertyValue("opacity");
        if (currentlyDrawing){
            element.addEventListener("mouseleave",function(){
                element.style.backgroundColor=coloringColor;
                if(progressiveDarkening){
                    element.style.opacity=initialOpacity;
                    initialOpacity+=0.1;
                }
                else{
                    element.style.opacity=1;
                };                
            });
        }
        else{
            element.addEventListener("mouseleave",function(){
                element.style.backgroundColor=backgroundColor;
                element.style.opacity=backOpacity;
            });
        }
    });    
});
  

function generateRandomColor() {
  const randomColor = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
  return randomColor;
}

createGrid(16);


