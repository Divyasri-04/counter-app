let counterElement = document.getElementById("counterValue");
function onIncrement(){
   let previousValue = counterElement.textContent;
   let updatedCountervalue=parseInt(previousValue)+1;
   counterElement.textContent=updatedCountervalue; 
   if(updatedCountervalue>0){
        counterElement.style.color='green';
   } 
    else if(updatedCountervalue<0){
        counterElement.style.color='red';
    }
    else{
        counterElement.style.color='black';
    }
}
function onDecrement(){
   let previousValue = counterElement.textContent;
   let updatedCountervalue=parseInt(previousValue)-1;
   counterElement.textContent=updatedCountervalue;
   if(updatedCountervalue>0){
        counterElement.style.color='green';
   } 
    else if(updatedCountervalue<0){
        counterElement.style.color='red';
    }
    else{
        counterElement.style.color='black';
    }
   
}
function onReset(){
   counterElement.textContent=0;  
   counterElement.style.color='black';
}