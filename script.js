let menu = document.querySelector('#menu-bars');
let navbar = document.querySelector('.navbar');

menu.onclick = ()=>{
    menu.classList.toggle('fa-times');
    navbar.classList.toggle('active');
    
}
let section =document.querySelectorAll('section');
let navLinks =document.querySelectorAll('header .navbar a');


window.onscroll = ()=>{
    menu.classList.remove('fa-times');
    navbar.classList.remove('active');
     
    section.forEach(sec =>{
     let top = window.scrollY;
     let height= sec.offsetHeight;
     let offset= sec.offsetTop -150;
     let id= sec.getAttribute('id');
 
     if(top >= offset && top < offset + height){
        navLinks.forEach(links =>{
            links.classList.remove('active');
           let activelink = document.querySelector('header .navbar a[href*='+id+']')
           if(activelink){
            activelink.classList.add('active');

           }
        })
     }
    });
}
document.addEventListener("DOMContentLoaded", function () {

  let heartButtons = document.querySelectorAll('.heart-btn');
  let heartCount = document.getElementById('heart-count');

  let count = 0;

  heartButtons.forEach(function (button) {

    button.addEventListener('click', function () {

      this.classList.toggle('active');

      if (this.classList.contains('active')) {
        count++;
      } else {
        count--;
      }

      heartCount.textContent = count;
    });

  });

});
document.querySelector('#search-icon').onclick = ()=>{
    document.querySelector('#search-form').classList.toggle('active');
}
document.querySelector('#close').onclick = ()=>{
    document.querySelector('#search-form').classList.remove('active');
}


var swiper = new Swiper(".home-slider", {
      spaceBetween: 30,
      centeredSlides: true,
      autoplay: {
        delay: 7500,
        disableOnInteraction: false,
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      loop:false,
    });

    var swiper = new Swiper(".review-slider", {
      spaceBetween: 20,
      centeredSlides: true,
      speed:4000,
      autoplay: {
        delay: 0,
        disableOnInteraction: false,
      },
      loop:false,
      breakpoints:{
        0: {
            slidesPerView:1,
        },
        640: {
            slidesPerView:2,
        },
        768: {
            slidesPerView:2,
        },
        1024: {
            slidesPerView:3,
        },
      },
    });
//WISHLISH,CART:-
    document.addEventListener("DOMContentLoaded",()=>{

let wishlist = [];
let cart = [];

const wishlistIcon = document.querySelector("#wishlist-icon");
const cartIcon = document.querySelector("#cart-icon");

const wishlistCount = document.querySelector("#wishlist-count");
const cartCount = document.querySelector("#cart-count");

const wishlistPanel = document.querySelector("#wishlist-panel");
const cartPanel = document.querySelector("#cart-panel");

const wishlistItems = document.querySelector("#wishlist-items");
const cartItems = document.querySelector("#cart-items");
const cartTotal = document.querySelector("#cart-total");


function updateCounts(){

wishlistCount.innerText = wishlist.length;

let count = 0;

cart.forEach(item=>{
count += item.qty;
});

cartCount.innerText = count;

}



document.querySelectorAll(".box .fa-heart").forEach(btn=>{

btn.addEventListener("click",(e)=>{

e.preventDefault();

let box = btn.closest(".box");

let name = box.querySelector("h3").innerText;

if(!wishlist.includes(name)){
wishlist.push(name);
}

updateCounts();

});

});



wishlistIcon.addEventListener("click",(e)=>{

e.preventDefault();

wishlistPanel.classList.toggle("active");

wishlistItems.innerHTML="";

wishlist.forEach(item=>{

wishlistItems.innerHTML += `<p>${item}</p>`;

});

});



document.querySelectorAll(".btn").forEach(btn=>{

if(btn.innerText.toLowerCase().includes("cart")){

btn.addEventListener("click",(e)=>{

e.preventDefault();

let box = btn.closest(".box");

let name = box.querySelector("h3").innerText;

let priceText = box.querySelector("span,.price").innerText;

let price = parseFloat(priceText.replace(/[^0-9.]/g,""));

let existing = cart.find(i=>i.name===name);

if(existing){

existing.qty++;

}else{

cart.push({name,price,qty:1});

}

updateCounts();
renderCart();

});

}

});



function renderCart(){

cartItems.innerHTML="";

let total = 0;

cart.forEach((item,index)=>{

total += item.price * item.qty;

cartItems.innerHTML += `

<div class="cart-item">

<p>${item.name} - ₹${item.price}</p>

<button onclick="decrease(${index})">-</button>

<span>${item.qty}</span>

<button onclick="increase(${index})">+</button>

</div>

`;

});

cartTotal.innerText = total;

}



window.increase = function(index){

cart[index].qty++;

renderCart();
updateCounts();

}



window.decrease = function(index){

cart[index].qty--;

if(cart[index].qty<=0){

cart.splice(index,1);

}

renderCart();
updateCounts();

}



cartIcon.addEventListener("click",(e)=>{

e.preventDefault();

cartPanel.classList.toggle("active");

renderCart();

});

});

// order pop-up function :-
document.addEventListener("DOMContentLoaded", function(){

const form = document.getElementById("orderForm");
const popup = document.getElementById("order-popup");
const popupTitle = document.getElementById("popup-title");
const popupContent = document.getElementById("popup-content");
const closeBtn = document.getElementById("close-popup");

form.addEventListener("submit", function(e){

e.preventDefault();

let name = document.getElementById("customer-name-input").value;
let phone = document.getElementById("customer-phone-input").value;
let order = document.getElementById("customer-order-input").value;
let extra = document.getElementById("customer-extrafood").value;

if(order === ""){
popupTitle.innerText = "❌ Order Failed";
popupContent.innerHTML = "No food selected";
popup.style.display = "flex";
return;
}

popupTitle.innerText = "✅ Order Successful";

popupContent.innerHTML = `
<p><b>Name:</b> ${name}</p>
<p><b>Phone:</b> ${phone}</p>
<p><b>Order:</b> ${order}</p>
<p><b>Extra:</b> ${extra}</p>
`;

popup.style.display = "flex";

});

closeBtn.onclick = function(){
popup.style.display = "none";
}

});


// SEARCH DISH FUNCTION
document.addEventListener("DOMContentLoaded", function(){

const searchBox = document.getElementById("search-box");
const form = document.getElementById("search-form");

form.addEventListener("submit", function(e){
e.preventDefault();
});

searchBox.addEventListener("input", function(){

let value = searchBox.value.toLowerCase();

let boxes = document.querySelectorAll(".dishes .box");

boxes.forEach(function(box){

let dishName = box.querySelector("h3").textContent.toLowerCase();

if(dishName.includes(value)){
box.style.display = "";
}else{
box.style.display = "none";
}

});

});

});
    // function loader(){
    //     document.querySelector('.loader-container').classList.add('fade-out');

    // }
    // function fadeOut(){
    //     setInterval(loader,3000);
    // }
     
    // window.onload = fadeOut;