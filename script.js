  document.addEventListener('DOMContentLoaded', function () {
    new Splide('.splide', {
      type: 'loop',
      perPage: 3,
      gap: '20px',
      autoplay: true,
      breakpoints: {
        768: { perPage: 1 },
        1024: { perPage: 2 },
      },
    }).mount();
  });

  function openModal(city) {
    document.getElementById("modalOverlay").style.display = "block";
    document.getElementById("ticketModal").style.display = "block";
    document.getElementById("modalTitle").innerHTML = '<i class="fa-solid fa-suitcase"></i> Tickets for ' + city;
  }

  function closeModal() {
    document.getElementById("modalOverlay").style.display = "none";
    document.getElementById("ticketModal").style.display = "none";
  }
  function toogleMenu(){
    getElementById("navMenu").classList.toogle("show");
  }
