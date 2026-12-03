// Formatos para mostrar números como los lee el cliente.
const cop = new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });

export const formatoCOP = (n) => (n == null ? "—" : cop.format(n));
export const millones = (n) =>
  n == null ? "—" : `${(n / 1_000_000).toLocaleString("es-CO", { maximumFractionDigits: 1 })} M`;
export const porcentaje = (n) =>
  n == null ? "—" : `${Number(n).toLocaleString("es-CO", { maximumFractionDigits: 1 })} %`;
