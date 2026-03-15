function togglemenu(){
    document.querySelector(".nav-links").classList.toggle("active");
}
function closeoffer(){
    document.getElementById("offerbar").style.display="none";
}

let images = [
    "./images/sale1.jpg",
    "./images/sale2.jpg",
    "./images/sale3.jpg"
   ];
   
   let index = 0;
   
   function nextSlide(){
       index++;
   
       if(index >= images.length){
           index = 0;
       }
   
       document.getElementById("slider").src = images[index];
   }
   
   function prevSlide(){
       index--;
   
       if(index < 0){
           index = images.length - 1;
       }
   
       document.getElementById("slider").src = images[index];
   }
   function openMenu(){
    document.getElementById("sideMenu").style.right="0";
    }
    
    function closeMenu(){
    document.getElementById("sideMenu").style.right="-300px";
    }