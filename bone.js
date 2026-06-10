document.addEventListener("DOMContentLoaded", () => {
  
  // ========================================================
  // 1. ORIGINAL CODE: For '.trans' elements
  // ========================================================
  const textElements = document.querySelectorAll('.trans');

  const transOptions = {
    root: null, 
    threshold: 0.5 // Triggers when 50% of the element is visible
  };

  const transObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Stop observing this specific element once it has animated
        observer.unobserve(entry.target); 
      }
    });
  }, transOptions);

  // Loop through each .trans element and observe it
  textElements.forEach(element => {
    transObserver.observe(element);
  });


  // ========================================================
  // 2. NEW CODE: For the '.split-text-container' at the bottom
  // ========================================================
  const splitTarget = document.querySelector('.split-text-container');

  // Only run this part if the split-text element actually exists on the current page
  if (splitTarget) {
    const splitOptions = {
      root: null, 
      rootMargin: "0px 0px -50% 0px", // Triggers precisely when element hits half the screen
      threshold: 0 
    };

    const splitObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          // Stop observing the split text container once animated
          observer.unobserve(entry.target); 
        }
      });
    }, splitOptions);

    // Observe the split text container
    splitObserver.observe(splitTarget);
  }

});