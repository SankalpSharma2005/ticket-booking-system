const movieSelect = document.getElementById('movie');
const dateInput = document.getElementById('date');
const ticketCountInput = document.getElementById('ticketCount');
const seatGrid = document.getElementById('seatGrid');
const summaryMovie = document.getElementById('summaryMovie');
const summaryDate = document.getElementById('summaryDate');
const summarySeats = document.getElementById('summarySeats');
const summaryTotal = document.getElementById('summaryTotal');
const bookButton = document.getElementById('bookButton');
const ticketsButton = document.getElementById('ticketsButton');
const ticketList = document.getElementById('ticketList');

const rows = ['A', 'B', 'C', 'D', 'E'];
const seatsPerRow = 6;
const pricePerSeat = 18;

const bookedSeats = new Set(['A2', 'B4', 'C1', 'D5', 'E3']);
const selectedSeats = new Set();
const bookedTickets = [];

function renderBookedTickets() {
  if (!bookedTickets.length) {
    ticketList.innerHTML = '<div class="ticket-item"><strong>No tickets booked yet.</strong></div>';
    return;
  }

  ticketList.innerHTML = bookedTickets
    .map(
      (booking) => `
        <div class="ticket-item">
          <strong>${booking.movie}</strong>
          <span>${booking.date}</span>
          <small>Seats: ${booking.seats.join(', ')}</small>
        </div>
      `
    )
    .join('');
}

function renderSeats() {
  seatGrid.innerHTML = '';

  rows.forEach((row) => {
    for (let i = 1; i <= seatsPerRow; i += 1) {
      const seatName = row + i;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'seat';
      button.textContent = seatName;
      button.setAttribute('aria-label', `Seat ${seatName}`);

      if (bookedSeats.has(seatName)) {
        button.classList.add('booked');
        button.disabled = true;
      }

      if (selectedSeats.has(seatName)) {
        button.classList.add('selected');
      }

      button.addEventListener('click', () => {
        if (bookedSeats.has(seatName)) return;

        if (selectedSeats.has(seatName)) {
          selectedSeats.delete(seatName);
        } else {
          const maxSeats = Number(ticketCountInput.value) || 1;
          if (selectedSeats.size >= maxSeats) {
            alert(`You can select up to ${maxSeats} tickets.`);
            return;
          }
          selectedSeats.add(seatName);
        }

        renderSeats();
        updateSummary();
      });

      seatGrid.appendChild(button);
    }
  });
}

function updateSummary() {
  const movie = movieSelect.value;
  const date = dateInput.value || 'No date selected';
  const count = selectedSeats.size;
  const total = count * pricePerSeat;

  summaryMovie.textContent = movie;
  summaryDate.textContent = date;
  summarySeats.textContent = `${count} seat${count === 1 ? '' : 's'}`;
  summaryTotal.textContent = `$${total}`;
}

movieSelect.addEventListener('change', updateSummary);
dateInput.addEventListener('change', updateSummary);
ticketCountInput.addEventListener('input', () => {
  const maxSeats = Number(ticketCountInput.value) || 1;
  if (selectedSeats.size > maxSeats) {
    while (selectedSeats.size > maxSeats) {
      const firstSeat = [...selectedSeats][0];
      selectedSeats.delete(firstSeat);
    }
  }
  renderSeats();
  updateSummary();
});

bookButton.addEventListener('click', () => {
  if (!selectedSeats.size) {
    alert('Please select at least one seat.');
    return;
  }

  const selectedList = [...selectedSeats].sort();
  const booking = {
    movie: movieSelect.value,
    date: dateInput.value || 'No date selected',
    seats: selectedList,
  };

  bookedTickets.push(booking);
  selectedList.forEach((seat) => bookedSeats.add(seat));

  alert(`Booking confirmed for ${selectedList.length} ticket(s) at ${booking.movie} on ${booking.date}. Seats: ${selectedList.join(', ')}`);
  selectedSeats.clear();
  renderBookedTickets();
  ticketList.classList.remove('hidden');
  renderSeats();
  updateSummary();
});

ticketsButton.addEventListener('click', () => {
  renderBookedTickets();
  ticketList.classList.toggle('hidden');
});

renderBookedTickets();
renderSeats();
updateSummary();
