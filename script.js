let cart = 0;

function addToCart(){
cart++;
document.getElementById("cart-count").textContent = cart;
alert("Product Added To Cart");
}

function scrollToProducts(){
document.getElementById("products").scrollIntoView({
behavior:"smooth"
});
}

document.getElementById("contactForm").addEventListener("submit",function(e){

e.preventDefault();

alert("Message Sent Successfully!");

this.reset();

});