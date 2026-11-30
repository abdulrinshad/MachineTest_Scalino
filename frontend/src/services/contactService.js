import axiosInstance from '../api/axiosInstance';
import { ENDPOINTS } from '../api/endpoints';
import { extractApiData, validateApiResponse } from '../api/responseHandler';

/**
 * Service for Contact Us message operations (/api/v1/cafe/*).
 * Model fields: Id, Name, Email, Message, IsViewed, CreatedOn
 */
const contactService = {
  async getContactUs() {
    const response = await axiosInstance.get(ENDPOINTS.CAFE.GET_CONTACT_US);
    return extractApiData(response.data) || [];
  },

  async getContactUsById(id) {
    const response = await axiosInstance.get(ENDPOINTS.CAFE.GET_CONTACT_US_BY_ID, {
      params: { id },
    });
    return extractApiData(response.data);
  },

  async insertContactUs(contactData) {
    const response = await axiosInstance.post(
      ENDPOINTS.CAFE.INSERT_CONTACT_US,
      contactData
    );
    return validateApiResponse(response.data);
  },

  async deleteContactUs(id) {
    const response = await axiosInstance.delete(ENDPOINTS.CAFE.DELETE_CONTACT_US(id));
    return validateApiResponse(response.data);
  },
};

export default contactService;
