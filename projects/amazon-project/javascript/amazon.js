import {cart , addToCart, calculateCartQuantity} from "../data/cart.js";
import {products, loadProducts} from "../data/products.js";
import { formatCurrency } from "./utils/money.js";

loadProducts(renderProductsGrid);

function renderProductsGrid() {
  let productHTML = '';

  products.forEach((products) => {
    productHTML += `
    <div class="product-container">
      <div class="product-image-container">
        <img class="product-image"
          src="${products.image}">
      </div>

      <div class="product-name limit-text-to-2-lines">
        ${products.name}
      </div>

      <div class="product-rating-container">
        <img class="product-rating-stars"
          src="${products.getStarsUrl()}">
        <div class="product-rating-count link-primary">
          ${products.rating.count}
        </div>
      </div>

      <div class="product-price">
        ${products.getPrice()}
      </div>

      <div class="product-quantity-container">
        <select class="js-quantity-selector-${products.id}">
          <option selected value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
          <option value="6">6</option>
          <option value="7">7</option>
          <option value="8">8</option>
          <option value="9">9</option>
          <option value="10">10</option>
        </select>
      </div>

      ${products.extraInfoHTML()}

      <div class="product-spacer"></div>

      <div class="added-to-cart js-confirmation-text-${products.id}">
        <img src="images/icons/checkmark.png">
        Added
      </div>

      <button class="add-to-cart-button button-primary js-add-to-cart-button" 
      data-product-id="${products.id}">
        Add to Cart
      </button>
    </div>
    `;

  });

  document.querySelector('.js-products-grid')
    .innerHTML = productHTML;

  displayQuantity();

  calculateCartQuantity();

  let cartQuantity = 0;
  let notificationTimeOut;
  let selectorQuantity;

  function chooseSelectorQuantity(productId) {
    selectorQuantity = Number(document.querySelector(`.js-quantity-selector-${productId}`).value);

    document.querySelector(`.js-confirmation-text-${productId}`)
      .classList.add('add-confirmation-text');

      clearTimeout(notificationTimeOut);

    notificationTimeOut = setTimeout(() => {
      document.querySelector(`.js-confirmation-text-${productId}`)
      .classList.remove('add-confirmation-text');
    }, 2000);
  };

  function displayQuantity() {
    let totalQuantity = calculateCartQuantity();
    if (totalQuantity > 0) {
      document.querySelector('.js-cart-quantity')
      .innerHTML = totalQuantity;
    }
  };

  document.querySelectorAll('.js-add-to-cart-button')
    .forEach((button) => {
      button.addEventListener('click', () => {
        const productId = button.dataset.productId; 
        chooseSelectorQuantity(productId);
        addToCart(productId , selectorQuantity);
        calculateCartQuantity();
        displayQuantity();
      });
    });
}



  
