/* LUFFY Roblox Top Up */
'use strict';


const ROBLOX_API_PROXY =
"https://jn-roblox-lookup.azhary01966.workers.dev/lookup";


let verifiedRobloxUser = null;
let selectedRobuxPackage = null;

let paymentTimer = null;
let countdownSeconds = 120;


/* ================= MENU ================= */

function openMenu(){

    const menu = document.getElementById("side-menu");

    if(menu){
        menu.classList.add("active");
    }

}


function closeMenu(){

    const menu = document.getElementById("side-menu");

    if(menu){
        menu.classList.remove("active");
    }

}


window.openMenu = openMenu;
window.closeMenu = closeMenu;



/* ================= HELPER ================= */


function showElement(id){

    const el = document.getElementById(id);

    if(el){
        el.style.display="block";
    }

}


function hideElement(id){

    const el = document.getElementById(id);

    if(el){
        el.style.display="none";
    }

}



function showNotify(message){

    const box = document.getElementById("notifyBox");
    const text = document.getElementById("notifyText");


    if(!box || !text){
        alert(message);
        return;
    }


    text.textContent = message;

    box.classList.add("show");


    box.scrollIntoView({
        behavior:"smooth",
        block:"center"
    });


    setTimeout(()=>{

        box.classList.remove("show");

    },3000);

}
/* ================= ROBLOX USER CHECK ================= */


function getValue(obj, keys){

    for(const key of keys){

        if(obj && obj[key] !== undefined && obj[key] !== null){

            return obj[key];

        }

    }

    return null;

}



function normalizeRobloxResponse(data){

    const user =
        data.user ||
        data.data ||
        data.result ||
        data;


    return {

        id: getValue(user,[
            "id",
            "userId",
            "user_id"
        ]),

        username: getValue(user,[
            "username",
            "name",
            "userName"
        ]),

        displayName: getValue(user,[
            "displayName",
            "display_name"
        ]),

        avatar:
        getValue(user,[
            "avatar",
            "avatarUrl",
            "imageUrl"
        ])

    };

}




async function lookupRobloxUser(){


    const input =
    document.getElementById("player-id");


    const button =
    document.getElementById("checkPlayerBtn");


    const username =
    input?.value.trim();



    if(!username){

        showNotify(
        "សូមបញ្ចូល Roblox Username ជាមុន!"
        );

        return;

    }



    if(button){

        button.disabled=true;

        button.textContent="កំពុងស្វែងរក...";

    }



    try{


        const response =
        await fetch(
            ROBLOX_API_PROXY,
            {

                method:"POST",

                headers:{
                    "Content-Type":"application/json"
                },

                body:JSON.stringify({

                    username:username

                })

            }
        );



        const data =
        await response.json();



        const user =
        normalizeRobloxResponse(data);



        if(!user.id || !user.username){

            throw new Error(
            "រកមិនឃើញ Roblox Username"
            );

        }



        verifiedRobloxUser = user;



        const name =
        document.getElementById("player-name");


        const id =
        document.getElementById("player-id-show");


        const robloxUsername =
        document.getElementById("robloxUsername");



        if(name){

            name.textContent =
            user.displayName ||
            user.username;

        }



        if(id){

            id.textContent =
            user.id;

        }



        if(robloxUsername){

            robloxUsername.textContent =
            user.username;

        }



        showElement("player-info");


        showNotify(
        "✅ Roblox Account បានរកឃើញ"
        );



        document.getElementById("packageSection")
        ?.scrollIntoView({

            behavior:"smooth"

        });



    }catch(error){


        console.error(error);


        showNotify(
        "❌ មិនអាចរក Roblox Username បានទេ"
        );


    }finally{


        if(button){

            button.disabled=false;

            button.textContent=
            "ស្វែងរកអ្នកប្រើប្រាស់";

        }


    }


}
/* ================= PACKAGE SELECT ================= */


function selectPackage(card){


    if(!verifiedRobloxUser){

        showNotify(
        "សូមស្វែងរក Roblox Username ជាមុន!"
        );

        return;

    }



    document
    .querySelectorAll(".package-card")
    .forEach(item=>{

        item.classList.remove("selected");

    });



    card.classList.add("selected");



    selectedRobuxPackage = {

        name: card.dataset.name,

        price: Number(card.dataset.price)

    };



    const packageName =
    document.getElementById("selectedPackage");


    const packagePrice =
    document.getElementById("selectedPrice");


    const final =
    document.getElementById("finalPrice");



    if(packageName){

        packageName.textContent =
        selectedRobuxPackage.name;

    }


    if(packagePrice){

        packagePrice.textContent =
        "$"+selectedRobuxPackage.price.toFixed(2);

    }


    if(final){

        final.textContent =
        "$"+selectedRobuxPackage.price.toFixed(2);

    }



}






