export const MULT_PRECIO = 3.1;
export const MULT_OBRAS = 1.05;
export const MULT_GANANCIA = 0.6;

export function caro(n) {
  return n > 0 ? Math.max(5, Math.round((n * MULT_PRECIO) / 5) * 5) : n;
}

export function paga(n) {
  return n > 0 ? Math.max(1, Math.round(n * MULT_GANANCIA)) : n;
}

export function encarecer(lista) {
  for (const x of lista) if (x && typeof x.precio === 'number') x.precio = caro(x.precio);
  return lista;
}
