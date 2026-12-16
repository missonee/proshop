export const PRODUCT_PAGE_SIZE = 12;

export const PRODUCT_SORT_FIELDS = {
  TITLE: 'title',
  PRICE: 'price',
  RATING: 'rating',
} as const;

export type ProductSortField =
  (typeof PRODUCT_SORT_FIELDS)[keyof typeof PRODUCT_SORT_FIELDS];

export const PRODUCT_SORT_ORDER = {
  ASC: 'asc',
  DESC: 'desc',
} as const;

export type ProductSortOrder =
  (typeof PRODUCT_SORT_ORDER)[keyof typeof PRODUCT_SORT_ORDER];
