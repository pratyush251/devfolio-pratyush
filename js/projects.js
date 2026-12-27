export function initProjects() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      projectCards.forEach(card => {
        if (filter === 'all' || card.dataset.category.includes(filter)) {
          card.classList.remove('hidden');
          setTimeout(() => card.classList.remove('fade-out'), 10);
        } else {
          card.classList.add('fade-out');
          setTimeout(() => {
            if (card.classList.contains('fade-out')) {
              card.classList.add('hidden');
            }
          }, 400);
        }
      });
    });
  });

  // ====== Project Case Study Modal ======
  const projectDetails = {
    'InterviewForge': {
      category: 'AI / ML · Web App',
      tagline: 'Full-stack AI technical interview preparation platform powered by LangGraph multi-agent workflows, RAG resume analysis, and live feedback.',
      stats: [
        { value: 'Multi-Agent', label: 'LangGraph' },
        { value: 'RAG', label: 'Resume Parsing' },
        { value: 'SSE', label: 'Live Streaming' }
      ],
      challenges: 'Coordinating multi-agent interviewer flows while parsing uploaded resumes, identifying skill gaps against company rubrics, and streaming real-time feedback with low latency.',
      highlights: [
        'Simulated technical interviews with adaptive follow-up questions',
        'Personalized day-by-day study roadmaps based on resume gap analysis',
        'Interactive readiness analytics built with Recharts',
        'FastAPI backend paired with a Next.js 14 frontend and Monaco code editor'
      ],
      tech: ['Next.js', 'React', 'FastAPI', 'LangGraph', 'RAG', 'Groq'],
      github: 'https://github.com/pratyush251/InterviewForge',
      live: '#'
    },
    'FinSight': {
      category: 'Web App · AI / ML',
      tagline: 'AI-powered personal finance and wealth management platform with multi-currency tracking, receipt scanning, and automated monthly insights.',
      stats: [
        { value: '150+', label: 'Currencies' },
        { value: 'AI', label: 'Receipt Scan' },
        { value: 'Cron', label: 'Monthly Reports' }
      ],
      challenges: 'Designing a clean, type-safe financial ledger supporting live currency conversion, automated alerting, and scheduled AI-generated spending summaries.',
      highlights: [
        'Multi-currency account tracking with live conversion rates',
        'AI receipt scanning to extract merchant, date, and amount automatically',
        'Automated monthly financial reports and real-time budget alerts',
        'Built with Next.js App Router, PostgreSQL, Prisma, and Clerk auth'
      ],
      tech: ['Next.js', 'React', 'PostgreSQL', 'Prisma', 'Gemini API', 'Tailwind CSS'],
      github: 'https://github.com/pratyush251/FinSight',
      live: '#'
    },
    'StreamGuard': {
      category: 'Backend · AI / ML',
      tagline: 'Real-time e-commerce clickstream analytics and dual-tier fraud detection pipeline using Apache Kafka, MongoDB, and ML inference.',
      stats: [
        { value: 'Kafka', label: 'KRaft Stream' },
        { value: 'ML', label: 'Fraud Radar' },
        { value: 'Live', label: 'Dashboard' }
      ],
      challenges: 'Building a low-latency event pipeline capable of deduplicating clickstream events in flight, combining heuristic checks with ML scoring, and serving live aggregations.',
      highlights: [
        'High-throughput ingestion via Apache Kafka (KRaft mode)',
        'In-flight deduplication, schema validation, and UTC normalization',
        'Hybrid fraud scoring using velocity rules, Isolation Forest, and Random Forest',
        'Compound-indexed MongoDB storage powering a live Streamlit & Plotly dashboard'
      ],
      tech: ['Python', 'Apache Kafka', 'MongoDB', 'Scikit-Learn', 'Streamlit', 'Docker'],
      github: 'https://github.com/pratyush251/StreamGuard',
      live: '#'
    }
  };

  const modal = document.getElementById('projectModal');
  const modalBody = document.getElementById('projectModalBody');
  const modalClose = document.querySelector('.project-modal-close');

  if (!modal || !modalBody) return;

  projectCards.forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.project-link')) return;
      const title = card.querySelector('h3')?.textContent.trim();
      const details = projectDetails[title];
      if (!details) return;

      modalBody.innerHTML = buildModalContent(title, details);
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
  });

  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  function buildModalContent(title, d) {
    const statsHtml = d.stats.map(s => `
      <div class="modal-stat">
        <div class="modal-stat-value">${s.value}</div>
        <div class="modal-stat-label">${s.label}</div>
      </div>
    `).join('');

    const highlightsHtml = d.highlights.map(h => `<li>${h}</li>`).join('');
    const techHtml = d.tech.map(t => `<span class="modal-tech-item">${t}</span>`).join('');
    const liveLink = d.live && d.live !== '#'
      ? `<a href="${d.live}" target="_blank" rel="noreferrer" class="modal-link modal-link-secondary">Live Demo</a>`
      : '';

    return `
      <div class="modal-header">
        <div class="modal-tags">
          <span class="modal-tag">${d.category}</span>
        </div>
        <h2 class="modal-title">${title}</h2>
        <p class="modal-subtitle">${d.tagline}</p>
      </div>

      <div class="modal-stats">${statsHtml}</div>

      <div class="modal-section">
        <h3 class="modal-section-title">Key Highlights</h3>
        <ul class="modal-highlights">${highlightsHtml}</ul>
      </div>

      <div class="modal-section">
        <h3 class="modal-section-title">Challenges & Solutions</h3>
        <p>${d.challenges}</p>
      </div>

      <div class="modal-section">
        <h3 class="modal-section-title">Tech Stack</h3>
        <div class="modal-tech-grid">${techHtml}</div>
      </div>

      <div class="modal-links">
        <a href="${d.github}" target="_blank" rel="noreferrer" class="modal-link modal-link-primary">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
          View Source
        </a>
        ${liveLink}
      </div>
    `;
  }
}
