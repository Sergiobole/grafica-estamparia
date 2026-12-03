/**
 * Croma & Trama — Gráfica Rápida & Estamparia
 * Interatividade pura (ES6+), sem dependências externas.
 */

const CONFIG = {
  storeName: 'Croma & Trama',
  whatsappNumber: '5511999999999', // Substitua pelo número real da loja (DDI + DDD + Número)
  artHelpFee: 60,
  expressRate: 0.18,
};

const PRODUCTS = {
  'camiseta-dtf': {
    name: 'Camiseta Algodão 30.1 (DTF)',
    unitLabel: 'unidades',
    basePrice: 48.9,
    min: 5,
    max: 200,
    step: 5,
    defaultQty: 25,
    presets: [10, 25, 50, 100, 200],
    extraSideLabel: 'Estampa Frente + Verso',
    extraSideUnit: 12.0,
    leadTime: '3 a 4 dias úteis',
    discounts: [
      { min: 100, rate: 0.24 },
      { min: 50, rate: 0.16 },
      { min: 25, rate: 0.10 },
      { min: 10, rate: 0.05 },
    ],
  },
  'cartao-visita': {
    name: 'Cartão de Visita Couchê 300g',
    unitLabel: 'unidades',
    basePrice: 0.65,
    min: 100,
    max: 2000,
    step: 100,
    defaultQty: 500,
    presets: [100, 250, 500, 1000, 2000],
    extraSideLabel: 'Laminação Fosca + Verniz UV',
    extraSideUnit: 0.16,
    leadTime: '2 a 3 dias úteis',
    discounts: [
      { min: 1000, rate: 0.35 },
      { min: 500, rate: 0.24 },
      { min: 250, rate: 0.12 },
    ],
  },
  'caneca-ceramica': {
    name: 'Caneca Cerâmica AAA Sublimada',
    unitLabel: 'unidades',
    basePrice: 32.0,
    min: 5,
    max: 200,
    step: 5,
    defaultQty: 20,
    presets: [10, 20, 50, 100, 150],
    extraSideLabel: 'Caixinha Individual Personalizada',
    extraSideUnit: 4.5,
    leadTime: '2 a 3 dias úteis',
    discounts: [
      { min: 100, rate: 0.28 },
      { min: 50, rate: 0.18 },
      { min: 20, rate: 0.10 },
    ],
  },
  'adesivo-vinil': {
    name: 'Adesivo Vinil Recorte Especial',
    unitLabel: 'unidades',
    basePrice: 1.45,
    min: 50,
    max: 1000,
    step: 50,
    defaultQty: 200,
    presets: [50, 100, 200, 500, 1000],
    extraSideLabel: 'Laminação Protetora UV',
    extraSideUnit: 0.35,
    leadTime: '2 dias úteis',
    discounts: [
      { min: 500, rate: 0.34 },
      { min: 200, rate: 0.20 },
      { min: 100, rate: 0.10 },
    ],
  },
  'kit-corporativo': {
    name: 'Kit Corporativo (Camiseta + Caneca + Ecobag)',
    unitLabel: 'kits',
    basePrice: 98.0,
    min: 5,
    max: 150,
    step: 5,
    defaultQty: 25,
    presets: [10, 25, 50, 100, 150],
    extraSideLabel: 'Embalagem Caixa Kraft c/ Adesivo',
    extraSideUnit: 11.0,
    leadTime: '4 a 5 dias úteis',
    discounts: [
      { min: 100, rate: 0.20 },
      { min: 50, rate: 0.14 },
      { min: 25, rate: 0.08 },
    ],
  },
};

