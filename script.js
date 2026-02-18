let count = 0;
let i;
let forLoop = " ";
let forLoopCondition = "";

const arrayMulitples = [];

function tickUp(){
    count++;
    document.getElementById("counter").innerText = count;
}

function tickDown(){
    count--;
    document.getElementById("counter").innerText = count;
}


function runForLoop(){

    for(i=0; i <= count; i++){
        forLoop += i +" ";
    }
        document.getElementById("forLoopResult").innerText = forLoop;


}

function showOddNumbers(){
        for(i = 0; i <= count; i++){
            if(i %2 !==0){
                forLoopCondition += i + " ";
            }
        }

        document.getElementById("oddNumberResult").innerText = forLoopCondition;

}
 function addMultiplesToArray(){
    for(i = 0; i <=count ;i++){
        if(i%5 == 0 )
            arrayMulitples.push(i);
            
    } 

    const reverseArray = arrayMulitples.reverse();
    
    console.log(reverseArray);
 }

 function printCarObject(){
    let CarType = document.getElementById("carType").value;
    let CarMPG = document.getElementById("carMPG").value;
    let CarColor = document.getElementById("carColor").value;
    
    const car = {
        carType: CarType,
        carMPG: CarMPG,
        carColor: CarColor,
    }

    console.log(car);


 }

 function loadCar(car){
    if(car == 1)
        console.log(carObject1);

    if(car == 2)
        console.log(carObject2);
   
    if(car == 3)
        console.log(carObject3);
 }

 function changeColor(color){
    const desiredColor = document.getElementById("styleParagraph");

    if(color == 1)
        desiredColor.style.color = 'red';

    if(color == 2)
        desiredColor.style.color = 'green';
    
    if(color == 3)
        desiredColor.style.color = 'blue';

 }