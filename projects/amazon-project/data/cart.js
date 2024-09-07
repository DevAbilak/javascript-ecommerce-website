export let cart = [];

export function addToCart(productId , selectorQuantity) {
  let matchingItem;
  cart.forEach((item) => {
    if (productId === item.productId ) {
      matchingItem = item;
    } 
  });

  if (matchingItem) {
    matchingItem.quantity += selectorQuantity;
  } else {
    cart.push({
      productId: productId,
      quantity: selectorQuantity
    });
  }
};