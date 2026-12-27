import { initTheme } from './js/theme.js?v=5';
import { initAnimations } from './js/animation.js?v=5';
import { initNavigation } from './js/navigation.js?v=5';

import { initTerminal } from './js/terminal.js?v=6';
import { initChatbot } from './js/chatbot.js?v=6';
import { initDashboard } from './js/dashboard.js?v=5';
import { initRadar } from './js/radar.js?v=5';
import { initProjects } from './js/projects.js?v=7';
import { initContact } from './js/contact.js?v=5';
import { initTimeline } from './js/timeline.js?v=6';
import { initSkills } from './js/skills.js?v=6';
import { initBlog } from './js/blog.js?v=6';
import { initCoding } from './js/coding.js?v=6';
import { initEffects } from './js/effects.js?v=8';
import { initCanvas } from './js/canvas.js?v=1';
import { initTypewriter } from './js/typewriter.js?v=1';

document.addEventListener('DOMContentLoaded', async () => {
  // Asynchronously load all modular HTML sections
  await loadPartials();

  // Initialize scripts once DOM nodes are fully injected
  initTheme();
  initAnimations();
  initNavigation();

  initTerminal();
  initChatbot();
  initDashboard();
  initRadar();
  initProjects();
  initContact();
  initTimeline();
  initSkills();
  initBlog();
  initCoding();
  initEffects();
  initCanvas();
  initTypewriter();
});

async function loadPartials() {
  const elements = document.querySelectorAll('[data-include]');
  const promises = Array.from(elements).map(async (el) => {
    const url = el.getAttribute('data-include');
    try {
      // Append cache buster to bypass aggressive browser caching of partial files
      const response = await fetch(url + '?v=' + Date.now());
      if (response.ok) {
        const html = await response.text();
        const doc = new DOMParser().parseFromString(html, 'text/html');
        const fragment = document.createDocumentFragment();
        while (doc.body.firstChild) {
          fragment.appendChild(doc.body.firstChild);
        }
        el.parentNode.replaceChild(fragment, el);
      } else {
        console.error(`Error loading HTML partial: ${url}`);
      }
    } catch (e) {
      console.error(`Fetch error loading: ${url}`, e);
    }
  });
  await Promise.all(promises);
}
