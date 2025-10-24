function loadAboutPage() {
      // Simulate loading the about page (replace with actual link)
      window.location.href = "about.html"; // Make sure 'about.html' exists
    }

 const slider = document.getElementById('testimonialSlider');
    const slides = document.querySelectorAll('.testimonial');
    let index = 0;

    function showNextTestimonial() {
      index++;
      if (index >= slides.length) {
        index = 0;
      }
      slider.style.transform = `translateX(-${index * 100}%)`;
    }

    // Auto-slide every 10 seconds
    setInterval(showNextTestimonial, 10000);

    // JavaScript: open/close embed viewer
    function toggleEmbed(id) {
      const embed = document.getElementById(`embed${id}`);
      const allEmbeds = document.querySelectorAll('.embed-container');

      // Close all others
      allEmbeds.forEach(el => {
        if (el !== embed) el.style.display = 'none';
      });

      // Toggle current
      embed.style.display = embed.style.display === 'block' ? 'none' : 'block';
    }

    // Simple form feedback simulation
    const form = document.getElementById('contactForm');
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      alert('Thank you! Your inquiry has been received. We’ll get back to you shortly.');
      form.reset();
    });

    function subscribeUser() {
  alert("🎉 Thank you for subscribing to our newsletter!");
  return false; // prevent page reload