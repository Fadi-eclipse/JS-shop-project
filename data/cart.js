 export  let cart = JSON.parse(localStorage.getItem('cart')) || [{
    productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
    quantity: 2
 }, {
   productId: "bc2847e9-5323-403f-b7cf-57fde044a997",
   quantity: 1
 }];


 function saveToStore() {
  localStorage.setItem('cart', JSON.stringify(cart));
 }






 export function addToCart(productId){
       let matchingItem;      

       cart.forEach((cartItem) => {
        if (productId === cartItem.productId) {
          matchingItem = cartItem;
        }

       });


       if (matchingItem) {
        matchingItem.quantity += Number(document.querySelector(`.js-quantity-selector-${productId}`).value);
       } else {
        let quantity =   Number(document.querySelector(`.js-quantity-selector-${productId}`).value);
        cart.push({
        productId,
        quantity
       });
    }
    saveToStore();
};



export function removeFromCart(productId) {
  const newCart = [];

  cart.forEach((cartItem) => {
            if (cartItem.productId !== productId) {
              newCart.push(cartItem);
            }
  })
  cart = newCart;



  saveToStore();

}

export function updateCartQuantity(){
    let cartQuantity = 0;

    cart.forEach((cartItem) => {
        cartQuantity += cartItem.quantity;
    });
       saveToStore();

    document.querySelector('.js-cart-quantity').innerHTML = cartQuantity;
};


export function updateQuantity(productId, newQuantity) {

         let matchingItem;      

       cart.forEach((cartItem) => {
        if (productId === cartItem.productId) {
          matchingItem = cartItem;
        }

       });


       if (matchingItem) {
        if ((newQuantity >= 0) && (newQuantity < 1000)) {
         matchingItem.quantity = newQuantity;
       }
       else{
        alert('Invalid amount');
       }
       }
       saveToStore();
       return matchingItem.quantity;

  
}


