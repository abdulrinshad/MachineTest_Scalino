import axiosInstance from '../api/axiosInstance';
import { ENDPOINTS } from '../api/endpoints';
import { extractApiData, validateApiResponse } from '../api/responseHandler';

/**
 * Service for Menu Item operations (/api/v1/menu/*).
 * Model fields: Id, CategoryId, Name, Description, Price, OfferPrice, TagName, IsActive
 */
const menuService = {
  async getMenus() {
    const response = await axiosInstance.get(ENDPOINTS.MENU.GET_MENUS);
    return extractApiData(response.data) || [];
  },

  async getMenuById(id) {
    const response = await axiosInstance.get(ENDPOINTS.MENU.GET_MENU_BY_ID, {
      params: { id },
    });
    return extractApiData(response.data);
  },

  async insertMenu(menuData) {
    const response = await axiosInstance.post(ENDPOINTS.MENU.INSERT_MENU, menuData);
    return validateApiResponse(response.data);
  },

  async updateMenu(menuData) {
    const response = await axiosInstance.put(ENDPOINTS.MENU.UPDATE_MENU, menuData);
    return validateApiResponse(response.data);
  },

  async deleteMenu(id) {
    const response = await axiosInstance.delete(ENDPOINTS.MENU.DELETE_MENU(id));
    return validateApiResponse(response.data);
  },
};

export default menuService;
