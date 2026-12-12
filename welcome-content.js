document.addEventListener('DOMContentLoaded', () => {
  const introduction = {
    pl: "Naciśnij „+”, aby zacząć. Ułóż pięć swoich znaków w linii poziomej, pionowej lub ukośnej. Na telefonie dotknij pustego pola i potwierdź ruch przyciskiem pod planszą.",
    en: "Press “+” to start. Line up five of your marks horizontally, vertically or diagonally. On a phone, tap an empty square and confirm with the button below the board.",
    de: "Starte mit „+“. Bringe fünf deiner Zeichen waagerecht, senkrecht oder diagonal in eine Reihe. Tippe am Handy auf ein leeres Feld und bestätige unter dem Brett.",
    es: "Pulsa «+» para empezar. Alinea cinco marcas propias en horizontal, vertical o diagonal. En el móvil, toca una casilla vacía y confirma debajo del tablero.",
    fr: "Lancez une partie avec « + ». Alignez cinq de vos marques à l’horizontale, à la verticale ou en diagonale. Sur téléphone, touchez une case vide puis confirmez sous le plateau.",
    it: "Premi «+» per iniziare. Allinea cinque dei tuoi segni in orizzontale, verticale o diagonale. Sul telefono, tocca una casella vuota e conferma sotto la griglia.",
    uk: "Натисніть «+», щоб почати. Вишикуйте п’ять своїх знаків по горизонталі, вертикалі або діагоналі. На телефоні торкніться порожньої клітинки й підтвердьте хід під дошкою.",
    ar: "اضغط على «+» للبدء. ضع خمس علامات لك على خط أفقي أو عمودي أو قطري. على الهاتف، اضغط على خانة فارغة ثم أكّد حركتك بالزر أسفل اللوحة.",
    hi: "शुरू करने के लिए «+» दबाएँ। अपने पाँच निशान एक सीधी क्षैतिज, खड़ी या तिरछी कतार में लगाएँ। फ़ोन पर खाली खाना चुनें और बोर्ड के नीचे बटन से चाल की पुष्टि करें।",
    "zh-Hans": "点击“+”开始。让自己的五个标记在横、竖或斜线上相连。在手机上，先点空格，再用棋盘下方的按钮确认。",
  };

  window.GamesChestWelcome.mount({
    game: "gomoku",
    destination: document.querySelector("dialog.shared-settings .settings-body"),
    getContent: language => introduction[language] ?? introduction.en,
  });
});
