import axiosInstance from '../api/axiosInstance';
import { ENDPOINTS } from '../api/endpoints';
import { extractApiData, validateApiResponse } from '../api/responseHandler';

/**
 * Service for Cafe Opening Hours operations (/api/v1/cafe/*).
 * Model fields: Id, DayRange, TimeRange, IsClosed
 */
const openingHourService = {
  async getOpeningHours() {
    const response = await axiosInstance.get(ENDPOINTS.CAFE.GET_OPENING_HOURS);
    return extractApiData(response.data) || [];
  },

  async getOpeningHourById(id) {
    const response = await axiosInstance.get(ENDPOINTS.CAFE.GET_OPENING_HOUR_BY_ID, {
      params: { id },
    });
    return extractApiData(response.data);
  },

  async insertOpeningHour(openingHourData) {
    const response = await axiosInstance.post(
      ENDPOINTS.CAFE.INSERT_OPENING_HOUR,
      openingHourData
    );
    return validateApiResponse(response.data);
  },

  async updateOpeningHour(openingHourData) {
    const response = await axiosInstance.put(
      ENDPOINTS.CAFE.UPDATE_OPENING_HOUR,
      openingHourData
    );
    return validateApiResponse(response.data);
  },

  async deleteOpeningHour(id) {
    const response = await axiosInstance.delete(ENDPOINTS.CAFE.DELETE_OPENING_HOUR(id));
    return validateApiResponse(response.data);
  },
};

export default openingHourService;
