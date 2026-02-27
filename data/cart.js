 export  let cart = JSON.parse(localStorage.getItem('cart'));


 if (!cart) {
  cart = [{
    productId: "bc2847e9-5323-403f-b7cf-57fde044a999",
    quantity: 2,
    deliveryOptionsId: '1'
  }, {
    productId: "bc2847e9-5323-403f-b7cf-57fde044a955",
    quantity: 3,
    deliveryOptionsId: '2'
  }];
 }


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
        quantity,
        deliveryOptionsId: '1'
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
        if ((newQuantity > 0) && (newQuantity < 1000)) {
         matchingItem.quantity = newQuantity;
       }
       else{
        alert('Invalid amount');
       }
       }
       saveToStore();
       return matchingItem.quantity;

  
}



 export function updateDeliveryOption(productId, deliveryOptionsId) {
    let matchingItem;      

      cart.forEach((cartItem) => {
      if (productId === cartItem.productId) {
        matchingItem = cartItem;
      }

      });
      matchingItem.deliveryOptionsId = deliveryOptionsId

         saveToStore();
}


