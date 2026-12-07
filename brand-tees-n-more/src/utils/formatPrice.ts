export const formatPrice = (n: number) => `$${n.toLocaleString("en-JM")} JMD`;

export const formatProductPrice = (price: number | null) =>
  price === null ? "Price on request" : formatPrice(price);

export const formatEstimatedTotal = (
  total: number,
  hasUnpricedItems: boolean,
) => {
  if (!hasUnpricedItems) return formatPrice(total);
  return total === 0
    ? "Price on request"
    : `${formatPrice(total)} + prices on request`;
};
