/* ==========================================================================
   MENTOS — INTERATIVIDADE, CANVAS DE FRESCOR, PARALLAX, CARROSSEL E MODAIS
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Dados Confirmados da Marca Mentos ---------- */
  const FLAVORS = [
    {
      id: 'pure-fresh-mint',
      name: 'Pure Fresh Mint',
      line: 'Mentos Pure Fresh · Goma',
      tagline: 'Uma onda imediata de frescor glacial.',
      shortDescription:
        'Goma de mascar sem açúcar com casquinha crocante e centro líquido de menta refrescante.',
      story:
        'Criado para proporcionar frescor intenso a qualquer hora do dia. Cada drágea combina a crocância da casquinha externa com um centro líquido que libera sabor marcante de menta desde o primeiro instante.',
      format: 'Pote Abre-Fácil · Goma Sem Açúcar',
      highlights: ['Centro Líquido', 'Sem Açúcar', 'Casquinha Crocante'],
      image: 'images/product-pure-fresh-mint.jpg',
      accent: '#0072CE',
      dark: '#003E82',
      bg: 'radial-gradient(circle at 18% 20%, #dff4ff 0%, #c4e8ff 44%, #edf8ff 100%)',
      orb1: '#0088E8',
      orb2: '#56C8FF',
      tint: 'rgba(0, 114, 206, 0.1)',
      sensory: { fresh: 98, fruit: 12, burst: 92 },
      query: 'Mentos Pure Fresh Fresh Mint pote',
    },
    {
      id: 'pure-fresh-bubble',
      name: 'Pure Fresh Bubble Fresh',
      line: 'Mentos Pure Fresh · Goma',
      tagline: 'O toque divertido de tutti-frutti com centro líquido refrescante.',
      shortDescription:
        'Goma de mascar sem açúcar com sabor marcante de chiclete tutti-frutti e recheio líquido.',
      story:
        'Quem disse que frescor precisa ser sério? Bubble Fresh traz toda a nostalgia e alegria do sabor tutti-frutti em um pote prático de Mentos Pure Fresh sem açúcar, perfeito para compartilhar sorrisos.',
      format: 'Pote Abre-Fácil · Goma Sem Açúcar',
      highlights: ['Sabor Tutti-Frutti', 'Sem Açúcar', 'Centro Líquido'],
      image: 'images/product-pure-fresh-bubble.jpg',
      accent: '#E91E79',
      dark: '#8E0E4A',
      bg: 'radial-gradient(circle at 22% 20%, #ffe6f2 0%, #ffc8e1 44%, #fff3f8 100%)',
      orb1: '#FF4D94',
      orb2: '#FF94C2',
      tint: 'rgba(233, 30, 121, 0.09)',
      sensory: { fresh: 76, fruit: 88, burst: 86 },
      query: 'Mentos Pure Fresh Bubble Fresh',
    },
    {
      id: 'mentos-fruit',
      name: 'Mentos Fruit',
      line: 'Clássico Tubo · Balas Mastigáveis',
      tagline: 'Morango, laranja e limão reunidos no tubo mais amado.',
      shortDescription:
        'O icônico tubo de balas mastigáveis com casquinha crocante e sabores vibrantes de frutas.',
      story:
        'Crocante por fora e irresistivelmente macia por dentro. Mentos Fruit transforma um tubo que cabe no bolso em uma explosão colorida de morango, laranja e limão que encanta todas as gerações.',
      format: 'Tubo Clássico · Balas Mastigáveis',
      highlights: ['Morango, Laranja e Limão', 'Crocante & Macia', 'Ideal para Compartilhar'],
      image: 'images/product-fruit-roll.jpg',
      accent: '#FF7A00',
      dark: '#A84800',
      bg: 'radial-gradient(circle at 24% 22%, #fff2d6 0%, #ffd99e 44%, #fff9ec 100%)',
      orb1: '#FF7A00',
      orb2: '#FFC400',
      tint: 'rgba(255, 122, 0, 0.1)',
      sensory: { fresh: 54, fruit: 98, burst: 88 },
      query: 'Mentos Fruit bala tubo',
    },
    {
      id: 'pure-fresh-wintergreen',
      name: 'Pure Fresh Wintergreen',
      line: 'Mentos Pure Fresh · Goma',
      tagline: 'Frescor herbal marcante com sensação limpa e prolongada.',
      shortDescription:
        'Goma de mascar sem açúcar com notas refrescantes de wintergreen e centro líquido.',
      story:
        'Refrescante, leve e envolvente. Mentos Pure Fresh Wintergreen combina o frescor verde característico com a casquinha crocante e o centro líquido que renova qualquer pausa do seu dia.',
      format: 'Pote Abre-Fácil · Goma Sem Açúcar',
      highlights: ['Frescor Wintergreen', 'Sem Açúcar', 'Centro Líquido'],
      image: 'images/product-pure-fresh-wintergreen.jpg',
      accent: '#009E60',
      dark: '#005C38',
      bg: 'radial-gradient(circle at 22% 20%, #dffbed 0%, #b6f0d5 44%, #f0fdf7 100%)',
      orb1: '#00B36B',
      orb2: '#67E2A9',
      tint: 'rgba(0, 158, 96, 0.09)',
      sensory: { fresh: 95, fruit: 18, burst: 87 },
      query: 'Mentos Pure Fresh Wintergreen',
    },
    {
      id: 'mentos-mint',
      name: 'Mentos Mint',
      line: 'Clássico Tubo · Balas Mastigáveis',
      tagline: 'O clássico sabor menta que conquistou gerações no mundo todo.',
      shortDescription:
        'As lendárias balas brancas mastigáveis de menta — crocantes por fora, macias por dentro.',
      story:
        'Inspirada na receita original criada em 1932 e presente em mais de 130 países, Mentos Mint entrega o equilíbrio perfeito entre refrescância clássica e prazer mastigável em cada bala.',
      format: 'Tubo Clássico · Balas Mastigáveis',
      highlights: ['Clássico Desde 1932', 'Casquinha Crocante', 'Prático no Bolso'],
      image: 'images/product-mint-roll.jpg',
      accent: '#005EB8',
      dark: '#003266',
      bg: 'radial-gradient(circle at 22% 20%, #e4f0ff 0%, #bed9ff 44%, #f3f8ff 100%)',
      orb1: '#005EB8',
      orb2: '#4DA6FF',
      tint: 'rgba(0, 94, 184, 0.1)',
      sensory: { fresh: 94, fruit: 6, burst: 90 },
      query: 'Mentos Mint bala tubo',
    },
  ];

  const MILESTONES = [
    {
      year: '1932',
      title: 'Nasce uma ideia refrescante',
      description:
        'Os irmãos Michael e Pierre van Melle criam uma bala mastigável sabor hortelã na Polônia, dando origem ao ícone que conquistaria o planeta.',
      accent: '#0072CE',
    },
    {
      year: 'Anos 50',
      title: 'Chega o formato clássico em tubo',
      description:
        'Mentos evolui para a inconfundível drágea redonda com casquinha crocante e interior macio, embalada no prático tubo que se tornou marca registrada.',
      accent: '#00A8E8',
    },
    {
      year: 'Anos 70–90',
      title: 'Sabores frutados e sorrisos globais',
      description:
        'A marca ganha o mundo com novas combinações frutadas como Mentos Fruit e campanhas bem-humoradas celebrando espontaneidade e conexão.',
      accent: '#FF7A00',
    },
    {
      year: 'Hoje',
      title: 'Frescor em mais de 130 países',
      description:
        'Parte do grupo Perfetti Van Melle, Mentos une os tubos clássicos e a linha Pure Fresh sem açúcar com centro líquido em milhões de momentos diários.',
      accent: '#E91E79',
    },
  ];

  const RETAIL_PARTNERS = [
    {
      name: 'Amazon Brasil',
      badge: 'Marketplace Oficial',
      tagline: 'Entrega rápida em potes, displays e tubos Mentos',
      color: '#FF9900',
      short: 'AZ',
      url: (q) => `https://www.amazon.com.br/s?k=${encodeURIComponent(q)}`,
    },
    {
      name: 'Mercado Livre',
      badge: 'Entrega Full',
      tagline: 'Kits, potes Pure Fresh e sabores sortidos com envio ágil',
      color: '#E6B800',
      short: 'ML',
      url: (q) => `https://lista.mercadolivre.com.br/${encodeURIComponent(q.replace(/\s+/g, '-'))}`,
    },
    {
      name: 'Carrefour',
      badge: 'Supermercado Online',
      tagline: 'Encontre na gôndola de balas ou receba em casa',
      color: '#004E9A',
      short: 'CF',
      url: (q) => `https://mercado.carrefour.com.br/busca/${encodeURIComponent(q)}`,
    },
    {
      name: 'Pão de Açúcar',
      badge: 'Mercado & Delivery',
      tagline: 'Retire na loja mais próxima ou peça pelo aplicativo',
      color: '#008E46',
      short: 'PA',
      url: (q) => `https://www.paodeacucar.com/busca?terms=${encodeURIComponent(q)}`,
    },
    {
      name: 'Droga Raia',
      badge: 'Farmácia & Conveniência',
      tagline: 'Praticidade no bairro com potes e tubos Mentos',
      color: '#E30613',
      short: 'DR',
      url: (q) => `https://www.drogaraia.com.br/search?w=${encodeURIComponent(q)}`,
    },
    {
      name: 'Drogasil',
      badge: 'Retire em Loja',
      tagline: 'Compre online e retire rapidamente perto de você',
      color: '#C8102E',
      short: 'DG',
      url: (q) => `https://www.drogasil.com.br/search?w=${encodeURIComponent(q)}`,
    },
  ];

  let activeFlavorId = FLAVORS[0].id;
  let experienceFlavorId = FLAVORS[0].id;

  /* ========================================================================
     1. CANVAS DE NEVE E PARTÍCULAS DE FRESCOR (HERO)
     ======================================================================== */
  function initFrostCanvas() {
    const canvas = document.getElementById('frostCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let logicalW = 0;
    let logicalH = 0;
    let flakes = [];
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    function setup() {
      logicalW = canvas.offsetWidth || window.innerWidth;
      logicalH = canvas.offsetHeight || window.innerHeight;
      canvas.width = logicalW * dpr;
      canvas.height = logicalH * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(72, Math.max(34, Math.floor(logicalW / 20)));
      flakes = Array.from({ length: count }, () => {
        const depth = 0.35 + Math.random() * 0.95;
        return {
          x: Math.random() * logicalW,
          y: Math.random() * logicalH,
          r: (1.2 + Math.random() * 2.8) * depth,
          vy: (0.35 + Math.random() * 0.8) * depth,
          vx: (0.25 + Math.random() * 0.55) * depth,
          alpha: (0.3 + Math.random() * 0.55) * depth,
          phase: Math.random() * Math.PI * 2,
          depth,
        };
      });
    }

    setup();
    window.addEventListener('resize', setup);

    const hero = document.getElementById('hero');
    if (hero && !prefersReducedMotion) {
      hero.addEventListener('mousemove', (e) => {
        const rect = hero.getBoundingClientRect();
        pointer.tx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
        pointer.ty = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
      });
      hero.addEventListener('mouseleave', () => {
        pointer.tx = 0;
        pointer.ty = 0;
      });
    }

    let tick = 0;
    let lastScrollY = window.scrollY;
    let scrollBoost = 0;

    function render() {
      ctx.clearRect(0, 0, logicalW, logicalH);
      tick += 0.013;
      pointer.x += (pointer.tx - pointer.x) * 0.045;
      pointer.y += (pointer.ty - pointer.y) * 0.045;

      // Velocidade do scroll impulsiona as partículas de frescor
      const currentScrollY = window.scrollY;
      const deltaScroll = currentScrollY - lastScrollY;
      lastScrollY = currentScrollY;
      scrollBoost += (Math.max(-18, Math.min(18, deltaScroll * 0.25)) - scrollBoost) * 0.14;

      for (const f of flakes) {
        if (!prefersReducedMotion) {
          f.y += f.vy + pointer.y * 0.28 * f.depth - scrollBoost * 0.35 * f.depth;
          f.x += f.vx + Math.sin(tick + f.phase) * 0.45 + pointer.x * 0.72 * f.depth + scrollBoost * 0.18 * f.depth;
          if (f.y > logicalH + 14) {
            f.y = -14;
            f.x = Math.random() * logicalW;
          }
          if (f.y < -14) {
            f.y = logicalH + 14;
            f.x = Math.random() * logicalW;
          }
          if (f.x > logicalW + 14) f.x = -14;
          if (f.x < -14) f.x = logicalW + 14;
        }

        const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 2.1);
        grad.addColorStop(0, `rgba(255, 255, 255, ${f.alpha})`);
        grad.addColorStop(0.55, `rgba(210, 240, 255, ${f.alpha * 0.65})`);
        grad.addColorStop(1, 'rgba(210, 240, 255, 0)');

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r * 2.1, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        requestAnimationFrame(render);
      }
    }

    render();
  }

  /* ========================================================================
     2. MOTOR INTERATIVO DE SCROLL (HERO 3D, MARQUEE, PARALLAX, ÓRBITA E LEQUE)
     ======================================================================== */
  function initScrollInteractivity() {
    if (prefersReducedMotion) return;

    const hero = document.getElementById('hero');
    const heroCopy = document.getElementById('heroCopy');
    const heroVisualStage = document.getElementById('heroVisualStage');
    const heroProductHalo = document.getElementById('heroProductHalo');
    const heroRing1 = document.getElementById('heroRing1');
    const heroRing2 = document.getElementById('heroRing2');
    const scrollCue = document.getElementById('scrollCue');
    const marqueeTrack = document.getElementById('scrollMarqueeTrack');
    const parallaxCards = Array.from(document.querySelectorAll('.parallax-card'));
    const momentImgs = Array.from(document.querySelectorAll('.moment-media img'));
    const universeSection = document.getElementById('universo');
    const orbitRingOuter = document.getElementById('orbitRingOuter');
    const orbitRingInner = document.getElementById('orbitRingInner');
    const orbitalBg = document.getElementById('orbitalBg');
    const experienceSection = document.getElementById('experimente');

    let smoothY = window.scrollY;
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    if (hero) {
      hero.addEventListener('mousemove', (e) => {
        const rect = hero.getBoundingClientRect();
        targetMouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        targetMouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      });
      hero.addEventListener('mouseleave', () => {
        targetMouseX = 0;
        targetMouseY = 0;
      });
    }

    function updateScrollFrame() {
      const rawY = window.scrollY;
      smoothY += (rawY - smoothY) * 0.12;
      mouseX += (targetMouseX - mouseX) * 0.08;
      mouseY += (targetMouseY - mouseY) * 0.08;

      const vh = window.innerHeight || 800;

      // 1) Coreografia 3D na Hero ao rolar
      if (hero) {
        const heroProgress = Math.max(0, Math.min(1.2, smoothY / vh));

        if (heroVisualStage) {
          const scale = 1 + heroProgress * 0.16;
          const liftY = -heroProgress * 56;
          const tiltZ = -heroProgress * 7 + mouseX * 3.5;
          const rotY = mouseX * 10;
          const rotX = -mouseY * 7;
          heroVisualStage.style.transform = `translate3d(${(mouseX * 12).toFixed(1)}px, ${(liftY + mouseY * 8).toFixed(1)}px, 0) scale(${scale.toFixed(4)}) rotateZ(${tiltZ.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg)`;
        }

        if (heroProductHalo) {
          heroProductHalo.style.transform = `scale(${(1 + heroProgress * 0.35).toFixed(3)})`;
        }

        if (heroRing1) {
          heroRing1.style.transform = `translateY(-50%) scale(${(1 + heroProgress * 0.28).toFixed(3)}) rotate(${(heroProgress * 36).toFixed(1)}deg)`;
          heroRing1.style.opacity = String(Math.max(0.15, 1 - heroProgress * 0.7));
        }

        if (heroRing2) {
          heroRing2.style.transform = `translateY(-50%) scale(${(1 + heroProgress * 0.42).toFixed(3)}) rotate(${(-heroProgress * 52).toFixed(1)}deg)`;
          heroRing2.style.opacity = String(Math.max(0.1, 1 - heroProgress * 0.75));
        }

        if (heroCopy) {
          heroCopy.style.transform = `translate3d(0, ${(-heroProgress * 44).toFixed(1)}px, 0)`;
          heroCopy.style.opacity = String(Math.max(0.15, 1 - heroProgress * 1.05));
        }

        if (scrollCue) {
          scrollCue.style.opacity = String(Math.max(0, 1 - heroProgress * 4));
          scrollCue.style.transform = `translateY(${(heroProgress * 24).toFixed(1)}px)`;
        }
      }

      // 2) Faixa cinética horizontal controlada diretamente pelo scroll
      if (marqueeTrack) {
        const shiftX = -(smoothY * 0.38) % 900;
        marqueeTrack.style.transform = `translate3d(${shiftX.toFixed(1)}px, 0, 0)`;
      }

      // 3) Parallax em profundidade nos cards e fotos de Momentos Mentos
      if (window.innerWidth >= 820) {
        for (const card of parallaxCards) {
          const rect = card.getBoundingClientRect();
          if (rect.bottom > -100 && rect.top < vh + 100) {
            const progress = ((rect.top + rect.height / 2) - vh / 2) / vh;
            const speed = Number(card.dataset.parallaxSpeed || 18);
            card.style.transform = `translate3d(0, ${(progress * speed).toFixed(2)}px, 0)`;
          }
        }
      } else {
        for (const card of parallaxCards) {
          card.style.transform = '';
        }
      }

      for (const img of momentImgs) {
        const rect = img.getBoundingClientRect();
        if (rect.bottom > -40 && rect.top < vh + 40) {
          const p = ((rect.top + rect.height / 2) - vh / 2) / vh;
          img.style.transform = `scale(1.1) translate3d(0, ${(p * -18).toFixed(1)}px, 0)`;
        }
      }

      // 4) Universo Mentos: anéis orbitais giram sincronizados com o scroll
      if (universeSection) {
        const uRect = universeSection.getBoundingClientRect();
        if (uRect.bottom > -100 && uRect.top < vh + 100) {
          const uProgress = (vh - uRect.top) / (vh + uRect.height);
          if (orbitRingOuter) {
            orbitRingOuter.style.transform = `rotate(${(uProgress * 150).toFixed(1)}deg) scale(${(0.95 + uProgress * 0.1).toFixed(3)})`;
          }
          if (orbitRingInner) {
            orbitRingInner.style.transform = `rotate(${(-uProgress * 210).toFixed(1)}deg)`;
          }
          if (orbitalBg) {
            orbitalBg.style.transform = `scale(${(1.02 + uProgress * 0.12).toFixed(3)}) rotate(${((uProgress - 0.5) * 6).toFixed(2)}deg)`;
          }
        }
      }

      // 5) Experimente Mentos: leque de produtos abre em arco conforme o usuário rola até a seção
      if (experienceSection && window.innerWidth >= 768) {
        const eRect = experienceSection.getBoundingClientRect();
        const fanItems = experienceSection.querySelectorAll('.fan-item');
        if (eRect.bottom > 0 && eRect.top < vh + 120 && fanItems.length) {
          const rawOpen = Math.max(0, Math.min(1, (vh * 0.92 - eRect.top) / (vh * 0.58)));
          const eased = 1 - Math.pow(1 - rawOpen, 3);
          const center = (fanItems.length - 1) / 2;

          fanItems.forEach((item, idx) => {
            if (item.matches(':hover')) {
              item.style.transform = '';
              return;
            }
            const dist = idx - center;
            const gatherX = -dist * 46 * (1 - eased);
            const arcY = Math.abs(dist) * 10 * eased + (1 - eased) * 28;
            const rot = dist * 4.2 * eased;
            item.style.transform = `translate3d(${gatherX.toFixed(1)}px, ${arcY.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg)`;
          });
        }
      }

      requestAnimationFrame(updateScrollFrame);
    }

    requestAnimationFrame(updateScrollFrame);
  }

  /* ========================================================================
     3. HEADER, BARRA DE PROGRESSO, MENU MOBILE E REVEAL NO SCROLL
     ======================================================================== */
  function initNavigationAndScroll() {
    const header = document.getElementById('siteHeader');
    const progressBar = document.getElementById('scrollProgress');
    const railFill = document.getElementById('scrollRailFill');
    const railDots = Array.from(document.querySelectorAll('.rail-dot'));
    const backToTop = document.getElementById('backToTop');
    const navLinks = Array.from(document.querySelectorAll('.nav-link'));
    const sectionIds = ['hero', 'sabores', 'momentos', 'universo', 'experimente'];

    const mobileToggle = document.getElementById('mobileToggle');
    const mobileDrawer = document.getElementById('mobileDrawer');

    if (mobileToggle && mobileDrawer) {
      mobileToggle.addEventListener('click', () => {
        const isOpen = mobileToggle.getAttribute('aria-expanded') === 'true';
        mobileToggle.setAttribute('aria-expanded', String(!isOpen));
        mobileDrawer.hidden = isOpen;
      });

      mobileDrawer.querySelectorAll('a, button').forEach((item) => {
        item.addEventListener('click', () => {
          mobileToggle.setAttribute('aria-expanded', 'false');
          mobileDrawer.hidden = true;
        });
      });
    }

    function onScroll() {
      const scrollY = window.scrollY;
      const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, scrollY / docHeight));

      if (progressBar) progressBar.style.transform = `scaleX(${ratio})`;
      if (railFill) railFill.style.transform = `scaleY(${ratio})`;
      if (header) header.classList.toggle('is-scrolled', scrollY > 36);
      if (backToTop) backToTop.classList.toggle('is-visible', scrollY > 520);

      let current = 'hero';
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.getBoundingClientRect().top <= 170) {
          current = sectionIds[i];
          break;
        }
      }

      navLinks.forEach((link) => {
        link.classList.toggle('is-active', link.dataset.section === current);
      });

      railDots.forEach((dot) => {
        dot.classList.toggle('is-active', dot.dataset.railSection === current);
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (backToTop) {
      backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      });
    }

    // Reveal animations via IntersectionObserver
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && !prefersReducedMotion) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.14 }
      );
      revealEls.forEach((el) => observer.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    }

    // Contadores animados da Seção 04 (Universo Mentos)
    const statEls = document.querySelectorAll('[data-count-to]');
    if ('IntersectionObserver' in window && !prefersReducedMotion) {
      const statObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const target = Number(el.dataset.countTo || 0);
            const suffix = el.dataset.suffix || '';
            const start = target > 1000 ? 1900 : 0;
            const duration = 1100;
            const startTime = performance.now();

            function step(now) {
              const p = Math.min(1, (now - startTime) / duration);
              const eased = 1 - Math.pow(1 - p, 3);
              const value = Math.round(start + (target - start) * eased);
              el.textContent = `${value}${suffix}`;
              if (p < 1) requestAnimationFrame(step);
            }
            requestAnimationFrame(step);
            statObserver.unobserve(el);
          });
        },
        { threshold: 0.5 }
      );
      statEls.forEach((el) => statObserver.observe(el));
    }
  }

  /* ========================================================================
     4. SEÇÃO 02 — NOSSOS SABORES (FUNDO DINÂMICO, SPOTLIGHT E CARDS 3D)
     ======================================================================== */
  function initFlavorsShowcase() {
    const section = document.getElementById('sabores');
    const pillsWrap = document.getElementById('flavorPills');
    const gridWrap = document.getElementById('flavorGrid');
    const prevBtn = document.getElementById('prevFlavorBtn');
    const nextBtn = document.getElementById('nextFlavorBtn');

    const spotlightFrame = document.getElementById('spotlightPackFrame');
    const spotlightImg = document.getElementById('spotlightImg');
    const spotlightLine = document.getElementById('spotlightLine');
    const spotlightName = document.getElementById('spotlightName');
    const spotlightTagline = document.getElementById('spotlightTagline');
    const spotlightStory = document.getElementById('spotlightStory');
    const spotlightHighlights = document.getElementById('spotlightHighlights');
    const spotlightFormat = document.getElementById('spotlightFormat');
    const spotlightDiscoverBtn = document.getElementById('spotlightDiscoverBtn');

    const meterFreshVal = document.getElementById('meterFreshVal');
    const meterFruitVal = document.getElementById('meterFruitVal');
    const meterBurstVal = document.getElementById('meterBurstVal');
    const meterFreshBar = document.getElementById('meterFreshBar');
    const meterFruitBar = document.getElementById('meterFruitBar');
    const meterBurstBar = document.getElementById('meterBurstBar');

    if (!section || !pillsWrap || !gridWrap) return;

    // Renderizar pílulas de seleção rápida
    pillsWrap.innerHTML = FLAVORS.map(
      (f) => `
      <button type="button" class="flavor-pill" role="tab" data-flavor-pill="${f.id}" aria-selected="false">
        <span class="dot" style="background:${f.accent}"></span>
        <span>${f.name}</span>
      </button>
    `
    ).join('');

    // Renderizar grade de cards de produtos
    gridWrap.innerHTML = FLAVORS.map(
      (f) => `
      <article class="flavor-card" data-flavor-card="${f.id}" style="--card-accent:${f.accent}">
        <div class="flavor-card-media">
          <img src="${f.image}" alt="${f.name}" loading="lazy" />
        </div>
        <div class="flavor-card-body">
          <span class="flavor-card-line">${f.line}</span>
          <h3 class="flavor-card-title">${f.name}</h3>
          <p class="flavor-card-desc">${f.shortDescription}</p>
          <button type="button" class="flavor-card-btn btn-glossy" data-open-flavor="${f.id}">
            Conhecer Esse Sabor →
          </button>
        </div>
      </article>
    `
    ).join('');

    function applyFlavorTheme(flavor, animateSwap = true) {
      activeFlavorId = flavor.id;

      // Atualiza variáveis CSS da seção inteira para mudar o clima visual
      section.style.setProperty('--flavor-accent', flavor.accent);
      section.style.setProperty('--flavor-dark', flavor.dark);
      section.style.setProperty('--flavor-bg', flavor.bg);
      section.style.setProperty('--flavor-orb-1', flavor.orb1);
      section.style.setProperty('--flavor-orb-2', flavor.orb2);
      section.style.setProperty('--flavor-tint', flavor.tint);

      // Atualiza estado ativo das pílulas
      pillsWrap.querySelectorAll('.flavor-pill').forEach((pill) => {
        const isCurrent = pill.dataset.flavorPill === flavor.id;
        pill.classList.toggle('is-active', isCurrent);
        pill.setAttribute('aria-selected', String(isCurrent));
        pill.style.background = isCurrent ? flavor.accent : '';
        const dot = pill.querySelector('.dot');
        if (dot) dot.style.background = isCurrent ? '#FFFFFF' : FLAVORS.find((x) => x.id === pill.dataset.flavorPill).accent;
      });

      // Atualiza estado selecionado dos cards
      gridWrap.querySelectorAll('.flavor-card').forEach((card) => {
        card.classList.toggle('is-selected', card.dataset.flavorCard === flavor.id);
      });

      // Atualiza o Spotlight com transição fluida
      const updateSpotlightContent = () => {
        spotlightImg.src = flavor.image;
        spotlightImg.alt = flavor.name;
        spotlightLine.textContent = flavor.line;
        spotlightName.textContent = flavor.name;
        spotlightTagline.textContent = flavor.tagline;
        spotlightStory.textContent = flavor.story;
        spotlightFormat.textContent = flavor.format;
        spotlightDiscoverBtn.dataset.openFlavor = flavor.id;

        spotlightHighlights.innerHTML = flavor.highlights
          .map((item) => `<span class="highlight-pill">${item}</span>`)
          .join('');

        meterFreshVal.textContent = `${flavor.sensory.fresh}%`;
        meterFruitVal.textContent = `${flavor.sensory.fruit}%`;
        meterBurstVal.textContent = `${flavor.sensory.burst}%`;

        meterFreshBar.style.width = `${flavor.sensory.fresh}%`;
        meterFruitBar.style.width = `${flavor.sensory.fruit}%`;
        meterBurstBar.style.width = `${flavor.sensory.burst}%`;
      };

      if (animateSwap && !prefersReducedMotion && spotlightFrame) {
        spotlightFrame.classList.add('is-swapping');
        window.setTimeout(() => {
          updateSpotlightContent();
          spotlightFrame.classList.remove('is-swapping');
        }, 170);
      } else {
        updateSpotlightContent();
      }
    }

    // Eventos das pílulas
    pillsWrap.querySelectorAll('.flavor-pill').forEach((pill) => {
      const f = FLAVORS.find((item) => item.id === pill.dataset.flavorPill);
      if (!f) return;
      pill.addEventListener('click', () => applyFlavorTheme(f, true));
      pill.addEventListener('mouseenter', () => {
        if (activeFlavorId !== f.id) applyFlavorTheme(f, true);
      });
    });

    // Eventos dos cards + Efeito 3D tilt responsivo ao cursor
    gridWrap.querySelectorAll('.flavor-card').forEach((card) => {
      const f = FLAVORS.find((item) => item.id === card.dataset.flavorCard);
      if (!f) return;

      card.addEventListener('mouseenter', () => {
        if (activeFlavorId !== f.id) applyFlavorTheme(f, true);
      });

      card.addEventListener('click', (e) => {
        if (e.target.closest('[data-open-flavor]')) return;
        applyFlavorTheme(f, true);
      });

      if (!prefersReducedMotion) {
        card.addEventListener('mousemove', (e) => {
          const rect = card.getBoundingClientRect();
          const rx = (((e.clientY - rect.top) / rect.height) - 0.5) * -9;
          const ry = (((e.clientX - rect.left) / rect.width) - 0.5) * 9;
          card.style.transform = `translateY(-10px) perspective(700px) rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg) scale(1.02)`;
        });
        card.addEventListener('mouseleave', () => {
          card.style.transform = '';
        });
      }
    });

    // Controles Anterior / Próximo do carrossel
    function stepFlavor(delta) {
      const idx = FLAVORS.findIndex((f) => f.id === activeFlavorId);
      const next = FLAVORS[(idx + delta + FLAVORS.length) % FLAVORS.length];
      applyFlavorTheme(next, true);
    }

    if (prevBtn) prevBtn.addEventListener('click', () => stepFlavor(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => stepFlavor(1));

    // Estado inicial
    applyFlavorTheme(FLAVORS[0], false);
  }

  /* ========================================================================
     5. SEÇÃO 04 — LINHA DO TEMPO INTERATIVA (UNIVERSO MENTOS)
     ======================================================================== */
  function initTimeline() {
    const tabsWrap = document.getElementById('timelineTabs');
    const content = document.getElementById('timelineContent');
    const pill = document.getElementById('timelinePill');
    const title = document.getElementById('timelineTitle');
    const desc = document.getElementById('timelineDesc');
    if (!tabsWrap || !content) return;

    tabsWrap.querySelectorAll('.timeline-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        const index = Number(tab.dataset.yearIndex || 0);
        const chapter = MILESTONES[index];
        if (!chapter) return;

        tabsWrap.querySelectorAll('.timeline-tab').forEach((t) => {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });

        content.classList.add('is-fading');
        window.setTimeout(() => {
          pill.textContent = `Capítulo · ${chapter.year}`;
          pill.style.background = chapter.accent;
          title.textContent = chapter.title;
          desc.textContent = chapter.description;
          content.classList.remove('is-fading');
        }, 160);
      });
    });
  }

  /* ========================================================================
     6. SEÇÃO 05 — LEQUE INTERATIVO (EXPERIMENTE MENTOS)
     ======================================================================== */
  function initExperienceFan() {
    const fanWrap = document.getElementById('experienceFan');
    const glow = document.getElementById('experienceGlow');
    const accentWord = document.getElementById('experienceAccent');
    const buyBtn = document.getElementById('experienceBuyBtn');
    if (!fanWrap) return;

    fanWrap.innerHTML = FLAVORS.map(
      (f, i) => `
      <button type="button" class="fan-item ${i === 0 ? 'is-focused' : ''}" data-fan-id="${f.id}" style="--fan-accent:${f.accent}">
        <img src="${f.image}" alt="${f.name}" loading="lazy" />
        <span>${f.name}</span>
      </button>
    `
    ).join('');

    function focusFan(flavor) {
      experienceFlavorId = flavor.id;
      fanWrap.querySelectorAll('.fan-item').forEach((el) => {
        el.classList.toggle('is-focused', el.dataset.fanId === flavor.id);
      });
      if (glow) glow.style.background = flavor.orb1;
      if (accentWord) accentWord.style.color = flavor.accent;
      if (buyBtn) {
        buyBtn.style.background = `linear-gradient(135deg, ${flavor.accent} 0%, ${flavor.dark} 100%)`;
      }
    }

    fanWrap.querySelectorAll('.fan-item').forEach((btn) => {
      const f = FLAVORS.find((item) => item.id === btn.dataset.fanId);
      if (!f) return;
      btn.addEventListener('mouseenter', () => focusFan(f));
      btn.addEventListener('focus', () => focusFan(f));
      btn.addEventListener('click', () => {
        focusFan(f);
        openFlavorModal(f.id);
      });
    });

    if (buyBtn) {
      buyBtn.addEventListener('click', () => openRetailerModal(experienceFlavorId));
    }
  }

  /* ========================================================================
     7. SISTEMA DE MODAIS (SABOR, ONDE ENCONTRAR, HISTÓRIA, CONTATO, PRIVACIDADE)
     ======================================================================== */
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');

  function showModal(html) {
    if (!modalBackdrop || !modalBody) return;
    modalBody.innerHTML = html;
    modalBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    if (modalClose) modalClose.focus();
  }

  function closeModal() {
    if (!modalBackdrop) return;
    modalBackdrop.hidden = true;
    document.body.style.overflow = '';
  }

  function openFlavorModal(flavorId) {
    const f = FLAVORS.find((item) => item.id === flavorId) || FLAVORS[0];
    showModal(`
      <div class="modal-flavor-layout">
        <div class="modal-flavor-media" style="background:${f.bg}">
          <img src="${f.image}" alt="${f.name}" />
          <span class="highlight-pill" style="color:${f.accent}">${f.format}</span>
        </div>
        <div class="modal-content-pad">
          <span class="spotlight-line" style="background:${f.accent}">${f.line}</span>
          <h3 id="modalTitle">${f.name}</h3>
          <p class="spotlight-tagline" style="color:${f.accent}">${f.tagline}</p>
          <p class="modal-desc">${f.story}</p>
          <ul class="modal-checks">
            ${f.highlights.map((h) => `<li><span style="color:${f.accent}">✔</span> ${h}</li>`).join('')}
          </ul>
          <div class="modal-switcher" aria-label="Trocar de sabor">
            ${FLAVORS.map(
              (item) => `
              <button type="button" class="switch-chip ${item.id === f.id ? 'is-active' : ''}"
                style="${item.id === f.id ? `background:${item.accent}` : ''}"
                data-switch-flavor="${item.id}">
                ${item.name}
              </button>
            `
            ).join('')}
          </div>
          <div style="margin-top:1.4rem">
            <button type="button" class="btn btn-glossy" style="padding:0.85rem 1.6rem;background:${f.accent};color:#fff" data-retail-for="${f.id}">
              Encontre ${f.name} Perto de Você →
            </button>
          </div>
        </div>
      </div>
    `);
  }

  function openRetailerModal(initialFlavorId) {
    const selected = FLAVORS.find((item) => item.id === initialFlavorId) || FLAVORS[0];
    showModal(`
      <div class="modal-content-pad">
        <span class="section-tag">Parceiros &amp; Marketplaces</span>
        <h3 id="modalTitle">Encontre Mentos Perto de Você</h3>
        <p class="modal-desc">
          Selecione o seu sabor favorito e acesse diretamente os principais supermercados,
          farmácias e marketplaces parceiros.
        </p>

        <div class="modal-switcher" aria-label="Filtrar busca por sabor">
          ${FLAVORS.map(
            (item) => `
            <button type="button" class="switch-chip ${item.id === selected.id ? 'is-active' : ''}"
              style="${item.id === selected.id ? `background:${item.accent}` : ''}"
              data-retail-filter="${item.id}">
              ${item.name}
            </button>
          `
          ).join('')}
        </div>

        <div class="retail-grid">
          ${RETAIL_PARTNERS.map(
            (p) => `
            <a href="${p.url(selected.query)}" target="_blank" rel="noopener noreferrer" class="retail-card">
              <div style="display:flex;align-items:center;gap:0.75rem">
                <span class="retail-icon" style="background:${p.color}">${p.short}</span>
                <div class="retail-info">
                  <strong>${p.name}</strong>
                  <small style="color:#005eb8;font-weight:700">${p.badge}</small>
                  <small>${p.tagline}</small>
                </div>
              </div>
              <span aria-hidden="true" style="font-weight:800;color:#005eb8">↗</span>
            </a>
          `
          ).join('')}
        </div>

        <p style="margin-top:1.15rem;font-size:0.76rem;color:rgba(0,40,85,0.6);text-align:center">
          Links externos abrem os varejistas parceiros em uma nova aba. A disponibilidade varia conforme a região.
        </p>
      </div>
    `);
  }

  function openStoryModal() {
    showModal(`
      <div class="modal-content-pad">
        <span class="section-tag">Universo Mentos · Desde 1932</span>
        <h3 id="modalTitle">Quase um século de frescor e diversão</h3>
        <p class="modal-desc">
          O que começou como uma receita de bala mastigável de hortelã criada pelos irmãos
          van Melle transformou-se em um ícone global de descontração, sabor e proximidade.
        </p>
        <ol class="story-list">
          ${MILESTONES.map(
            (m) => `
            <li class="story-item">
              <span class="story-year" style="background:${m.accent}">${m.year}</span>
              <div>
                <h4 style="font-size:1.05rem">${m.title}</h4>
                <p style="margin-top:0.25rem;font-size:0.86rem;line-height:1.55;color:rgba(0,40,85,0.78)">${m.description}</p>
              </div>
            </li>
          `
          ).join('')}
        </ol>
      </div>
    `);
  }

  function openContactModal() {
    showModal(`
      <div class="modal-content-pad">
        <span class="section-tag">Atendimento Institucional · SAC</span>
        <h3 id="modalTitle">Fale com a Mentos</h3>
        <p class="modal-desc">
          Tem alguma dúvida, sugestão ou elogio sobre os produtos Mentos? Envie sua mensagem
          abaixo ou entre em contato pelos canais oficiais da Perfetti Van Melle Brasil.
        </p>
        <form class="contact-form" id="sacForm">
          <label>
            Seu nome
            <input type="text" name="nome" required placeholder="Como podemos te chamar?" />
          </label>
          <label>
            Seu e-mail
            <input type="email" name="email" required placeholder="voce@exemplo.com" />
          </label>
          <label>
            Mensagem
            <textarea name="mensagem" rows="3" required placeholder="Conte para nós sobre o seu sabor favorito ou sua dúvida..."></textarea>
          </label>
          <button type="submit" class="btn btn-primary btn-lg btn-glossy">Enviar Mensagem</button>
          <div class="contact-feedback" id="sacFeedback" hidden>
            💙 Mensagem registrada! Obrigado por entrar em contato com o Universo Mentos.
          </div>
        </form>
      </div>
    `);

    const form = document.getElementById('sacForm');
    const feedback = document.getElementById('sacFeedback');
    if (form && feedback) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        feedback.hidden = false;
        form.reset();
      });
    }
  }

  function openPrivacyModal() {
    showModal(`
      <div class="modal-content-pad">
        <span class="section-tag">Informações Institucionais</span>
        <h3 id="modalTitle">Política de Privacidade</h3>
        <p class="modal-desc">
          Esta página institucional da marca Mentos foi criada para descoberta de produtos,
          inspiração de sabores e conexão com a história da marca. Nenhum dado de pagamento ou
          cookie de rastreamento comercial é coletado diretamente neste site.
        </p>
        <p class="modal-desc">
          Ao clicar em &ldquo;Encontre Mentos Perto de Você&rdquo; ou nas redes sociais oficiais,
          você será direcionado para plataformas parceiras com políticas de privacidade próprias.
        </p>
      </div>
    `);
  }

  // Delegação global de cliques para modais e botões interativos
  document.addEventListener('click', (e) => {
    const flavorBtn = e.target.closest('[data-open-flavor]');
    if (flavorBtn) {
      openFlavorModal(flavorBtn.dataset.openFlavor);
      return;
    }

    const switchFlavor = e.target.closest('[data-switch-flavor]');
    if (switchFlavor) {
      openFlavorModal(switchFlavor.dataset.switchFlavor);
      return;
    }

    const retailFor = e.target.closest('[data-retail-for]');
    if (retailFor) {
      openRetailerModal(retailFor.dataset.retailFor);
      return;
    }

    const retailFilter = e.target.closest('[data-retail-filter]');
    if (retailFilter) {
      openRetailerModal(retailFilter.dataset.retailFilter);
      return;
    }

    if (e.target.closest('[data-open-retailers]')) {
      openRetailerModal(activeFlavorId);
      return;
    }

    if (e.target.closest('#openStoryBtn') || e.target.closest('#footerStoryBtn')) {
      openStoryModal();
      return;
    }

    if (e.target.closest('#openContactBtn')) {
      openContactModal();
      return;
    }

    if (e.target.closest('#openPrivacyBtn')) {
      openPrivacyModal();
    }
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalBackdrop && !modalBackdrop.hidden) {
      closeModal();
    }
  });

  // Atualiza ano do copyright
  const yearEl = document.getElementById('footerYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Inicialização ---------- */
  initFrostCanvas();
  initScrollInteractivity();
  initNavigationAndScroll();
  initFlavorsShowcase();
  initTimeline();
  initExperienceFan();
})();
