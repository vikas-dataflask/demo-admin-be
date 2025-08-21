/**
 * Utility helper functions
 */

/**
 * Format API response
 * @param {boolean} success - Success status
 * @param {any} data - Response data
 * @param {string} message - Response message
 * @returns {Object} Formatted response
 */
const formatResponse = (success, data = null, message = '') => {
  return {
    success,
    ...(data && { data }),
    ...(message && { message })
  };
};

/**
 * Format error response
 * @param {string} error - Error message
 * @param {number} statusCode - HTTP status code
 * @returns {Object} Formatted error response
 */
const formatError = (error, statusCode = 400) => {
  return {
    success: false,
    error,
    statusCode
  };
};

/**
 * Validate ObjectId format
 * @param {string} id - ID to validate
 * @returns {boolean} True if valid ObjectId
 */
const isValidObjectId = (id) => {
  const ObjectId = require('mongoose').Types.ObjectId;
  return ObjectId.isValid(id);
};

/**
 * Sanitize query parameters
 * @param {Object} query - Query object
 * @returns {Object} Sanitized query
 */
const sanitizeQuery = (query) => {
  const sanitized = {};
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined && value !== null && value !== '') {
      sanitized[key] = value;
    }
  }
  return sanitized;
};

/**
 * Generate pagination metadata
 * @param {number} page - Current page
 * @param {number} limit - Items per page
 * @param {number} total - Total items
 * @returns {Object} Pagination metadata
 */
const generatePagination = (page = 1, limit = 10, total) => {
  const totalPages = Math.ceil(total / limit);
  const hasNextPage = page < totalPages;
  const hasPrevPage = page > 1;

  return {
    currentPage: page,
    totalPages,
    totalItems: total,
    itemsPerPage: limit,
    hasNextPage,
    hasPrevPage,
    nextPage: hasNextPage ? page + 1 : null,
    prevPage: hasPrevPage ? page - 1 : null
  };
};

module.exports = {
  formatResponse,
  formatError,
  isValidObjectId,
  sanitizeQuery,
  generatePagination
}; 