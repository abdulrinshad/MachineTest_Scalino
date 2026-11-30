import axiosInstance from '../api/axiosInstance';
import { ENDPOINTS } from '../api/endpoints';
import { extractApiData, validateApiResponse } from '../api/responseHandler';

/**
 * Service for Customer Testimonial operations (/api/v1/cafe/*).
 * Model fields: Id, CustomerName, Description, Rating, Base64CustomerImage,
 * CustomerImageFileName, CustomerExistingImagePath
 */
const testimonialService = {
  async getTestimonials() {
    const response = await axiosInstance.get(ENDPOINTS.CAFE.GET_TESTIMONIALS);
    return extractApiData(response.data) || [];
  },

  async getTestimonialById(id) {
    const response = await axiosInstance.get(ENDPOINTS.CAFE.GET_TESTIMONIAL_BY_ID, {
      params: { id },
    });
    return extractApiData(response.data);
  },

  async insertTestimonial(testimonialData) {
    const response = await axiosInstance.post(
      ENDPOINTS.CAFE.INSERT_TESTIMONIAL,
      testimonialData
    );
    return validateApiResponse(response.data);
  },

  async updateTestimonial(testimonialData) {
    const response = await axiosInstance.put(
      ENDPOINTS.CAFE.UPDATE_TESTIMONIAL,
      testimonialData
    );
    return validateApiResponse(response.data);
  },

  async deleteTestimonial(id) {
    const response = await axiosInstance.delete(ENDPOINTS.CAFE.DELETE_TESTIMONIAL(id));
    return validateApiResponse(response.data);
  },
};

export default testimonialService;
