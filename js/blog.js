export async function initBlog() {
  const blogGrid = document.getElementById('blogGrid');
  const reader = document.getElementById('blogReader');
  
  if (!blogGrid || !reader) return;

  const readerClose = document.querySelector('.blog-reader-close');
  const rTitle = document.getElementById('readerTitle');
  const rDate = document.getElementById('readerDate');
  const rTime = document.getElementById('readerTime');
  const rContent = document.getElementById('readerContent');

  try {
    // Fetch posts from JSON file (append Date to avoid aggressive caching during dev)
    const res = await fetch('js/posts.json?v=' + Date.now());
    if (!res.ok) throw new Error('Failed to load posts');
    const posts = await res.json();

    // Populate grid
    posts.forEach((post, index) => {
      const delay = index * 1; // staggering fade up
      const card = document.createElement('div');
      card.className = `blog-card neon-card corner-frame fade-up delay-${delay}`;
      card.innerHTML = `
        <div class="blog-card-meta">
          <span class="blog-card-date">${post.date}</span>
          <span>${post.readTime}</span>
        </div>
        <h3 class="blog-card-title">${post.title}</h3>
        <p class="blog-card-excerpt">${post.excerpt}</p>
        <div class="blog-read-more">
          Read post
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </div>
      `;

      card.addEventListener('click', () => openReader(post));
      blogGrid.appendChild(card);
    });

    // Observe newly added dynamic elements so they fade up
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    
    blogGrid.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

  } catch (e) {
    console.error("Blog load error:", e);
    blogGrid.innerHTML = '<p style="color:var(--muted-fg)">Dev log entries are currently unavailable.</p>';
  }

  // Reader Modal Logic
  function openReader(post) {
    rTitle.textContent = post.title;
    rDate.textContent = post.date;
    rTime.textContent = post.readTime;
    rContent.innerHTML = post.content;
    
    reader.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeReader() {
    reader.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (readerClose) readerClose.addEventListener('click', closeReader);
  reader.addEventListener('click', (e) => {
    if (e.target === reader) closeReader();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && reader.classList.contains('active')) closeReader();
  });
}