const TECHNIQUES = {
  dtf: {
    badge: 'MAIS VERSÁTIL',
    title: 'DTF Têxtil (Direct to Film)',
    desc: 'Impressão digital em filme termotransferível com base branca de alta opacidade. Entrega cores vibrantes, degradês perfeitos e detalhes finos em tecidos claros ou escuros, sem limite de cores.',
    pros: [
      'Sem limite de cores ou custo de matriz/tela',
      'Excelente elasticidade — não racha nas lavagens',
      'Ideal para algodão, poliéster, sarja e ecobags',
    ],
    material: 'Algodão, Poliéster, Mistos (Claros e Escuros)',
    minQty: 'A partir de 1 unidade',
    durability: 'Alta (+50 lavagens)',
    bestFor: 'Marcas autorais, uniformes coloridos e eventos',
    productKey: 'camiseta-dtf',
    ctaLabel: 'Simular com DTF Têxtil →',
  },
  sublimacao: {
    badge: 'TOQUE ZERO',
    title: 'Sublimação em Alta Definição',
    desc: 'A tinta penetra diretamente nas fibras do poliéster ou na resina de canecas e brindes, garantindo toque zero no tecido e brilho fotográfico em itens rígidos.',
    pros: [
      'Não descasca nem desbota — a tinta funde ao material',
      'Perfeita para canecas de cerâmica, abadás e camisetas dry-fit',
      'Excelente custo-benefício em pequenas tiragens',
    ],
    material: 'Poliéster claro, Dry-fit, Canecas e Squeezes',
    minQty: 'A partir de 1 unidade',
    durability: 'Extrema (permanente)',
    bestFor: 'Canecas, brindes promocionais e camisas esportivas',
    productKey: 'caneca-ceramica',
    ctaLabel: 'Simular com Sublimação →',
  },
  silk: {
    badge: 'MELHOR ESCALA',
    title: 'Serigrafia Tradicional (Silk Screen)',
    desc: 'Processo clássico com gravação de telas individuais por cor. Imbatível no custo unitário para médias e grandes quantidades com cores chapadas e altíssima cobertura.',
    pros: [
      'Menor custo unitário acima de 30–50 peças',
      'Tintas especiais (metálica, puff, alto relevo)',
      'Durabilidade consagrada para uniformes de uso diário',
    ],
    material: 'Algodão, Brim, Moletom e Ecobags',
    minQty: 'A partir de 25 unidades',
    durability: 'Muito Alta',
    bestFor: 'Uniformes corporativos e grandes eventos',
    productKey: 'camiseta-dtf',
    ctaLabel: 'Simular Tiragem de Uniformes →',
  },
  digital: {
    badge: 'PRECISÃO GRÁFICA',
    title: 'Impressão Digital & Offset CMYK',
    desc: 'Impressão gráfica de altíssima nitidez (300 DPI) em papéis couchê, offset, reciclato e vinil adesivo, combinada com acabamentos premium como laminação fosca e verniz localizado.',
    pros: [
      'Digital para entregas rápidas em pequenas quantidades',
      'Offset para grandes tiragens com custo reduzido',
      'Recorte eletrônico de precisão para adesivos e tags',
    ],
    material: 'Couchê 250g/300g, Vinil Adesivo, Lona 440g',
    minQty: 'A partir de 50 unidades',
    durability: 'Alta (com laminação UV)',
    bestFor: 'Cartões de visita, embalagens, adesivos e cardápios',
    productKey: 'cartao-visita',
    ctaLabel: 'Simular Papelaria Gráfica →',
  },
};

