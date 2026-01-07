document.addEventListener('DOMContentLoaded', () => {

    // confetti
    let jsConfetti = null;
    if (typeof JSConfetti !== 'undefined') {
        jsConfetti = new JSConfetti();
    }

    // reservations
    const dateInput = document.getElementById('day');
    const reservationForm = document.getElementById('reservationForm');
    const reservationMessage = document.getElementById('reservationMessage');

    if (dateInput && reservationForm && reservationMessage) {

        // Prevent past dates
        const currentDate = new Date();
        const formattedDate = currentDate.toISOString().slice(0, 16);
        dateInput.setAttribute('min', formattedDate);

        reservationForm.addEventListener('submit', function (event) {
            event.preventDefault();

            const firstName = document.getElementById('fname').value.trim();
            const reservationValue = dateInput.value;

            if (!firstName || !reservationValue) {
                showReservationMessage('Please fill in both your name and a reservation date.', 'red');
                return;
            }

            const resDate = new Date(reservationValue);
            const dayOfWeek = resDate.getDay();
            const hours = resDate.getHours();

            // Operating hours
            if (dayOfWeek >= 1 && dayOfWeek <= 5 && (hours < 6 || hours >= 15)) {
                showReservationMessage('Please choose a time between 6:00 AM and 3:00 PM (Weekdays).', 'red');
                return;
            }

            if ((dayOfWeek === 0 || dayOfWeek === 6) && (hours < 8 || hours >= 15)) {
                showReservationMessage('Please choose a time between 8:00 AM and 3:00 PM (Weekends).', 'red');
                return;
            }

            const formattedReservationDate = resDate.toLocaleString();
            showReservationMessage(
                `Thank you, ${firstName}! Your reservation is confirmed for ${formattedReservationDate}.`, 'green');

            if (jsConfetti) {
                jsConfetti.addConfetti({
                    confettiColors: ['hsla(310, 80%, 83%, 1.00)', 'rgba(43, 64, 253, 1)', '#ff9', 'rgba(255, 51, 51, 1)'],
                    confettiCount: 100,
                    confettiRadius: 6,
                });
            }
            reservationForm.reset();
        });

        function showReservationMessage(text, color) {
            reservationMessage.innerHTML = `
                <p style="color:${color}; background:white; padding:10px; margin:0 auto;
                font-family:Arial,sans-serif; max-width:300px; border:1px solid ${color};">${text}
                </p>`;
        }
    }

    // newsletter
    const newsletterMessage = document.getElementById('newsletterMessage');
    const newsletterForm = document.getElementById('newsletterEmail');

    if (newsletterForm && newsletterMessage) {
        newsletterForm.addEventListener('submit', function (event) {
            event.preventDefault();

            const emailValue = document.getElementById('email').value;

            if (emailValue) {
                newsletterMessage.innerHTML = `
                    <p style="color:green; margin: 0 auto; color:black; font-family:Cambria,serif;">
                        Thank you for joining our newsletter!
                    </p>`;
                newsletterForm.reset();
            }
        });
    }

});
