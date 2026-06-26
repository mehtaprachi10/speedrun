import { initPricingEngine } from './modules/pricingMatrix.js';
import { initContextLockEngine } from './modules/contextLock.js';

// Safely initialize Lucide icons if the library is loaded
if (typeof lucide !== 'undefined' && typeof lucide.createIcons === 'function') {
  lucide.createIcons();
}

document.addEventListener('DOMContentLoaded', () => {
  const orchestrationStart = performance.now();

  try {
    // 1. Initialize core computation systems
    initPricingEngine();
    initContextLockEngine();

    // 2. High-Fidelity UI Custom Theme Selector System Intersections
    const themeDots = document.querySelectorAll('.theme-dot');
    const codeThemeColorText = document.getElementById('code-theme-color');

    themeDots.forEach(dot => {
      dot.addEventListener('click', () => {
        themeDots.forEach(d => d.style.border = 'none');
        dot.style.border = '2px solid #ffffff';
        
        const selectedColor = dot.getAttribute('data-color');
        
        // Dynamic variable propagation across root element structures
        document.documentElement.style.setProperty('--accent-glow', selectedColor);
        document.documentElement.style.setProperty('--accent-muted', `${selectedColor}14`);
        
        // Rewrite terminal code viewer attribute live
        if (codeThemeColorText) {
          codeThemeColorText.textContent = `"${selectedColor}"`;
        }

        // Instantly force context rendering engines to re-verify border updates
        const resizeEvent = new Event('resize');
        window.dispatchEvent(resizeEvent);
      });
    });

    // 3. Simulated Telemetry Processing Banner Engine (Continuous Ticking Loops)
    const throughputDisplay = document.getElementById('live-throughput');
    if (throughputDisplay) {
      const updateTelemetryMetrics = () => {
        const generatedLoad = (Math.random() * (49.4 - 44.1) + 44.1).toFixed(1);
        const computationalLatency = Math.floor(Math.random() * (14 - 9) + 9);
        throughputDisplay.textContent = `Graph Processing: ${generatedLoad} Gbps // Matrix Latency: ${computationalLatency}ms`;
      };
      
      setInterval(updateTelemetryMetrics, 2200);
      updateTelemetryMetrics(); 
    }

    // 4. Interactive Sandbox Toggle Behavior for Dashboard UI Builder Matrix Preview
    const nodeTriggerCard = document.getElementById('node-trigger-card');
    const nodeProcessingCard = document.getElementById('node-processing-card');
    if (nodeTriggerCard && nodeProcessingCard) {
      setInterval(() => {
        nodeTriggerCard.classList.toggle('active-node');
        nodeProcessingCard.classList.toggle('active-node');
      }, 3000);
    }

    // 5. Interactive Tab Selection Filter Filter Matrix Logic
    const matrixTabs = document.querySelectorAll('.matrix-tab-btn');
    matrixTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        matrixTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const targetedPaneId = tab.getAttribute('data-matrix-target');
        document.querySelectorAll('.matrix-data-panel').forEach(pane => {
          pane.classList.remove('active');
        });

        const activePane = document.getElementById(`matrix-pane-${targetedPaneId}`);
        if (activePane) activePane.classList.add('active');
      });
    });

    const orchestrationDuration = performance.now() - orchestrationStart;
    console.log(
      `%c⚡ Architecture Bootstrap Finalized: ${orchestrationDuration.toFixed(2)}ms`, 
      'color: #3b82f6; font-weight: bold; font-family: monospace;'
    );

  } catch (error) {
    console.error('❌ Compilation failure initialized inside setup blocks:', error);
  }
});

