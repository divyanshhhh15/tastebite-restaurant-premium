const foodData = {
    pizza: {
        calories: 620,
        protein: 24,
        carbs: 68,
        fat: 22,
        score: "8.8 / 10",
        prep: 20,
        chef: "Best enjoyed with extra basil and olive oil.",
        water: "500 ml",
        drink: "Fresh Lemon Soda",
        diet: "Vegetarian",
        fitness: "Cheat Meal"
    },

    burger: {
        calories: 710,
        protein: 34,
        carbs: 52,
        fat: 38,
        score: "8.2 / 10",
        prep: 18,
        chef: "Pair with sweet potato fries for a balanced meal.",
        water: "600 ml",
        drink: "Iced Tea",
        diet: "High Protein",
        fitness: "Bulking"
    },

    pasta: {
        calories: 690,
        protein: 26,
        carbs: 74,
        fat: 28,
        score: "8.5 / 10",
        prep: 22,
        chef: "Add grilled chicken for extra protein.",
        water: "550 ml",
        drink: "Sparkling Water",
        diet: "Vegetarian",
        fitness: "Energy Meal"
    },

    steak: {
        calories: 840,
        protein: 52,
        carbs: 18,
        fat: 46,
        score: "9.4 / 10",
        prep: 30,
        chef: "Cooked medium rare for the best flavor.",
        water: "700 ml",
        drink: "Red Wine",
        diet: "High Protein",
        fitness: "Muscle Gain"
    },

    salad: {
        calories: 340,
        protein: 14,
        carbs: 20,
        fat: 16,
        score: "9.8 / 10",
        prep: 12,
        chef: "Perfect choice for a light and refreshing meal.",
        water: "400 ml",
        drink: "Fresh Orange Juice",
        diet: "Healthy",
        fitness: "Weight Loss"
    }
};

function calculateNutrition() {

    const food = document.getElementById("food-select").value;
    const quantity = parseInt(document.getElementById("quantity").value);

    if (food === "") {
        alert("Please select a dish.");
        return;
    }

    const item = foodData[food];

    document.getElementById("calories").textContent =
        item.calories * quantity + " kcal";

    document.getElementById("protein").textContent =
        item.protein * quantity + " g";

    document.getElementById("carbs").textContent =
        item.carbs * quantity + " g";

    document.getElementById("fat").textContent =
        item.fat * quantity + " g";

    document.getElementById("health-score").textContent =
        item.score;

    document.getElementById("prep-time").textContent =
        item.prep + " min";

    document.getElementById("chef-tip").textContent =
        item.chef;

    document.getElementById("water").textContent =
        "Water Intake: " + item.water;

    document.getElementById("drink").textContent =
        "Beverage Pairing: " + item.drink;

    document.getElementById("diet").textContent =
        "Diet Type: " + item.diet;

    document.getElementById("fitness").textContent =
        "Perfect For: " + item.fitness;
}
const meals = {

    pizza: {
        price: 399,
        calories: 620,
        protein: 24,
        time: 20
    },

    burger: {
        price: 349,
        calories: 710,
        protein: 34,
        time: 18
    },

    pasta: {
        price: 429,
        calories: 690,
        protein: 26,
        time: 22
    },

    steak: {
        price: 699,
        calories: 840,
        protein: 52,
        time: 30
    },

    salad: {
        price: 299,
        calories: 340,
        protein: 14,
        time: 12
    },

    juice: {
        price: 149,
        calories: 120,
        protein: 2,
        time: 5
    },

    coffee: {
        price: 179,
        calories: 90,
        protein: 4,
        time: 5
    },

    mocktail: {
        price: 199,
        calories: 180,
        protein: 1,
        time: 6
    },

    smoothie: {
        price: 229,
        calories: 240,
        protein: 6,
        time: 7
    },

    lava: {
        price: 249,
        calories: 450,
        protein: 6,
        time: 10
    },

    cheesecake: {
        price: 229,
        calories: 380,
        protein: 7,
        time: 8
    },

    brownie: {
        price: 199,
        calories: 330,
        protein: 5,
        time: 8
    },

    icecream: {
        price: 149,
        calories: 220,
        protein: 4,
        time: 3
    }

};

