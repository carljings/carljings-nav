(() => {
  'use strict';

  const search = document.getElementById('service-search');
  const grid = document.getElementById('service-grid');
  const cards = Array.from(grid.querySelectorAll('.service-card'));
  const filters = Array.from(document.querySelectorAll('[data-filter]'));
  const count = document.getElementById('result-count');
  const empty = document.getElementById('empty-state');
  let category = 'all';

  document.querySelectorAll('[data-enhanced]').forEach(element => {
    element.hidden = false;
  });

  function updateResults() {
    const query = search.value.trim().toLocaleLowerCase();
    let visible = 0;

    cards.forEach(card => {
      const matchesCategory = category === 'all'
        || (category === '开源' ? card.dataset.oss === 'true' : card.dataset.category === category);
      const content = `${card.dataset.search} ${card.textContent}`.toLocaleLowerCase();
      const matchesQuery = query.split(/\s+/).every(word => content.includes(word));
      card.hidden = !(matchesCategory && matchesQuery);
      if (!card.hidden) visible += 1;
    });

    grid.classList.toggle('is-filtered', category !== 'all' || query !== '');
    count.textContent = `${visible} 个入口`;
    empty.hidden = visible !== 0;
    filters.forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.filter === category));
    });
  }

  search.addEventListener('input', updateResults);
  search.addEventListener('search', updateResults);
  filters.forEach(button => {
    button.addEventListener('click', () => {
      category = button.dataset.filter;
      updateResults();
    });
  });

  document.getElementById('reset-search').addEventListener('click', () => {
    category = 'all';
    search.value = '';
    updateResults();
    search.focus();
  });

  document.addEventListener('keydown', event => {
    const target = event.target;
    const isEditing = target instanceof HTMLElement && (
      target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)
    );
    if (event.key === '/' && !isEditing && !event.ctrlKey && !event.metaKey && !event.altKey) {
      event.preventDefault();
      search.focus();
    }
    if (event.key === 'Escape' && document.activeElement === search) {
      search.value = '';
      updateResults();
      search.blur();
    }
  });
})();
