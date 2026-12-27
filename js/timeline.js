export function initTimeline() {
  const progressLine = document.getElementById('timelineProgress');
  const items = document.querySelectorAll('.timeline-item');
  const container = document.querySelector('.timeline-container');
  
  if (!progressLine || !items.length || !container) return;

  function updateTimeline() {
    const containerRect = container.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    
    // Calculate how far down the user has scrolled past the top of the container
    // We add half the window height so the line progresses as items reach the middle of the screen
    let scrollPos = windowHeight / 2 - containerRect.top;
    
    // Constrain the progress
    let progressPercentage = (scrollPos / containerRect.height) * 100;
    progressPercentage = Math.max(0, Math.min(100, progressPercentage));
    
    progressLine.style.height = `${progressPercentage}%`;

    // Activate individual dots based on scroll position
    items.forEach(item => {
      const itemRect = item.getBoundingClientRect();
      const itemMiddle = itemRect.top + itemRect.height / 2;
      
      // If the middle of the item is above the middle of the viewport
      if (itemMiddle < windowHeight / 2 + 50) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });
  }

  window.addEventListener('scroll', updateTimeline, { passive: true });
  // Initial check
  setTimeout(updateTimeline, 100);
}
