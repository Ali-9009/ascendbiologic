export const PACK_OPTIONS = [
  { quantity: 1, label: "1 Vial", discountPercent: 0 },
  { quantity: 3, label: "3 Vials", discountPercent: 10 },
  { quantity: 5, label: "5 Vials", discountPercent: 15 },
];

export const getDiscountPercent = (quantity) => {
  if (quantity >= 5) return 15;
  if (quantity >= 3) return 10;
  return 0;
};

export const getPackPrice = (
  unitPrice,
  quantity,
  discountPercent = getDiscountPercent(quantity)
) => Math.round(unitPrice * quantity * (1 - discountPercent / 100) * 100) / 100;

export const formatMoney = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);
