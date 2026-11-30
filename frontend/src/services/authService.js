import axiosInstance from '../api/axiosInstance';
import { ENDPOINTS } from '../api/endpoints';
import { extractApiData } from '../api/responseHandler';

/**
 * Auth-tagged reference endpoints documented in Swagger.
 * Note: Swagger does not provide login, registration, or token endpoints.
 */
const authService = {
  async getNames() {
    const response = await axiosInstance.get(ENDPOINTS.AUTH.GET_NAMES);
    return extractApiData(response.data) || [];
  },

  async getUnits() {
    const response = await axiosInstance.get(ENDPOINTS.AUTH.GET_UNITS);
    return extractApiData(response.data) || [];
  },
};

export default authService;
