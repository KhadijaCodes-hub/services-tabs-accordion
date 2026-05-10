(function () {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');
  const indicator = document.querySelector('.tab-indicator');
  const accordionItems = document.querySelectorAll('.accordion-item');

  function updateIndicator(btn) {
    const nav = btn.closest('.tab-nav');
    const navRect = nav.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();
    indicator.style.top = (btnRect.top - navRect.top + nav.scrollTop) + 'px';
    indicator.style.height = btnRect.height + 'px';
  }

  function activateTab(tabId, clicked) {
    tabBtns.forEach(b => {
      const isActive = b.dataset.tab === tabId;
      b.classList.toggle('active', isActive);
      b.setAttribute('aria-selected', isActive);
    });

    tabPanels.forEach(p => {
      const isActive = p.dataset.tab === tabId;
      if (isActive) {
        p.classList.remove('exit');
        p.classList.add('active');
      } else {
        if (p.classList.contains('active')) {
          p.classList.add('exit');
          setTimeout(() => p.classList.remove('exit'), 400);
        }
        p.classList.remove('active');
      }
    });

    if (clicked) updateIndicator(clicked);

    if (history.replaceState) {
      history.replaceState(null, null, '#' + tabId);
    }
  }

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      activateTab(btn.dataset.tab, btn);
    });

    btn.addEventListener('keydown', e => {
      let idx = Array.from(tabBtns).indexOf(btn);
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        tabBtns[(idx + 1) % tabBtns.length].focus();
        activateTab(tabBtns[(idx + 1) % tabBtns.length].dataset.tab, tabBtns[(idx + 1) % tabBtns.length]);
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        tabBtns[(idx - 1 + tabBtns.length) % tabBtns.length].focus();
        activateTab(tabBtns[(idx - 1 + tabBtns.length) % tabBtns.length].dataset.tab, tabBtns[(idx - 1 + tabBtns.length) % tabBtns.length]);
      }
    });
  });

  function initIndicator() {
    const active = document.querySelector('.tab-btn.active');
    if (active) updateIndicator(active);
  }

  function setAccordionHeight(item, open) {
    const body = item.querySelector('.accordion-body');
    const content = item.querySelector('.accordion-content');
    if (open) {
      body.style.height = content.scrollHeight + 'px';
    } else {
      body.style.height = body.scrollHeight + 'px';
      requestAnimationFrame(() => {
        body.style.height = content.scrollHeight + 'px';
        requestAnimationFrame(() => {
          body.style.height = '0px';
        });
      });
    }
  }

  function openAccordion(item) {
    item.classList.add('active');
    item.querySelector('.accordion-header').setAttribute('aria-expanded', 'true');
    setAccordionHeight(item, true);
  }

  function closeAccordion(item) {
    item.classList.remove('active');
    item.querySelector('.accordion-header').setAttribute('aria-expanded', 'false');
    setAccordionHeight(item, false);
  }

  accordionItems.forEach(item => {
    const header = item.querySelector('.accordion-header');
    const body = item.querySelector('.accordion-body');
    const content = item.querySelector('.accordion-content');

    if (item.classList.contains('active')) {
      body.style.height = content.scrollHeight + 'px';
    }

    header.addEventListener('click', () => {
      const isOpen = item.classList.contains('active');
      accordionItems.forEach(other => {
        if (other !== item && other.classList.contains('active')) {
          closeAccordion(other);
        }
      });
      if (isOpen) {
        closeAccordion(item);
      } else {
        openAccordion(item);
      }
    });
  });

  const hash = window.location.hash.replace('#', '');
  if (hash && document.querySelector('[data-tab="' + hash + '"]')) {
    activateTab(hash, document.querySelector('.tab-btn[data-tab="' + hash + '"]'));
    accordionItems.forEach(item => {
      if (item.dataset.tab === hash) {
        openAccordion(item);
      } else {
        closeAccordion(item);
      }
    });
  }

  window.addEventListener('resize', initIndicator);
  initIndicator();
})();