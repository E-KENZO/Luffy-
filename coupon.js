'use strict';

const COUPON_API =
'https://jn-coupon-api.azhary01966.workers.dev';

document.onclick = async function (e) {

  if (e.target.id !== 'applyCoupon') return;

  const code = document
    .getElementById('couponCode')
    .value
    .trim()
    .toUpperCase();

  if (!code) {
    alert("សូមបញ្ចូល Coupon");
    return;
  }

  try {
const btn = document.getElementById("applyCoupon");
btn.disabled = true;
btn.innerHTML =
'<span class="spinner"></span>កំពុងពិនិត្យ...';
    const res = await fetch(COUPON_API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        code: code
      })
    });

    const data = await res.json();

btn.disabled = false;
btn.innerHTML = '<span id="couponBtnText">Apply</span>';

// alert(JSON.stringify(data));

} catch (err) {

btn.disabled = false;
btn.innerHTML = '<span id="couponBtnText">Apply</span>';

alert("API Error");

  }
};
