import { brands } from '../data/brands';
import { categories } from '../data/categories';

export const getBrandName = (brandId) =>
  brands.find((b) => b.id === brandId)?.name || 'STYLEVIBE';

export const getCategoryName = (categoryId) =>
  categories.find((c) => c.id === categoryId)?.name || 'General';

export const filterProducts = (products, filters) => {
  return products.filter((product) => {
    if (filters.categoryId && filters.categoryId !== 'all' && product.categoryId !== Number(filters.categoryId)) {
      return false;
    }
    if (filters.gender && filters.gender !== 'all') {
      const g = product.gender.toLowerCase();
      const target = filters.gender.toLowerCase();
      if (g !== target && g !== 'unisex') return false;
    }
    if (filters.brandId && filters.brandId !== 'all' && product.brandId !== Number(filters.brandId)) {
      return false;
    }
    if (filters.maxPrice && Number(product.price) > Number(filters.maxPrice)) {
      return false;
    }
    if (filters.onlySale && !product.isPromotion && !product.isFlashSale && !(product.discount > 0)) {
      return false;
    }
    if (filters.search) {
      const q = filters.search.toLowerCase();
      const brandName = getBrandName(product.brandId).toLowerCase();
      const categoryName = getCategoryName(product.categoryId).toLowerCase();
      return (
        product.name.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q) ||
        brandName.includes(q) ||
        categoryName.includes(q)
      );
    }
    return true;
  });
};