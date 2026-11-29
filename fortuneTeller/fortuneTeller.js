const fortune1 = "Your cat will look very cuddly today." ;
const fortune2 = "The weather will be nice tomorrow." ;
const fortune3 = "Be cautious of your new neighbors." ;
const fortune4 = "You will find a new hobby soon." ;
const fortune5 = "It would be wise to avoid the color red today." ;

const min = 1;
const max = 6;

const randomNumber = Math.floor(Math.random() * (max - min) + min);
console.log(randomNumber)

let selectedFortune = randomNumber;

if(selectedFortune == 1){
    selectedFortune = fortune1;
    console.log(selectedFortune)
} else if(selectedFortune == 2){
    selectedFortune = fortune2;
    console.log(selectedFortune)
} else if(selectedFortune == 3){
    selectedFortune = fortune3;
    console.log(fortune3)
} else if(selectedFortune == 4){
    selectedFortune = fortune4;
    console.log(selectedFortune)
} else if(selectedFortune == 5){
    selectedFortune = fortune5;
    console.log(selectedFortune)
} else {console.log("TBD")}