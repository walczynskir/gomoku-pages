(() => {
  'use strict';

  const copy = {
    en: {
      project: 'A Games Chest project by Robert Walczyński, built with OpenAI Codex. The logo and browser icon were created for this game.',
      sources: 'The palettes, trophy and confetti come from {sudoku:Sudoku Trainer}. Shared button styles, Games Chest navigation and some translations come from {domino:Domino}. Both projects are by Robert Walczyński.',
      fonts: 'The game uses system fonts and Unicode characters. The game package bundles no third-party libraries or fonts. Recent-game icons are loaded from the {catalog:Games Chest catalog}.',
      themes: 'The Garden, Tropics, Beach, Orange Grove, Copper & Patina, and Andromeda night sky illustrations come from Eight Aces and were created with OpenAI ImageGen.',
      logo: 'The wooden logo and simplified favicon were created with OpenAI ImageGen, inspired by a reference supplied by the user. Published sizes are derived from those illustrations.',
    },
    es: {
      project: 'Un proyecto de Games Chest de Robert Walczyński, desarrollado con OpenAI Codex. El logotipo y el icono de la pestaña se crearon para este juego.',
      sources: 'Las paletas, el trofeo y el confeti proceden del {sudoku:Entrenador de Sudoku}. Los estilos de botones compartidos, la navegación de Games Chest y algunas traducciones proceden de {domino:Dominó}. Ambos proyectos son obra de Robert Walczyński.',
      fonts: 'El juego utiliza fuentes del sistema y caracteres Unicode. El paquete del juego no incluye bibliotecas ni fuentes de terceros. Los iconos de los juegos recientes se cargan desde el {catalog:catálogo de Games Chest}.',
      themes: 'Las ilustraciones de Jardín, Trópico, Playa, Naranjal, Cobre y pátina y Cielo nocturno con Andrómeda proceden de Ocho Ases y se crearon con OpenAI ImageGen.',
      logo: 'El logotipo de madera y el icono simplificado de la pestaña se crearon con OpenAI ImageGen a partir de una referencia facilitada por el usuario. Las versiones publicadas en distintos tamaños se prepararon a partir de esas ilustraciones.',
    },
    de: {
      project: 'Ein Projekt von Robert Walczyński für Games Chest, entwickelt mit OpenAI Codex. Das Logo und das Tab-Symbol wurden für dieses Spiel erstellt.',
      sources: 'Die Farbpaletten, der Pokal und das Konfetti stammen aus dem {sudoku:Sudoku-Trainer}. Gemeinsame Schaltflächenstile, die Navigation von Games Chest und einige Übersetzungen stammen aus {domino:Domino}. Beide Projekte stammen von Robert Walczyński.',
      fonts: 'Das Spiel verwendet Systemschriften und Unicode-Zeichen. Das Spielpaket enthält keine Bibliotheken oder Schriften von Drittanbietern. Die Symbole der zuletzt geöffneten Spiele werden aus dem {catalog:Games-Chest-Katalog} geladen.',
      themes: 'Die Illustrationen für Garten, Tropen, Strand, Orangenhain, Kupfer und Patina sowie Nachthimmel mit Andromeda stammen aus Acht Asse und wurden mit OpenAI ImageGen erstellt.',
      logo: 'Das Holzlogo und das vereinfachte Favicon wurden mit OpenAI ImageGen nach einer Vorlage des Nutzers erstellt. Die veröffentlichten Größen wurden aus diesen Illustrationen abgeleitet.',
    },
    'zh-Hans': {
      project: '这是 Robert Walczyński 借助 OpenAI Codex 开发的 Games Chest 项目。标志和浏览器标签页图标均为本游戏专门制作。',
      sources: '调色板、奖杯和彩纸特效取自{sudoku:数独训练器}。共用的按钮样式、Games Chest 导航和部分译文取自{domino:多米诺骨牌}。这两个项目均由 Robert Walczyński 创作。',
      fonts: '游戏使用系统字体和 Unicode 字符。游戏包不含第三方库或字体。最近打开的游戏的图标从{catalog:Games Chest 游戏目录}加载。',
      themes: '花园、热带、海滩、橙园、铜与铜绿以及带有仙女座星系的夜空插图均来自《八张王牌》，由 OpenAI ImageGen 生成。',
      logo: '木质标志和简化的浏览器标签页图标由 OpenAI ImageGen 根据用户提供的参考素材制作。发布的各尺寸版本均以这些插图为基础。',
    },
    hi: {
      project: 'यह Games Chest की एक परियोजना है, जिसे Robert Walczyński ने OpenAI Codex की मदद से बनाया है। लोगो और ब्राउज़र टैब का आइकन इसी खेल के लिए बनाए गए हैं।',
      sources: 'रंग-पैलेट, ट्रॉफी और कॉन्फ़ेटी {sudoku:सुडोकू ट्रेनर} से लिए गए हैं। बटनों की साझा शैलियाँ, Games Chest का नेविगेशन और कुछ अनुवाद {domino:डोमिनो} से लिए गए हैं। दोनों परियोजनाएँ Robert Walczyński की हैं।',
      fonts: 'खेल सिस्टम फ़ॉन्ट और यूनिकोड वर्णों का उपयोग करता है। इसके पैकेज में तीसरे पक्ष की कोई लाइब्रेरी या फ़ॉन्ट शामिल नहीं है। हाल ही में खोले गए खेलों के आइकन {catalog:Games Chest की खेल-सूची} से लोड होते हैं।',
      themes: 'बगीचा, उष्णकटिबंध, समुद्र तट, संतरे का बाग, तांबा और हरितिमा तथा एंड्रोमेडा वाले रात के आसमान की तस्वीरें आठ इक्के खेल से ली गई हैं। उन्हें OpenAI ImageGen से बनाया गया था।',
      logo: 'लकड़ी का लोगो और ब्राउज़र टैब का सरल आइकन उपयोगकर्ता की दी हुई संदर्भ सामग्री से प्रेरित हैं और OpenAI ImageGen से बनाए गए हैं। प्रकाशित किए गए अलग-अलग आकार इन्हीं चित्रों से तैयार किए गए हैं।',
    },
    fr: {
      project: 'Un projet Games Chest de Robert Walczyński, réalisé avec l’aide d’OpenAI Codex. Le logo et l’icône d’onglet ont été créés pour ce jeu.',
      sources: 'Les palettes, le trophée et les confettis proviennent de l’{sudoku:Entraîneur de sudoku}. Les styles de boutons communs, la navigation de Games Chest et certaines traductions proviennent de {domino:Domino}. Les deux projets sont de Robert Walczyński.',
      fonts: 'Le jeu utilise les polices du système et des caractères Unicode. Le jeu ne contient ni bibliothèques ni polices tierces. Les icônes des jeux récemment ouverts sont chargées depuis le {catalog:catalogue Games Chest}.',
      themes: 'Les illustrations du Jardin, des Tropiques, de la Plage, de l’Orangeraie, de Cuivre et patine et du Ciel nocturne avec Andromède proviennent du jeu Huit As et ont été créées avec OpenAI ImageGen.',
      logo: 'Le logo en bois et l’icône d’onglet simplifiée ont été créés avec OpenAI ImageGen à partir d’une référence fournie par l’utilisateur. Les différents formats publiés ont été préparés à partir de ces illustrations.',
    },
    ar: {
      project: 'مشروع من Games Chest أنشأه Robert Walczyński بمساعدة OpenAI Codex. صُمّم الشعار وأيقونة علامة تبويب المتصفح خصيصًا لهذه اللعبة.',
      sources: 'لوحات الألوان والكأس والقصاصات الاحتفالية مأخوذة من {sudoku:مدرّب سودوكو}. أما أنماط الأزرار المشتركة والتنقّل في Games Chest وبعض الترجمات فمأخوذة من {domino:الدومينو}. كلا المشروعين من عمل Robert Walczyński.',
      fonts: 'تستخدم اللعبة خطوط النظام ومحارف Unicode. ولا تتضمن حزمة اللعبة أي مكتبات أو خطوط تابعة لجهات خارجية. تُحمَّل أيقونات الألعاب المفتوحة مؤخرًا من {catalog:دليل ألعاب Games Chest}.',
      themes: 'رسوم الحديقة والمناطق الاستوائية والشاطئ وبستان البرتقال والنحاس والزنجار وسماء الليل مع مجرّة أندروميدا مأخوذة من لعبة الآسات الثمانية، وقد أُنشئت باستخدام OpenAI ImageGen.',
      logo: 'أُنشئ الشعار الخشبي وأيقونة علامة التبويب المبسّطة باستخدام OpenAI ImageGen استنادًا إلى مرجع قدّمه المستخدم. وأُعدّت المقاسات المنشورة انطلاقًا من هذه الرسوم.',
    },
    it: {
      project: 'Un progetto Games Chest di Robert Walczyński, realizzato con l’aiuto di OpenAI Codex. Il logo e l’icona della scheda sono stati creati per questo gioco.',
      sources: 'Le palette, il trofeo e i coriandoli provengono da {sudoku:Allenatore di Sudoku}. Gli stili dei pulsanti condivisi, la navigazione di Games Chest e alcune traduzioni provengono da {domino:Domino}. Entrambi i progetti sono di Robert Walczyński.',
      fonts: 'Il gioco usa i caratteri di sistema e i caratteri Unicode. Il pacchetto del gioco non include librerie o font di terze parti. Le icone dei giochi aperti di recente vengono caricate dal {catalog:catalogo di Games Chest}.',
      themes: 'Le illustrazioni di Giardino, Tropici, Spiaggia, Aranceto, Rame e patina e Cielo notturno con Andromeda provengono dal gioco Otto Assi e sono state create con OpenAI ImageGen.',
      logo: 'Il logo in legno e l’icona semplificata della scheda sono stati creati con OpenAI ImageGen a partire da un riferimento fornito dall’utente. Le versioni pubblicate nelle diverse dimensioni sono state ricavate da queste illustrazioni.',
    },
    uk: {
      project: 'Проєкт Games Chest Роберта Вальчинського (Robert Walczyński), створений за допомогою OpenAI Codex. Логотип і піктограму вкладки створено для цієї гри.',
      sources: 'Палітри, кубок і конфеті походять із {sudoku:Тренера судоку}. Спільні стилі кнопок, навігація Games Chest і частина перекладів походять із {domino:Доміно}. Автор обох проєктів — Robert Walczyński.',
      fonts: 'Гра використовує системні шрифти та символи Unicode. Пакет гри не містить сторонніх бібліотек чи шрифтів. Піктограми нещодавно відкритих ігор завантажуються з {catalog:каталогу Games Chest}.',
      themes: 'Ілюстрації Саду, Тропіків, Пляжу, Апельсинового гаю, Міді й патини та Нічного неба з Андромедою походять із гри «Вісім тузів» і створені за допомогою OpenAI ImageGen.',
      logo: 'Дерев’яний логотип і спрощену піктограму вкладки створено за допомогою OpenAI ImageGen на основі зразка, наданого користувачем. Опубліковані версії різних розмірів підготовлено з цих ілюстрацій.',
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
