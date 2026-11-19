function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function selectAttempts(filter) {
  const attempts = window.reportData.attempts;
  if (filter === 'all') return attempts;
  if (filter === 'passed') return attempts.filter(a => a.passed === true);
  if (filter === 'failed') return attempts.filter(a => a.passed === false);
  return [];
}

function renderAttempts(attempts) {
  let html = '';
  attempts.forEach(attempt => {
    const status = attempt.passed ? 'Порог пройден' : 'Порог не пройден';
    
    html += `<li class="result-item">
      <span class="result-name">${escapeHtml(attempt.name)}</span>
      <span>${attempt.score} из ${attempt.questionCount} (${attempt.percentage}%) — ${status}</span>
    </li>`;
  });
  
  document.querySelector('#result-list').innerHTML = html;
  
  const total = window.reportData.attempts.length;
  document.querySelector('#result-count').innerHTML = `Показано: ${attempts.length} из ${total}`;
}

function startFilter() {
  const form = document.querySelector('#filter-form');
  const select = document.querySelector('#filter');
  
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const filterValue = select.value;
    const filtered = selectAttempts(filterValue);
    renderAttempts(filtered);
  });
}

startFilter();
