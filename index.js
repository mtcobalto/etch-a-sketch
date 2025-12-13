const container = document.getElementById("container");
const sizeButton = document.getElementById("grid-size");
const rainbowButton = document.getElementById("rainbow");
const singleColorButton= document.getElementById("single-color");
const progDarkButton = document.getElementById("prog-dark");
const clearButton = document.getElementById("clear-btn");
let currentlyDrawing = true;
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
    rainbowMode=true;

});

singleColorButton.addEventListener("click",function(){
    rainbowMode=false;
    coloringColor="black";

});

progDarkButton.addEventListener("click",function(){
    progressiveDarkening=!progressiveDarkening;
});

clearButton.addEventListener("click",function(){
    createGrid(container.childElementCount);
});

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

        if (currentlyDrawing){
            element.addEventListener("mouseleave",function(){
                element.style.backgroundColor=coloringColor;
                if(progressiveDarkening){
                    element.style.opacity=initialOpacity;
                    initialOpacity+=0.1;
                };                
            });
        }
        else{
            element.addEventListener("mouseleave",function(){
                element.style.backgroundColor=backgroundColor;
                const backOpacity = computedStyle.getPropertyValue("opacity");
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


/*ontainer.addEventListener("click",function(){
    currentlyDrawing=!currentlyDrawing;
    const boxes = document.querySelectorAll(".box");
    boxes.forEach( element=>{
        let initialOpacity=0.1;
        const computedStyle = window.getComputedStyle(element);
        const backgroundColor = computedStyle.getPropertyValue('background-color');
        const backOpacity = computedStyle.getPropertyPriority("opacity");
        element.addEventListener("mouseenter",function (){
            if(rainbowMode){
                coloringColor=generateRandomColor();    
            };
            if (progressiveDarkening){
                element.style.opacity=initialOpacity;
                initialOpacity+=0.1;
            };
            element.style.backgroundColor=coloringColor;
        
        });

        if (currentlyDrawing){
            element.addEventListener("mouseleave",function(){
                element.style.backgroundColor=coloringColor;
                element.style.opacity=initialOpacity;   
            });
        }
        else{
            element.addEventListener("mouseleave",function(){
                element.style.backgroundColor=backgroundColor;
                element.style.opacity=1;
            });
        }
    });    
});


                const backOpacity = computedStyle.getPropertyPriority("opacity");

  */