/* ================= COUPON ================= */


let couponDiscount = 0;
let couponCode = "";
let finalPrice = 0;




async function applyCoupon(){


    if(!selectedRobuxPackage){

        showNotify(
        "សូមជ្រើសរើសកញ្ចប់ Robux ជាមុន!"
        );

        return;

    }



    const input =
    document.getElementById("couponCode");


    const message =
    document.getElementById("couponMessage");



    const code =
    input.value
    .trim()
    .toUpperCase();



    try{


        const response =
        await fetch("coupons.json");



        const coupons =
        await response.json();



        couponDiscount = 0;



        if(
        coupons["10"] &&
        coupons["10"].includes(code)
        ){

            couponDiscount = 10;


        }else if(

        coupons["20"] &&
        coupons["20"].includes(code)

        ){

            couponDiscount = 20;


        }else{


            if(message){

                message.textContent =
                "❌ Coupon មិនត្រឹមត្រូវ";

                message.style.color =
                "#ef4444";

            }


            return;

        }



        couponCode = code;



        const discount =
        selectedRobuxPackage.price *
        (couponDiscount/100);



        finalPrice =
        selectedRobuxPackage.price -
        discount;



        document
        .getElementById("discountPrice")
        ?.replaceChildren(

            document.createTextNode(
            "-$"+discount.toFixed(2)
            )

        );



        document
        .getElementById("finalPrice")
        ?.replaceChildren(

            document.createTextNode(
            "$"+finalPrice.toFixed(2)
            )

        );



        if(message){

            message.textContent =
            "✅ Coupon បានប្រើ ("+
            couponDiscount+
            "% OFF)";

            message.style.color =
            "#16a34a";

        }



    }catch(error){


        console.error(error);


        showNotify(
        "Coupon System មានបញ្ហា"
        );


    }


}
/* ================= PAYMENT ================= */


let orderCheckTimer = null;



