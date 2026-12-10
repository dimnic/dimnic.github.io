    // THEME SYSTEM

    const root = document.documentElement;
    const themeToggle = document.getElementById('themeToggle');

    function setTheme(theme) {
      root.dataset.theme = theme;

      themeToggle.innerHTML = theme === 'dark'
        ? '<i class="fa-solid fa-sun"></i>'
        : '<i class="fa-solid fa-moon"></i>';

      themeToggle.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
      );

      try {
        localStorage.setItem('prime-theme', theme);
      } catch (error) {
        // Theme still works for the current page.
      }
    }

    let savedTheme = null;

    try {
      savedTheme = localStorage.getItem('prime-theme');
    } catch (error) {}

    setTheme(savedTheme === 'light' ? 'light' : 'dark');

    themeToggle.addEventListener('click', () => {
      setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
    });


    // MOBILE NAVIGATION

    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    menuToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');

      menuToggle.innerHTML = open
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';

      menuToggle.setAttribute('aria-expanded', String(open));
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });


    // SCROLL REVEAL

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12
    });

    document.querySelectorAll('.reveal').forEach(element => {
      observer.observe(element);
    });


    // BACK TO TOP

    const backTop = document.getElementById('backTop');

    function handleScroll() {
      backTop.classList.toggle('show', window.scrollY > 500);
    }

    window.addEventListener('scroll', handleScroll, {
      passive: true
    });

    handleScroll();


    // ACTIVE NAVIGATION

    const sections = document.querySelectorAll('main section[id]');
    const navItems = document.querySelectorAll('.nav-links a');

    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navItems.forEach(link => {
            const active = link.getAttribute('href') ===
              '#' + entry.target.id;

            link.classList.toggle('active', active);
          });
        }
      });
    }, {
      rootMargin: '-30% 0px -60% 0px'
    });

    sections.forEach(section => {
      sectionObserver.observe(section);
    });


    // CURRENT YEAR

    document.getElementById('year').textContent =
      new Date().getFullYear();
