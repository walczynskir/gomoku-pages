(() => {
  'use strict';

  const copy = {
    en: {
      sources: 'The palettes, trophy and confetti come from {sudoku:Sudoku Trainer}. Shared button styles, Games Chest navigation and some translations come from {domino:Domino}. Both projects are by Robert Walczyński.',
      fonts: 'The game uses system fonts and Unicode characters. The game package bundles no third-party libraries or fonts.',
      catalog: 'Recent-game icons are loaded from the {catalog:Games Chest catalog}.',
      themes: 'The theme illustrations used in Gomoku are Garden, Tropics, Beach, Orange Grove, Copper & Patina, and Starry Sky with Andromeda.',
      logo: 'The game icon and favicon were designed for Games Chest.',
    },
    es: {
      sources: 'Las paletas, el trofeo y el confeti proceden del {sudoku:Entrenador de Sudoku}. Los estilos de botones compartidos, la navegación de Games Chest y algunas traducciones proceden de {domino:Dominó}. Ambos proyectos son obra de Robert Walczyński.',
      fonts: 'El juego utiliza fuentes del sistema y caracteres Unicode. El paquete del juego no incluye bibliotecas ni fuentes de terceros.',
      catalog: 'Los iconos de los juegos recientes se cargan desde el {catalog:catálogo de Games Chest}.',
      themes: 'Los temas ilustrados de Gomoku son Jardín, Trópico, Playa, Naranjal, Cobre y pátina y Cielo nocturno con Andrómeda.',
      logo: 'El icono del juego y el favicon se diseñaron para Games Chest.',
    },
    de: {
      sources: 'Die Farbpaletten, der Pokal und das Konfetti stammen aus dem {sudoku:Sudoku-Trainer}. Gemeinsame Schaltflächenstile, die Navigation von Games Chest und einige Übersetzungen stammen aus {domino:Domino}. Beide Projekte stammen von Robert Walczyński.',
      fonts: 'Das Spiel verwendet Systemschriften und Unicode-Zeichen. Das Spielpaket enthält keine Bibliotheken oder Schriften von Drittanbietern.',
      catalog: 'Die Symbole der zuletzt geöffneten Spiele werden aus dem {catalog:Games-Chest-Katalog} geladen.',
      themes: 'Gomoku verwendet die Illustrationen für Garten, Tropen, Strand, Orangenhain, Kupfer und Patina sowie Nachthimmel mit Andromeda.',
      logo: 'Das Spielsymbol und das Favicon wurden für Games Chest entworfen.',
    },
    'zh-Hans': {
      sources: '调色板、奖杯和彩纸特效取自{sudoku:数独训练器}。共用的按钮样式、Games Chest 导航和部分译文取自{domino:多米诺骨牌}。这两个项目均由 Robert Walczyński 创作。',
      fonts: '游戏使用系统字体和 Unicode 字符。游戏包不含第三方库或字体。',
      catalog: '最近打开的游戏的图标从{catalog:Games Chest 游戏目录}加载。',
      themes: '五子棋使用的主题包括花园、热带、海滩、橙园、铜与铜绿以及带有仙女座星系的夜空。',
      logo: '游戏图标和网站图标均为 Games Chest 设计。',
    },
    hi: {
      sources: 'रंग-पैलेट, ट्रॉफी और कॉन्फ़ेटी {sudoku:सुडोकू ट्रेनर} से लिए गए हैं। बटनों की साझा शैलियाँ, Games Chest का नेविगेशन और कुछ अनुवाद {domino:डोमिनो} से लिए गए हैं। दोनों परियोजनाएँ Robert Walczyński की हैं।',
      fonts: 'खेल सिस्टम फ़ॉन्ट और यूनिकोड वर्णों का उपयोग करता है। इसके पैकेज में तीसरे पक्ष की कोई लाइब्रेरी या फ़ॉन्ट शामिल नहीं है।',
      catalog: 'हाल ही में खोले गए खेलों के आइकन {catalog:Games Chest की खेल-सूची} से लोड होते हैं।',
      themes: 'गोमोकू में ये थीम हैं बगीचा, उष्णकटिबंध, समुद्र तट, संतरे का बाग, तांबा और हरितिमा और एंड्रोमेडा वाला रात का आसमान।',
      logo: 'गेम का आइकन और फ़ेविकॉन Games Chest के लिए बनाए गए हैं।',
    },
    fr: {
      sources: 'Les palettes, le trophée et les confettis proviennent de l’{sudoku:Entraîneur de sudoku}. Les styles de boutons communs, la navigation de Games Chest et certaines traductions proviennent de {domino:Domino}. Les deux projets sont de Robert Walczyński.',
      fonts: 'Le jeu utilise les polices du système et des caractères Unicode. Le jeu ne contient ni bibliothèques ni polices tierces.',
      catalog: 'Les icônes des jeux récemment ouverts sont chargées depuis le {catalog:catalogue Games Chest}.',
      themes: 'Les thèmes illustrés de Gomoku sont Jardin, Tropiques, Plage, Orangeraie, Cuivre et patine et Ciel nocturne avec Andromède.',
      logo: 'L’icône du jeu et le favicon ont été créés pour Games Chest.',
    },
    ar: {
      sources: 'لوحات الألوان والكأس والقصاصات الاحتفالية مأخوذة من {sudoku:مدرّب سودوكو}. أما أنماط الأزرار المشتركة والتنقّل في Games Chest وبعض الترجمات فمأخوذة من {domino:الدومينو}. كلا المشروعين من عمل Robert Walczyński.',
      fonts: 'تستخدم اللعبة خطوط النظام ومحارف Unicode. ولا تتضمن حزمة اللعبة أي مكتبات أو خطوط تابعة لجهات خارجية.',
      catalog: 'تُحمَّل أيقونات الألعاب المفتوحة مؤخرًا من {catalog:دليل ألعاب Games Chest}.',
      themes: 'تشمل السمات المصوّرة في غوموكو الحديقة والمناطق الاستوائية والشاطئ وبستان البرتقال والنحاس والزنجار وسماء الليل مع مجرّة أندروميدا.',
      logo: 'صُممت أيقونة اللعبة وأيقونة الموقع لمشروع Games Chest.',
    },
    it: {
      sources: 'Le palette, il trofeo e i coriandoli provengono da {sudoku:Allenatore di Sudoku}. Gli stili dei pulsanti condivisi, la navigazione di Games Chest e alcune traduzioni provengono da {domino:Domino}. Entrambi i progetti sono di Robert Walczyński.',
      fonts: 'Il gioco usa i caratteri di sistema e i caratteri Unicode. Il pacchetto del gioco non include librerie o font di terze parti.',
      catalog: 'Le icone dei giochi aperti di recente vengono caricate dal {catalog:catalogo di Games Chest}.',
      themes: 'I temi illustrati di Gomoku sono Giardino, Tropici, Spiaggia, Aranceto, Rame e patina e Cielo notturno con Andromeda.',
      logo: 'L’icona del gioco e la favicon sono state create per Games Chest.',
    },
    uk: {
      sources: 'Палітри, кубок і конфеті походять із {sudoku:Тренера судоку}. Спільні стилі кнопок, навігація Games Chest і частина перекладів походять із {domino:Доміно}. Автор обох проєктів — Robert Walczyński.',
      fonts: 'Гра використовує системні шрифти та символи Unicode. Пакет гри не містить сторонніх бібліотек чи шрифтів.',
      catalog: 'Піктограми нещодавно відкритих ігор завантажуються з {catalog:каталогу Games Chest}.',
      themes: 'Ілюстровані теми в Ґомоку: «Сад», «Тропіки», «Пляж», «Апельсиновий гай», «Мідь і патина» та «Нічне небо» з Андромедою.',
      logo: 'Піктограму гри та фавікон створено для Games Chest.',
    },
  };

  const paragraphs = copy[document.documentElement.lang];
  if (!paragraphs) return;

  for (const paragraph of document.querySelectorAll('[data-gomoku-credit]')) {
    const text = paragraphs[paragraph.dataset.gomokuCredit];
    const content = [];
    let offset = 0;
    for (const match of text.matchAll(/\{(\w+):([^{}]+)\}/g)) {
      const [placeholder, name, label] = match;
      const link = paragraph.querySelector(`[data-credit-link="${name}"]`);
      link.textContent = label;
      content.push(text.slice(offset, match.index), link);
      offset = match.index + placeholder.length;
    }
    paragraph.replaceChildren(...content, text.slice(offset));
  }
})();
