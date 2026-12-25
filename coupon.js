'use strict';

const COUPON_API =
'https://jn-coupon-api.azhary01966.workers.dev';

let couponDiscount = 0;
let couponCode = '';
let finalPrice = 0;

async function applyCoupon() {
  alert('coupon.js loaded');
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('applyCoupon')
    ?.addEventListener('click', applyCoupon);
});
