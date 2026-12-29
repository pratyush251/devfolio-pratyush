// ===================== CODING SECTION JS =====================

export function initCoding() {
  const totalEl = document.getElementById('lc-total-solved');
  if (!totalEl) return;

  async function fetchLeetCodeStats() {
    try {
      const statsRes = await fetch('https://alfa-leetcode-api.onrender.com/Pratyush_Singh_/solved').catch(() => null);

      if (statsRes && statsRes.ok) {
        const stats = await statsRes.json();
        if (stats.solvedProblem !== undefined) totalEl.textContent = stats.solvedProblem;

        const easyEl = document.getElementById('lc-easy-solved');
        if (easyEl && stats.easySolved !== undefined) easyEl.textContent = stats.easySolved;

        const medEl = document.getElementById('lc-medium-solved');
        if (medEl && stats.mediumSolved !== undefined) medEl.textContent = stats.mediumSolved;

        const hardEl = document.getElementById('lc-hard-solved');
        if (hardEl && stats.hardSolved !== undefined) hardEl.textContent = stats.hardSolved;

        const lcTotal = 3300;
        const totalProgress = stats.solvedProblem ? (stats.solvedProblem / lcTotal) * 100 : 3;
        const progressCircle = document.querySelector('.lc-progress');
        if (progressCircle) {
          progressCircle.style.strokeDasharray = `${totalProgress}, 100`;
        }

        const easyBar = document.getElementById('lc-easy-bar');
        const medBar = document.getElementById('lc-medium-bar');
        const hardBar = document.getElementById('lc-hard-bar');

        if (easyBar && stats.easySolved) easyBar.style.width = `${(stats.easySolved / 818) * 100}%`;
        if (medBar && stats.mediumSolved) medBar.style.width = `${(stats.mediumSolved / 1700) * 100}%`;
        if (hardBar && stats.hardSolved) hardBar.style.width = `${(stats.hardSolved / 700) * 100}%`;
      }
    } catch (err) {
      console.warn('Failed to fetch LeetCode stats dynamically:', err);
    }
  }

  fetchLeetCodeStats();
}
