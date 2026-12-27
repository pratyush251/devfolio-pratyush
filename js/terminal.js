export function initTerminal() {
  const terminalInput = document.getElementById('terminalInput');
  const terminalBody = document.getElementById('terminalBody');
  let gameState = { active: false, target: 0, attempts: 0 };

  const commands = {
    help: () => `Available commands:
  whoami     — who I am
  skills     — my tech stack
  projects   — featured projects
  contact    — get in touch
  social     — social links
  cat <file> — read a file (try: cat education.md)
  theme      — change theme (try: theme light/dark)
  coding     — LeetCode stats
  game       — play a quick guessing game
  clear      — clear terminal
  echo <msg> — echo a message`,
    whoami: () => 'pratyush kumar singh — 4th-year cse student & software developer',
    skills: () => `Languages : Java / Python / C / JavaScript / SQL
Frontend  : React.js / Next.js / HTML5 / CSS3 / Tailwind CSS
Backend   : FastAPI / Node.js / Express.js / REST APIs
AI & ML   : LLMs / RAG / Vector Database / Machine Learning
Databases : PostgreSQL / MongoDB / Redis
DevOps    : Git / GitHub / Docker / GitHub Actions / VS Code`,
    projects: () => `★ InterviewForge — AI technical interview platform (LangGraph + RAG)
★ FinSight       — AI personal finance & wealth management app
★ StreamGuard    — Real-time Kafka clickstream analytics & fraud detection`,
    coding: () => `★ LeetCode: 99+ Solved (@Pratyush_Singh_)
  https://leetcode.com/u/Pratyush_Singh_/`,
    contact: () => `Email   : pratyush13032006@gmail.com
Phone   : +91 8789464246
GitHub  : github.com/pratyush251
LinkedIn: linkedin.com/in/pratyush-singh-32a474189/`,
    social: () => `GitHub   → github.com/pratyush251
LinkedIn → linkedin.com/in/pratyush-singh-32a474189/
LeetCode → leetcode.com/u/Pratyush_Singh_/`,
    clear: () => '__CLEAR__',
  };

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  if (terminalInput && terminalBody) {
    terminalInput.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return;
      const value = terminalInput.value.trim();
      if (!value) return;

      const inputLine = terminalInput.closest('.terminal-input-line');
      const cmdLine = document.createElement('div');
      cmdLine.className = 'terminal-line';
      cmdLine.innerHTML = `<span class="terminal-prompt">$</span><span class="terminal-cmd">${escapeHtml(value)}</span>`;
      terminalBody.insertBefore(cmdLine, inputLine);

      if (gameState.active) {
        const guess = parseInt(value, 10);
        let output = "";
        if (isNaN(guess) || guess < 1000 || guess > 9999) {
          output = "Error: Input must be a valid 4-digit number (1000 - 9999).";
        } else {
          gameState.attempts++;
          if (guess === gameState.target) {
            output = `Guessed it! The code was ${gameState.target}.`;
            gameState.active = false;
          } else if (gameState.attempts >= 6) {
            output = `Out of attempts! The code was ${gameState.target}.`;
            gameState.active = false;
          } else {
            const hint = guess < gameState.target ? "HIGHER" : "LOWER";
            output = `Try ${hint}. (${6 - gameState.attempts} attempts remaining)`;
          }
        }
        const outLine = document.createElement('div');
        outLine.className = 'terminal-line';
        outLine.innerHTML = `<span class="terminal-output">&gt;</span><span class="terminal-output">${output.replace(/\n/g, '<br/>')}</span>`;
        terminalBody.insertBefore(outLine, inputLine);
        terminalInput.value = '';
        terminalBody.scrollTop = terminalBody.scrollHeight;
        return;
      }

      const parts = value.toLowerCase().split(' ');
      const cmd = parts[0];

      let output;
      if (cmd === 'echo') {
        output = escapeHtml(value.slice(5));
      } else if (cmd === 'clear') {
        const lines = terminalBody.querySelectorAll('.terminal-line');
        lines.forEach(l => l.remove());
        terminalInput.value = '';
        return;
      } else if (cmd === 'cat') {
        const file = parts[1];
        if (file === 'education.md') output = 'B.E. in Computer Science & Engineering\nBangalore Institute of Technology (2023 - Present)\nCGPA: 7.78\n\nClass XII (CBSE): Holy Mission Sr. Sec. School, Patna — 87.3%\nClass X (CBSE): Kendriya Vidyalaya Kankarbagh, Patna — 91%';
        else if (file === 'experience.md') output = '4th-Year CSE Student & Aspiring SDE\nBuilding scalable full-stack and AI-powered applications using FastAPI, React, Next.js, and LLMs.';
        else if (file === 'bio.md') output = 'B.E. CSE @ Bangalore Institute of Technology · Full-Stack & AI';
        else if (!file) output = 'Usage: cat <file>';
        else output = `cat: ${escapeHtml(file)}: No such file or directory`;
      } else if (cmd === 'theme') {
        const t = parts[1];
        if (t === 'light' || t === 'dark') {
          document.documentElement.setAttribute('data-theme', t);
          localStorage.setItem('pratyush-portfolio-theme', t);
          output = `Theme switched to ${t} mode.`;
        } else {
          output = 'Usage: theme light | theme dark';
        }
      } else if (cmd === 'game') {
        gameState.active = true;
        gameState.target = 1000 + Math.floor(Math.random() * 9000);
        gameState.attempts = 0;
        output = `Guess the 4-digit number (1000 - 9999). You have 6 attempts.`;
      } else if (commands[cmd]) {
        output = commands[cmd]();
      } else {
        output = `zsh: command not found: ${escapeHtml(cmd)}. Type 'help' for commands.`;
      }

      const outLine = document.createElement('div');
      outLine.className = 'terminal-line';
      outLine.innerHTML = `<span class="terminal-output">&gt;</span><span class="terminal-output">${output.replace(/\n/g, '<br/>')}</span>`;
      terminalBody.insertBefore(outLine, inputLine);

      terminalInput.value = '';
      terminalBody.scrollTop = terminalBody.scrollHeight;
    });
  }
}
