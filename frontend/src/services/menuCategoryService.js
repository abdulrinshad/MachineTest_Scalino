import axiosInstance from '../api/axiosInstance';
import { ENDPOINTS } from '../api/endpoints';
import { extractApiData, validateApiResponse } from '../api/responseHandler';

/**
 * Service for Menu Category operations (/api/v1/menu/*).
 * Model fields: Id, Name, SubText, Priority
 */
const menuCategoryService = {
  async getMenuCategories() {
    const response = await axiosInstance.get(ENDPOINTS.MENU.GET_MENU_CATEGORIES);
    return extractApiData(response.data) || [];
  },

  async getMenuCategoryById(id) {
    const response = await axiosInstance.get(ENDPOINTS.MENU.GET_MENU_CATEGORY_BY_ID, {
      params: { id },
    });
    return extractApiData(response.data);
  },

  async insertMenuCategory(categoryData) {
    const response = await axiosInstance.post(
      ENDPOINTS.MENU.INSERT_MENU_CATEGORY,
      categoryData
    );
    return validateApiResponse(response.data);
  },

  async updateMenuCategory(categoryData) {
    const response = await axiosInstance.put(
      ENDPOINTS.MENU.UPDATE_MENU_CATEGORY,
      categoryData
    );
    return validateApiResponse(response.data);
  },

  async deleteMenuCategory(id) {
    const response = await axiosInstance.delete(ENDPOINTS.MENU.DELETE_MENU_CATEGORY(id));
    return validateApiResponse(response.data);
  },
};

export default menuCategoryService;
