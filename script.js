(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  const languageButtons = document.querySelectorAll('[data-lang]');

  if (menuButton && nav) {
    const closeMenu = () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    };

    menuButton.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });

    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('open')) {
        closeMenu();
      }
    });
  }

  const translations = {
    es: {
      'nav.home': 'Inicio',
      'nav.games': 'Juegos',
      'nav.services': 'Servicios',
      'nav.news': 'Novedades',
      'nav.about': 'Quiénes somos',
      'nav.talk': 'Hablemos',

      'hero.kicker': 'Estudio de juegos y mundos interactivos',
      'hero.title': 'Creamos mundos que se quedan en tu cabeza',
      'hero.body': 'Videojuegos, escenarios VR y arte 2D y 3D: del primer concepto a la escena final, cuidando cada detalle.',
      'hero.gameButton': 'Conoce nuestro juego',
      'hero.servicesButton': 'Nuestros servicios',
      'hero.soon': 'DEMO DISPONIBLE',
      'hero.demo': 'Descubre el inicio de Shadows of Christmas Eve.',

      'game.kicker': 'Nuestro primer videojuego',
      'game.description': 'Explora una casa que se va transformando a medida que las pesadillas se vuelven cada vez más perturbadoras, mientras presencias parecen observarte desde la oscuridad.',
      'game.tag1': 'Terror psicológico',
      'game.tag2': 'Aventura narrativa',
      'game.tag3': 'Exploración',
      'game.tag4': 'Acertijos',
      'game.steam': 'Wishlist y Demo en Steam',
      'game.trailer': 'Tráiler completo',
      'game.experience': 'Entrar a la experiencia interactiva',
      'game.moreLink': 'Ver ficha del juego y gameplays →',

      'portal.kicker': 'Explora InLoop',
      'portal.gamesTitle': 'Juegos',
      'portal.gamesDesc': 'Shadows of Christmas Eve: demo gratuita, tráiler, gameplays de la comunidad y próximos lanzamientos.',
      'portal.servicesTitle': 'Servicios',
      'portal.servicesDesc': 'Escenarios VR, concept art, arte 2D/3D, VFX y experiencias en Unity, Unreal, Roblox y Fortnite (UEFN).',
      'portal.newsTitle': 'Novedades',
      'portal.newsDesc': 'Festivales, prensa, actualizaciones de la demo y videos de la comunidad.',
      'portal.open': 'Abrir →',

      'about.kicker': 'Quiénes somos',
      'about.title': 'Dos personas detrás de cada detalle',
      'about.body1': 'InLoop Studios es un estudio independiente formado por dos creadores apasionados por la narrativa, el diseño de mundos y las experiencias que conectan emocionalmente con quien las vive.',
      'about.body2': 'Combinamos diseño, arte 2D y 3D, efectos visuales y programación para crear nuestros propios juegos y para construir escenarios, personajes y experiencias VR para otros proyectos.',
      'team.yussRole': 'Dirección creativa · Level design · Arte 2D · VR',
      'team.yussBio': 'Cofundadora y directora creativa. Diseña niveles y escenarios en Unity, Roblox y Fortnite (UEFN), produce escenarios VR y crea arte 2D y concept art.',
      'team.watafoRole': 'Programación · Modelado 3D · VFX',
      'team.watafoBio': 'Cofundador y desarrollador principal. Se encarga de la programación y los sistemas, y crea modelos 3D, escenarios y efectos visuales en Unity y Unreal Engine.',

      'contact.kicker': 'Contacto',
      'contact.title': 'Hablemos.',
      'contact.body': '¿Necesitas escenarios, arte o una experiencia VR? Para proyectos, colaboraciones o prensa, escríbenos directamente.',
      'contact.emailLabel': 'EMAIL',
      'contact.copyBtn': 'Copiar correo',
      'contact.copied': '✓ Correo copiado',
      'contact.followLabel': 'SÍGUENOS',
      'support.kicker': 'APÓYANOS',
      'support.body': 'Apóyanos mientras seguimos desarrollando y mejorando Shadows of Christmas Eve.',
      'support.button': 'APÓYANOS EN KO-FI',

      'gamesPage.badge': 'Demo gratuita disponible · Próximamente en Steam',
      'gamesPage.lead': 'Explora una casa que se va transformando a medida que las pesadillas se vuelven cada vez más perturbadoras, mientras presencias parecen observarte desde la oscuridad.',
      'gamesPage.itch': 'Jugar en itch.io',
      'gamesPage.specPlatforms': 'Plataformas',
      'gamesPage.specLangs': 'Idiomas',
      'gamesPage.specControls': 'Controles',
      'gamesPage.specControlsVal': 'Teclado, ratón y mando',
      'gamesPage.specStatus': 'Estado',
      'gamesPage.specStatusVal': 'Demo gratuita activa',
      'gamesPage.aboutKicker': 'Sobre la pesadilla',
      'gamesPage.aboutTitle': 'Cuando el hogar deja de sentirse seguro',
      'gamesPage.aboutP1': 'Shadows of Christmas Eve combina exploración atmosférica, acertijos narrativos y tensión psicológica en una casa familiar que muta con cada capítulo.',
      'gamesPage.aboutP2': 'Prueba la demo gratuita hoy, añádelo a tu lista de deseados en Steam y acompáñanos rumbo al lanzamiento completo.',
      'gamesPage.indieFestBtn': 'Ver gameplay Indie Fest Chile 2026',
      'gamesPage.pressLink': 'Prensa y colaboraciones →',
      'gamesPage.gal1': 'La caja musical',
      'gamesPage.gal2': 'El mundo de los sueños',
      'gamesPage.gal3': 'Acertijos en la pesadilla',
      'gamesPage.gal4': 'Víspera de Navidad',
      'gamesPage.gal5': 'Una casa que ya no es la misma',
      'gamesPage.gal6': 'Presencias en la oscuridad',
      'gamesPage.expKicker': 'Experiencia web interactiva',
      'gamesPage.expTitle': 'Adéntrate en la casa desde tu navegador',
      'gamesPage.expBody': 'Explora una experiencia interactiva creada especialmente alrededor del universo de Shadows of Christmas Eve.',
      'gamesPage.communityKicker': 'En YouTube',
      'gamesPage.communityTitle': 'Jugado por la comunidad',
      'gamesPage.allNewsLink': 'Ver todas las novedades →',
      'gamesPage.tagShowcase': 'SHOWCASE OFICIAL',
      'gamesPage.tagCommunity': 'GAMEPLAY COMUNIDAD',

      'services.kicker': 'Servicios',
      'services.title': 'Del concepto al escenario final',
      'services.body': 'Además de nuestros juegos, creamos mundos, personajes y experiencias para otros estudios, marcas y proyectos, en el motor que necesites.',
      'services.pickHint': 'Selecciona una disciplina para explorar el alcance',
      'services.vrTitle': 'Escenarios y VR',
      'services.vrBody': 'Level design y entornos inmersivos a escala real, optimizados para Meta Quest y PC VR.',
      'services.artTitle': 'Concept art y arte 2D',
      'services.artBody': 'Concept art de escenarios, diseño de personajes, ilustración, UI y arte promocional.',
      'services.modelTitle': 'Modelado 3D',
      'services.modelBody': 'Modelado, texturizado y rigging de personajes, props y escenarios listos para el motor.',
      'services.vfxTitle': 'Efectos visuales',
      'services.vfxBody': 'Partículas, ambientes y efectos en tiempo real que dan vida a cada escena.',
      'services.gamesTitle': 'Videojuegos y experiencias',
      'services.gamesBody': 'Desarrollo completo en Unity y Unreal, y mundos para Roblox y Fortnite (UEFN).',
      'services.deliverables': 'Entregables habituales',
      'services.cta': 'Cuéntanos tu proyecto',
      'services.portfoliosKicker': 'Trabajo real del equipo',
      'services.portfoliosTitle': 'Conoce nuestros portafolios individuales',
      'services.portfoliosBody': 'Además de nuestro trabajo conjunto en Shadows of Christmas Eve, puedes explorar el recorrido individual de Yuselen y Nicolás en arte 2D, escenarios VR, modelado 3D, VFX y diseño de niveles.',
      'services.enginesLabel': 'Motores y plataformas',
      'services.events': 'Presentes en',

      'news.kicker': 'NOVEDADES',
      'news.title': 'Lo último de InLoop',
      'news.intro': 'Actualizaciones, eventos, lanzamientos, prensa y gameplays de InLoop Studios.',
      'news.filter.all': 'TODAS',
      'news.filter.game': 'JUEGO',
      'news.filter.events': 'EVENTOS',
      'news.filter.press': 'PRENSA',
      'news.filter.community': 'COMUNIDAD',

      'article.back': '← Volver a novedades',
      'article.kicker': 'ACTUALIZACIÓN',
      'article.title': 'Nuevas mejoras para la demo de Shadows of Christmas Eve',
      'article.intro': 'Seguimos trabajando en mejorar la experiencia de la demo de Shadows of Christmas Eve.',
      'article.date': '12 SEPTIEMBRE 2026',
      'article.li1': 'Sistema de pausa más consistente',
      'article.li2': 'Pausa del temporizador cuando corresponde',
      'article.li3': 'Correcciones del inventario',
      'article.li4': 'Mejor comportamiento al abrir y cerrar el inventario rápidamente',
      'article.li5': 'Ajustes de cámara',
      'article.li6': 'Aparición automática de una pista después de leer una nota',
      'article.li7': 'Mejoras en la secuencia de entrada a una habitación',
      'article.li8': 'Sincronización de idioma',
      'article.li9': 'Cierre correcto de algunos menús de conversación',
      'article.li10': 'Selector de calidad gráfica',
      'article.li11': 'Mejoras relacionadas con el temporizador final',
      'article.closing': 'También seguimos revisando el feedback recibido durante las primeras semanas de la demo para continuar mejorando la experiencia antes del lanzamiento del juego completo.',

      'modal.title': 'Tráiler oficial',
      'modal.openYoutube': 'Ver directamente en YouTube →',
      'nightmare.label': 'Modo Glitch',
      'nightmare.on': 'Señal inestable detectada…',
      'nightmare.off': 'Señal estabilizada.',
      'footer.copy': '© 2026 InLoop Studios. Todos los derechos reservados.'
    },
    en: {
      'nav.home': 'Home',
      'nav.games': 'Games',
      'nav.services': 'Services',
      'nav.news': 'News',
      'nav.about': 'About us',
      'nav.talk': 'Let’s talk',

      'hero.kicker': 'Game & interactive worlds studio',
      'hero.title': 'We create worlds that stay in your head',
      'hero.body': 'Video games, VR environments, and 2D/3D art: from initial concept to final scene, crafting every detail.',
      'hero.gameButton': 'Explore our game',
      'hero.servicesButton': 'Our services',
      'hero.soon': 'DEMO AVAILABLE',
      'hero.demo': 'Discover the beginning of Shadows of Christmas Eve.',

      'game.kicker': 'Our first video game',
      'game.description': 'Explore a house that changes as nightmares grow increasingly disturbing, while unseen presences seem to watch you from the darkness.',
      'game.tag1': 'Psychological horror',
      'game.tag2': 'Narrative adventure',
      'game.tag3': 'Exploration',
      'game.tag4': 'Puzzles',
      'game.steam': 'Wishlist & Demo on Steam',
      'game.trailer': 'Official trailer',
      'game.experience': 'Enter the interactive experience',
      'game.moreLink': 'View game page & gameplays →',

      'portal.kicker': 'Explore InLoop',
      'portal.gamesTitle': 'Games',
      'portal.gamesDesc': 'Shadows of Christmas Eve: free demo, official trailer, community gameplays, and upcoming releases.',
      'portal.servicesTitle': 'Services',
      'portal.servicesDesc': 'VR environments, concept art, 2D/3D art, VFX, and interactive experiences in Unity, Unreal, Roblox & Fortnite (UEFN).',
      'portal.newsTitle': 'News',
      'portal.newsDesc': 'Festivals, press features, demo updates, and community videos.',
      'portal.open': 'Open →',

      'about.kicker': 'About us',
      'about.title': 'Two people behind every detail',
      'about.body1': 'InLoop Studios is an independent studio formed by two creators passionate about storytelling, world design, and experiences that connect emotionally with players.',
      'about.body2': 'We combine design, 2D and 3D art, visual effects, and programming to build our own games and craft environments, characters, and VR experiences for other projects.',
      'team.yussRole': 'Creative direction · Level design · 2D Art · VR',
      'team.yussBio': 'Co-founder and creative director. Designs levels and environments in Unity, Roblox, and Fortnite (UEFN), produces VR worlds, and creates 2D and concept art.',
      'team.watafoRole': 'Programming · 3D Modeling · VFX',
      'team.watafoBio': 'Co-founder and lead developer. Leads programming and game systems while creating 3D assets, environments, and VFX in Unity and Unreal Engine.',

      'contact.kicker': 'Contact',
      'contact.title': 'Let’s talk.',
      'contact.body': 'Need environments, art, or a VR experience? For projects, collaborations, or press inquiries, write to us directly.',
      'contact.emailLabel': 'EMAIL',
      'contact.copyBtn': 'Copy email',
      'contact.copied': '✓ Email copied',
      'contact.followLabel': 'FOLLOW US',
      'support.kicker': 'SUPPORT US',
      'support.body': 'Support us while we continue developing and improving Shadows of Christmas Eve.',
      'support.button': 'SUPPORT US ON KO-FI',

      'gamesPage.badge': 'Free demo live · Coming soon on Steam',
      'gamesPage.lead': 'Explore a house that changes as nightmares grow increasingly disturbing, while unseen presences seem to watch you from the darkness.',
      'gamesPage.itch': 'Play on itch.io',
      'gamesPage.specPlatforms': 'Platforms',
      'gamesPage.specLangs': 'Languages',
      'gamesPage.specControls': 'Controls',
      'gamesPage.specControlsVal': 'Keyboard, mouse & controller',
      'gamesPage.specStatus': 'Status',
      'gamesPage.specStatusVal': 'Free demo available',
      'gamesPage.aboutKicker': 'About the nightmare',
      'gamesPage.aboutTitle': 'When home stops feeling safe',
      'gamesPage.aboutP1': 'Shadows of Christmas Eve blends atmospheric exploration, narrative puzzles, and psychological tension inside a family home that shifts with every chapter.',
      'gamesPage.aboutP2': 'Try the free demo today, add it to your Steam wishlist, and follow our journey toward the full release.',
      'gamesPage.indieFestBtn': 'Watch Indie Fest Chile 2026 gameplay',
      'gamesPage.pressLink': 'Press & collaborations →',
      'gamesPage.gal1': 'The music box',
      'gamesPage.gal2': 'The dreamworld',
      'gamesPage.gal3': 'Puzzles in the nightmare',
      'gamesPage.gal4': 'Christmas Eve',
      'gamesPage.gal5': 'A house that no longer feels the same',
      'gamesPage.gal6': 'Presences in the dark',
      'gamesPage.expKicker': 'Interactive web experience',
      'gamesPage.expTitle': 'Step inside the house from your browser',
      'gamesPage.expBody': 'Explore a custom interactive experience built around the world of Shadows of Christmas Eve.',
      'gamesPage.communityKicker': 'On YouTube',
      'gamesPage.communityTitle': 'Played by the community',
      'gamesPage.allNewsLink': 'View all news →',
      'gamesPage.tagShowcase': 'OFFICIAL SHOWCASE',
      'gamesPage.tagCommunity': 'COMMUNITY GAMEPLAY',

      'services.kicker': 'Services',
      'services.title': 'From concept to final scene',
      'services.body': 'Alongside our own games, we create worlds, characters, and experiences for other studios, brands, and projects in the engine you need.',
      'services.pickHint': 'Select a discipline to explore the scope',
      'services.vrTitle': 'Environments & VR',
      'services.vrBody': 'Level design and true-scale immersive environments optimized for Meta Quest and PC VR.',
      'services.artTitle': 'Concept art & 2D art',
      'services.artBody': 'Environment concept art, character design, illustration, UI, and promotional art.',
      'services.modelTitle': '3D modeling',
      'services.modelBody': 'Modeling, texturing, and rigging of game-ready characters, props, and environments.',
      'services.vfxTitle': 'Visual effects',
      'services.vfxBody': 'Real-time particles, atmospheres, and effects that bring every scene to life.',
      'services.gamesTitle': 'Games & experiences',
      'services.gamesBody': 'Full development in Unity and Unreal, plus worlds for Roblox and Fortnite (UEFN).',
      'services.deliverables': 'Typical deliverables',
      'services.cta': 'Tell us about your project',
      'services.portfoliosKicker': 'Real team work',
      'services.portfoliosTitle': 'Explore our individual portfolios',
      'services.portfoliosBody': 'Alongside our joint production on Shadows of Christmas Eve, you can browse Yuselen’s and Nicolás’s individual work across 2D art, VR environments, 3D modeling, VFX, and level design.',
      'services.enginesLabel': 'Engines & platforms',
      'services.events': 'Featured at',

      'news.kicker': 'NEWS',
      'news.title': 'InLoop latest',
      'news.intro': 'Updates, events, releases, press, and community gameplays from InLoop Studios.',
      'news.filter.all': 'ALL',
      'news.filter.game': 'GAME',
      'news.filter.events': 'EVENTS',
      'news.filter.press': 'PRESS',
      'news.filter.community': 'COMMUNITY',

      'article.back': '← Back to news',
      'article.kicker': 'UPDATE',
      'article.title': 'New improvements for the Shadows of Christmas Eve demo',
      'article.intro': 'We continue working to refine the playable demo of Shadows of Christmas Eve.',
      'article.date': 'SEPTEMBER 12, 2026',
      'article.li1': 'More consistent pause system',
      'article.li2': 'Timer pauses accurately when expected',
      'article.li3': 'Inventory fixes',
      'article.li4': 'Improved responsiveness when rapidly opening and closing the inventory',
      'article.li5': 'Camera refinements',
      'article.li6': 'Automatic hint display after reading a note',
      'article.li7': 'Improved room-entry sequence',
      'article.li8': 'Language synchronization fixes',
      'article.li9': 'Proper closing of dialogue menus',
      'article.li10': 'Graphics quality selector',
      'article.li11': 'Improvements related to the final timer',
      'article.closing': 'We are also reviewing all player feedback from the demo’s first weeks to keep polishing the experience ahead of the full release.',

      'modal.title': 'Official trailer',
      'modal.openYoutube': 'Watch directly on YouTube →',
      'nightmare.label': 'Glitch Mode',
      'nightmare.on': 'Unstable signal detected…',
      'nightmare.off': 'Signal stabilized.',
      'footer.copy': '© 2026 InLoop Studios. All rights reserved.'
    }
  };

  /* Escenario editorial interactivo en /servicios/ */
  const serviceStages = {
    es: [
      {
        code: '01 / 05',
        title: 'Escenarios y VR',
        desc: 'Diseñamos y construimos entornos inmersivos con narrativa ambiental, iluminación cuidada y rendimiento real para Meta Quest y PC VR.',
        img: '../assets/servicios/vr-egipto.jpg',
        fit: 'cover',
        credit: 'VR Academy · Escenario VR — Yuselen Rivero',
        tags: ['Blockout y Level Design', 'Iluminación y Atmósfera', 'Optimización Quest / PC VR']
      },
      {
        code: '02 / 05',
        title: 'Concept art y arte 2D',
        desc: 'Definimos la dirección visual desde el primer trazo: escenarios, personajes memorables, ilustraciones, sprites, UI y arte promocional.',
        img: '../assets/servicios/2d-yuselen-cony.jpg',
        fit: 'cover',
        credit: 'Diseño de personaje y sprites 2D — Yuselen Rivero',
        tags: ['Concept de Escenarios', 'Diseño de Personajes', 'Sprites, UI y Key Art']
      },
      {
        code: '03 / 05',
        title: 'Modelado 3D',
        desc: 'Modelado, escultura digital, texturizado y rigging de personajes, criaturas, props y escenarios optimizados y listos para motor.',
        img: '../assets/servicios/3d-nicolas-alien.webp',
        fit: 'contain',
        credit: 'Alien Cyborg (3D) — Nicolás Figuera',
        tags: ['ZBrush y Blender', 'Texturizado PBR / Estilizado', 'Rigging listo para motor']
      },
      {
        code: '04 / 05',
        title: 'Efectos visuales',
        desc: 'Partículas, atmósferas, shaders reactivos y efectos en tiempo real que elevan la tensión y dan vida a cada escena.',
        img: '../assets/servicios/vfx-nightmare.jpg',
        fit: 'cover',
        credit: 'Shadows of Christmas Eve (Iluminación y VFX) — InLoop Studios',
        tags: ['VFX en Tiempo Real', 'Shaders y Atmósferas', 'Unity y Unreal Engine']
      },
      {
        code: '05 / 05',
        title: 'Videojuegos y experiencias',
        desc: 'Desarrollo integral de videojuegos, prototipos y mundos interactivos para Unity, Unreal Engine, Roblox y Fortnite (UEFN).',
        img: '../assets/servicios/uefn-yuselen-nitestriker.webp',
        fit: 'cover',
        credit: 'Nite Striker (Fortnite UEFN) — Yuselen Rivero',
        tags: ['Unity y Unreal Engine', 'Mundos en Roblox', 'Experiencias Fortnite (UEFN)']
      }
    ],
    en: [
      {
        code: '01 / 05',
        title: 'Environments & VR',
        desc: 'We design and build immersive environments with environmental storytelling, atmospheric lighting, and smooth performance for Meta Quest and PC VR.',
        img: '../assets/servicios/vr-egipto.jpg',
        fit: 'cover',
        credit: 'VR Academy · VR Environment — Yuselen Rivero',
        tags: ['Blockout & Level Design', 'Lighting & Atmosphere', 'Quest / PC VR Optimization']
      },
      {
        code: '02 / 05',
        title: 'Concept art & 2D art',
        desc: 'Shaping visual identity from the very first sketch: worlds, memorable characters, illustration, sprites, custom UI, and promotional key art.',
        img: '../assets/servicios/2d-yuselen-cony.jpg',
        fit: 'cover',
        credit: 'Character design & 2D sprites — Yuselen Rivero',
        tags: ['Environment Concept Art', 'Character Design', 'Sprites, UI & Key Art']
      },
      {
        code: '03 / 05',
        title: '3D modeling',
        desc: 'Game-ready digital sculpting, modeling, texturing, and rigging for characters, creatures, props, and environments.',
        img: '../assets/servicios/3d-nicolas-alien.webp',
        fit: 'contain',
        credit: 'Alien Cyborg (3D) — Nicolás Figuera',
        tags: ['ZBrush & Blender', 'PBR / Stylized Texturing', 'Engine-ready Rigging']
      },
      {
        code: '04 / 05',
        title: 'Visual effects',
        desc: 'Real-time particles, volumetric moods, reactive shaders, and atmospheric effects that bring every scene to life.',
        img: '../assets/servicios/vfx-nightmare.jpg',
        fit: 'cover',
        credit: 'Shadows of Christmas Eve (Lighting & VFX) — InLoop Studios',
        tags: ['Real-time VFX', 'Shaders & Atmospheres', 'Unity & Unreal Engine']
      },
      {
        code: '05 / 05',
        title: 'Games & experiences',
        desc: 'End-to-end game development, prototypes, and interactive worlds built in Unity, Unreal Engine, Roblox, and Fortnite (UEFN).',
        img: '../assets/servicios/uefn-yuselen-nitestriker.webp',
        fit: 'cover',
        credit: 'Nite Striker (Fortnite UEFN) — Yuselen Rivero',
        tags: ['Unity & Unreal Engine', 'Roblox Worlds', 'Fortnite (UEFN) Experiences']
      }
    ]
  };

  let currentLang = localStorage.getItem('inloop-language') || 'es';
  let activeServiceIndex = 0;

  function renderServiceStage(index) {
    const stageImg = document.getElementById('serviceStageImg');
    if (!stageImg) return;

    activeServiceIndex = index;
    const list = serviceStages[currentLang] || serviceStages.es;
    const item = list[index] || list[0];

    document.getElementById('serviceStageCode').textContent = item.code;
    document.getElementById('serviceStageCredit').textContent = item.credit;
    document.getElementById('serviceStageTitle').textContent = item.title;
    document.getElementById('serviceStageDesc').textContent = item.desc;
    stageImg.src = item.img;
    stageImg.alt = `${item.title} — InLoop Studios`;
    stageImg.classList.toggle('is-contain', item.fit === 'contain');

    const tagsEl = document.getElementById('serviceStageTags');
    if (tagsEl) {
      tagsEl.innerHTML = item.tags.map(tag => `<li>${tag}</li>`).join('');
    }

    document.querySelectorAll('[data-service-index]').forEach(row => {
      row.classList.toggle('active', Number(row.dataset.serviceIndex) === index);
    });
  }

  document.querySelectorAll('[data-service-index]').forEach(row => {
    const idx = Number(row.dataset.serviceIndex);
    row.addEventListener('click', () => renderServiceStage(idx));
    row.addEventListener('mouseenter', () => renderServiceStage(idx));
  });

  function setLanguage(lang) {
    const safeLang = translations[lang] ? lang : 'es';
    currentLang = safeLang;
    document.documentElement.lang = safeLang;

    document.querySelectorAll('[data-i18n]').forEach(element => {
      const key = element.dataset.i18n;
      const value = translations[safeLang][key];
      if (value) {
        element.textContent = value;
        if (element.classList.contains('glitch-title')) {
          element.dataset.text = value;
        }
      }
    });

    languageButtons.forEach(button => {
      button.classList.toggle('active', button.dataset.lang === safeLang);
    });

    renderServiceStage(activeServiceIndex);
    localStorage.setItem('inloop-language', safeLang);
    window.dispatchEvent(new CustomEvent('languageChanged', { detail: safeLang }));
  }

  languageButtons.forEach(button => {
    button.addEventListener('click', () => setLanguage(button.dataset.lang));
  });

  /* Copiar correo con confirmación visual */
  document.querySelectorAll('[data-copy-email]').forEach(button => {
    button.addEventListener('click', async () => {
      const email = button.dataset.copyEmail || 'team@inloopstudios.com';
      try {
        await navigator.clipboard.writeText(email);
      } catch (_) {
        const temp = document.createElement('textarea');
        temp.value = email;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }

      const dict = translations[currentLang] || translations.es;
      button.textContent = dict['contact.copied'];
      setTimeout(() => {
        button.textContent = dict['contact.copyBtn'];
      }, 2000);
    });
  });

  /* Modal ligero de tráiler YouTube */
  const trailerModal = document.getElementById('trailerModal');
  const trailerIframe = document.getElementById('trailerModalIframe');
  const trailerTitle = document.getElementById('trailerModalTitle');
  const trailerYoutubeLink = document.getElementById('trailerModalYoutube');
  const trailerClose = document.getElementById('trailerModalClose');

  function openTrailer(videoId, titleText) {
    if (!trailerModal || !trailerIframe) {
      window.open(`https://www.youtube.com/watch?v=${videoId}`, '_blank', 'noopener,noreferrer');
      return;
    }
    trailerIframe.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;
    if (trailerTitle && titleText) trailerTitle.textContent = titleText;
    if (trailerYoutubeLink) trailerYoutubeLink.href = `https://www.youtube.com/watch?v=${videoId}`;
    trailerModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeTrailer() {
    if (!trailerModal || !trailerIframe) return;
    trailerModal.hidden = true;
    trailerIframe.src = '';
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-trailer-id]').forEach(trigger => {
    trigger.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.button === 1) return;
      event.preventDefault();
      openTrailer(trigger.dataset.trailerId, trigger.dataset.trailerTitle);
    });
  });

  if (trailerClose) {
    trailerClose.addEventListener('click', closeTrailer);
  }
  if (trailerModal) {
    trailerModal.addEventListener('click', (event) => {
      if (event.target === trailerModal) closeTrailer();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !trailerModal.hidden) closeTrailer();
    });
  }

  /* ========================================================================
     INTERACTIVIDAD: LINTERNA EN LA OSCURIDAD + PARALLAX SUTIL EN LOGO
     ======================================================================== */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (!prefersReducedMotion && hasFinePointer) {
    document.querySelectorAll('.hero, .portal-section, .services-editorial-section').forEach(section => {
      section.addEventListener('mousemove', (event) => {
        const rect = section.getBoundingClientRect();
        section.style.setProperty('--mx', `${event.clientX - rect.left}px`);
        section.style.setProperty('--my', `${event.clientY - rect.top}px`);
        section.style.setProperty('--spot-alpha', '1');
      });
      section.addEventListener('mouseleave', () => {
        section.style.setProperty('--spot-alpha', '0');
      });
    });

    document.querySelectorAll('.game-section').forEach(section => {
      const logoWrap = section.querySelector('[data-parallax="logo"]');
      if (!logoWrap) return;
      section.addEventListener('mousemove', (event) => {
        const rect = section.getBoundingClientRect();
        const nx = (event.clientX - rect.left) / rect.width - 0.5;
        const ny = (event.clientY - rect.top) / rect.height - 0.5;
        logoWrap.style.transform = `translate3d(${(nx * 14).toFixed(1)}px, ${(ny * 10).toFixed(1)}px, 0)`;
      });
      section.addEventListener('mouseleave', () => {
        logoWrap.style.transform = 'translate3d(0, 0, 0)';
      });
    });
  }

  /* ========================================================================
     INTERACTIVIDAD: SCROLL REVEAL CINEMATOGRÁFICO
     ======================================================================== */
  const revealSelector = '.portal-row, .team-card, .contact-card, .game-overview-grid, .game-gallery-item, .video-card, .portfolios-box, .news-card';
  let revealObserver = null;

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -28px 0px' });
  }

  window.observeReveals = function observeReveals(scope = document) {
    const items = scope.querySelectorAll(revealSelector);
    if (!revealObserver) {
      items.forEach(el => el.classList.add('is-visible'));
      return;
    }
    items.forEach((el, idx) => {
      if (el.classList.contains('is-visible')) return;
      el.classList.add('reveal-item');
      el.style.transitionDelay = `${Math.min((idx % 3) * 70, 140)}ms`;
      revealObserver.observe(el);
    });
  };

  window.observeReveals(document);

  /* ========================================================================
     INTERACTIVIDAD: LIGHTBOX CINEMATOGRÁFICO (JUEGOS & SERVICIOS)
     ======================================================================== */
  const lightboxTriggers = document.querySelectorAll('.lightbox-trigger');
  if (lightboxTriggers.length > 0) {
    const lb = document.createElement('div');
    lb.className = 'cinema-lightbox';
    lb.hidden = true;
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.innerHTML = `
      <button type="button" class="cinema-lightbox-close" aria-label="Cerrar">✕</button>
      <button type="button" class="cinema-lightbox-nav prev" aria-label="Anterior">←</button>
      <div class="cinema-lightbox-inner">
        <img src="" alt="" />
        <p class="cinema-lightbox-caption"></p>
      </div>
      <button type="button" class="cinema-lightbox-nav next" aria-label="Siguiente">→</button>
    `;
    document.body.appendChild(lb);

    const lbImg = lb.querySelector('img');
    const lbCaption = lb.querySelector('.cinema-lightbox-caption');
    const lbClose = lb.querySelector('.cinema-lightbox-close');
    const lbPrev = lb.querySelector('.cinema-lightbox-nav.prev');
    const lbNext = lb.querySelector('.cinema-lightbox-nav.next');

    let lbItems = [];
    let lbIndex = 0;

    function showLightboxItem(index) {
      if (!lbItems.length) return;
      lbIndex = (index + lbItems.length) % lbItems.length;
      const item = lbItems[lbIndex];
      lbImg.src = item.src;
      lbImg.alt = item.caption || '';
      lbCaption.textContent = item.caption || '';
      const hasNav = lbItems.length > 1;
      lbPrev.hidden = !hasNav;
      lbNext.hidden = !hasNav;
    }

    function openLightbox(items, startIndex = 0) {
      lbItems = items;
      showLightboxItem(startIndex);
      lb.hidden = false;
      document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
      lb.hidden = true;
      document.body.style.overflow = '';
    }

    lightboxTriggers.forEach(trigger => {
      trigger.addEventListener('click', () => {
        if (trigger.id === 'serviceStageLightbox') {
          const list = serviceStages[currentLang] || serviceStages.es;
          const items = list.map(s => ({
            src: s.img,
            caption: `${s.title} — ${s.credit}`
          }));
          openLightbox(items, activeServiceIndex);
          return;
        }

        const group = trigger.dataset.lightboxGroup;
        const groupNodes = group
          ? Array.from(document.querySelectorAll(`.lightbox-trigger[data-lightbox-group="${group}"]`))
          : [trigger];
        const items = groupNodes.map(node => ({
          src: node.dataset.lightboxSrc || node.querySelector('img')?.src || '',
          caption: node.querySelector('figcaption')?.textContent || node.querySelector('img')?.alt || ''
        }));
        openLightbox(items, Math.max(0, groupNodes.indexOf(trigger)));
      });
    });

    lbClose.addEventListener('click', closeLightbox);
    lbPrev.addEventListener('click', () => showLightboxItem(lbIndex - 1));
    lbNext.addEventListener('click', () => showLightboxItem(lbIndex + 1));
    lb.addEventListener('click', (event) => {
      if (event.target === lb) closeLightbox();
    });
    document.addEventListener('keydown', (event) => {
      if (lb.hidden) return;
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') showLightboxItem(lbIndex - 1);
      if (event.key === 'ArrowRight') showLightboxItem(lbIndex + 1);
    });
  }

  /* ========================================================================
     EASTER EGG DISCRETO: MODO PESADILLA (EN EL FOOTER)
     ======================================================================== */
  const footer = document.querySelector('footer');
  if (footer) {
    const copyEl = footer.querySelector('p');
    const metaWrap = document.createElement('div');
    metaWrap.className = 'footer-meta';

    const eyeBtn = document.createElement('button');
    eyeBtn.type = 'button';
    eyeBtn.className = 'nightmare-toggle';
    eyeBtn.setAttribute('aria-pressed', 'false');
    eyeBtn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.8-6 10-6 10 6 10 6-3.8 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="2.6"/></svg>';

    if (copyEl) {
      copyEl.parentNode.insertBefore(metaWrap, copyEl);
      metaWrap.appendChild(copyEl);
      metaWrap.appendChild(eyeBtn);
    } else {
      footer.appendChild(eyeBtn);
    }

    const toast = document.createElement('div');
    toast.className = 'nightmare-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    metaWrap.appendChild(toast);

    let toastTimer = null;
    let glitchLoopTimer = null;
    const glitchTargetsSelector = 'h1, h2, .hero-announcement, .portal-row, .team-card, .contact-card, .service-row, .service-stage-media, .video-card, .news-card, .button';

    function scheduleRandomGlitch() {
      clearTimeout(glitchLoopTimer);
      if (prefersReducedMotion || !document.body.classList.contains('nightmare-mode')) return;

      const delay = 1800 + Math.random() * 2400;
      glitchLoopTimer = setTimeout(() => {
        if (!document.body.classList.contains('nightmare-mode')) return;
        const candidates = Array.from(document.querySelectorAll(glitchTargetsSelector)).filter(el => {
          const r = el.getBoundingClientRect();
          return r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < window.innerHeight;
        });

        if (candidates.length > 0) {
          const pick = candidates[Math.floor(Math.random() * candidates.length)];
          pick.classList.remove('is-glitching');
          void pick.offsetWidth;
          pick.classList.add('is-glitching');
          setTimeout(() => pick.classList.remove('is-glitching'), 260);
        }
        scheduleRandomGlitch();
      }, delay);
    }

    function showNightmareToast(msg) {
      toast.textContent = msg;
      toast.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
    }

    function applyNightmareState(active, announce) {
      document.body.classList.toggle('nightmare-mode', active);
      eyeBtn.setAttribute('aria-pressed', String(active));
      const dict = translations[currentLang] || translations.es;
      eyeBtn.title = dict['nightmare.label'];
      eyeBtn.setAttribute('aria-label', dict['nightmare.label']);
      sessionStorage.setItem('inloop-nightmare', active ? '1' : '0');

      clearTimeout(glitchLoopTimer);
      if (active) {
        scheduleRandomGlitch();
      }

      if (announce) {
        if (!prefersReducedMotion) {
          document.body.classList.remove('nightmare-flash');
          void document.body.offsetWidth;
          document.body.classList.add('nightmare-flash');
        }
        showNightmareToast(active ? dict['nightmare.on'] : dict['nightmare.off']);
      }
    }

    eyeBtn.addEventListener('click', () => {
      const next = !document.body.classList.contains('nightmare-mode');
      applyNightmareState(next, true);
    });

    window.addEventListener('languageChanged', () => {
      const dict = translations[currentLang] || translations.es;
      eyeBtn.title = dict['nightmare.label'];
      eyeBtn.setAttribute('aria-label', dict['nightmare.label']);
    });

    applyNightmareState(sessionStorage.getItem('inloop-nightmare') === '1', false);
  }

  /* Fallback automático para miniaturas de YouTube (maxresdefault -> hqdefault) y externas */
  window.attachImageFallbacks = function attachImageFallbacks(scope = document) {
    scope.querySelectorAll('img[data-yt-fallback]').forEach(img => {
      const id = img.dataset.ytFallback;
      const swapToHq = () => {
        if (img.dataset.ytSwapped) return;
        img.dataset.ytSwapped = '1';
        img.src = `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
      };
      img.addEventListener('error', swapToHq);
      img.addEventListener('load', () => {
        if (img.naturalWidth > 0 && img.naturalWidth <= 120) swapToHq();
      });
      if (img.complete && img.naturalWidth > 0 && img.naturalWidth <= 120) {
        swapToHq();
      }
    });

    scope.querySelectorAll('img[data-img-fallback]').forEach(img => {
      img.addEventListener('error', () => {
        if (img.dataset.imgSwapped) return;
        img.dataset.imgSwapped = '1';
        img.src = img.dataset.imgFallback;
      });
    });
  };

  /* ========================================================================
     GRANO ANALÓGICO Y TRANSICIONES ENTRE PÁGINAS
     ======================================================================== */
  if (!prefersReducedMotion) {
    const grain = document.createElement('div');
    grain.className = 'film-grain';
    grain.setAttribute('aria-hidden', 'true');
    document.body.appendChild(grain);

    const veil = document.createElement('div');
    veil.className = 'page-veil is-entering';
    veil.setAttribute('aria-hidden', 'true');
    document.body.appendChild(veil);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        veil.classList.remove('is-entering');
      });
    });

    window.addEventListener('pageshow', () => {
      veil.classList.remove('is-entering', 'is-leaving');
    });

    document.addEventListener('click', (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }
      const link = event.target.closest('a[href]');
      if (!link) return;
      if (link.target === '_blank' || link.hasAttribute('download') || link.hasAttribute('data-trailer-id')) return;

      const rawHref = link.getAttribute('href') || '';
      if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('mailto:') || rawHref.startsWith('javascript:')) {
        return;
      }

      let dest;
      try {
        dest = new URL(link.href, window.location.href);
      } catch (_) {
        return;
      }

      if (dest.origin !== window.location.origin) return;
      const samePath = dest.pathname.replace(/index\.html$/, '') === window.location.pathname.replace(/index\.html$/, '');
      if (samePath && dest.hash) return;

      event.preventDefault();
      veil.classList.add('is-leaving');
      setTimeout(() => {
        window.location.href = dest.href;
      }, 175);
    });
  }

  window.attachImageFallbacks(document);
  setLanguage(currentLang);
})();