function buildMeal() {

    const main = document.getElementById("main-course").value;
    const drink = document.getElementById("meal-drink").value;
    const dessert = document.getElementById("dessert").value;

    if (!main || !drink || !dessert) {

        alert("Please select all items.");

        return;

    }

    const totalPrice =
        meals[main].price +
        meals[drink].price +
        meals[dessert].price;

    const totalCalories =
        meals[main].calories +
        meals[drink].calories +
        meals[dessert].calories;

    const totalProtein =
        meals[main].protein +
        meals[drink].protein +
        meals[dessert].protein;

    const totalTime =
        Math.max(
            meals[main].time,
            meals[drink].time,
            meals[dessert].time
        );

    document.getElementById("meal-price").textContent =
        "₹" + totalPrice;

    document.getElementById("meal-calories").textContent =
        totalCalories + " kcal";

    document.getElementById("meal-protein").textContent =
        totalProtein + " g";

    document.getElementById("meal-time").textContent =
        totalTime + " min";

    let tip = "";

    if (totalCalories < 700) {

        tip =
            "🥗 A light and healthy meal, perfect for a balanced diet.";

    } else if (totalCalories < 1100) {

        tip =
            "🍽️ A perfectly balanced meal with satisfying flavors and nutrition.";

    } else {

        tip =
            "🔥 A hearty feast! Great for sharing or a special celebration.";

    }

    document.getElementById("meal-tip").textContent = tip;

}
// Sticky Navbar

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll",()=>{

    if(window.scrollY>40){

        navbar.classList.add("scrolled");

    }else{

        navbar.classList.remove("scrolled");

    }

});


// Mobile Menu

const menuBtn=document.querySelector(".menu-toggle");
const navLinks=document.querySelector(".nav-links");

menuBtn.addEventListener("click",()=>{

    navLinks.classList.toggle("active");

});


// Close Menu After Click

document.querySelectorAll(".nav-links a").forEach(link=>{

    link.addEventListener("click",()=>{

        navLinks.classList.remove("active");

    });

});
// HERO REVEAL ANIMATION

const heroElements = document.querySelectorAll(
".hero-content, .hero-image"
);


const revealHero = () => {

heroElements.forEach(el=>{

el.style.opacity="1";

});

};


window.addEventListener(
"load",
revealHero
);
// =========================
// ABOUT SCROLL REVEAL
// =========================


const aboutElements = document.querySelectorAll(
".about-image, .about-content"
);


const aboutObserver = new IntersectionObserver(
(entries)=>{


entries.forEach(entry=>{


if(entry.isIntersecting){


entry.target.classList.add("show");


}


});


},
{
threshold:0.2
}

);



aboutElements.forEach(element=>{

element.classList.add("hidden");

aboutObserver.observe(element);

});
// =========================
// WHY CHOOSE REVEAL
// =========================


const chooseCards = document.querySelectorAll(
".choose-card"
);



const chooseObserver = new IntersectionObserver(

(entries)=>{


entries.forEach(entry=>{


if(entry.isIntersecting){


entry.target.classList.add("show");


}


});


},

{
threshold:.15
}

);



chooseCards.forEach((card,index)=>{


card.classList.add("hidden");


card.style.transitionDelay = `${index * 0.1}s`;


chooseObserver.observe(card);


});
// =========================
// WISHLIST BUTTON
// =========================


const wishlistButtons = document.querySelectorAll(
".wishlist-btn"
);


wishlistButtons.forEach(btn=>{


btn.addEventListener("click",()=>{


btn.classList.toggle("active");


if(btn.classList.contains("active")){


btn.innerHTML="♥";


}else{


btn.innerHTML="♡";


}


});


});
// =========================
// SPECIAL OFFER ANIMATION
// =========================


const offerSection = document.querySelectorAll(
".offer-content, .offer-card"
);



const offerObserver = new IntersectionObserver(

(entries)=>{


entries.forEach(entry=>{


if(entry.isIntersecting){


entry.target.classList.add("show");


}


});


},

{
threshold:.2
}


);



offerSection.forEach(item=>{


item.classList.add("hidden");


offerObserver.observe(item);


});
// =========================
// MENU CARD REVEAL
// =========================


const menuCards = document.querySelectorAll(
".menu-card"
);


const menuObserver = new IntersectionObserver(

(entries)=>{


entries.forEach(entry=>{


if(entry.isIntersecting){


entry.target.classList.add("show");


}


});


},

{
threshold:.15
}


);



menuCards.forEach((card,index)=>{


card.classList.add("hidden");


card.style.transitionDelay =
`${index * .15}s`;


menuObserver.observe(card);


});
const imageButtons = document.querySelectorAll(".image-popup");

const imageModal = document.querySelector(".image-modal");

const popupImage = document.querySelector("#popup-image");

const closeImage = document.querySelector(".close-image");


imageButtons.forEach(button=>{


button.addEventListener("click",()=>{


let image = button.dataset.image;


popupImage.src = image;


imageModal.classList.add("active");


});


});



closeImage.addEventListener("click",()=>{

imageModal.classList.remove("active");

});



