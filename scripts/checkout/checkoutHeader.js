import { cart } from "../../data/cart.js"; 
import { renderPaymentSummary } from "./paymentSummary.js";



export function renderCheckoutHeader() {

           let cartQuantity = 0;

        cart.forEach((cartItem) => {
            cartQuantity += cartItem.quantity;
        });

        document.querySelector('.js-checkout').innerHTML = `Checkout (<a class="return-to-home-link"
                href="amazon.html">${cartQuantity} items</a>)`;
                renderPaymentSummary();
}