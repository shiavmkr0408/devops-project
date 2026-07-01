function contact(){

alert("Thank you for contacting ShivamTech Solutions.");

}

window.addEventListener("scroll",()=>{

const header=document.querySelector("header");

if(window.scrollY>30){

header.style.boxShadow="0 5px 20px rgba(0,0,0,.25)";

}else{

header.style.boxShadow="none";

}

});