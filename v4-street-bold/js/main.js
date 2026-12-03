const WHATSAPP = '5511999999999';

const DROPS = {
  'camiseta-dtf': { name: 'Camiseta Algodão 30.1 (DTF)', unit: 'unidades', base: 48.9, min: 5, max: 200, step: 5, def: 25, extraLabel: 'Estampa Frente + Verso (+R$ 12/un)', extra: 12, time: '3–4 dias úteis', tiers: [[100, 0.24], [50, 0.16], [25, 0.10], [10, 0.05]] },
  'cartao-visita': { name: 'Cartão de Visita 300g', unit: 'unidades', base: 0.65, min: 100, max: 2000, step: 100, def: 500, extraLabel: 'Laminação Fosca + Verniz (+R$ 0,16/un)', extra: 0.16, time: '2–3 dias úteis', tiers: [[1000, 0.35], [500, 0.24], [250, 0.12]] },
  'caneca-ceramica': { name: 'Caneca Cerâmica AAA', unit: 'unidades', base: 32.0, min: 5, max: 200, step: 5, def: 20, extraLabel: 'Caixinha Individual (+R$ 4,50/un)', extra: 4.5, time: '2–3 dias úteis', tiers: [[100, 0.28], [50, 0.18], [20, 0.10]] },
  'adesivo-vinil': { name: 'Adesivo Vinil Recorte', unit: 'unidades', base: 1.45, min: 50, max: 1000, step: 50, def: 200, extraLabel: 'Laminação Protetora UV (+R$ 0,35/un)', extra: 0.35, time: '2 dias úteis', tiers: [[500, 0.34], [200, 0.20], [100, 0.10]] },
  'kit-corporativo': { name: 'Pack 3 Itens (Camiseta+Caneca+Ecobag)', unit: 'packs', base: 98.0, min: 5, max: 150, step: 5, def: 25, extraLabel: 'Caixa Kraft + Lacre (+R$ 11/pack)', extra: 11, time: '4–5 dias úteis', tiers: [[100, 0.20], [50, 0.14], [25, 0.08]] },
};

const brl = (v) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v);
let timer;
function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(timer);
  timer = setTimeout(() => (el.hidden = true), 3000);
}

document.addEventListener('DOMContentLoaded', () => {
  // Mobile nav
  const menuBtn = document.getElementById('menuBtn');
  const mobNav = document.getElementById('mobNav');
  menuBtn?.addEventListener('click', () => {
    const open = menuBtn.getAttribute('aria-expanded') === 'true';
    menuBtn.setAttribute('aria-expanded', String(!open));
    mobNav.hidden = open;
  });

  // Catalog filter
  const fBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.cat-card');
  fBtns.forEach((b) => {
    b.addEventListener('click', () => {
      fBtns.forEach((x) => x.classList.remove('is-active'));
      b.classList.add('is-active');
      const c = b.dataset.cat;
      cards.forEach((card) => (card.hidden = c !== 'all' && card.dataset.cat !== c));
    });
  });

  // Drop Simulator
  const state = { key: 'camiseta-dtf', qty: 25, color: 'Preto Carvão', hex: '#18181B', extra: false, fast: false };
  const pBtns = document.querySelectorAll('#dropProducts .opt-btn');
  const qtyEl = document.getElementById('dropQty');

  function render() {
    const p = DROPS[state.key];
    const rate = (p.tiers.find(([m]) => state.qty >= m) || [0, 0])[1];
    const unitNet = (p.base + (state.extra ? p.extra : 0)) * (1 - rate);
    const sub = unitNet * state.qty;
    const total = state.fast ? sub * 1.18 : sub;
    const time = state.fast ? '24h úteis (Expresso)' : p.time;

    document.getElementById('dropQtyText').textContent = state.qty;
    document.getElementById('dropUnitText').textContent = p.unit;
    document.getElementById('dropDisc').textContent = rate ? `-${Math.round(rate * 100)}% OFF` : 'PREÇO BASE';
    document.getElementById('tProd').textContent = p.name;
    document.getElementById('tColor').textContent = state.color;
    document.getElementById('ticketSwatch').style.background = state.hex;
    document.getElementById('tQty').textContent = `${state.qty} ${p.unit}`;
    document.getElementById('tUnit').textContent = brl(unitNet);
    document.getElementById('tTime').textContent = time;
    document.getElementById('tTotal').textContent = brl(total);
    return { p, unitNet, total, time };
  }

  function pickProduct(key, scroll = false) {
    const p = DROPS[key];
    if (!p) return;
    state.key = key;
    state.qty = p.def;
    pBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.p === key));
    qtyEl.min = p.min; qtyEl.max = p.max; qtyEl.step = p.step; qtyEl.value = p.def;
    document.getElementById('dExtraLabel').textContent = p.extraLabel;
    render();
    if (scroll) {
      document.getElementById('drop').scrollIntoView({ behavior: 'smooth' });
      toast(`DROP CARREGADO: ${p.name.toUpperCase()}`);
    }
  }

  pBtns.forEach((b) => b.addEventListener('click', () => pickProduct(b.dataset.p)));
  document.querySelectorAll('[data-pick]').forEach((b) =>
    b.addEventListener('click', () => pickProduct(b.dataset.pick, true))
  );
  qtyEl.addEventListener('input', (e) => { state.qty = Number(e.target.value); render(); });
  document.getElementById('dExtra').addEventListener('change', (e) => { state.extra = e.target.checked; render(); });
  document.getElementById('dFast').addEventListener('change', (e) => { state.fast = e.target.checked; render(); });

  document.querySelectorAll('#swatchGroup .swatch').forEach((s) => {
    s.addEventListener('click', () => {
      document.querySelectorAll('#swatchGroup .swatch').forEach((x) => x.classList.remove('is-active'));
      s.classList.add('is-active');
      state.color = s.dataset.color;
      state.hex = s.style.background;
      document.getElementById('swatchName').textContent = state.color;
      render();
    });
  });

  document.getElementById('dWhatsBtn').addEventListener('click', () => {
    const { p, unitNet, total, time } = render();
    const msg = [
      'Salve, Croma & Trama! Quero fechar esse drop simulado:',
      `• Produto: ${p.name}`,
      `• Cor / Base: ${state.color}`,
      `• Quantidade: ${state.qty} ${p.unit}`,
      `• Prazo: ${time}`,
      `• Estimativa: ${brl(total)} (${brl(unitNet)}/un)`,
    ].join('\n');
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    toast('ABRINDO WHATSAPP COM SEU TICKET!');
  });

  pickProduct('camiseta-dtf');
});
