/**
 * Centralized API Routes Configuration
 * This file contains all API route definitions for the MEP Design application
 */

const express = require('express');

// Import all route modules
const authRoutes = require('../routes/auth');
const buildingCategoryRoutes = require('../routes/buildingCategory.routes');
const buildingTypeRoutes = require('../routes/buildingType.routes');
const floorRoutes = require('../routes/floor.routes');
const roomRoutes = require('../routes/room.routes');
const engineeringDisciplineRoutes = require('../routes/engineeringDiscipline.routes');
const engineeringSubCategoryRoutes = require('../routes/engineeringSubCategory.routes');
const locationRoutes = require('../routes/location');

// Legacy routes (to be refactored later)
const engineeringServiceRoutes = require('../routes/engineeringService');
const engineeringCalculationParameterRoutes = require('../routes/engineeringCalculationParameter');
const engineeringCalculationRoutes = require('../routes/engineeringCalculation');
const calculationFieldTemplateRoutes = require('../routes/calculationFieldTemplate');
const engineeringDesignRoutes = require('../routes/engineeringDesign');
const productRoutes = require('../routes/product');
const productCapacityRoutes = require('../routes/productCapacity');
const manufacturerRoutes = require('../routes/manufacturers');
const specTemplateRoutes = require('../routes/specTemplate');
const productSpecificationsRoutes = require('../routes/productSpecifications');
const productSpecsRoutes = require('../routes/productSpecs');

/**
 * API Routes Configuration Object
 * Contains all route definitions with their paths and middleware
 */
const apiRoutes = {
  // Authentication Routes
  auth: {
    path: '/api/auth',
    router: authRoutes,
    description: 'Authentication endpoints (login, OTP verification, logout)'
  },
  
  // Core Building Management Routes
  buildingCategories: {
    path: '/api/building-categories',
    router: buildingCategoryRoutes,
    description: 'Building category management endpoints'
  },
  
  buildingTypes: {
    path: '/api/building-types',
    router: buildingTypeRoutes,
    description: 'Building type management endpoints'
  },
  
  floors: {
    path: '/api/floors',
    router: floorRoutes,
    description: 'Floor management endpoints'
  },
  
  rooms: {
    path: '/api/rooms',
    router: roomRoutes,
    description: 'Room management endpoints'
  },

  // Engineering Management Routes
  engineeringDisciplines: {
    path: '/api/engineering-disciplines',
    router: engineeringDisciplineRoutes,
    description: 'Engineering discipline management endpoints'
  },
  
  engineeringSubcategories: {
    path: '/api/engineering-subcategories',
    router: engineeringSubCategoryRoutes,
    description: 'Engineering subcategory management endpoints'
  },
  
  engineeringServices: {
    path: '/api/engineering-services',
    router: engineeringServiceRoutes,
    description: 'Engineering service management endpoints'
  },
  
  engineeringParameters: {
    path: '/api/engineering-parameters',
    router: engineeringCalculationParameterRoutes,
    description: 'Engineering parameter management endpoints'
  },
  
  engineeringCalculations: {
    path: '/api/engineering-calculations',
    router: engineeringCalculationRoutes,
    description: 'Engineering calculation management endpoints'
  },
  
  calculationFieldTemplates: {
    path: '/api/calculation-field-templates',
    router: calculationFieldTemplateRoutes,
    description: 'Calculation field template management endpoints'
  },
  
  engineeringDesigns: {
    path: '/api/engineering-designs',
    router: engineeringDesignRoutes,
    description: 'Engineering design management endpoints'
  },

  // Product Management Routes
  products: {
    path: '/api/products',
    router: productRoutes,
    description: 'Product management endpoints'
  },
  
  productCapacities: {
    path: '/api/product-capacities',
    router: productCapacityRoutes,
    description: 'Product capacity management endpoints'
  },
  
  manufacturers: {
    path: '/api/manufacturers',
    router: manufacturerRoutes,
    description: 'Manufacturer management endpoints'
  },
  
  specTemplates: {
    path: '/api/spec-template',
    router: specTemplateRoutes,
    description: 'Specification template management endpoints'
  },
  
  productSpecifications: {
    path: '/api/product-specifications',
    router: productSpecificationsRoutes,
    description: 'Product specification management endpoints'
  },
  
  productSpecs: {
    path: '/api/product-specs',
    router: productSpecsRoutes,
    description: 'Product technical specifications management endpoints'
  },

  // Location Management Routes
  locations: {
    path: '/api/locations',
    router: locationRoutes,
    description: 'Location management endpoints'
  }
};

/**
 * Register all API routes with the Express app
 * @param {Express} app - Express application instance
 */
function registerApiRoutes(app) {
  console.log('🚀 Registering API routes...');
  
  Object.entries(apiRoutes).forEach(([name, routeConfig]) => {
    app.use(routeConfig.path, routeConfig.router);
    console.log(`✅ Registered ${name}: ${routeConfig.path}`);
  });
  
  console.log('✅ All API routes registered successfully');
}

/**
 * Get all available API routes for documentation
 * @returns {Object} Object containing all route information
 */
function getAllRoutes() {
  return apiRoutes;
}

/**
 * Get route information by name
 * @param {string} routeName - Name of the route
 * @returns {Object|null} Route configuration or null if not found
 */
function getRouteByName(routeName) {
  return apiRoutes[routeName] || null;
}

/**
 * Get all route paths
 * @returns {Array} Array of route paths
 */
function getAllRoutePaths() {
  return Object.values(apiRoutes).map(route => route.path);
}

/**
 * Generate API documentation object
 * @returns {Object} API documentation
 */
function generateApiDocumentation() {
  const documentation = {
    title: 'MEP Design API Documentation',
    version: '1.0.0',
    description: 'API endpoints for MEP Design Automation System',
    baseUrl: '/api',
    endpoints: {}
  };

  Object.entries(apiRoutes).forEach(([name, routeConfig]) => {
    documentation.endpoints[name] = {
      path: routeConfig.path,
      description: routeConfig.description
    };
  });

  return documentation;
}

module.exports = {
  apiRoutes,
  registerApiRoutes,
  getAllRoutes,
  getRouteByName,
  getAllRoutePaths,
  generateApiDocumentation
}; 