const PORTFOLIO_ITEMS = [
  {
    category: 'ESTAMPARIA • DTF TÊXTIL',
    title: 'Coleção Streetwear "Norte"',
    desc: 'Linha de lançamento para marca autoral com estampa nas costas em formato A3 e logo minimalista no peito, mantendo toque macio e alta vivacidade no algodão escuro.',
    tech: 'DTF Alta Definição',
    material: 'Algodão 30.1 Penteado',
    qty: '120 unidades',
    time: '4 dias úteis',
    image: 'assets/images/estamparia-dtf.jpg',
    productKey: 'camiseta-dtf',
  },
  {
    category: 'PAPELARIA • OFFSET PREMIUM',
    title: 'Identidade Gráfica Café Brasa',
    desc: 'Pacote completo de inauguração com cartões de visita em couchê 300g, laminação fosca soft-touch, folders institucionais e adesivos para lacre de delivery.',
    tech: 'Offset CMYK + Verniz UV',
    material: 'Couchê 300g Fosco',
    qty: '1.000 unidades',
    time: '3 dias úteis',
    image: 'assets/images/papelaria-grafica.jpg',
    productKey: 'cartao-visita',
  },
  {
    category: 'BRINDES • KIT CORPORATIVO',
    title: 'Kit Onboarding Fintech Velo',
    desc: 'Kit de boas-vindas para novos colaboradores composto por caneca de cerâmica sublimada, ecobag de algodão cru estampada em DTF e copo térmico personalizado.',
    tech: 'Sublimação + DTF',
    material: 'Cerâmica AAA & Algodão Cru',
    qty: '80 kits completos',
    time: '5 dias úteis',
    image: 'assets/images/brindes-canecas.jpg',
    productKey: 'kit-corporativo',
  },
  {
    category: 'ESTAMPARIA + GRÁFICA',
    title: 'Pack de Lançamento Estúdio Aura',
    desc: 'Kit promocional unindo vestuário e papelaria coordenada com a mesma calibração de cores CMYK, garantindo consistência visual entre tecido e papel.',
    tech: 'DTF + Impressão Digital',
    material: 'Algodão 30.1 + Couchê 300g',
    qty: '50 packs',
    time: '4 dias úteis',
    image: 'assets/images/hero-studio.jpg',
    productKey: 'kit-corporativo',
  },
  {
    category: 'ADESIVOS • VINIL RECORTE',
    title: 'Adesivos & Tags Festival Solar',
    desc: 'Cartelas de adesivos em vinil fosco à prova d’água com recorte eletrônico de contorno especial para distribuição e ativação de marca em evento ao ar livre.',
    tech: 'Plotter Solvente + Recorte',
    material: 'Vinil Adesivo Fosco',
    qty: '500 unidades',
    time: '2 dias úteis',
    image: 'assets/images/papelaria-grafica.jpg',
    productKey: 'adesivo-vinil',
  },
  {
    category: 'BRINDES • SUBLIMAÇÃO',
    title: 'Canecas & Ecobags Casa Flor',
    desc: 'Edição comemorativa de brindes para clientes VIP com arte em 360° de alta definição e embalagem individual pronta para presente.',
    tech: 'Sublimação HD 360°',
    material: 'Cerâmica Importada AAA',
    qty: '150 unidades',
    time: '3 dias úteis',
    image: 'assets/images/brindes-canecas.jpg',
    productKey: 'caneca-ceramica',
  },
];

// Formatting helper
const formatBRL = (value) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

// Toast helper
let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 3400);
}

// ==========================================================================
// 1. Navbar & Mobile Menu
// ==========================================================================
function initNavigation() {
  const navbar = document.getElementById('navbar');
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  window.addEventListener(
    'scroll',
    () => {
      navbar.classList.toggle('is-scrolled', window.scrollY > 12);
    },
    { passive: true }
  );

  if (menuToggle && mobileMenu) {
    const closeMenu = () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileMenu.hidden = true;
    };

    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
      mobileMenu.hidden = isOpen;
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !mobileMenu.hidden) closeMenu();
    });
  }

  const layoutsDropdown = document.getElementById('layoutsDropdown');
  if (layoutsDropdown) {
    document.addEventListener('click', (e) => {
      if (layoutsDropdown.open && !layoutsDropdown.contains(e.target)) {
        layoutsDropdown.open = false;
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && layoutsDropdown.open) layoutsDropdown.open = false;
    });
  }
}

