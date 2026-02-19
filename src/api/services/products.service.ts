import apiInstance from '@/api';
import { ENDPOINTS } from '@/constants/endpoints';
import ApiServices from '@/api/services/abstract-api.service';
import type { ProductEntity, ProductRawItem, ProductsResponse } from '@/api/types';
import { createLogger } from '@/utils/logger';

const logger = createLogger('ProductsService');

function getMainImageUrl(images: unknown): string | undefined {
  if (!Array.isArray(images) || !images.length) return undefined;

  const sortedImages = [...images].sort((a, b) => {
    if (typeof a === 'object' && typeof b === 'object' && 'order' in a && 'order' in b) {
      return (a.order as number) - (b.order as number);
    }
    return 0;
  });

  const first = sortedImages[0];

  if (typeof first === 'string') {
    return first;
  }

  if (first && typeof first === 'object') {
    if ('imgUrl' in first && typeof first.imgUrl === 'string') {
      return first.imgUrl;
    }
    if ('url' in first && typeof (first as { url: unknown }).url === 'string') {
      return (first as { url: string }).url;
    }
  }

  return undefined;
}

function toProductEntity(raw: ProductRawItem): ProductEntity {
  const imageFromArray = getMainImageUrl(raw.images);
  const imageFromField =
    typeof (raw as ProductEntity).imageUrl === 'string'
      ? (raw as ProductEntity).imageUrl
      : undefined;
  const finalImageUrl = imageFromArray ?? imageFromField;

  if (__DEV__) {
    logger.info(`[toProductEntity] Product ${raw.id}:`, {
      images: raw.images,
      imagesCount: Array.isArray(raw.images) ? raw.images.length : 0,
      firstImage: Array.isArray(raw.images) && raw.images[0] ? raw.images[0] : null,
      imageFromArray,
      imageFromField,
      finalImageUrl,
      category: raw.category,
    });
  }

  return {
    id: raw.id,
    title: raw.name ?? (raw as ProductEntity).title ?? '',
    description: raw.description,
    price: raw.price,
    imageUrl: finalImageUrl,
    categoryId: raw.categoryId,
    category: raw.category,
    isFavorite: raw.isFavorite,
    deleted: raw.deleted,
    createdAt: raw.createdAt,
    updatedAt: raw.updatedAt,
  };
}

/**
 * ProductsService - Central service for fetching and querying products. / Центральний сервіс для отримання та запиту товарів.
 */
class ProductsService extends ApiServices {
  constructor() {
    super(apiInstance);
  }

  /**
   * Fetches a paginated and optionally filtered list of products. / Завантажує пагінований та опціонально відфільтрований список товарів.
   * @param params - Query parameters for filtering, sorting, and pagination.
   */
  async getList(params: {
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
    search?: string;
    categoryId?: number;
  }): Promise<{ data: ProductEntity[]; total: number; totalPages: number }> {
    logger.info('Fetching products list', params);
    const response = await this.get<ProductsResponse>(ENDPOINTS.PRODUCTS, {
      params: params as Record<string, unknown>,
    });
    const paginated = response?.data;
    const rawList = paginated?.data ?? [];
    const data = rawList.map(toProductEntity);
    return {
      data,
      total: paginated?.total ?? 0,
      totalPages: paginated?.totalPages ?? 0,
    };
  }

  /**
   * Fetches all products belonging to a specific category. / Завантажує всі товари, що належать до певної категорії.
   * @param categoryId - The ID of the category.
   */
  async getByCategoryId(categoryId: number): Promise<ProductEntity[]> {
    logger.info('Fetching products for category', categoryId);
    const response = await this.get<ProductsResponse>(ENDPOINTS.PRODUCTS, {
      params: { categoryId },
    });
    const rawList = response?.data?.data ?? [];
    return Array.isArray(rawList)
      ? rawList.map((item) => toProductEntity(item as ProductRawItem))
      : [];
  }

  /**
   * Fetches a single product by its unique ID. / Завантажує один товар за його унікальним ID.
   * @param id - The product ID.
   * @returns The product entity or null if not found.
   */
  async getById(id: number): Promise<ProductEntity | null> {
    logger.info('Fetching product by id', id);
    const response = await this.get<{ success?: boolean; data: ProductRawItem }>(
      `${ENDPOINTS.PRODUCTS}/${id}`,
    );
    if (!response?.data) return null;

    if (__DEV__) {
      logger.info(`[getById] Raw product data:`, {
        id: response.data.id,
        images: response.data.images,
        imagesCount: Array.isArray(response.data.images) ? response.data.images.length : 0,
      });
    }

    return toProductEntity(response.data);
  }
}

const productsService = new ProductsService();
export default productsService;
