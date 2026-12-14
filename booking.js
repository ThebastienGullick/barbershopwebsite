// the code for the booking system
let currentDate = new Date();
currentDate.setDate(1);

let selectedDate = null;
let selectedTime = null;
let selectedService = null;
let selectedPrice = null;


// booking page
function nextPage(page) {

    if (page === 2 && (!selectedDate || !selectedTime)) {
        alert("Please select a date and time first");
        return;
    }

    if (page === 3 && !selectedService) {
        alert("Please select a service");
        return;
    }

    if (page === 2) {

        document.getElementById("bookingDetails").innerText =
            selectedDate.toDateString() + " at " + selectedTime;

    }

    if (page === 3) {

        document.getElementById("finalDateTime").innerText =
            selectedDate.toDateString() + " at " + selectedTime;

        document.getElementById("finalService").innerText =
            "Service: " + selectedService;

        document.getElementById("finalPrice").innerText =
            "£" + selectedPrice;

    }

    document.querySelectorAll(".booking-page").forEach(function(p) {
        p.classList.remove("active");
    });

    document.getElementById("page" + page).classList.add("active");

}


// make calander

function createCalendar() {

    let calendar = document.getElementById("calendar");

    calendar.innerHTML = "";

    let year = currentDate.getFullYear();
    let month = currentDate.getMonth();

    document.getElementById("monthName").innerText =
        currentDate.toLocaleString("en-GB", {
            month: "long",
            year: "numeric"
        });

    let firstDay = new Date(year, month, 1).getDay();

    //to mak emonday first day 
    firstDay = (firstDay + 6) % 7;

    let daysInMonth = new Date(year, month + 1, 0).getDate();

    let today = new Date();
    today.setHours(0, 0, 0, 0);

    let dayNames = ["M", "T", "W", "T", "F", "S", "S"];

    dayNames.forEach(function(day) {

        let heading = document.createElement("div");

        heading.innerText = day;
        heading.style.textAlign = "center";
        heading.style.fontWeight = "bold";

        calendar.appendChild(heading);

    });

    for (let i = 0; i < firstDay; i++) {

        calendar.appendChild(document.createElement("div"));

    }

    for (let day = 1; day <= daysInMonth; day++) {

        let button = document.createElement("button");

        button.innerText = day;

        let date = new Date(year, month, day);

        if (date < today) {

            button.disabled = true;

        }

        button.onclick = function() {

            selectedDate = date;

            selectedTime = null;

            document.querySelectorAll(".calendar button").forEach(function(b) {
                b.classList.remove("selected");
            });

            button.classList.add("selected");

            document.getElementById("selectedDateText").innerText =
                date.toDateString();

            createTimes();

        };

        if (selectedDate &&
            selectedDate.getFullYear() === year &&
            selectedDate.getMonth() === month &&
            selectedDate.getDate() === day) {

            button.classList.add("selected");

        }

        calendar.appendChild(button);

    }

}


function changeMonth(amount) {

    let newDate = new Date(currentDate);

    newDate.setMonth(newDate.getMonth() + amount);

    let today = new Date();
    today.setDate(1);

    if (newDate < today) {
        return;
    }

    currentDate = newDate;

    selectedDate = null;
    selectedTime = null;

    document.getElementById("selectedDateText").innerText =
        "Select a date first";

    document.getElementById("times").innerHTML = "";

    createCalendar();

}


// time picker thingy

function createTimes() {

    let times = document.getElementById("times");

    times.innerHTML = "";

    let availableTimes = [
        "09:00",
        "10:00",
        "11:00",
        "12:00",
        "13:00",
        "14:00",
        "15:00",
        "16:00",
        "17:00"
    ];

    availableTimes.forEach(function(time) {

        let button = document.createElement("button");

        button.innerText = time;

        button.onclick = function() {

            selectedTime = time;

            document.querySelectorAll(".times button").forEach(function(b) {
                b.classList.remove("selected");
            });

            button.classList.add("selected");

        };

        times.appendChild(button);

    });

}


// for the boxes so they can select a service

function selectService(card, service, price) {

    selectedService = service;
    selectedPrice = price;

    document.querySelectorAll(".service-card").forEach(function(c) {
        c.classList.remove("selected");
    });

    card.classList.add("selected");

}


// start the calander

createCalendar();
