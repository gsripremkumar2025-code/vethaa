export function totals(subtotal, listTotal) {
  const delivery = subtotal === 0 || subtotal >= 500 ? 0 : 40;
  return {
    subtotal,
    delivery,
    discount: Math.max(0, listTotal - subtotal),
    total: subtotal + delivery,
  };
}

export function validQuantity(value) {
  return Number.isFinite(value) ? Math.max(1, Math.min(99, Math.floor(value))) : 1;
}
