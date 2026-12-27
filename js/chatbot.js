export function initChatbot() {
  const aiChatToggle = document.getElementById('aiChatToggle');
  const aiChatWindow = document.getElementById('aiChatWindow');
  const aiChatMessages = document.getElementById('aiChatMessages');
  const aiChatInput = document.getElementById('aiChatInput');
  const aiChatSendBtn = document.getElementById('aiChatSendBtn');
  const chipsContainer = document.getElementById('aiChatChips');

  if (aiChatToggle && aiChatWindow && aiChatMessages && aiChatInput && aiChatSendBtn) {
    const chatIcon = aiChatToggle.querySelector('.chat-icon');
    const closeIcon = aiChatToggle.querySelector('.close-icon');

    aiChatToggle.addEventListener('click', () => {
      const isActive = aiChatWindow.classList.toggle('active');
      if (isActive) {
        chatIcon.style.display = 'none';
        closeIcon.style.display = 'block';
        aiChatInput.focus();
      } else {
        chatIcon.style.display = 'block';
        closeIcon.style.display = 'none';
      }
    });

    const intents = [
      {
        patterns: [/\bhi\b/i, /\bhello\b/i, /\bhey\b/i, /\bgreetings\b/i],
        reply: "Hey there! I'm Pratyush's portfolio assistant. How can I help you explore his work?"
      },
      {
        patterns: [/who/i, /about/i, /background/i, /bio/i],
        reply: "Pratyush Kumar Singh is a 4th-year Computer Science & Engineering student at <strong>Bangalore Institute of Technology</strong> (CGPA 7.78). He builds scalable full-stack and AI-powered applications with FastAPI, React, Next.js, and LLMs."
      },
      {
        patterns: [/education/i, /college/i, /school/i, /cgpa/i, /degree/i],
        reply: "• <strong>B.E. CSE</strong> — Bangalore Institute of Technology (2023–Present), CGPA: 7.78<br>• <strong>Class XII (CBSE)</strong> — Holy Mission Sr. Sec. School, Patna (87.3%)<br>• <strong>Class X (CBSE)</strong> — Kendriya Vidyalaya Kankarbagh, Patna (91%)"
      },
      {
        patterns: [/skill/i, /tech/i, /stack/i, /language/i, /framework/i],
        reply: "Pratyush works with:<br>• <strong>Languages:</strong> Java, Python, C, JavaScript, SQL<br>• <strong>Frontend:</strong> React.js, Next.js, HTML5, CSS3, Tailwind CSS<br>• <strong>Backend:</strong> FastAPI, Node.js, Express.js, REST APIs<br>• <strong>AI/ML:</strong> LLMs, RAG, Vector Databases, Machine Learning<br>• <strong>Data & DevOps:</strong> PostgreSQL, MongoDB, Redis, Docker, GitHub Actions"
      },
      {
        patterns: [/project/i, /portfolio/i, /work/i, /built/i],
        reply: "His featured projects are:<br>• <strong>InterviewForge</strong> — Multi-agent AI interview prep platform (Next.js, FastAPI, LangGraph, RAG)<br>• <strong>FinSight</strong> — AI personal finance & wealth manager (Next.js, PostgreSQL, Prisma, Gemini AI)<br>• <strong>StreamGuard</strong> — Real-time Kafka clickstream analytics & fraud detection (Python, Kafka, MongoDB, Streamlit)"
      },
      {
        patterns: [/contact/i, /email/i, /phone/i, /reach/i, /touch/i],
        reply: "You can reach Pratyush at:<br>• Email: <a href='mailto:pratyush13032006@gmail.com' style='color:var(--primary);'>pratyush13032006@gmail.com</a><br>• Phone: +91 8789464246<br>• GitHub: <a href='https://github.com/pratyush251' style='color:var(--primary);' target='_blank'>github.com/pratyush251</a><br>• LinkedIn: <a href='https://linkedin.com/in/pratyush-singh-32a474189/' style='color:var(--primary);' target='_blank'>LinkedIn Profile</a>"
      },
      {
        patterns: [/hire/i, /intern/i, /job/i, /opportunity/i, /role/i],
        reply: "Pratyush is seeking Software Development Engineer internships and full-time roles! Email him at <a href='mailto:pratyush13032006@gmail.com' style='color:var(--primary);'>pratyush13032006@gmail.com</a>."
      },
      {
        patterns: [/resume/i, /cv/i, /download/i],
        reply: "Click the <strong>'Resume'</strong> button in the hero section at the top of the page to view or download Pratyush's PDF resume."
      },
      {
        patterns: [/coding/i, /leetcode/i, /dsa/i, /problem/i],
        reply: "Pratyush practices DSA on LeetCode (<a href='https://leetcode.com/u/Pratyush_Singh_/' target='_blank' style='color:var(--primary);'>@Pratyush_Singh_</a>) with 99+ problems solved across Easy, Medium, and Hard."
      }
    ];

    function handleSend(queryOverride) {
      const query = queryOverride || aiChatInput.value.trim();
      if (!query) return;

      const userMsg = document.createElement('div');
      userMsg.className = 'message outgoing';
      userMsg.textContent = query;
      aiChatMessages.appendChild(userMsg);
      aiChatInput.value = '';

      const typingIndicator = document.createElement('div');
      typingIndicator.className = 'typing-indicator';
      typingIndicator.innerHTML = '<span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>';
      aiChatMessages.appendChild(typingIndicator);
      aiChatMessages.scrollTop = aiChatMessages.scrollHeight;

      setTimeout(() => {
        typingIndicator.remove();
        const match = intents.find(i => i.patterns.some(p => p.test(query)));
        const reply = match
          ? match.reply
          : "I can tell you about Pratyush's <strong>skills</strong>, <strong>projects</strong>, <strong>education</strong>, <strong>LeetCode</strong>, or <strong>contact</strong> details. What would you like to know?";

        const botMsg = document.createElement('div');
        botMsg.className = 'message incoming';
        botMsg.innerHTML = reply;
        aiChatMessages.appendChild(botMsg);
        aiChatMessages.scrollTop = aiChatMessages.scrollHeight;
      }, 400);
    }

    aiChatSendBtn.addEventListener('click', () => handleSend());
    aiChatInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') handleSend();
    });

    if (chipsContainer) {
      chipsContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('chip-btn')) {
          handleSend(e.target.getAttribute('data-query'));
        }
      });
    }
  }
}
