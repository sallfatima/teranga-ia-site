/* Native interactions for the server-rendered, bilingual Teranga IA vitrine. */
(() => {
  'use strict';
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('#navigation');
  function setMenu(open, restoreFocus = false) {
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.textContent = open ? '×' : '☰';
    navigation.classList.toggle('is-open', open);
    if (restoreFocus) menuButton.focus();
  }
  menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
  navigation.addEventListener('click', event => {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') setMenu(false, true);
  });

  const form = document.querySelector('.contact-form');
  const submitButton = form.querySelector('button[type="submit"]');
  const idleLabel = submitButton.textContent;
  const statuses = [...form.querySelectorAll('[data-form-status]')];
  let sending = false;
  function showStatus(status) {
    statuses.forEach(element => { element.hidden = element.dataset.formStatus !== status; });
  }
  function chooseTopic(topic) {
    if (sending) return;
    form.elements.topic.value = topic;
    showStatus('idle');
  }
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (sending) return;
    const values = Object.fromEntries([...new FormData(form)].map(([key, value]) => [key, String(value).trim()]));
    if (!values.name || !values.message) {
      showStatus('invalid');
      form.elements[!values.name ? 'name' : 'message'].focus();
      return;
    }
    sending = true;
    form.setAttribute('aria-busy', 'true');
    submitButton.disabled = true;
    submitButton.textContent = submitButton.dataset.sendingLabel;
    showStatus('sending');
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(form.action, {
        method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(values), signal: controller.signal
      });
      if (!response.ok) throw new Error('Submission failed');
      form.reset();
      showStatus('success');
    } catch {
      showStatus(controller.signal.aborted ? 'timeout' : 'error');
    } finally {
      window.clearTimeout(timeout);
      sending = false;
      form.setAttribute('aria-busy', 'false');
      submitButton.disabled = false;
      submitButton.textContent = idleLabel;
    }
  });

  const academy = document.querySelector('#academy');
  const grid = academy.querySelector('.academy-grid');
  const normalise = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  const allCourses = [...grid.querySelectorAll('[data-course-id]')].map(element => ({
    element, category: element.dataset.category, search: normalise(element.dataset.search)
  }));
  const templates = new Map([...academy.querySelectorAll('template[data-course-template]')].map(element => [element.dataset.courseTemplate, element]));
  const search = academy.querySelector('input[type="search"]');
  const filters = [...academy.querySelectorAll('[data-course-filter]')];
  const count = academy.querySelector('[data-course-count]');
  const countLabel = academy.querySelector('[data-count-label]');
  const reset = academy.querySelector('.reset-courses');
  const empty = academy.querySelector('.course-empty');
  const dialog = academy.querySelector('dialog');
  let category = 'all';

  function updateCourses() {
    const words = normalise(search.value).split(/\s+/).filter(Boolean);
    const matched = allCourses.filter(course => words.every(word => course.search.includes(word)));
    const results = matched.filter(course => category === 'all' || course.category === category);
    filters.forEach(button => {
      const key = button.dataset.courseFilter;
      button.setAttribute('aria-pressed', String(category === key));
      button.classList.toggle('active', category === key);
      button.querySelector('.filter-count').textContent = String(matched.filter(course => key === 'all' || course.category === key).length);
    });
    count.textContent = String(results.length);
    countLabel.textContent = results.length === 1 ? countLabel.dataset.singular : countLabel.dataset.plural;
    reset.hidden = !search.value && category === 'all';
    grid.classList.toggle('is-filtered', Boolean(search.value) || category !== 'all');
    grid.replaceChildren(...results.map(course => course.element));
    grid.hidden = results.length === 0;
    empty.hidden = results.length !== 0;
  }
  search.addEventListener('input', updateCourses);
  academy.addEventListener('click', event => {
    const filter = event.target.closest('[data-course-filter]');
    if (filter) {
      category = filter.dataset.courseFilter;
      updateCourses();
    } else if (event.target.closest('[data-course-reset]')) {
      category = 'all';
      search.value = '';
      updateCourses();
    } else {
      const opener = event.target.closest('[data-open-course]');
      if (opener && !dialog.open) {
        const template = templates.get(opener.dataset.openCourse);
        if (template) {
          dialog.replaceChildren(template.content.cloneNode(true));
          dialog.showModal();
        }
      }
    }
  });
  dialog.addEventListener('click', event => {
    const closer = event.target.closest('[data-close-course]');
    if (closer?.dataset.topic) chooseTopic(closer.dataset.topic);
    if (event.target === dialog || closer) dialog.close();
  });
  dialog.addEventListener('close', () => {
    if (!dialog.open) dialog.replaceChildren();
  });
  document.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link) return;
    if (link.dataset.topic && !link.closest('dialog')) chooseTopic(link.dataset.topic);
    // Resolve every section's true height before a deep smooth-scroll jump.
    // This avoids moving the destination during scroll on compact phones.
    const fragment = link.getAttribute('href');
    if (fragment?.startsWith('#') && document.getElementById(fragment.slice(1)) && window.matchMedia('(max-width: 700px)').matches) {
      document.documentElement.classList.add('has-section-navigation');
      // The measurement forces layout before the browser's default anchor action.
      document.documentElement.getBoundingClientRect();
    }
  });
})();
