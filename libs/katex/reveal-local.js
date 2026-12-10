window.RevealLocalMath = {
  id: 'local-katex',
  init: deck => {
    const render = () => {
      renderMathInElement(deck.getSlidesElement(), {
        delimiters: [
          {left: '$$', right: '$$', display: true},
          {left: '$', right: '$', display: false},
          {left: '\\(', right: '\\)', display: false},
          {left: '\\[', right: '\\]', display: true}
        ],
        throwOnError: false
      });
      deck.layout();
    };
    if (deck.isReady()) render();
    else deck.on('ready', render);
  }
};
