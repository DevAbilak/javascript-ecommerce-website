import {renderOrderSummary} from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
import { loadProducts } from "../data/products.js";


new Promise(() => {
  loadProducts(() => {
    resolve();
   });

}).then(() => {
  renderOrderSummary();
  renderPaymentSummary();
});


/* THIS IS CALLBACK
loadProducts(() => {
  renderOrderSummary();
  renderPaymentSummary();
});
*/
