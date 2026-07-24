// =========================================
// LUXE TOUCH BOOKING SYSTEM
// booking.js
// =========================================

// Auto-select service from URL
// Example:
// booking.html?service=Haircut

const params = new URLSearchParams(window.location.search);
const selectedService = params.get("service");

window.addEventListener("DOMContentLoaded", () => {

    const serviceSelect = document.getElementById("service");

    if (serviceSelect && selectedService) {

        for (let option of serviceSelect.options) {

            if (
                option.value === selectedService ||
                option.text.includes(selectedService)
            ) {

                serviceSelect.value = option.value;
                break;

            }

        }

    }

});


// =========================================
// Disable Past Dates
// =========================================

const dateInput = document.getElementById("date");

if(dateInput){

    const today = new Date().toISOString().split("T")[0];

    dateInput.setAttribute("min", today);

}


// =========================================
// Booking Form
// =========================================

const bookingForm = document.getElementById("bookingForm");

if(bookingForm){

bookingForm.addEventListener("submit", async function(e){

e.preventDefault();

const submitBtn =
document.querySelector(".booking-btn");

submitBtn.disabled = true;

submitBtn.innerHTML =
'<i class="fas fa-spinner fa-spin"></i> Processing...';

const bookingData = {

name:
document.getElementById("name").value,

email:
document.getElementById("email").value,

phone:
document.getElementById("phone").value,

gender:
document.getElementById("gender").value,

service:
document.getElementById("service").value,

date:
document.getElementById("date").value,

time:
document.getElementById("time").value,

notes:
document.getElementById("notes").value

};


// Save for payment page

localStorage.setItem(

"bookingData",

JSON.stringify(bookingData)

);

try{

const response = await fetch(

bookingForm.action,

{

method:"POST",

body:new FormData(bookingForm),

headers:{

"Accept":"application/json"

}

}

);


if(response.ok){

alert(

"Appointment booked successfully!\n\nPlease continue to payment."

);

window.location.href="payment.html";

}else{

alert(

"Booking failed.\nPlease try again."

);

submitBtn.disabled=false;

submitBtn.innerHTML=

'Continue to Payment <i class="fas fa-arrow-right"></i>';

}

}catch(error){

alert(

"Network Error.\nCheck your internet connection."

);

submitBtn.disabled=false;

submitBtn.innerHTML=

'Continue to Payment <i class="fas fa-arrow-right"></i>';

}

});

}


// =========================================
// Phone Number Validation
// =========================================

const phoneInput = document.getElementById("phone");

if(phoneInput){

phoneInput.addEventListener("input",function(){

this.value=this.value.replace(/[^0-9+\-\s()]/g,"");

});

}


// =========================================
// Success Message
// =========================================

console.log("Luxe Touch Booking System Loaded Successfully");