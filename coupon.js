'use strict';

const COUPON_API =
'https://jn-coupon-api.azhary01966.workers.dev';

let couponDiscount = 0;
let couponCode = '';
let finalPrice = 0;

async function applyCoupon() {

  const input =
  document.getElementById('couponCode');

  if (!input) {
    alert('រកមិនឃើញ coupon input');
    return;
  }

  const code =
  input.value.trim().toUpperCase();

  if (!code) {
    alert('សូមបញ្ចូល Coupon');
    return;
  }

  alert(code);
}

document.addEventListener('DOMContentLoaded', () => {

  document
    .getElementById('applyCoupon')
    ?.addEventListener(
      'click',
      applyCoupon
    );

});
