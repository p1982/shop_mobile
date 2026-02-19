export type CategoryEntity = {
  id: number;
  title: string;
  deleted: boolean;
  createdAt: string;
  updatedAt: string;
};

export type CategoriesResponse = {
  success: boolean;
  data: CategoryEntity[];
};

export type ProductImage = {
  id: number;
  imgUrl: string;
  alt?: string;
  productId: number;
  order: number;
  [key: string]: unknown;
};

export type ProductEntity = {
  id: number;
  title: string;
  description?: string;
  price: number;
  imageUrl?: string;
  categoryId: number;
  category?: CategoryEntity;
  isFavorite?: boolean;
  deleted?: boolean;
  createdAt?: string;
  updatedAt?: string;
};

export type ProductRawItem = Omit<ProductEntity, 'title' | 'imageUrl' | 'category'> & {
  name?: string;
  images?: ProductImage[];
  category?: CategoryEntity;
};

export type ProductsPaginatedData = {
  data: ProductRawItem[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

export type ProductsResponse = {
  success?: boolean;
  data: ProductsPaginatedData;
};
