export function initContributions() {
  const grid = document.getElementById('contribGrid');
  if (!grid) return;

  const weeks = 52;
  let totalContribs = 0;

  function seededRandom(seed) {
    let x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
  }

  for (let w = 0; w < weeks; w++) {
    const weekCol = document.createElement('div');
    weekCol.className = 'contrib-week';

    for (let d = 0; d < 7; d++) {
      const cell = document.createElement('div');
      cell.className = 'contrib-cell';

      const rand = seededRandom(w * 7 + d + 42);
      let level = 0;
      if (rand > 0.55) level = 1;
      if (rand > 0.72) level = 2;
      if (rand > 0.85) level = 3;
      if (rand > 0.93) level = 4;

      if (level > 0) {
        cell.setAttribute('data-level', level);
        totalContribs += level * 2;
      }
      weekCol.appendChild(cell);
    }
    grid.appendChild(weekCol);
  }

  const countEl = document.getElementById('contribCount');
  if (countEl) {
    let current = 0;
    const target = totalContribs;
    const duration = 1500;
    const start = performance.now();

    function animateCount(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      current = Math.round(eased * target);
      countEl.textContent = current.toLocaleString();
      if (progress < 1) requestAnimationFrame(animateCount);
    }
    requestAnimationFrame(animateCount);
  }

  // ─── Recent Activity Log Logic ───
  const logTerminal = document.getElementById('activityLogTerminal');
  if (logTerminal) {
    const logs = [
      { time: "Just now", action: "commit", text: "InterviewForge: improved RAG resume gap scoring pipeline" },
      { time: "5m ago", action: "deploy", text: "FinSight: added automated monthly report summary formatting" },
      { time: "23m ago", action: "build", text: "StreamGuard: Kafka consumer validation checks passed" },
      { time: "1h ago", action: "commit", text: "devfolio-pratyush: simplified theme and color palette" },
      { time: "3h ago", action: "push", text: "pushed updates to pratyush251/StreamGuard (main)" },
      { time: "5h ago", action: "release", text: "published InterviewForge v1.0" }
    ];

    function renderLogs() {
      logTerminal.innerHTML = '';
      logs.forEach(log => {
        const line = document.createElement('div');
        line.className = 'activity-log-line';
        line.innerHTML = `
          <span class="activity-log-time">[${log.time}]</span>
          <span class="activity-log-action">${log.action}:</span>
          <span class="activity-log-msg">${log.text}</span>
        `;
        logTerminal.appendChild(line);
      });
    }

    renderLogs();

    // Push new simulated events periodically
    const mockEvents = [
      { action: "commit", text: "StreamGuard: updated Isolation Forest threshold tuning" },
      { action: "build", text: "ESLint metrics clean: 0 warnings, 0 errors" },
      { action: "deploy", text: "FinSight dashboard updated with latest spending charts" },
      { action: "push", text: "InterviewForge: refined LangGraph interviewer prompts" },
      { action: "api", text: "FastAPI health check passed with low latency" }
    ];

    setInterval(() => {
      const randomEvent = mockEvents[Math.floor(Math.random() * mockEvents.length)];
      // Push event to top, pop oldest
      logs.unshift({
        time: "Just now",
        action: randomEvent.action,
        text: randomEvent.text
      });
      
      // Update relative time strings on older logs
      for (let i = 1; i < logs.length; i++) {
        if (logs[i].time === "Just now") logs[i].time = "1m ago";
        else if (logs[i].time === "1m ago") logs[i].time = "2m ago";
        else if (logs[i].time === "2m ago") logs[i].time = "5m ago";
      }

      if (logs.length > 7) logs.pop();
      renderLogs();
      logTerminal.scrollTop = 0; // lock to top
    }, 10000);
  }
}
