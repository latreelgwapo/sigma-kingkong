var selectInput = document.getElementById("selector");
var imageHolder = document.getElementById("imageHolder");
 
function changepic(value) {
 if(value == "1"){
     imageHolder.src = "rock.jpg"
 }else if(value == "2"){
     imageHolder.src = "paper.jpg"  
 }else if(value == "3"){
     imageHolder.src = "scissors.jpg"
 }      

}

function play(){
    var user = document.getElementById("imageHolder");
    var compute = document.getElementById("imageHolder2");
    var kalaban = document.getElementById("kalaban");
    var userInput = selectInput.value;
    var computerInput = Math.floor(Math.random() * 3) + 1;

    if(computerInput == 1){
        compute.src = "rock.jpg"
    }else if(computerInput == 2){
        compute.src = "paper.jpg"  
    }else if(computerInput == 3){
        compute.src = "scissors.jpg"
    }

    if(userInput == computerInput){
        kalaban.innerHTML += "<h2>its a tie</h2>";
    }
    else if((userInput == 1 && computerInput == 3) || (userInput == 2 && computerInput == 1) || (userInput == 3 && computerInput == 2)){
        kalaban.innerHTML += "<h2>you win</h2>";
    }
    else{
        kalaban.innerHTML += "<h2>you lose</h2>";
    }
}