// ==========================================================================
// 2. Techniques Comparator
// ==========================================================================
function initTechniquesComparator(onSelectProduct) {
  const tabs = document.querySelectorAll('.tech-tab');
  const panelEl = document.getElementById('techPanel');
  const badgeEl = document.getElementById('techBadge');
  const titleEl = document.getElementById('techTitle');
  const descEl = document.getElementById('techDesc');
  const prosEl = document.getElementById('techPros');
  const materialEl = document.getElementById('techMaterial');
  const minQtyEl = document.getElementById('techMinQty');
  const durabilityEl = document.getElementById('techDurability');
  const bestForEl = document.getElementById('techBestFor');
  const ctaEl = document.getElementById('techCta');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.tech;
      const data = TECHNIQUES[key];
      if (!data) return;

      tabs.forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      if (panelEl && tab.id) panelEl.setAttribute('aria-labelledby', tab.id);

      badgeEl.textContent = data.badge;
      titleEl.textContent = data.title;
      descEl.textContent = data.desc;
      materialEl.textContent = data.material;
      minQtyEl.textContent = data.minQty;
      durabilityEl.textContent = data.durability;
      bestForEl.textContent = data.bestFor;
      ctaEl.textContent = data.ctaLabel;
      ctaEl.dataset.selectProduct = data.productKey;

      prosEl.innerHTML = data.pros.map((item) => `<li>${item}</li>`).join('');
    });
  });

  if (ctaEl) {
    ctaEl.addEventListener('click', () => {
      onSelectProduct(ctaEl.dataset.selectProduct);
    });
  }
}

// ==========================================================================
// 3. Portfolio Filter & Lightbox Modal
// ==========================================================================
function initPortfolio(onSelectProduct) {
  const filters = document.querySelectorAll('.filter-pill');
  const cards = document.querySelectorAll('.portfolio-card');
  const modal = document.getElementById('portfolioModal');
  const modalImg = document.getElementById('modalImg');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalTech = document.getElementById('modalTech');
  const modalMaterial = document.getElementById('modalMaterial');
  const modalQty = document.getElementById('modalQty');
  const modalTime = document.getElementById('modalTime');
  const modalCta = document.getElementById('modalCta');

  let currentProductKey = 'camiseta-dtf';

  // Filter pills
  filters.forEach((pill) => {
    pill.addEventListener('click', () => {
      const filter = pill.dataset.filter;
      filters.forEach((p) => p.classList.remove('is-active'));
      pill.classList.add('is-active');

      cards.forEach((card) => {
        const matches = filter === 'all' || card.dataset.category === filter;
        card.hidden = !matches;
      });
    });
  });

  // Modal open/close
  const openModal = (index) => {
    const project = PORTFOLIO_ITEMS[index];
    if (!project || !modal) return;
    modalImg.src = project.image;
    modalImg.alt = project.title;
    modalCategory.textContent = project.category;
    modalTitle.textContent = project.title;
    modalDesc.textContent = project.desc;
    modalTech.textContent = project.tech;
    modalMaterial.textContent = project.material;
    modalQty.textContent = project.qty;
    modalTime.textContent = project.time;
    currentProductKey = project.productKey;

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
  };

  cards.forEach((card) => {
    card.addEventListener('click', () => openModal(Number(card.dataset.project)));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(Number(card.dataset.project));
      }
    });
  });

  modal?.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', closeModal);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  modalCta?.addEventListener('click', () => {
    closeModal();
    onSelectProduct(currentProductKey);
  });
}

