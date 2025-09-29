// Render projects and set year
(function(){
  const grid = document.getElementById('project-grid');
  if (typeof projects !== 'undefined' && grid){
    projects.forEach(p => {
      const card = document.createElement('article');
      card.className = 'card';
      const img = document.createElement('div');
      img.className = 'card-img';
      if (p.image){
        const tag = document.createElement('img');
        tag.src = p.image;
        tag.alt = p.title;
        img.appendChild(tag);
      } else {
        img.textContent = 'No image yet';
      }
      const body = document.createElement('div');
      body.className = 'card-body';
      body.innerHTML = `
        <h3>${p.title}</h3>
        <p>${p.description}</p>
        <div>${(p.tech||[]).map(t => `<span class="badge">${t}</span>`).join('')}</div>
        <p style="margin-top:.75rem"><a href="${p.link}" target="_blank" rel="noopener">View project →</a></p>
      `;
      card.appendChild(img);
      card.appendChild(body);
      grid.appendChild(card);
    });
  }
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();