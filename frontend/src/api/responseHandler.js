export const SUCCESS_RESPONSE_CODE = 200;

/**
 * Normalized API error carrying HTTP status and backend ResponseCode metadata.
 */
export class ApiError extends Error {
  constructor(message, { responseCode = null, status = null, details = null } = {}) {
    super(message || 'An unexpected API error occurred.');
    this.name = 'ApiError';
    this.responseCode = responseCode;
    this.status = status;
    this.details = details;
  }
}

/**
 * Validates the Swagger ResponseWrapper shape and enforces ResponseCode === 200.
 * @param {object} payload - Raw response.data from Axios.
 * @returns {{ responseCode: number, message: string, data: unknown }}
 */
export function validateApiResponse(payload) {
  if (!payload || typeof payload !== 'object') {
    throw new ApiError('Invalid API response format received from server.');
  }

  const { ResponseCode, Message, Response } = payload;

  if (ResponseCode !== SUCCESS_RESPONSE_CODE) {
    throw new ApiError(Message || 'API operation did not succeed.', {
      responseCode: ResponseCode ?? null,
      details: payload,
    });
  }

  return {
    responseCode: ResponseCode,
    message: Message || 'Success',
    data: Response ?? null,
  };
}

/**
 * Extracts only the Response payload after ResponseCode validation.
 * @param {object} payload - Raw response.data from Axios.
 * @returns {unknown}
 */
export function extractApiData(payload) {
  return validateApiResponse(payload).data;
}

/**
 * Normalizes Axios HTTP/network errors into consistent ApiError instances.
 * @param {unknown} error
 * @returns {ApiError}
 */
export function normalizeHttpError(error) {
  if (error instanceof ApiError) {
    return error;
  }

  if (error?.response) {
    const { status, data } = error.response;
    const serverMessage =
      data && typeof data === 'object'
        ? data.Message || data.message || data.title
        : null;

    const statusFallbackMessages = {
      400: 'Invalid request parameters.',
      401: 'Authentication is required to access this resource.',
      403: 'You do not have permission to perform this action.',
      404: 'Requested API resource was not found.',
      500: 'Server error occurred while processing the request.',
    };

    return new ApiError(
      serverMessage || statusFallbackMessages[status] || `Request failed with status ${status}.`,
      {
        responseCode: data?.ResponseCode ?? null,
        status,
        details: data ?? null,
      }
    );
  }

  if (error?.code === 'ECONNABORTED') {
    return new ApiError('Request timed out. Please try again.', { details: error });
  }

  if (error?.request) {
    return new ApiError('Unable to reach the server. Please check your network connection.', {
      details: error,
    });
  }

  return new ApiError(error?.message || 'An unexpected error occurred.', { details: error });
}
