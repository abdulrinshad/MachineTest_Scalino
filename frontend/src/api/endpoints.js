/**
 * Centralized API endpoint paths matching the Swagger v1 specification.
 * Base URL (/api/v1) is configured in axiosInstance via VITE_API_BASE_URL.
 */
export const ENDPOINTS = {
  AUTH: {
    GET_NAMES: '/auth/getNames',
    GET_UNITS: '/auth/getUnits',
  },
  CAFE: {
    // Teams
    INSERT_TEAM: '/cafe/insertTeam',
    UPDATE_TEAM: '/cafe/updateTeam',
    DELETE_TEAM: (id) => `/cafe/deleteTeam/${id}`,
    GET_TEAMS: '/cafe/getTeams',
    GET_TEAM_BY_ID: '/cafe/getTeamById',

    // Testimonials
    INSERT_TESTIMONIAL: '/cafe/insertTestimonial',
    UPDATE_TESTIMONIAL: '/cafe/updateTestimonial',
    DELETE_TESTIMONIAL: (id) => `/cafe/deleteTestimonial/${id}`,
    GET_TESTIMONIALS: '/cafe/getTestimonials',
    GET_TESTIMONIAL_BY_ID: '/cafe/getTestimonialById',

    // Opening Hours
    INSERT_OPENING_HOUR: '/cafe/insertOpeningHour',
    UPDATE_OPENING_HOUR: '/cafe/updateOpeningHour',
    DELETE_OPENING_HOUR: (id) => `/cafe/deleteOpeningHour/${id}`,
    GET_OPENING_HOURS: '/cafe/getOpeningHours',
    GET_OPENING_HOUR_BY_ID: '/cafe/getOpeningHourById',

    // Contact Us
    INSERT_CONTACT_US: '/cafe/insertContactUs',
    DELETE_CONTACT_US: (id) => `/cafe/deleteContactUs/${id}`,
    GET_CONTACT_US: '/cafe/getContactUs',
    GET_CONTACT_US_BY_ID: '/cafe/getContactUsById',

    // Reservations
    INSERT_RESERVATION: '/cafe/insertReservation',
    DELETE_RESERVATION: (id) => `/cafe/deleteReservation/${id}`,
    GET_RESERVATION: '/cafe/getReservation',
    GET_RESERVATION_BY_ID: '/cafe/getReservationById',
  },
  MENU: {
    // Menu Categories
    INSERT_MENU_CATEGORY: '/menu/insertMenuCategory',
    UPDATE_MENU_CATEGORY: '/menu/updateMenuCategory',
    DELETE_MENU_CATEGORY: (id) => `/menu/deleteMenuCategory/${id}`,
    GET_MENU_CATEGORIES: '/menu/getMenuCategories',
    GET_MENU_CATEGORY_BY_ID: '/menu/getMenuCategoryById',

    // Menu Items
    INSERT_MENU: '/menu/insertMenu',
    UPDATE_MENU: '/menu/updateMenu',
    DELETE_MENU: (id) => `/menu/deleteMenu/${id}`,
    GET_MENUS: '/menu/getMenus',
    GET_MENU_BY_ID: '/menu/getMenuById',
  },
};
