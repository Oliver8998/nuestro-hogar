const REGLAS_ES = [
  [/\b([Mm])isi(ón|ones) de pareja\b/g, '$1isi$2 en equipo'],
  [/\b([Rr])acha de pareja\b/g, '$1acha de compis'],
  [/\b([Cc])hat de pareja\b/g, '$1hat de compis'],
  [/\b([Aa])ctividad de pareja\b/g, '$1ctividad de tu compi'],
  [/\b([Cc])osas de pareja\b/g, '$1osas de compis'],
  [/\bquiz de pareja\b/g, 'quiz de compis'],
  [/\bcasas de otras parejas\b/g, 'casas de otros jugadores'],
  [/\bla de otras parejas\b/g, 'la de otros jugadores'],
  [/¡Hola, pareja!/g, '¡Hola, chicos!'],
  [/\b([Tt])u pareja\b/g, '$1u compi'],
  [/\bde pareja\b/g, 'de compis'],
  [/\bcomo pareja\b/g, 'como amigos'],
  [/\buna pareja\b/g, 'un amigo'],
  [/^(\s*)Pareja(\s*)$/g, '$1Compis$2'],
  [/\bvuestro aniversario\b/g, 'vuestro día de amistad'],
  [/\b([Aa])niversario\b(?! de amistad)/g, '$1niversario de amistad'],
  [/💑/g, '🤝'],
  [/💏/g, '🤝']
];

const REGLAS_EN = [
  [/\b([Yy])our partner\b/g, '$1our buddy'],
  [/\b([Cc])ouple (missions?|streak|chat|quiz|activity|things)\b/g, (m, c, x) => `${c === 'C' ? 'T' : 't'}eam ${x}`],
  [/\bother couples\b/g, 'other players'],
  [/\b([Pp])artner\b/g, '$1al'],
  [/💑/g, '🤝']
];

let activo = false;
let obs = null;
let ingles = false;

export function textoAmistad(t) {
  if (!activo || !t || typeof t !== 'string') return t;
  let r = t;
  for (const [re, rep] of ingles ? REGLAS_EN : REGLAS_ES) r = r.replace(re, rep);
  return r;
}

function nodo(n) {
  const p = n.parentNode;
  if (!p || p.nodeName === 'SCRIPT' || p.nodeName === 'STYLE' || p.nodeName === 'TEXTAREA') return;
  if (p.closest && p.closest('#inicio, [data-no-amistad]')) return;
  const v = n.nodeValue;
  const t = textoAmistad(v);
  if (t !== v) n.nodeValue = t;
}

function recorrer(raiz) {
  if (raiz.nodeType === 3) return nodo(raiz);
  if (raiz.nodeType !== 1 || raiz.nodeName === 'SCRIPT' || raiz.nodeName === 'STYLE') return;
  if (raiz.closest && raiz.closest('#inicio, [data-no-amistad]')) return;
  if (raiz.hasAttribute && raiz.hasAttribute('placeholder')) {
    const v = raiz.getAttribute('placeholder');
    const t = textoAmistad(v);
    if (t !== v) raiz.setAttribute('placeholder', t);
  }
  const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = w.nextNode())) nodo(n);
}

export function modoAmistad(si, enIngles = false) {
  ingles = enIngles;
  if (si === activo) return;
  activo = si;
  document.documentElement.classList.toggle('amistad', si);
  if (!si) {
    if (obs) obs.disconnect();
    obs = null;
    return;
  }
  recorrer(document.body);
  obs = new MutationObserver(lista => {
    for (const m of lista) {
      if (m.type === 'characterData') nodo(m.target);
      else for (const n of m.addedNodes) recorrer(n);
    }
  });
  obs.observe(document.body, { subtree: true, childList: true, characterData: true });
}

export function esAmistad() {
  return activo;
}
