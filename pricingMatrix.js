const PRICING_MATRIX = {
  currencies: {
    USD: { symbol: '$', tariff: 1.0 },
    INR: { symbol: '₹', tariff: 83.0 },
    EUR: { symbol: '€', tariff: 0.92 }
  },
  tiers: {
    starter: { baseMonthly: 29 },
    growth: { baseMonthly: 79 },
    enterprise: { baseMonthly: 199 }
  },
  discountMultiplier: 0.20
};

export function initPricingEngine() {
  const currencyButtons = document.querySelectorAll('.currency-pill');
  const billingButtons = document.querySelectorAll('.billing-pill');
  const agentSlider = document.getElementById('agent-slider');
  const agentDisplay = document.getElementById('agent-count-display');
  const nodeScaleMetricText = document.getElementById('node-scale-metric');
  const codeScaleValueText = document.getElementById('code-scale-value');

  if (!currencyButtons.length || !billingButtons.length || !agentSlider || !agentDisplay) return;

  function getActiveBilling() {
    const activeButton = Array.from(billingButtons).find(button => button.classList.contains('active'));
    return activeButton ? activeButton.dataset.billing : 'monthly';
  }

  function getActiveCurrency() {
    const activeButton = Array.from(currencyButtons).find(button => button.classList.contains('active'));
    return activeButton ? activeButton.dataset.currency : 'USD';
  }

  function setActiveButton(group, value, dataKey) {
    group.forEach(button => {
      const isSelected = button.dataset[dataKey] === value;
      button.classList.toggle('active', isSelected);
      button.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
    });
  }

  function formatCurrencyNumber(value) {
    const currency = getActiveCurrency();
    const localeMap = { USD: 'en-US', INR: 'en-IN', EUR: 'de-DE' };
    const locale = localeMap[currency] || 'en-US';
    try {
      return new Intl.NumberFormat(locale, { style: 'currency', currency, maximumFractionDigits: 0 })
        .format(Math.round(value))
        .replace(/[^0-9]/g, '');
    } catch (e) {
      return Math.round(value).toString();
    }
  }

  function computeAndMutateDOM() {
    const activeCurrency = getActiveCurrency();
    const isAnnualBilling = getActiveBilling() === 'annual';
    const currentScaleValue = parseInt(agentSlider.value, 10);
    const loadScaleFactor = currentScaleValue / 100;
    const targetCurrencyMeta = PRICING_MATRIX.currencies[activeCurrency];

    agentDisplay.textContent = `${currentScaleValue}%`;

    if (nodeScaleMetricText) {
      nodeScaleMetricText.textContent = `Scale factor: ${currentScaleValue}% capacity`;
    }

    if (codeScaleValueText) {
      codeScaleValueText.textContent = `"${currentScaleValue}%"`;
    }

    const priceValueNodes = document.querySelectorAll('.dynamic-price-node');
    const symbolNodes = document.querySelectorAll('.price-symbol');

    symbolNodes.forEach(symbolNode => {
      if (symbolNode.textContent !== targetCurrencyMeta.symbol) {
        symbolNode.textContent = targetCurrencyMeta.symbol;
      }
    });

    priceValueNodes.forEach(priceNode => {
      const tierIdentifier = priceNode.getAttribute('data-tier');
      const baseMonthlyRate = Number(priceNode.dataset.basePrice) || PRICING_MATRIX.tiers[tierIdentifier].baseMonthly;
      let localizedPriceResult = baseMonthlyRate * targetCurrencyMeta.tariff * loadScaleFactor;

      if (isAnnualBilling) {
        localizedPriceResult = localizedPriceResult * (1 - PRICING_MATRIX.discountMultiplier);
      }

      const roundedPriceValue = formatCurrencyNumber(localizedPriceResult);
      if (priceNode.textContent !== roundedPriceValue) {
        priceNode.textContent = roundedPriceValue;
      }
    });

    const periodNodes = document.querySelectorAll('.price-period');
    const pricePeriodText = isAnnualBilling ? '/yr' : '/mo';
    periodNodes.forEach(periodNode => {
      if (periodNode.textContent !== pricePeriodText) {
        periodNode.textContent = pricePeriodText;
      }
    });
  }

  currencyButtons.forEach(button => {
    button.addEventListener('click', () => {
      setActiveButton(currencyButtons, button.dataset.currency, 'currency');
      computeAndMutateDOM();
    });
  });

  billingButtons.forEach(button => {
    button.addEventListener('click', () => {
      setActiveButton(billingButtons, button.dataset.billing, 'billing');
      computeAndMutateDOM();
    });
  });

  agentSlider.addEventListener('input', computeAndMutateDOM);

  const pricingCards = document.querySelectorAll('.pricing-card');
  function activatePricingCard(selectedCard) {
    pricingCards.forEach(card => card.classList.remove('featured'));
    selectedCard.classList.add('featured');
  }

  pricingCards.forEach(card => {
    card.addEventListener('click', () => activatePricingCard(card));
  });

  computeAndMutateDOM();
}
