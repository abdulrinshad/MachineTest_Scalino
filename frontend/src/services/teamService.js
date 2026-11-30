import axiosInstance from '../api/axiosInstance';
import { ENDPOINTS } from '../api/endpoints';
import { extractApiData, validateApiResponse } from '../api/responseHandler';

/**
 * Service for Cafe Team operations (/api/v1/cafe/*).
 * Model fields: Id, Name, Designation, SubText, Base64Image, ImageFileName, ExistingImagePath
 */
const teamService = {
  async getTeams() {
    const response = await axiosInstance.get(ENDPOINTS.CAFE.GET_TEAMS);
    return extractApiData(response.data) || [];
  },

  async getTeamById(id) {
    const response = await axiosInstance.get(ENDPOINTS.CAFE.GET_TEAM_BY_ID, {
      params: { id },
    });
    return extractApiData(response.data);
  },

  async insertTeam(teamData) {
    const response = await axiosInstance.post(ENDPOINTS.CAFE.INSERT_TEAM, teamData);
    return validateApiResponse(response.data);
  },

  async updateTeam(teamData) {
    const response = await axiosInstance.put(ENDPOINTS.CAFE.UPDATE_TEAM, teamData);
    return validateApiResponse(response.data);
  },

  async deleteTeam(id) {
    const response = await axiosInstance.delete(ENDPOINTS.CAFE.DELETE_TEAM(id));
    return validateApiResponse(response.data);
  },
};

export default teamService;
