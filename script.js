document.addEventListener('DOMContentLoaded', () => {
  const rosterGrid = document.getElementById('roster-grid');
  const galleryGrid = document.getElementById('gallery-grid');
  const filters = document.querySelectorAll('.filter');

  function renderRoster(filter = 'all') {
    rosterGrid.innerHTML = '';
    const filtered = filter === 'all'
      ? FC_DATA.members
      : FC_DATA.members.filter(m => m.rank === filter);

    filtered.forEach(member => {
      const card = document.createElement('a');
      card.className = 'member-card';
      card.href = `profiles/${member.id}.html`;
      card.target = '_self';
      card.rel = 'noopener';
      card.innerHTML = `
        <img src="${member.face}" alt="${member.name}" loading="lazy">
        <div class="member-info">
          <h3>${member.name}</h3>
          <div class="rank">${member.rank}</div>
          <div class="level">Lv. ${member.level}</div>
        </div>
      `;
      rosterGrid.appendChild(card);
    });
  }

  function renderGallery() {
    galleryGrid.innerHTML = '';
    FC_DATA.members.forEach(member => {
      const img = document.createElement('img');
      img.src = member.face;
      img.alt = member.name;
      img.loading = 'lazy';
      img.title = member.name;
      img.onclick = () => window.open(member.lodestone, '_blank');
      galleryGrid.appendChild(img);
    });
  }

  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      filters.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderRoster(btn.dataset.rank);
    });
  });

  renderRoster();
  renderGallery();
});