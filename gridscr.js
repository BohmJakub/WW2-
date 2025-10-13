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
    const blurOverlay = document.querySelector('.blur-overlay');
 
    buttons.forEach(button => {
      button.addEventListener('click', function (e) {
        e.stopPropagation();
 
        const targetId = this.getAttribute('data-target');
        const popup = document.getElementById(targetId);
 
        if (!popup) return;
 
        // Show blur and popup
        blurOverlay.style.display = 'block';
        popup.style.display = 'block';
      });
    });
 
    // Clicking on blur overlay closes popup + blur
    blurOverlay.addEventListener('click', function () {
      blurOverlay.style.display = 'none';
 
      // Hide all popups
      document.querySelectorAll('.popup').forEach(popup => {
        popup.style.display = 'none';
      });
    });
 
    // Optional: pressing ESC closes popup + blur
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        blurOverlay.style.display = 'none';
        document.querySelectorAll('.popup').forEach(popup => {
          popup.style.display = 'none';
        });
      }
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


function organizeDivs(category) {
  const allItems = document.querySelectorAll('.item');
  
  allItems.forEach(item => {
    if (category === 'all') {
      item.style.display = 'block';
    } else if (item.classList.contains(category)) {
      item.style.display = 'block';
    } else {
      item.style.display = 'none';
    }
  });
}

window.addEventListener("load", () => {
  const intro = document.getElementById("intro");
  const main = document.getElementById("main-content");
  const video1 = document.getElementById("video1");
  const video2 = document.getElementById("video2");
  const introText = document.getElementById("intro-text");

  // Start with first video
  video1.classList.add("active");

  // When video1 ends, start video2
  video1.addEventListener("ended", () => {
    video1.classList.remove("active");
    video2.classList.add("active");
    video2.play();
  });

  // When video2 ends, show text, then fade out
  video2.addEventListener("ended", () => {
    video2.classList.remove("active");
    introText.classList.add("show");

    // Wait a few seconds before fade out
    setTimeout(() => {
      intro.classList.add("fade-out");
      setTimeout(() => {
        main.classList.add("show");
      }, 2000); // match fade transition
    }, 2000); // text display duration (2 seconds)
  });
});

