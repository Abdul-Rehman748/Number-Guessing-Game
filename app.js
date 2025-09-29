console.log("JS Connected");

// Number Guessing  Game

document.write("<h2>Welcome to number guessing game</h2>");
var myNum = Math.floor(Math.random()*100) +1; 
var userNum =+prompt("Enter a number 1 t0 100");
if(userNum===myNum){
    document.write("<h3>Wow your guessed num is correct</h3>");
}else if(userNum > myNum){
        document.write("<h3>" + "Your guessed num is too high. The correct num is " + myNum +  "</h3>");
}else if(userNum < myNum){
         document.write("<h3>" + "Your guessed num is too low. The correct num is " + myNum +  "</h3>"); 
}else{
         document.write("<h3> Enter a valid number  </h3>"); 
}