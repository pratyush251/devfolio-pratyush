export function initRadar() {
  const radarSvg = document.getElementById('skillsRadar');
  if (radarSvg) {
    // Clear any static items
    radarSvg.innerHTML = '';
    
    const categories = ['Frontend', 'Backend', 'ML/Data', 'AI/Agents', 'DevOps', 'CS Theory'];
    const values = [90, 85, 80, 85, 75, 90];
    const numPoints = categories.length;
    const center = 200;
    const maxRadius = 130;

    for (let r = 1; r <= 4; r++) {
      const radius = (maxRadius / 4) * r;
      const points = [];
      for (let i = 0; i < numPoints; i++) {
        const angle = (i * 2 * Math.PI) / numPoints - Math.PI / 2;
        const x = center + radius * Math.cos(angle);
        const y = center + radius * Math.sin(angle);
        points.push(`${x},${y}`);
      }
      const poly = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
      poly.setAttribute('points', points.join(' '));
      poly.setAttribute('fill', 'none');
      poly.setAttribute('stroke', 'var(--border)');
      poly.setAttribute('stroke-width', '1');
      radarSvg.appendChild(poly);
    }

    categories.forEach((cat, i) => {
      const angle = (i * 2 * Math.PI) / numPoints - Math.PI / 2;
      const x = center + maxRadius * Math.cos(angle);
      const y = center + maxRadius * Math.sin(angle);

      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', center);
      line.setAttribute('y1', center);
      line.setAttribute('x2', x);
      line.setAttribute('y2', y);
      line.setAttribute('stroke', 'var(--border)');
      line.setAttribute('stroke-width', '1');
      radarSvg.appendChild(line);

      const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      const textDistance = maxRadius + 22;
      const labelX = center + textDistance * Math.cos(angle);
      const labelY = center + textDistance * Math.sin(angle);
      text.setAttribute('x', labelX);
      text.setAttribute('y', labelY);
      text.setAttribute('text-anchor', 'middle');
      text.setAttribute('dominant-baseline', 'middle');
      text.setAttribute('fill', 'var(--muted-fg)');
      text.style.fontSize = '12px';
      text.style.fontFamily = 'var(--font-mono)';
      text.textContent = cat;
      radarSvg.appendChild(text);
    });

    const skillPoints = [];
    values.forEach((val, i) => {
      const angle = (i * 2 * Math.PI) / numPoints - Math.PI / 2;
      const radius = (maxRadius * val) / 100;
      const x = center + radius * Math.cos(angle);
      const y = center + radius * Math.sin(angle);
      skillPoints.push(`${x},${y}`);
    });

    const skillPoly = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
    skillPoly.setAttribute('points', skillPoints.join(' '));
    skillPoly.setAttribute('fill', 'rgba(37, 99, 235, 0.14)');
    skillPoly.setAttribute('stroke', 'var(--primary)');
    skillPoly.setAttribute('stroke-width', '2');
    radarSvg.appendChild(skillPoly);

    values.forEach((val, i) => {
      const angle = (i * 2 * Math.PI) / numPoints - Math.PI / 2;
      const radius = (maxRadius * val) / 100;
      const x = center + radius * Math.cos(angle);
      const y = center + radius * Math.sin(angle);

      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('cx', x);
      circle.setAttribute('cy', y);
      circle.setAttribute('r', '4');
      circle.setAttribute('fill', 'var(--accent)');
      circle.setAttribute('stroke', 'var(--bg)');
      circle.setAttribute('stroke-width', '1.5');
      circle.style.cursor = 'pointer';
      
      circle.addEventListener('mouseenter', () => circle.setAttribute('r', '7'));
      circle.addEventListener('mouseleave', () => circle.setAttribute('r', '4'));
      radarSvg.appendChild(circle);
    });
  }
}
