const input=document.getElementById("password");
const select=document.getElementById("select");

let length=12;

let upperCase= "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let lowerCase="abcdeghijklmnopqrstuvwxyz";
let number="0123456789";
let specialnumbers= "!@#$%^&*(){}?<>|\[]-+=~" ;
const all=upperCase+lowerCase+number+specialnumbers;
function creatPassword(){
    let password="";
    password+=upperCase[Math.floor(Math.random()*upperCase.length)];
     
    password+=lowerCase[Math.floor(Math.random()*lowerCase.length)];
    password+=number[Math.floor(Math.random()*number.length)];
    password+=specialnumbers[Math.floor(Math.random()*specialnumbers.length)];
    while(length>password.length)
    {
        password+= all[Math.floor(Math.random()*all.length)];


    }
    input.value=password;
}


    

    select.addEventListener("click", function() {
   password.select();
   document.execCommand("copy");
});


        