function startPaymentCountdown(){

    clearInterval(paymentTimer);

    countdownSeconds = 120;


    const timer =
    document.getElementById("paymentCountdown");


    paymentTimer =
    setInterval(()=>{


        let m =
        Math.floor(countdownSeconds / 60);


        let s =
        countdownSeconds % 60;


        if(timer){

            timer.textContent =
            `${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;

        }



        if(countdownSeconds <= 0){

            clearInterval(paymentTimer);

            document
            .getElementById("paymentExpired")
            ?.classList.add("show");

        }


        countdownSeconds--;


    },1000);


}




function closePaymentModal(){

    document
    .getElementById("khqrModal")
    ?.classList.remove("active");


    clearInterval(paymentTimer);

    clearInterval(orderCheckTimer);

}





async function beginPayment(){



    if(!verifiedRobloxUser){

        showNotify(
        "សូមបញ្ចូល Roblox Username ជាមុន!"
        );

        return;

    }



    if(!selectedRobuxPackage){


        showNotify(
        "សូមជ្រើសរើស Robux Package ជាមុន!"
        );


        return;

    }




    const qr =
    document.getElementById("khqrImage");



    if(qr){

        qr.src =
        "https://res.cloudinary.com/fdvap2mv/image/upload/f_auto,q_auto/3031";

    }




    try{


        const response =
        await fetch(

        "https://jn-telegram-api.azhary01966.workers.dev/order-3",

        {

            method:"POST",

            headers:{

                "Content-Type":"application/json"

            },


            body:JSON.stringify({

                username:
                verifiedRobloxUser.username,


                userId:
                String(verifiedRobloxUser.id),


                packageName:
                selectedRobuxPackage.name,


                price:
                finalPrice ||
                selectedRobuxPackage.price,


                coupon:
                couponCode,


                discount:
                couponDiscount

            })

        });


        const result =
        await response.json();



        if(!result.success){

            throw new Error(
            "Order Failed"
            );

        }



        document
        .getElementById("khqrModal")
        ?.classList.add("active");



        startPaymentCountdown();



        checkOrderStatus(
        result.orderId
        );



    }catch(error){


        console.error(error);


        showNotify(
        "❌ មិនអាចបង្កើត Order បានទេ"
        );


    }


}





async function checkOrderStatus(orderId){



    clearInterval(orderCheckTimer);



    orderCheckTimer =
    setInterval(async()=>{


        try{


            const response =
            await fetch(

            "https://jn-telegram-api.azhary01966.workers.dev/status?id="
            +
            encodeURIComponent(orderId)

            );



            const data =
            await response.json();




            if(data.status==="delivered"){


                clearInterval(orderCheckTimer);


                closePaymentModal();



                showNotify(
                "✅ Robux ត្រូវបានបញ្ជូនរួចរាល់!"
                );


            }



            if(

            data.status==="failed" ||
            data.status==="cancelled"

            ){


                clearInterval(orderCheckTimer);


                closePaymentModal();



                showNotify(
                "❌ Order មិនបានជោគជ័យ"
                );


            }



        }catch(error){


            console.log(error);


        }



    },5000);


}
/* ================= BANNER SLIDER ================= */


function initBanner(){


    const banner =
    document.getElementById("banner");


    if(!banner) return;



    const images = [

        "https://res.cloudinary.com/fdvap2mv/image/upload/f_auto,q_auto/3001",

        "https://res.cloudinary.com/fdvap2mv/image/upload/f_auto,q_auto/3000",

        "https://res.cloudinary.com/fdvap2mv/image/upload/f_auto,q_auto/3002"

    ];



    let index = 0;



    setInterval(()=>{


        index++;



        if(index >= images.length){

            index = 0;

        }



        banner.style.opacity = "0";



        setTimeout(()=>{


            banner.src =
            images[index];


            banner.style.opacity =
            "1";


        },400);



    },5000);



}






/* ================= DOM READY ================= */


document.addEventListener(
"DOMContentLoaded",
()=>{


    initBanner();



    document
    .getElementById("checkPlayerBtn")
    ?.addEventListener(
    "click",
    lookupRobloxUser
    );



    document
    .getElementById("player-id")
    ?.addEventListener(
    "keydown",
    (e)=>{


        if(e.key==="Enter"){

            e.preventDefault();

            lookupRobloxUser();

        }


    });



    document
    .querySelectorAll(".package-card")
    .forEach(card=>{


        card.addEventListener(
        "click",
        ()=>{

            selectPackage(card);

        });


    });




    document
    .getElementById("applyCoupon")
    ?.addEventListener(
    "click",
    applyCoupon
    );




    document
    .getElementById("payNow")
    ?.addEventListener(
    "click",
    beginPayment
    );




    document
    .getElementById("closeKhqr")
    ?.addEventListener(
    "click",
    closePaymentModal
    );



});
/* ================= EXTRA FUNCTIONS PART 6 ================= */


/* ===== RESET PACKAGE COUPON ===== */

function resetCoupon(){

    couponDiscount = 0;
    couponCode = "";
    finalPrice = 0;


    const discount =
    document.getElementById("discountPrice");

    const final =
    document.getElementById("finalPrice");

    const msg =
    document.getElementById("couponMessage");


    if(discount){
        discount.textContent = "-$0.00";
    }


    if(final && selectedRobuxPackage){
        final.textContent =
        "$" + selectedRobuxPackage.price.toFixed(2);
    }


    if(msg){

        msg.textContent = "";

    }

}




/* ===== IMPROVE PACKAGE SELECT ===== */


const oldSelectPackage = selectPackage;


selectPackage = function(card){

    oldSelectPackage(card);

    resetCoupon();

};





/* ===== QR SAVE ===== */


async function saveQrCode(){

    const img =
    document.getElementById("khqrImage");


    if(!img || !img.src){

        showNotify(
        "រកមិនឃើញ QR Code"
        );

        return;

    }


    try{


        const response =
        await fetch(img.src);


        const blob =
        await response.blob();


        const url =
        URL.createObjectURL(blob);


        const link =
        document.createElement("a");


        link.href = url;

        link.download =
        "LUFFY-KHQR.png";


        document.body.appendChild(link);

        link.click();

        link.remove();


        setTimeout(()=>{

            URL.revokeObjectURL(url);

        },3000);



    }catch(error){

        console.error(error);

        showNotify(
        "មិនអាច Save QR បានទេ"
        );

    }

}


window.saveQrCode = saveQrCode;




/* ===== ORDER RESULT ===== */


function showOrderResult(title,message){

    const modal =
    document.getElementById(
    "orderResultModal"
    );


    if(!modal){

        showNotify(message);

        return;

    }


    const t =
    document.getElementById(
    "orderResultTitle"
    );


    const m =
    document.getElementById(
    "orderResultMessage"
    );


    if(t) t.textContent = title;

    if(m) m.textContent = message;


    modal.classList.add("show");


}



function closeOrderResult(){

    document
    .getElementById("orderResultModal")
    ?.classList.remove("show");

}


window.closeOrderResult =
closeOrderResult;




/* ===== ROBLOX AVATAR FALLBACK ===== */


document.addEventListener(
"DOMContentLoaded",
()=>{


const avatar =
document.getElementById(
"robloxAvatar"
);


if(avatar){

    avatar.onerror = ()=>{

        avatar.src =
        "assets/icons/player.png";

    };

}


});





/* ===== WHITE SNOW EFFECT ===== */


document.addEventListener(
"DOMContentLoaded",
()=>{


if(document.querySelector(".snow-container"))
return;



const box =
document.createElement("div");


box.className =
"snow-container";


Object.assign(
box.style,
{

position:"fixed",

inset:"0",

pointerEvents:"none",

overflow:"hidden",

zIndex:"9998"

});


document.body.appendChild(box);



for(let i=0;i<35;i++){


const snow =
document.createElement("span");


snow.textContent="❄️";

snow.className="snow";


snow.style.position="absolute";

snow.style.left =
Math.random()*100+"vw";


snow.style.top =
"-20px";


snow.style.fontSize =
(12+Math.random()*15)+"px";


snow.style.animation =
`snowFall ${6+Math.random()*8}s linear infinite`;



box.appendChild(snow);


}


});
 /* ================= BANNER ADVANCED PART 7 ================= */


function initAdvancedBanner(){

    const banner =
    document.getElementById("banner");


    const slider =
    document.querySelector(".banner-slider");


    if(!banner || !slider){

        return;

    }



    const images = [

        "https://res.cloudinary.com/fdvap2mv/image/upload/f_auto,q_auto/3001",

        "https://res.cloudinary.com/fdvap2mv/image/upload/f_auto,q_auto/3000",

        "https://res.cloudinary.com/fdvap2mv/image/upload/f_auto,q_auto/3002"

    ];



    const dots =
    document.querySelectorAll(".dot");


    let current = 0;

    let timer = null;

    let startX = 0;



    function changeBanner(index){


        current =
        (index + images.length)
        % images.length;



        banner.style.opacity="0";



        setTimeout(()=>{


            banner.src =
            images[current];


            banner.onload = ()=>{

                banner.style.opacity="1";

            };


            banner.onerror = ()=>{

                console.log(
                "Banner error:",
                banner.src
                );


                banner.style.opacity="1";

            };


            updateDot();


        },300);



    }




    function updateDot(){


        dots.forEach((dot,i)=>{


            dot.classList.toggle(
            "active",
            i===current
            );


        });


    }





    function startAuto(){


        clearInterval(timer);


        timer =
        setInterval(()=>{


            changeBanner(
            current+1
            );


        },5000);


    }





    dots.forEach((dot,i)=>{


        dot.addEventListener(
        "click",
        ()=>{


            changeBanner(i);


            startAuto();


        });


    });





    slider.addEventListener(
    "touchstart",
    e=>{


        if(e.touches.length){

            startX =
            e.touches[0].clientX;

        }


    },
    {
        passive:true
    });



    slider.addEventListener(
    "touchend",
    e=>{


        if(!e.changedTouches.length)
        return;



        const move =
        e.changedTouches[0].clientX
        - startX;



        if(Math.abs(move)>50){


            if(move<0){

                changeBanner(
                current+1
                );

            }else{


                changeBanner(
                current-1
                );


            }


            startAuto();


        }


    },
    {
        passive:true
    });




    banner.src =
    images[0];


    updateDot();


    startAuto();


}





document.addEventListener(
"DOMContentLoaded",
()=>{


    initAdvancedBanner();


});
/* ================= FINAL CLEANUP PART 8 ================= */


/* ===== SAFE CLICK HANDLER ===== */

function safeClick(id, callback){

    const el =
    document.getElementById(id);


    if(el){

        el.addEventListener(
        "click",
        callback
        );

    }

}



/* ===== CLOSE MENU OUTSIDE CLICK ===== */

document.addEventListener(
"click",
(e)=>{


    const menu =
    document.getElementById(
    "side-menu"
    );


    const button =
    document.querySelector(
    ".menu-btn"
    );


    if(
        menu &&
        menu.classList.contains("active") &&
        !menu.contains(e.target) &&
        !button?.contains(e.target)
    ){

        closeMenu();

    }


});




/* ===== PAYMENT ESCAPE CLOSE ===== */

document.addEventListener(
"keydown",
(e)=>{


    if(e.key==="Escape"){


        closePaymentModal();


        closeOrderResult();


    }


});





/* ===== PAGE READY CHECK ===== */


document.addEventListener(
"DOMContentLoaded",
()=>{


    console.log(
    "✅ LUFFY Roblox Top Up Loaded"
    );



    /* KHQR CLOSE */

    safeClick(
    "closeKhqr",
    closePaymentModal
    );



    /* ORDER RESULT CLOSE */

    safeClick(
    "closeOrderResult",
    closeOrderResult
    );



});





/* ===== GLOBAL ERROR PROTECT ===== */


window.addEventListener(
"error",
(event)=>{


    console.error(
    "LUFFY JS ERROR:",
    event.error
    );


});





/* ===== PREVENT DOUBLE PAYMENT ===== */


let paymentProcessing = false;


const oldBeginPayment
