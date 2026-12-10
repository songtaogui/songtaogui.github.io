(() => {
  window.popgenCharts = [];
  window.popgenChartsReady = Promise.all(Array.from(document.querySelectorAll('.doctoral-course [data-vega-src]'), async container => {
    try {
      const result = await vegaEmbed(container, container.dataset.vegaSrc, {renderer: 'svg', actions: false});
      window.popgenCharts.push({container, view: result.view});
      if (window.Reveal && Reveal.isReady()) Reveal.layout();
    } catch (error) {
      container.textContent = '图表未加载，请检查本站 charts 文件及本地 Vega 库。';
      console.error(error);
      throw error;
    }
  }));
  const updateAnimation = container => {
    const slide = container.closest('section');
    const visible = Array.from(slide.querySelectorAll('.fragment.visible')).map(fragment => Number(fragment.dataset.fragmentIndex));
    const phase = visible.length ? Math.max(...visible) + 1 : 0;
    container.querySelectorAll('[class^="phase-"]').forEach(element => {
      element.style.opacity = Number(element.getAttribute('class').split('-')[1]) <= phase ? '1' : '0';
    });
  };
  const containers = Array.from(document.querySelectorAll('.doctoral-course [data-popgen-animation]'));
  window.popgenAnimationsReady = Promise.all(containers.map(async container => {
    const response = await fetch(container.dataset.src);
    if (!response.ok) throw new Error(`Animation HTTP ${response.status}: ${container.dataset.src}`);
    const documentSvg = new DOMParser().parseFromString(await response.text(), 'image/svg+xml');
    if (documentSvg.querySelector('parsererror')) throw new Error(`Invalid SVG: ${container.dataset.src}`);
    container.replaceChildren(document.importNode(documentSvg.documentElement, true));
    updateAnimation(container);
  }));
  window.addEventListener('load', () => {
    ['ready', 'slidechanged', 'fragmentshown', 'fragmenthidden'].forEach(event => Reveal.on(event, () => containers.forEach(updateAnimation)));
    containers.forEach(updateAnimation);
  });
})();
