
const jsConfetti = new JSConfetti();

//  -- Reservation logic --
const dateInput = document.getElementById('day');
const reservationForm = document.getElementById('reservationForm');
const reservationMessage = document.getElementById('reservationMessage');

//Prevent past dates
const currentDate = new Date();
const formattedDate = currentDate.toISOString().slice(0, 16);
dateInput.setAttribute('min', formattedDate);

//triggers when the user clicks the "Submit" button
reservationForm.addEventListener('submit', function(event) {
    event.preventDefault(); 

    const firstName = document.getElementById('fname').value.trim();
    const reservationValue = dateInput.value;

    //checking for empty fields
    if (!firstName || !reservationValue) {
        showMessage('Please fill in both your name and a reservation date.', 'red');
        return;
    }

    const resDate = new Date(reservationValue);
    const dayOfWeek = resDate.getDay();
    const hours = resDate.getHours();

    //Checking operating hours
    if (dayOfWeek >= 1 && dayOfWeek <= 5) {
        if (hours < 6 || hours >= 15) {
            showMessage('Please choose a time between 6:00 AM and 3:00 PM (Weekdays).', 'red');
            return;
        }
    }
    if (dayOfWeek === 0 || dayOfWeek === 6) {
        if (hours < 8 || hours >= 15) {
            showMessage('Please choose a time between 8:00 AM and 3:00 PM (Weekends).', 'red');
            return;
        }
    }

    const formattedReservationDate = resDate.toLocaleString();
    showMessage(`Thank you, ${firstName}! Your reservation is confirmed for ${formattedReservationDate}.`, 'green');

    jsConfetti.addConfetti({
        confettiColors: ['hsla(310, 80%, 83%, 1.00)', 'rgba(43, 64, 253, 1)', '#ff9', 'rgba(255, 51, 51, 1)'],
        confettiCount: 100,
        confettiRadius: 6,
    });

    reservationForm.reset();
});

// Helper function for messages
function showMessage(text, color) {
    reservationMessage.innerHTML = `<p style="color: ${color}; background-color: white; padding: 10px; margin: 0 auto; font-family: Arial, sans-serif; max-width: 300px; border: 1px solid ${color};">${text}</p>`;
}


//newsletter stuff
const newsletterMessage = document.getElementById('newsletterMessage');
const newsletterForm = document.getElementById('newsletterEmail');

newsletterForm.addEventListener('submit', function(event) {
    event.preventDefault();
    
    const emailValue = document.getElementById('email').value;

    if(emailValue) {
        output('Thank you for joining our newsletter!');
        newsLetterForm.reset();
    }

});

function output(text) {
    newsletterMessage.innerHTML = `<p style="border: 1px solid black; color: black; font-family: Arial, sans-serif;">${text}</p>`;
}



