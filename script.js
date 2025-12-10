let currentSlide = 0;
  const slider = document.getElementById("slider");
  const totalSlides = document.querySelectorAll(".slide").length;

  function updateSlide() {
    slider.style.transform = `translateX(-${currentSlide * 25}%)`;
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateSlide();
  }

  function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateSlide();
  }
