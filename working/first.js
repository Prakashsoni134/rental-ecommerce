//for-of loop we are use only string and array
/*let size=0;
let str="apna college";
for(let i of str)
{
    console.log(i)
    size++;
}
console.log(size);
//for-in loop

let student={
 name:"aman shukla",
 age:18,
cgpa:6.63,
ispass:true
};
for(let i in student){
    console.log(i,student[i]);
}
let gamenum=25;
let c=0;
let user=prompt("guess the game number");
while(user != gamenum){
    
   user= prompt("you enter wrong number guess again");
 

}

    console.log("you guess right");

//string
let obj={
    item:"pen",
    price:10,
};

//template litral
let output=`the cost of ${obj.price} rupees`;
console.log(output);

console.log("the cost of ",obj.item,"is",obj.price,"rupees")

function aman(){
    let jai=document.getElementById("yes").value;
   
    if(jai.length > 4){

   alert("thanks");

        return false;
    }
}

let aman={
    dada:5,
    papa:40,
    cgpa:70
};
console.log(aman.dada,aman.papa);

<form onsubmit="return aman()">
<input type="text"placeholder="enter your name"id="yes"></input>
<br>
<input type="submit"id="papa"></input>
<P id="so"></P>
    </form>

function go(){

let name=document.getElementById("aman").value;
    
let yes=document.getElementById("aman1").value;
let dad=document.getElementById("aman2").value;

    if(name.length<4){
        document.getElementById("yes").innerText="inter more to 3 word*";
        return false;
    }
    if(dad.length<4){
        document.getElementById("yes").innerText="wrong password*";
        return false;
    }
    if(yes.lengh>10 && yes.length<10)
    {
        document.getElementById("yes").innerText="corrected*";
    }
    else{
        document.getElementById("yes").innerText="wrong mobile number*";
    }

}

function showImage() {
    let input = document.getElementById("search-bar").value;
    let imageElement = document.getElementById("image");

    if (input === "aman") {
        // Show the image
        imageElement.style.display = "block";
    } else {
        // Hide the image if input is not 'aman'
        imageElement.style.display = "none";
    }
}  .slider {
            width: 1470px;
            height: 300px;
            background-color: yellow;
            margin-left: auto;
            margin-right: auto;
            margin-top: 0;
            text-align: center;
            overflow: hidden;
        }
        .image-container {
            width:1600px;
            background-color: pink;
            height: 300px;
            clear: both;
            position: relative;
            transition: left 2s;
        }
        .slide {
            float: left;
            margin: 0;
            padding: 0;
            position: relative;
        }
        #slide-1:target ~ .image-container {
            left: 0;
        }
        
        #slide-2:target ~ .image-container {
            left: -500px;
        }
        #slide-3:target ~ .image-container {
            left: -1000px;
        }
        .buttons {
            position: relative;
            top: -20px;
        }
        .buttons a {
            display: inline-block;
            height: 15px;
            width: 15px;
            border-radius: 50px;
            background-color: lightgreen;
        }
body{
  background-color: white;
 
    
}
.navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: hsl(25, 76%, 31%);
    padding: 10px 20px;
    height: 40px;
    
}


.logo img {
    height: 60px;
    border-radius: 100px;
}


.search-container {
    
    display: flex;
    justify-content: center;
    background-color: #ccc;
}


#search-bar {
    width: 300px;
    padding: 8px;
    text-align: center;
    border: 1px solid #ccc;
    

}



.button-group {
    display: flex;
gap: 10px;
}

.button-group button {
    background-color: #ffd700;
    color: #4b2e0e;
    border: none;
    padding: 8px 16px;
    cursor: pointer;
    border-radius: 4px;
}

.button-group button:hover {
    background-color: #e6b800;
}

.near button{
    background-color: #151102;
    color: #ddf2d6;
    display: flex;
  
}
.near{
    display: flex;
    background-color: #151102;
}*/const images = [
    "https://assets.corteva.com/is/image/dpagco/IMG-WheatField-6-Beauty-4_5-1?$productHeader_desktop$", // or "C:\\Users\\aman0\\Downloads\\pexels-pixabay-325944 (2).jpg"
    "https://th.bing.com/th/id/R.c41132dd4bd27d9769b1c570466b4141?rik=Lsc%2ff6pmetoQlA&riu=http%3a%2f%2firanertebat.com%2fwp-content%2fuploads%2f2017%2f09%2ftractor-banner.jpg&ehk=Oy2iGOul81%2fNRFIh%2b2yluCA%2f2ka%2fYPbFKi7z5GBDaWQ%3d&risl=&pid=ImgRaw&r=0", 
    "https://images.squarespace-cdn.com/content/v1/63c79854478a9c036a705834/c08e8485-2b24-4ea0-aaba-fc0029ca45f7/banne   433r_02.jpg"
];

let Index = 0;
const slideImage = document.getElementById("slideImage");

function updateImage(index) {
    slideImage.src = images[index];
}

document.getElementById("nextBtn").onclick = () => {
    Index = (Index + 1) % images.length;
    updateImage(Index);
};

document.getElementById("prevBtn").onclick = () => {
    Index = (Index - 1 + images.length) % images.length;
    updateImage(Index);
};

updateImage(Index);







function aman() {
    let k = document.querySelector(".detail");
    k.style.display = "block";

}
function remove(){
 
    let detail = document.querySelector(".detail");
    detail.style.display = "none";
}
function popu() {
    let praksh = document.querySelector(".detai");
    praksh.style.display = "block";

}
function remov(){
 
    let detai = document.querySelector(".detai");
    detai.style.display = "none";
}
function pop() {
    let deta = document.querySelector(".deta");
    deta.style.display = "block";

}
function remo(){
 
    let deta = document.querySelector(".deta");
    deta.style.display = "none";
}
function px() {
    let dx = document.querySelector(".dx");
    dx.style.display = "block";

}
function rx(){
 
    let dx = document.querySelector(".dx");
    dx.style.display = "none";
}
function pzz() {
    let dzz = document.querySelector(".dzz");
    dzz.style.display = "block";

}
function rzz(){
 
    let dzz = document.querySelector(".dzz");
    dzz.style.display = "none";
}

function p() {
    let d = document.querySelector(".d");
    d.style.display = "block";

}
function r(){
 
    let d = document.querySelector(".d");
    d.style.display = "none";
}

function poe() {
    let dee= document.querySelector(".dee");
    dee.style.display = "block";

}
function ree(){
 
    let dee= document.querySelector(".dee");
    dee.style.display = "none";
}
function poo() {
    let dx= document.querySelector(".dx");
    dx.style.display = "block";

}
function reee(){
 
    let dx= document.querySelector(".dx");
    dx.style.display = "none";
}

function za() {
    let za= document.querySelector(".za");
    za.style.display = "block";

}
function zaa(){
 
    let za= document.querySelector(".za");
    za.style.display = "none";
}
function pxx() {
    let dxx= document.querySelector(".dxx");
    dxx.style.display = "block";

}
function reeee(){
 
    let dxx= document.querySelector(".dxx");
    dxx.style.display = "none";
}







