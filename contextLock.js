export function initContextLockEngine() {
  const layoutWrapper = document.getElementById('dynamic-feature-wrapper');
  const panelNodes = document.querySelectorAll('.bento-node');

  if (!layoutWrapper || panelNodes.length === 0) return;

  let globalActiveIndex = 0;

  panelNodes.forEach(node => {
    const nodeIndex = parseInt(node.getAttribute('data-index'), 10);
    const headerTrigger = node.querySelector('.panel-header-trigger');

    node.addEventListener('mouseenter', () => {
      if (window.innerWidth >= 1024) {
        globalActiveIndex = nodeIndex;
        applyAdaptiveLayoutMotion();
      }
    });

    if (headerTrigger) {
      headerTrigger.addEventListener('click', () => {
        if (window.innerWidth < 1024) {
          globalActiveIndex = (globalActiveIndex === nodeIndex) ? -1 : nodeIndex;
          applyAdaptiveLayoutMotion();
        }
      });
    }
  });

  function applyAdaptiveLayoutMotion() {
    const isDesktopViewport = window.innerWidth >= 1024;

    panelNodes.forEach(node => {
      const nodeIndex = parseInt(node.getAttribute('data-index'), 10);
      const contentLayer = node.querySelector('.panel-body-content');
      
      if (!contentLayer) return;

      if (isDesktopViewport) {
        node.style.boxShadow = '';
        if (nodeIndex === globalActiveIndex) {
          node.style.borderColor = 'var(--accent-glow)';
          node.style.backgroundColor = 'var(--bg-card-hover)';
          node.style.transform = 'translateY(-4px)';
          node.style.boxShadow = '0 10px 30px var(--accent-muted)';
        } else {
          node.style.borderColor = 'var(--border-color)';
          node.style.backgroundColor = 'var(--bg-card)';
          node.style.transform = '';
        }
      } else {
        node.style.transform = '';
        node.style.boxShadow = '';
        node.style.backgroundColor = 'var(--bg-card)';

        if (nodeIndex === globalActiveIndex) {
          node.style.borderColor = 'var(--accent-glow)';
          contentLayer.style.marginTop = '1rem';
          contentLayer.style.maxHeight = `${contentLayer.scrollHeight}px`;
          contentLayer.style.opacity = '1';
        } else {
          node.style.borderColor = 'var(--border-color)';
          contentLayer.style.maxHeight = '0px';
          contentLayer.style.opacity = '0';
          contentLayer.style.marginTop = '0px';
        }
      }
    });
  }

  window.addEventListener('resize', applyAdaptiveLayoutMotion);
  applyAdaptiveLayoutMotion();
}