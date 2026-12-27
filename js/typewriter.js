export function initTypewriter() {
  const element = document.getElementById('typewriter');
  if (!element) return;

  const roles = [
    "Full-Stack Developer",
    "Backend Engineer",
    "AI & LLM Builder",
    "CSE Student @ BIT"
  ];

  let loopNum = 0;
  let isDeleting = false;
  let text = '';
  let typingSpeed = 95;

  function type() {
    const currentRoleIndex = loopNum % roles.length;
    const fullText = roles[currentRoleIndex];

    if (isDeleting) {
      text = fullText.substring(0, text.length - 1);
      typingSpeed = 45;
    } else {
      text = fullText.substring(0, text.length + 1);
      typingSpeed = 95;
    }

    element.innerHTML = text;

    let delta = typingSpeed + Math.random() * 40;

    if (!isDeleting && text === fullText) {
      delta = 2000;
      isDeleting = true;
    } else if (isDeleting && text === '') {
      isDeleting = false;
      loopNum++;
      delta = 450;
    }

    setTimeout(type, delta);
  }

  setTimeout(type, 800);
}