imageModal.addEventListener("click",(e)=>{


if(e.target === imageModal){

imageModal.classList.remove("active");

}


});
/* ==========================
   PREMIUM CHEFS ANIMATION
   LINEAR STYLE
========================== */


document.addEventListener("DOMContentLoaded",()=>{


    const chefCards = document.querySelectorAll(".chef-card");



    // Scroll Reveal

    const observer = new IntersectionObserver(
        (entries)=>{


            entries.forEach(entry=>{


                if(entry.isIntersecting){


                    entry.target.classList.add("show");


                }


            });


        },
        {
            threshold:0.15
        }

    );



    chefCards.forEach(card=>{


        observer.observe(card);


    });



    // Mouse Tilt Effect

    chefCards.forEach(card=>{


        card.addEventListener("mousemove",(e)=>{


            const rect = card.getBoundingClientRect();


            const x = e.clientX - rect.left;

            const y = e.clientY - rect.top;



            const rotateX =
            ((y - rect.height/2) / rect.height) * -5;


            const rotateY =
            ((x - rect.width/2) / rect.width) * 5;



            card.style.transform =
            `
            perspective(1000px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            translateY(-8px)
            `;


        });



        card.addEventListener("mouseleave",()=>{


            card.style.transform="";


        });



    });



});
/* ==========================
   PREMIUM GALLERY JS
========================== */


document.addEventListener("DOMContentLoaded",()=>{


const galleryItems =
document.querySelectorAll(".gallery-item");



// Reveal Animation

const observer =
new IntersectionObserver((entries)=>{


entries.forEach(entry=>{


if(entry.isIntersecting){

entry.target.classList.add("gallery-show");

}


});


},{
threshold:.15
});



galleryItems.forEach(item=>{

observer.observe(item);

});





// 3D Hover

galleryItems.forEach(item=>{


item.addEventListener("mousemove",(e)=>{


const rect=item.getBoundingClientRect();


const x=e.clientX-rect.left;

const y=e.clientY-rect.top;



const rotateX =
((y-rect.height/2)/rect.height)*4;


const rotateY =
((x-rect.width/2)/rect.width)*-4;



item.style.transform=
`
perspective(900px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
`;



});



item.addEventListener("mouseleave",()=>{


item.style.transform="";


});


});


});
/* ==========================
   TESTIMONIAL ANIMATION
========================== */


document.addEventListener("DOMContentLoaded",()=>{


const cards =
document.querySelectorAll(".testimonial-card");

const summary =
document.querySelectorAll(".summary-card");



const allCards=[
...cards,
...summary
];



const observer =
new IntersectionObserver((entries)=>{


entries.forEach(entry=>{


if(entry.isIntersecting){

entry.target.classList.add("testimonial-show");

}


});


},{
threshold:.15
});



allCards.forEach(card=>{

observer.observe(card);

});





// 3D Hover


cards.forEach(card=>{


card.addEventListener("mousemove",(e)=>{


const rect=card.getBoundingClientRect();


const x=e.clientX-rect.left;

const y=e.clientY-rect.top;



const rotateX=
((y-rect.height/2)/rect.height)*4;



const rotateY=
((x-rect.width/2)/rect.width)*-4;



card.style.transform=
`
perspective(900px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
translateY(-8px)
`;



});



card.addEventListener("mouseleave",()=>{


card.style.transform="";


});



});


});

document.addEventListener("DOMContentLoaded",()=>{


const elements=document.querySelectorAll(
"#reservation .info-card, #reservation .reservation-form-box"
);



const observer=new IntersectionObserver((entries)=>{


entries.forEach(entry=>{


if(entry.isIntersecting){


entry.target.classList.add("reservation-show");


}


});


},{
threshold:.2
});



elements.forEach(el=>{


observer.observe(el);


});



});


document.addEventListener("DOMContentLoaded",()=>{


const elements=document.querySelectorAll(
"#contact .contact-card, #contact .contact-form-box, #contact .stat-box, #contact .map"
);



const observer=new IntersectionObserver((entries)=>{


entries.forEach(entry=>{


if(entry.isIntersecting){

entry.target.classList.add("contact-show");

}


});


},{
threshold:.15

});



elements.forEach(el=>{


observer.observe(el);


});


});


document.addEventListener("DOMContentLoaded",()=>{


const footerItems=document.querySelectorAll(
"#footer .footer-brand, #footer .footer-links, #footer .footer-services, #footer .footer-contact, #footer .footer-newsletter, #footer .footer-bottom"
);



const observer=new IntersectionObserver((entries)=>{


entries.forEach(entry=>{


if(entry.isIntersecting){


entry.target.classList.add("footer-show");


}


});


},{
threshold:.15

});



footerItems.forEach(item=>{


observer.observe(item);


});



});