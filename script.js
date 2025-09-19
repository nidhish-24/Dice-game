
var randomnumber1 = Math.floor(Math.random() * 6) + 1;

var randomImage = "dice" + randomnumber1 + ".png";

var randomImageSOurce = "images/" + randomImage;


var image1 = document.querySelectorAll(".image")[0];

image1.setAttribute("src", randomImageSOurce);



var randomnumber2 = Math.floor(Math.random() * 6) + 1;

var randomImage2 = "dice" + randomnumber2 + ".png";

var randomImageSOurce2 = "images/" + randomImage2;


var image2 = document.querySelectorAll(".image")[1];

image2.setAttribute("src", randomImageSOurce2);


if(randomnumber1>randomnumber2){
    document.querySelector("h1").innerHTML = "PLAYER ONE WINS ";
}
else if(randomnumber2>randomnumber1){
    document.querySelector("h1").innerHTML = "PLAYER TWO WINS ";
}
else{
    document.querySelector("h1").innerHTML = "IT'S A DRAW REFRESH AGAIN ";
}