// ==========================================================================
// 4. Interactive Quote Simulator
// ==========================================================================
function initQuoteSimulator() {
  const productPills = document.querySelectorAll('.product-pill');
  const qtyPresetsEl = document.getElementById('qtyPresets');
  const qtyRange = document.getElementById('qtyRange');
  const qtyValue = document.getElementById('qtyValue');
  const qtyUnit = document.getElementById('qtyUnit');
  const discountBadge = document.getElementById('discountBadge');

  const optExtraSide = document.getElementById('optExtraSide');
  const optExtraSideLabel = document.getElementById('optExtraSideLabel');
  const optExtraSidePrice = document.getElementById('optExtraSidePrice');
  const optArtHelp = document.getElementById('optArtHelp');
  const optExpress = document.getElementById('optExpress');

  const summaryProduct = document.getElementById('summaryProduct');
  const summaryQty = document.getElementById('summaryQty');
  const summaryUnitPrice = document.getElementById('summaryUnitPrice');
  const summaryAddonsRow = document.getElementById('summaryAddonsRow');
  const summaryAddons = document.getElementById('summaryAddons');
  const summarySavingsRow = document.getElementById('summarySavingsRow');
  const summarySavings = document.getElementById('summarySavings');
  const summaryLeadTime = document.getElementById('summaryLeadTime');
  const summaryTotal = document.getElementById('summaryTotal');

  const clientName = document.getElementById('clientName');
  const clientWhats = document.getElementById('clientWhats');
  const clientNotes = document.getElementById('clientNotes');
  const sendWhatsBtn = document.getElementById('sendWhatsBtn');
  const copyQuoteBtn = document.getElementById('copyQuoteBtn');

  const state = {
    productKey: 'camiseta-dtf',
    qty: PRODUCTS['camiseta-dtf'].defaultQty,
    extraSide: false,
    artHelp: false,
    express: false,
  };

  function getDiscountRate(product, qty) {
    for (const tier of product.discounts) {
      if (qty >= tier.min) return tier.rate;
    }
    return 0;
  }

  function renderPresets(product) {
    qtyPresetsEl.innerHTML = product.presets
      .map(
        (preset) =>
          `<button type="button" class="qty-preset ${preset === state.qty ? 'is-active' : ''}" data-qty="${preset}">${preset}</button>`
      )
      .join('');

    qtyPresetsEl.querySelectorAll('.qty-preset').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.qty = Number(btn.dataset.qty);
        qtyRange.value = String(state.qty);
        updateCalculation();
      });
    });
  }

  function syncActivePreset() {
    qtyPresetsEl.querySelectorAll('.qty-preset').forEach((btn) => {
      btn.classList.toggle('is-active', Number(btn.dataset.qty) === state.qty);
    });
  }

  function calculate() {
    const product = PRODUCTS[state.productKey];
    const discountRate = getDiscountRate(product, state.qty);

    const baseUnitWithAddon = product.basePrice + (state.extraSide ? product.extraSideUnit : 0);
    const discountedUnit = baseUnitWithAddon * (1 - discountRate);

    const grossSubtotal = baseUnitWithAddon * state.qty;
    const netSubtotal = discountedUnit * state.qty;
    const volumeSavings = grossSubtotal - netSubtotal;

    const artFee = state.artHelp ? CONFIG.artHelpFee : 0;
    const expressFee = state.express ? netSubtotal * CONFIG.expressRate : 0;
    const extraFeesTotal = artFee + expressFee;
    const finalTotal = netSubtotal + extraFeesTotal;

    return {
      product,
      discountRate,
      discountedUnit,
      volumeSavings,
      extraFeesTotal,
      finalTotal,
      leadTime: state.express ? '24h úteis (Expresso)' : product.leadTime,
    };
  }

  function updateCalculation() {
    const calc = calculate();
    const { product, discountRate, discountedUnit, volumeSavings, extraFeesTotal, finalTotal, leadTime } = calc;

    qtyValue.textContent = String(state.qty);
    qtyUnit.textContent = product.unitLabel;
    syncActivePreset();

    if (discountRate > 0) {
      discountBadge.textContent = `-${Math.round(discountRate * 100)}% desconto de volume`;
      discountBadge.classList.add('has-discount');
    } else {
      discountBadge.textContent = 'Preço padrão';
      discountBadge.classList.remove('has-discount');
    }

    summaryProduct.textContent = product.name;
    summaryQty.textContent = `${state.qty} ${product.unitLabel}`;
    summaryUnitPrice.textContent = formatBRL(discountedUnit);
    summaryLeadTime.textContent = leadTime;
    summaryTotal.textContent = formatBRL(finalTotal);

    if (extraFeesTotal > 0) {
      summaryAddonsRow.hidden = false;
      summaryAddons.textContent = `+ ${formatBRL(extraFeesTotal)}`;
    } else {
      summaryAddonsRow.hidden = true;
    }

    if (volumeSavings > 0.5) {
      summarySavingsRow.hidden = false;
      summarySavings.textContent = `- ${formatBRL(volumeSavings)}`;
    } else {
      summarySavingsRow.hidden = true;
    }
  }

  function selectProduct(productKey, shouldScroll = false) {
    const product = PRODUCTS[productKey];
    if (!product) return;

    state.productKey = productKey;
    state.qty = product.defaultQty;

    productPills.forEach((pill) => {
      const isActive = pill.dataset.product === productKey;
      pill.classList.toggle('is-active', isActive);
      pill.setAttribute('aria-checked', String(isActive));
    });

    qtyRange.min = String(product.min);
    qtyRange.max = String(product.max);
    qtyRange.step = String(product.step);
    qtyRange.value = String(state.qty);

    optExtraSideLabel.textContent = product.extraSideLabel;
    optExtraSidePrice.textContent = `+ ${formatBRL(product.extraSideUnit)} / un`;

    renderPresets(product);
    updateCalculation();

    if (shouldScroll) {
      document.getElementById('orcamento')?.scrollIntoView({ behavior: 'smooth' });
      showToast(`Simulador configurado para: ${product.name}`);
    }
  }

  function buildOrderMessage() {
    const calc = calculate();
    const addons = [];
    if (state.extraSide) addons.push(calc.product.extraSideLabel);
    if (state.artHelp) addons.push('Criação / Ajuste de Arte');
    if (state.express) addons.push('Produção Expressa (24h)');

    const lines = [
      `Olá, equipe ${CONFIG.storeName}! Gostaria de confirmar este orçamento simulado no site:`,
      '',
      `• *Produto:* ${calc.product.name}`,
      `• *Quantidade:* ${state.qty} ${calc.product.unitLabel}`,
      `• *Adicionais:* ${addons.length ? addons.join(', ') : 'Nenhum'}`,
      `• *Prazo estimado:* ${calc.leadTime}`,
      `• *Estimativa:* ${formatBRL(calc.finalTotal)} (${formatBRL(calc.discountedUnit)}/un)`,
    ];

    if (clientName.value.trim()) lines.push(`• *Nome:* ${clientName.value.trim()}`);
    if (clientWhats.value.trim()) lines.push(`• *Contato:* ${clientWhats.value.trim()}`);
    if (clientNotes.value.trim()) lines.push(`• *Obs:* ${clientNotes.value.trim()}`);

    return lines.join('\n');
  }

  // Event bindings
  productPills.forEach((pill) => {
    pill.addEventListener('click', () => selectProduct(pill.dataset.product, false));
  });

  qtyRange.addEventListener('input', (e) => {
    state.qty = Number(e.target.value);
    updateCalculation();
  });

  optExtraSide.addEventListener('change', (e) => {
    state.extraSide = e.target.checked;
    updateCalculation();
  });

  optArtHelp.addEventListener('change', (e) => {
    state.artHelp = e.target.checked;
    updateCalculation();
  });

  optExpress.addEventListener('change', (e) => {
    state.express = e.target.checked;
    updateCalculation();
  });

  sendWhatsBtn.addEventListener('click', () => {
    const msg = buildOrderMessage();
    const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    showToast('Resumo montado! Abrindo atendimento no WhatsApp...');
  });

  copyQuoteBtn.addEventListener('click', async () => {
    const msg = buildOrderMessage().replace(/\*/g, '');
    try {
      await navigator.clipboard.writeText(msg);
      showToast('Resumo do orçamento copiado para a área de transferência!');
    } catch {
      showToast('Não foi possível copiar automaticamente. Use o botão do WhatsApp.');
    }
  });

  // Connect service card CTAs
  document.querySelectorAll('.service-card__cta[data-select-product]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectProduct(btn.dataset.selectProduct, true);
    });
  });

  // Initial render
  selectProduct(state.productKey, false);

  return (productKey) => selectProduct(productKey, true);
}

// ==========================================================================
// 5. FAQ Accordion & Scroll Reveal
// ==========================================================================
function initFAQ() {
  const triggers = document.querySelectorAll('.faq-trigger');
  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
      const answer = trigger.nextElementSibling;
      trigger.setAttribute('aria-expanded', String(!isExpanded));
      if (answer) answer.hidden = isExpanded;
    });
  });
}

function initScrollReveal() {
  const elements = document.querySelectorAll('[data-reveal]');
  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

// ==========================================================================
// Bootstrap
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  initNavigation();
  const selectProductAndScroll = initQuoteSimulator();
  initTechniquesComparator(selectProductAndScroll);
  initPortfolio(selectProductAndScroll);
  initFAQ();
  initScrollReveal();
});
