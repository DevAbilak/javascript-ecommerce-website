import {formatCurrency} from "../utils/money.js";
import {cart, calculateCartQuantity} from "../../data/cart.js";
import {products, getProduct} from "../../data/products.js";
import {deliveryOptions, getDeliveryOption} from "../../data/deliveryOption.js";
import { addOrder } from "../../data/orders.js";


export function renderPaymentSummary() {
  let productPriceCents = 0;
  let ShippingPriceCents = 0;
  let itemsQuantity = calculateCartQuantity();

  cart.forEach((item) => {
    const product = getProduct(item.productId);
    productPriceCents += product.priceCents * item.quantity;

    const deliveryOption = getDeliveryOption(item.deliveryOptionsId);

    ShippingPriceCents += deliveryOption.priceCents;
  });

  const totalBeforeTaxCents = productPriceCents + ShippingPriceCents;

  const estimatedTaxCents = totalBeforeTaxCents * 0.1;

  const orderTotalPriceCents = totalBeforeTaxCents + estimatedTaxCents;

  const paymentSummaryHTML = `
    <div class="payment-summary-title">
        Order Summary
    </div>

    <div class="payment-summary-row">
      <div>Items (${itemsQuantity}):</div>
      <div class="payment-summary-money">$
        ${formatCurrency(productPriceCents)}
      </div>
    </div>

    <div class="payment-summary-row">
      <div>Shipping &amp; handling:</div>
      <div class="payment-summary-money js-payment-summary-shipping">
      $${formatCurrency(ShippingPriceCents)}
      </div>
    </div>

    <div class="payment-summary-row subtotal-row">
      <div>Total before TaxCents:</div>
      <div class="payment-summary-money">
      $${formatCurrency(totalBeforeTaxCents)}
      </div>
    </div>

    <div class="payment-summary-row">
      <div>Estimated TaxCents (10%):</div>
      <div class="payment-summary-money">
      $${formatCurrency(estimatedTaxCents)}
      </div>
    </div>

    <div class="payment-summary-row total-row">
      <div>Order total:</div>
      <div class="payment-summary-money js-payment-summary-total">
      $${formatCurrency(orderTotalPriceCents)}
      </div>
    </div>

    <button class="place-order-button button-primary 
    js-place-order">
      Place your order
    </button>
    
  `;

  document.querySelector('.js-payment-summary')
    .innerHTML = paymentSummaryHTML;

  document.querySelector('.js-place-order')
    .addEventListener('click', async () => {
      try {
        const response = await fetch('https://supersimplebackend.dev/orders', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            cart: cart
          })
        });
  
        const order = await response.json();
        addOrder(order);

      } catch (error) {
        console.log('unexpected error. please try again later.');
      } 

      window.location.href = 'orders.html'; 
    });

}

