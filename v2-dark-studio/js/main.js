const WHATSAPP = '5511999999999';

const CATALOG = {
  'camiseta-dtf': { name: 'Camiseta Algodão 30.1 (DTF)', unit: 'unidades', base: 48.9, min: 5, max: 200, step: 5, def: 25, extraLabel: 'Estampa Frente + Verso', extra: 12, time: '3 a 4 dias úteis', tiers: [[100, 0.24], [50, 0.16], [25, 0.10], [10, 0.05]] },
  'cartao-visita': { name: 'Cartão de Visita Couchê 300g', unit: 'unidades', base: 0.65, min: 100, max: 2000, step: 100, def: 500, extraLabel: 'Laminação + Verniz UV', extra: 0.16, time: '2 a 3 dias úteis', tiers: [[1000, 0.35], [500, 0.24], [250, 0.12]] },
  'caneca-ceramica': { name: 'Caneca Cerâmica AAA', unit: 'unidades', base: 32.0, min: 5, max: 200, step: 5, def: 20, extraLabel: 'Caixinha Individual', extra: 4.5, time: '2 a 3 dias úteis', tiers: [[100, 0.28], [50, 0.18], [20, 0.10]] },
  'adesivo-vinil': { name: 'Adesivo Vinil Recorte', unit: 'unidades', base: 1.45, min: 50, max: 1000, step: 50, def: 200, extraLabel: 'Laminação UV', extra: 0.35, time: '2 dias úteis', tiers: [[500, 0.34], [200, 0.20], [100, 0.10]] },
  'kit-corporativo': { name: 'Kit Corporativo (3 itens)', unit: 'kits', base: 98.0, min: 5, max: 150, step: 5, def: 25, extraLabel: 'Caixa Kraft + Lacre', extra: 11, time: '4 a 5 dias úteis', tiers: [[100, 0.20], [50, 0.14], [25, 0.08]] },
};

const brl = (n) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(n);
let toastId;
function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastId);
  toastId = setTimeout(() => (el.hidden = true), 3000);
}

document.addEventListener('DOMContentLoaded', () => {
  // Mobile Drawer
  const burger = document.getElementById('burgerBtn');
  const drawer = document.getElementById('drawer');
  burger?.addEventListener('click', () => {
    const open = burger.getAttribute('aria-expanded') === 'true';
    burger.setAttribute('aria-expanded', String(!open));
    drawer.hidden = open;
  });
  drawer?.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', () => {
      burger.setAttribute('aria-expanded', 'false');
      drawer.hidden = true;
    })
  );

  // Gallery Filters
  const filterTabs = document.querySelectorAll('.filter-tab');
  const spotCards = document.querySelectorAll('.spot-card');
  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      filterTabs.forEach((t) => t.classList.remove('is-active'));
      tab.classList.add('is-active');
      const f = tab.dataset.filter;
      spotCards.forEach((c) => (c.hidden = f !== 'all' && c.dataset.cat !== f));
    });
  });

  // Quote Cabin
  const state = { key: 'camiseta-dtf', qty: 25, extra: false, art: false, fast: false };
  const chips = document.querySelectorAll('#productChips .chip');
  const slider = document.getElementById('qtySlider');

  function calc() {
    const p = CATALOG[state.key];
    const rate = (p.tiers.find(([m]) => state.qty >= m) || [0, 0])[1];
    const unitGross = p.base + (state.extra ? p.extra : 0);
    const unitNet = unitGross * (1 - rate);
    const save = (unitGross - unitNet) * state.qty;
    const sub = unitNet * state.qty;
    const total = sub + (state.art ? 60 : 0) + (state.fast ? sub * 0.18 : 0);
    return { p, rate, unitNet, save, total, time: state.fast ? '24h úteis (Expresso)' : p.time };
  }

  function render() {
    const { p, rate, unitNet, save, total, time } = calc();
    document.getElementById('qtyReadout').textContent = state.qty;
    document.getElementById('unitReadout').textContent = p.unit;
    document.getElementById('discountPill').textContent = rate ? `-${Math.round(rate * 100)}% volume` : 'Preço padrão';
    document.getElementById('sumName').textContent = p.name;
    document.getElementById('sumQty').textContent = `${state.qty} ${p.unit}`;
    document.getElementById('sumUnit').textContent = brl(unitNet);
    document.getElementById('sumSave').textContent = save > 0.5 ? `- ${brl(save)}` : 'R$ 0,00';
    document.getElementById('sumTime').textContent = time;
    document.getElementById('sumTotal').textContent = brl(total);
  }

  function setProduct(key, scroll = false) {
    const p = CATALOG[key];
    if (!p) return;
    state.key = key;
    state.qty = p.def;
    chips.forEach((c) => c.classList.toggle('is-active', c.dataset.product === key));
    slider.min = p.min; slider.max = p.max; slider.step = p.step; slider.value = p.def;
    document.getElementById('extraLabel').textContent = p.extraLabel;
    document.getElementById('extraPrice').textContent = `+ ${brl(p.extra)}/un`;
    render();
    if (scroll) {
      document.getElementById('simulador').scrollIntoView({ behavior: 'smooth' });
      toast(`Selecionado: ${p.name}`);
    }
  }

  chips.forEach((c) => c.addEventListener('click', () => setProduct(c.dataset.product)));
  document.querySelectorAll('[data-select-product]').forEach((b) =>
    b.addEventListener('click', () => setProduct(b.dataset.selectProduct, true))
  );
  slider.addEventListener('input', (e) => { state.qty = Number(e.target.value); render(); });
  document.getElementById('optExtra').addEventListener('change', (e) => { state.extra = e.target.checked; render(); });
  document.getElementById('optArt').addEventListener('change', (e) => { state.art = e.target.checked; render(); });
  document.getElementById('optFast').addEventListener('change', (e) => { state.fast = e.target.checked; render(); });

  const buildMsg = () => {
    const { p, unitNet, total, time } = calc();
    const name = document.getElementById('nameInput').value.trim();
    const note = document.getElementById('noteInput').value.trim();
    return [
      'Olá, Croma & Trama! Orçamento simulado (Dark Studio):',
      `• Produto: ${p.name}`,
      `• Quantidade: ${state.qty} ${p.unit}`,
      `• Prazo: ${time}`,
      `• Estimativa: ${brl(total)} (${brl(unitNet)}/un)`,
      name ? `• Nome: ${name}` : '',
      note ? `• Obs: ${note}` : '',
    ].filter(Boolean).join('\n');
  };

  document.getElementById('whatsBtn').addEventListener('click', () => {
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(buildMsg())}`, '_blank', 'noopener,noreferrer');
    toast('Abrindo WhatsApp com seu resumo...');
  });

  document.getElementById('copyBtn').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(buildMsg()); toast('Resumo copiado!'); }
    catch { toast('Use o botão do WhatsApp para enviar.'); }
  });

  setProduct('camiseta-dtf');
});
