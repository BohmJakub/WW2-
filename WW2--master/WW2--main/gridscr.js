const gridContainer = document.getElementById('gridContainer');
const btn3 = document.getElementById('btn3');
const btn2 = document.getElementById('btn2');

btn3.addEventListener('click', () => {
  gridContainer.classList.remove('two-columns');
  gridContainer.classList.add('three-columns');
});

btn2.addEventListener('click', () => {
  gridContainer.classList.remove('three-columns');
  gridContainer.classList.add('two-columns');
});


const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
        // Optional: Uncomment to only animate once
        // observer.unobserve(entry.target);
      }

      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        observer.unobserve(entry.target); // Optional: stops observing once it's shown
      }

    });
  }, {
    threshold: 0.1
  });

  document.querySelectorAll('.item').forEach((el) => {
    observer.observe(el);
  });

  document.querySelectorAll('.item').forEach(item => {
    observer.observe(item);
  });






document.addEventListener('DOMContentLoaded', function () {
const buttons = document.querySelectorAll('.toggle-btn');

buttons.forEach(button => {
  button.addEventListener('click', function () {
    const targetId = this.getAttribute('data-target');
    const targetPopup = document.getElementById(targetId);

    if (targetPopup) {
      // Toggle visibility
      const isVisible = targetPopup.style.display === 'block';
      targetPopup.style.display = isVisible ? 'none' : 'block';
    }
  });
});
});


document.addEventListener("DOMContentLoaded", function () {
const slideshows = document.querySelectorAll(".slideshow");

slideshows.forEach((slideshow) => {
  const images = slideshow.querySelectorAll("img");
  let currentIndex = 0;

  setInterval(() => {
    images[currentIndex].style.display = "none";  // Hide current
    currentIndex = (currentIndex + 1) % images.length;  // Next index
    images[currentIndex].style.display = "block";  // Show next
  }, 2000);  // Change every 2 seconds
});
});






