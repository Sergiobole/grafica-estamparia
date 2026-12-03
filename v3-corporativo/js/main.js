const WHATSAPP = '5511999999999';

const ITEMS = {
  'camiseta-dtf': { name: 'Camisetas / Uniformes (DTF)', unit: 'unidades', base: 48.9, min: 5, max: 200, step: 5, def: 25, extraLabel: 'Frente + Verso', extra: 12, time: '3–4 dias úteis', tiers: [[100, 0.24], [50, 0.16], [25, 0.10], [10, 0.05]] },
  'cartao-visita': { name: 'Cartões de Visita Couchê 300g', unit: 'unidades', base: 0.65, min: 100, max: 2000, step: 100, def: 500, extraLabel: 'Laminação + Verniz UV', extra: 0.16, time: '2–3 dias úteis', tiers: [[1000, 0.35], [500, 0.24], [250, 0.12]] },
  'caneca-ceramica': { name: 'Canecas Cerâmica AAA', unit: 'unidades', base: 32.0, min: 5, max: 200, step: 5, def: 20, extraLabel: 'Caixinha Individual', extra: 4.5, time: '2–3 dias úteis', tiers: [[100, 0.28], [50, 0.18], [20, 0.10]] },
  'adesivo-vinil': { name: 'Adesivos Vinil Recorte', unit: 'unidades', base: 1.45, min: 50, max: 1000, step: 50, def: 200, extraLabel: 'Laminação UV', extra: 0.35, time: '2 dias úteis', tiers: [[500, 0.34], [200, 0.20], [100, 0.10]] },
  'kit-corporativo': { name: 'Kit Onboarding (3 itens)', unit: 'kits', base: 98.0, min: 5, max: 150, step: 5, def: 25, extraLabel: 'Caixa Kraft + Adesivo', extra: 11, time: '4–5 dias úteis', tiers: [[100, 0.20], [50, 0.14], [25, 0.08]] },
};

const brl = (v) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v);
let tTimer;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(tTimer);
  tTimer = setTimeout(() => (el.hidden = true), 3000);
}

document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('navToggle');
  const drawer = document.getElementById('navDrawer');
  toggle?.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    drawer.hidden = open;
  });

  const sel = document.getElementById('b2bProduct');
  const qty = document.getElementById('b2bQty');
  const extra = document.getElementById('b2bExtra');
  const express = document.getElementById('b2bExpress');

  function update() {
    const p = ITEMS[sel.value];
    const q = Number(qty.value);
    const rate = (p.tiers.find(([m]) => q >= m) || [0, 0])[1];
    const unitNet = (p.base + (extra.checked ? p.extra : 0)) * (1 - rate);
    const sub = unitNet * q;
    const total = express.checked ? sub * 1.18 : sub;

    document.getElementById('b2bQtyLabel').textContent = `${q} ${p.unit}`;
    document.getElementById('b2bDiscount').textContent = rate ? `-${Math.round(rate * 100)}% vol.` : 'Tabela base';
    document.getElementById('b2bUnit').textContent = brl(unitNet);
    document.getElementById('b2bTotal').textContent = brl(total);
    document.getElementById('b2bTime').textContent = express.checked ? '24h úteis (Expresso)' : p.time;
    return { p, q, unitNet, total };
  }

  function configureProduct(key, customQty = null) {
    const p = ITEMS[key];
    if (!p) return;
    sel.value = key;
    qty.min = p.min; qty.max = p.max; qty.step = p.step;
    qty.value = customQty !== null ? customQty : p.def;
    document.getElementById('b2bExtraText').textContent = p.extraLabel;
    update();
  }

  sel.addEventListener('change', () => configureProduct(sel.value));
  qty.addEventListener('input', update);
  extra.addEventListener('change', update);
  express.addEventListener('change', update);

  document.querySelectorAll('[data-preset-product]').forEach((btn) => {
    btn.addEventListener('click', () => {
      configureProduct(btn.dataset.presetProduct, Number(btn.dataset.presetQty));
      document.getElementById('inicio').scrollIntoView({ behavior: 'smooth' });
      showToast('Pacote carregado no cotador rápido!');
    });
  });

  document.getElementById('b2bSendBtn').addEventListener('click', () => {
    const { p, q, unitNet, total } = update();
    const name = document.getElementById('b2bName').value.trim();
    const phone = document.getElementById('b2bPhone').value.trim();
    const msg = [
      'Olá! Solicitação de proposta B2B (Croma & Trama):',
      `• Item: ${p.name}`,
      `• Quantidade: ${q} ${p.unit}`,
      `• Estimativa: ${brl(total)} (${brl(unitNet)}/un)`,
      express.checked ? '• Prazo: Expresso 24h' : `• Prazo: ${p.time}`,
      name ? `• Contato/Empresa: ${name}` : '',
      phone ? `• WhatsApp: ${phone}` : '',
    ].filter(Boolean).join('\n');

    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    showToast('Proposta pronta! Abrindo WhatsApp comercial...');
  });

  configureProduct('camiseta-dtf');
});
