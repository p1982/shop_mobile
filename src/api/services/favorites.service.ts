import apiInstance from '@/api';
import { ENDPOINTS } from '@/constants/endpoints';
import ApiServices from '@/api/services/abstract-api.service';
import type { ProductEntity, ProductRawItem } from '@/api/types';
import { createLogger } from '@/utils/logger';

const logger = createLogger('FavoritesService');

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
    logger.info(`[toProductEntity] Favorite product ${raw.id}:`, {
      images: raw.images,
      imagesCount: Array.isArray(raw.images) ? raw.images.length : 0,
      firstImage: Array.isArray(raw.images) && raw.images[0] ? raw.images[0] : null,
      imageFromArray,
      imageFromField,
      finalImageUrl,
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

interface ToggleFavoriteResponse {
  data: ProductEntity | ProductRawItem;
  message: string;
  isFavorite: boolean;
}

/**
 * FavoritesService - Manages user's favorite products via the API. / Управляє улюбленими товарами користувача через API.
 */
class FavoritesService extends ApiServices {
  constructor() {
    super(apiInstance);
  }

  /**
   * Fetches the list of all favorite products for the authenticated user. / Завантажує список усіх улюблених товарів для автентифікованого користувача.
   * Automatically transforms raw API items to ProductEntities. / Автоматично перетворює сирі елементи API в ProductEntities.
   */
  async getFavorites(): Promise<ProductEntity[]> {
    logger.info('Fetching user favorites');
    const response = await this.get<{ success?: boolean; data: ProductRawItem[] }>(
      ENDPOINTS.FAVORITES,
    );
    const rawList = response?.data ?? [];
    return rawList.map(toProductEntity);
  }

  /**
   * Toggles the favorite status of a product. / Перемикає статус улюбленого для товару.
   * @param productId - The unique ID of the product.
   * @returns Toggled status and updated product entity.
   */
  async toggleFavorite(productId: number): Promise<ToggleFavoriteResponse> {
    logger.info('Toggling favorite for product', productId);
    const response = await this.post<{
      data: ProductRawItem;
      message: string;
      isFavorite: boolean;
    }>(`${ENDPOINTS.FAVORITES}/${productId}`, {});
    return {
      ...response,
      data: toProductEntity(response.data),
    };
  }
}

const favoritesService = new FavoritesService();
export default favoritesService;
