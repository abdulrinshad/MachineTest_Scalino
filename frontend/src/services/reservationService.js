import axiosInstance from '../api/axiosInstance';
import { ENDPOINTS } from '../api/endpoints';
import { extractApiData, validateApiResponse } from '../api/responseHandler';

/**
 * Service for Table Reservation operations (/api/v1/cafe/*).
 * Model fields: Id, FullName, PhoneNo, Time, Date, BookingCount, Comment, CreatedOn
 */
const reservationService = {
  async getReservations() {
    const response = await axiosInstance.get(ENDPOINTS.CAFE.GET_RESERVATION);
    return extractApiData(response.data) || [];
  },

  async getReservationById(id) {
    const response = await axiosInstance.get(ENDPOINTS.CAFE.GET_RESERVATION_BY_ID, {
      params: { id },
    });
    return extractApiData(response.data);
  },

  async insertReservation(reservationData) {
    const response = await axiosInstance.post(
      ENDPOINTS.CAFE.INSERT_RESERVATION,
      reservationData
    );
    return validateApiResponse(response.data);
  },

  async deleteReservation(id) {
    const response = await axiosInstance.delete(ENDPOINTS.CAFE.DELETE_RESERVATION(id));
    return validateApiResponse(response.data);
  },
};

export default reservationService;
