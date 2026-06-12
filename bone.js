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
  const splitTarget = document.querySelectorAll('.split-text-container');

  // 1. Check if the NodeList actually has elements in it
  if (splitTarget.length > 0) {
    const splitOptions = {
      root: null, 
      rootMargin: "0px 0px -50% 0px", 
      threshold: 0 
    };

    const splitObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target); 
        }
      });
    }, splitOptions);

    // 2. Loop through each container and observe them individually
    splitTarget.forEach(container => {
      splitObserver.observe(container);
    });
  }

});