'use strict';

document.addEventListener('DOMContentLoaded', () => {

  const btn = document.getElementById('applyCoupon');

  if (!btn) return;

  btn.onclick = function () {
    alert('coupon.js កំពុងដំណើរការ ✅');
  };

});
