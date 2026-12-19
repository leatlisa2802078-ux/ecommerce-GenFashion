export const calculateDiscount = (originalPrice, discountPercent) => {
  if (!discountPercent || discountPercent <= 0) return originalPrice;
  return Number((originalPrice - (originalPrice * discountPercent) / 100).toFixed(2));
};