const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const EngineeringSubCategory = require('../models/EngineeringSubCategory');
const EngineeringDiscipline = require('../models/EngineeringDiscipline');
const ProductSpecification = require('../models/ProductSpecification');
const Manufacturer = require('../models/Manufacturer');
const ProductCapacity = require('../models/ProductCapacity');
const Location = require('../models/Location');

// In-memory storage for product specifications (in a real app, this would be a database)
let productSpecifications = [];

// Create new product
router.post('/', async (req, res) => {
  try {
    const product = await Product.create(req.body);
    const populatedProduct = await Product.findById(product._id)
      .populate('sub_category_id')
      .populate('discipline_id');
    res.status(201).json({
      success: true,
      data: populatedProduct
    });
  } catch (error) {
    // Handle duplicate key error
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        error: 'Product already exists in this subcategory.'
      });
    }
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// Get products by hierarchy (discipline -> subcategory -> product type)
router.get('/hierarchy', async (req, res) => {
  try {
    const { discipline_id, sub_category_id, product_type_id } = req.query;
    
    // Validate that we have at least discipline_id
    if (!discipline_id) {
      return res.status(400).json({
        success: false,
        error: 'Discipline ID is required for hierarchy filtering'
      });
    }
    
    // Build filter object for hierarchy
    const filter = { discipline_id };
    
    if (sub_category_id) {
      filter.sub_category_id = sub_category_id;
    }
    
    if (product_type_id) {
      filter._id = product_type_id;
    }
    
    // Fetch products with populated relationships
    const products = await Product.find(filter)
      .populate('sub_category_id')
      .populate('discipline_id')
      .sort({ createdAt: 1 });
    
    // For each product, fetch its capacities and specifications
    const productsWithDetails = await Promise.all(
      products.map(async (product) => {
        const capacities = await ProductCapacity.find({ product_id: product._id });
        
        return {
          ...product.toObject(),
          capacities: capacities,
          capacityCount: capacities.length
        };
      })
    );
    
    res.json({
      success: true,
      data: productsWithDetails,
      count: productsWithDetails.length,
      filters: { discipline_id, sub_category_id, product_type_id }
    });
    
  } catch (error) {
    console.error('Error fetching products by hierarchy:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get all products (with optional filters)
router.get('/', async (req, res) => {
  try {
    const { 
      sub_category_id, 
      discipline_id, 
      product_type_id, 
      manufacturer_id, 
      capacity_id,
      search 
    } = req.query;
    
    // Build filter object dynamically
    const filter = {};
    
    if (discipline_id) {
      filter.discipline_id = discipline_id;
    }
    
    if (sub_category_id) {
      filter.sub_category_id = sub_category_id;
    }
    
    if (product_type_id) {
      filter._id = product_type_id;
    }
    
    // Add search functionality
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { mounting_type: { $regex: search, $options: 'i' } },
        { application: { $regex: search, $options: 'i' } }
      ];
    }
    
    // If any filters are provided, return filtered products
    if (Object.keys(filter).length > 0) {
      const products = await Product.find(filter)
        .populate('sub_category_id')
        .populate('discipline_id')
        .sort({ createdAt: 1 });
      
      // If capacity_id is provided, filter products that have this capacity
      if (capacity_id) {
        const ProductCapacity = require('../models/ProductCapacity');
        const capacities = await ProductCapacity.find({ _id: capacity_id });
        const productIdsWithCapacity = capacities.map(cap => cap.product_id.toString());
        const filteredProducts = products.filter(product => 
          productIdsWithCapacity.includes(product._id.toString())
        );
        return res.json({
          success: true,
          data: filteredProducts
        });
      }
      
      // If manufacturer_id is provided, filter products that have this manufacturer
      if (manufacturer_id) {
        const ProductCapacity = require('../models/ProductCapacity');
        const capacities = await ProductCapacity.find({ manufacturer: manufacturer_id });
        const productIdsWithManufacturer = capacities.map(cap => cap.product_id.toString());
        const filteredProducts = products.filter(product => 
          productIdsWithManufacturer.includes(product._id.toString())
        );
        return res.json({
          success: true,
          data: filteredProducts
        });
      }
      
      return res.json({
        success: true,
        data: products
      });
    }
    
    // Otherwise, return all products grouped by discipline and subcategory
    const disciplines = await EngineeringDiscipline.find().sort({ createdAt: 1 });
    const groupedData = [];
    
    for (const discipline of disciplines) {
      const subcategories = await EngineeringSubCategory.find({ discipline_id: discipline._id })
        .sort({ createdAt: 1 });
      
      const disciplineGroup = {
        discipline: {
          name: discipline.name,
          _id: discipline._id,
          description: discipline.description
        },
        subcategories: []
      };
      
      for (const subcategory of subcategories) {
        const products = await Product.find({ sub_category_id: subcategory._id })
          .select('name _id mounting_type application description')
          .sort({ createdAt: 1 });
        
        if (products.length > 0) {
          disciplineGroup.subcategories.push({
            subcategory: {
              name: subcategory.name,
              _id: subcategory._id,
              description: subcategory.description
            },
            products: products
          });
        }
      }
      
      if (disciplineGroup.subcategories.length > 0) {
        groupedData.push(disciplineGroup);
      }
    }
    
    res.json({
      success: true,
      data: groupedData
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get all products as flat list (for forms)
router.get('/flat', async (req, res) => {
  try {
    const products = await Product.find()
      .populate('sub_category_id')
      .populate('discipline_id')
      .sort({ createdAt: 1 });
    res.json({
      success: true,
      data: products
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});



// Health check endpoint
router.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'Product routes are working',
    timestamp: new Date().toISOString()
  });
});

// Test endpoint to check if models are working
router.get('/test-models', async (req, res) => {
  try {
    console.log('🧪 Testing models...');
    
    const productCount = await Product.countDocuments();
    const specCount = await ProductSpecification.countDocuments();
    const manufacturerCount = await Manufacturer.countDocuments();
    const capacityCount = await ProductCapacity.countDocuments();
    
    res.json({
      success: true,
      data: {
        products: productCount,
        specifications: specCount,
        manufacturers: manufacturerCount,
        capacities: capacityCount
      }
    });
  } catch (error) {
    console.error('❌ Test models error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Test endpoint to check ProductCapacity data
router.get('/test-capacities', async (req, res) => {
  try {
    console.log('🧪 Testing ProductCapacity data...');
    
    const ProductCapacity = require('../models/ProductCapacity');
    const count = await ProductCapacity.countDocuments();
    console.log(`📊 Total ProductCapacity records: ${count}`);
    
    if (count > 0) {
      const sampleCapacity = await ProductCapacity.findOne()
        .populate('product_id');
      
      console.log('📋 Sample capacity:', {
        id: sampleCapacity._id,
        capacity_value: sampleCapacity.capacity_value,
        unit: sampleCapacity.unit,
        product: sampleCapacity.product_id?.name,
        productId: sampleCapacity.product_id?._id
      });
      
      // Get all capacities
      const allCapacities = await ProductCapacity.find()
        .populate('product_id')
        .limit(10);
      
      console.log('📊 All capacities:', allCapacities.map(cap => ({
        id: cap._id,
        capacity_value: cap.capacity_value,
        product: cap.product_id?.name
      })));
    }
    
    res.json({
      success: true,
      data: {
        totalCapacities: count,
        message: count > 0 ? 'ProductCapacity data found' : 'No ProductCapacity data found'
      }
    });
    
  } catch (error) {
    console.error('❌ Error testing ProductCapacity data:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Test endpoint to check ProductSpecification data
router.get('/test-specifications', async (req, res) => {
  try {
    console.log('🧪 Testing ProductSpecification data...');
    
    const count = await ProductSpecification.countDocuments();
    console.log(`📊 Total ProductSpecification records: ${count}`);
    
    if (count > 0) {
      const sampleSpec = await ProductSpecification.findOne()
        .populate('disciplineId')
        .populate('subCategoryId')
        .populate('productId')
        .populate('manufacturerId')
        .populate('locationId')
        .populate('capacityId');
      
      console.log('📋 Sample specification:', {
        id: sampleSpec._id,
        discipline: sampleSpec.disciplineId?.name,
        subCategory: sampleSpec.subCategoryId?.name,
        product: sampleSpec.productId?.name,
        manufacturer: sampleSpec.manufacturerId?.name,
        location: sampleSpec.locationId ? `${sampleSpec.locationId.city}, ${sampleSpec.locationId.state}` : 'Unknown',
        capacity: sampleSpec.capacityId?.capacity_value,
        hasTechnicalSpecs: !!sampleSpec.technicalSpecs,
        createdAt: sampleSpec.createdAt
      });
    }
    
    res.json({
      success: true,
      data: {
        totalSpecifications: count,
        message: count > 0 ? 'ProductSpecification data found' : 'No ProductSpecification data found'
      }
    });
    
  } catch (error) {
    console.error('❌ Error testing ProductSpecification data:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get all products with specifications for product comparison
router.get('/comparison-data', async (req, res) => {
  try {
    console.log('🔄 Fetching product comparison data from real database...');
    
    // Get all product specifications with populated relationships
    const specifications = await ProductSpecification.find()
      .populate('disciplineId', 'name')
      .populate('subCategoryId', 'name')
      .populate('productId', 'name')
      .populate('manufacturerId', 'name logoUrl')
      .populate('locationId', 'city state country')
      .populate('capacityId', 'capacity_value unit rating')
      .sort({ createdAt: -1 }); // Most recent first
    console.log(`✅ Found ${specifications.length} real product specifications`);

    if (specifications.length === 0) {
      console.log('⚠️  No product specifications found in database');
      console.log('💡 Tip: Add data through ProductDataForm.jsx in admin panel');
      
      return res.json({
        success: true,
        data: {
          products: [],
          title: 'Product Comparison',
          totalProducts: 0,
          services: [],
          subServices: [],
          brands: [],
          productTypes: [],
          capacities: []
        },
        message: 'No product specifications found. Add data through ProductDataForm.jsx in admin panel.'
      });
    }

    // Transform specifications to comparison format with enhanced technical specs
    const comparisonData = specifications.map((spec, index) => {
      const product = spec.productId;
      const discipline = spec.disciplineId;
      const subCategory = spec.subCategoryId;
      const manufacturer = spec.manufacturerId;
      const capacity = spec.capacityId;
      const location = spec.locationId;

      // Convert technicalSpecs Map to object for easier access
      const techSpecs = spec.technicalSpecs ? Object.fromEntries(spec.technicalSpecs) : {};
      
      // Enhanced debugging with relationship validation
      const hasValidRelationships = !!(product && discipline && subCategory && manufacturer && capacity && location);
      
      console.log(`📋 Spec ${index + 1}:`, {
        hasValidRelationships,
        hasProduct: !!product,
        hasDiscipline: !!discipline,
        hasSubCategory: !!subCategory,
        hasManufacturer: !!manufacturer,
        hasCapacity: !!capacity,
        hasLocation: !!location,
        productName: product?.name || 'MISSING',
        disciplineName: discipline?.name || 'MISSING',
        subCategoryName: subCategory?.name || 'MISSING',
        manufacturerName: manufacturer?.name || 'MISSING',
        capacityValue: capacity?.capacity_value || capacity?.rating || 'MISSING',
        capacityId: capacity?._id || 'MISSING',
        location: location ? `${location.city}, ${location.state}, ${location.country}` : 'MISSING'
      });

      // Skip specifications with missing critical relationships
      if (!hasValidRelationships) {
        console.log(`⚠️  Skipping spec ${index + 1} due to missing relationships`);
        return null;
      }

      // Enhanced technical specifications extraction
      const enhancedTechSpecs = {
        // Basic specs
        price: techSpecs.price || techSpecs.cost || '₹0',
        modelNumber: techSpecs.modelNumber || techSpecs.model_number || product.name,
        
        // Electrical specs
        voltage: techSpecs.voltage || techSpecs.voltageRating || 'Unknown',
        wattage: techSpecs.wattage || techSpecs.power || 'Unknown',
        current: techSpecs.current || techSpecs.ampRating || 'Unknown',
        frequency: techSpecs.frequency || techSpecs.freq || 'Unknown',
        
        // Lighting specs
        lampType: techSpecs.lampType || techSpecs.lamp_type || 'Unknown',
        ipRatingAFO: techSpecs.ipRatingAFO || techSpecs.ip_rating || 'Unknown',
        ipRatingMOS: techSpecs.ipRatingMOS || '--',
        ikRating: techSpecs.ikRating || techSpecs.impactRating || 'Unknown',
        cri: techSpecs.cri || techSpecs.colorRenderingIndex || 'Unknown',
        colorTemperature: techSpecs.colorTemperature || techSpecs.cct || 'Unknown',
        lumenOutput: techSpecs.lumenOutput || techSpecs.lumens || 'Unknown',
        
        // HVAC specs
        coolingCapacity: techSpecs.coolingCapacity || techSpecs.cooling || 'Unknown',
        heatingCapacity: techSpecs.heatingCapacity || techSpecs.heating || 'Unknown',
        airflow: techSpecs.airflow || techSpecs.cfm || 'Unknown',
        noiseLevel: techSpecs.noiseLevel || techSpecs.db || 'Unknown',
        
        // Plumbing specs
        flowRate: techSpecs.flowRate || techSpecs.lpm || 'Unknown',
        pressure: techSpecs.pressure || techSpecs.psi || 'Unknown',
        pipeSize: techSpecs.pipeSize || techSpecs.diameter || 'Unknown',
        
        // Fire fighting specs
        extinguishingAgent: techSpecs.extinguishingAgent || techSpecs.agent || 'Unknown',
        coverageArea: techSpecs.coverageArea || techSpecs.area || 'Unknown',
        dischargeTime: techSpecs.dischargeTime || techSpecs.time || 'Unknown',
        
        // General specs
        dimensions: techSpecs.dimensions || techSpecs.size || 'Unknown',
        weight: techSpecs.weight || techSpecs.mass || 'Unknown',
        material: techSpecs.material || techSpecs.construction || 'Unknown',
        warranty: techSpecs.warranty || techSpecs.guarantee || 'Unknown',
        
        // Additional specs from technicalSpecs map
        ...techSpecs
      };

      return {
        id: spec._id,
        service: discipline.name,
        subService: subCategory.name,
        brand: manufacturer.name,
        brandLogo: manufacturer.logoUrl || '',
        price: enhancedTechSpecs.price,
        typesOfFixtures: product.name,
        capacity: capacity.capacity_value || capacity.rating || 'Unknown',
        capacityUnit: capacity.unit || '',
        modelNumber: enhancedTechSpecs.modelNumber,
        
        // Enhanced technical specifications
        technicalSpecs: enhancedTechSpecs,
        
        // Legacy fields for backward compatibility
        voltage: enhancedTechSpecs.voltage,
        wattage: enhancedTechSpecs.wattage,
        lampType: enhancedTechSpecs.lampType,
        ipRatingAFO: enhancedTechSpecs.ipRatingAFO,
        ipRatingMOS: enhancedTechSpecs.ipRatingMOS,
        ikRating: enhancedTechSpecs.ikRating,
        cri: enhancedTechSpecs.cri,
        
        button: 'View Details',
        
        // Additional metadata
        productId: product._id,
        disciplineId: discipline._id,
        subCategoryId: subCategory._id,
        manufacturerId: manufacturer._id,
        capacityId: capacity._id,
        locationId: location._id,
        imageUrl: spec.imageUrl,
        createdAt: spec.createdAt,
        updatedAt: spec.updatedAt,
        
        // Location information
        location: `${location.city}, ${location.state}, ${location.country}`
      };
    }).filter(Boolean); // Remove null entries

    console.log(`✅ Transformed ${comparisonData.length} valid specifications to comparison format`);
    
    if (comparisonData.length === 0) {
      console.log('⚠️  No valid specifications after filtering');
      return res.json({
        success: true,
        data: {
          products: [],
          title: 'Product Comparison',
          totalProducts: 0,
          services: [],
          subServices: [],
          brands: [],
          productTypes: [],
          capacities: []
        },
        message: 'No valid product specifications found. Check data relationships.'
      });
    }
    
    // Extract unique values for filters
    const services = [...new Set(comparisonData.map(p => p.service).filter(Boolean))];
    const subServices = [...new Set(comparisonData.map(p => p.subService).filter(Boolean))];
    const brands = [...new Set(comparisonData.map(p => p.brand).filter(Boolean))];
    const productTypes = [...new Set(comparisonData.map(p => p.typesOfFixtures).filter(Boolean))];
    const capacities = [...new Set(comparisonData.map(p => p.capacity).filter(Boolean))];
    
    console.log('📊 Filter options extracted:', {
      services: services.length,
      subServices: subServices.length,
      brands: brands.length,
      productTypes: productTypes.length,
      capacities: capacities.length
    });
    
    res.json({
      success: true,
      data: {
        products: comparisonData,
        title: 'Product Comparison',
        totalProducts: comparisonData.length,
        services: services,
        subServices: subServices,
        brands: brands,
        productTypes: productTypes,
        capacities: capacities
      },
      message: `Successfully fetched ${comparisonData.length} valid product specifications for comparison`
    });

  } catch (error) {
    console.error('❌ Error fetching product comparison data:', error);
    console.error('Error stack:', error.stack);
    res.status(500).json({
      success: false,
      error: error.message,
      details: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
});

// Comprehensive test endpoint to check all product comparison data
router.get('/test-comparison-data', async (req, res) => {
  try {
    console.log('🧪 Testing complete product comparison data flow...');
    
    // Check all related collections
    const ProductSpecification = require('../models/ProductSpecification');
    const Product = require('../models/Product');
    const EngineeringDiscipline = require('../models/EngineeringDiscipline');
    const EngineeringSubCategory = require('../models/EngineeringSubCategory');
    const Manufacturer = require('../models/Manufacturer');
    const ProductCapacity = require('../models/ProductCapacity');
    const Location = require('../models/Location');
    
    const results = {
      specifications: await ProductSpecification.countDocuments(),
      products: await Product.countDocuments(),
      disciplines: await EngineeringDiscipline.countDocuments(),
      subcategories: await EngineeringSubCategory.countDocuments(),
      manufacturers: await Manufacturer.countDocuments(),
      capacities: await ProductCapacity.countDocuments(),
      locations: await Location.countDocuments()
    };
    
    console.log('📊 Database counts:', results);
    
    // Check for specifications with missing relationships
    if (results.specifications > 0) {
      const specsWithIssues = await ProductSpecification.aggregate([
        {
          $lookup: {
            from: 'engineeringdisciplines',
            localField: 'disciplineId',
            foreignField: '_id',
            as: 'discipline'
          }
        },
        {
          $lookup: {
            from: 'engineeringsubcategories',
            localField: 'subCategoryId',
            foreignField: '_id',
            as: 'subcategory'
          }
        },
        {
          $lookup: {
            from: 'products',
            localField: 'productId',
            foreignField: '_id',
            as: 'product'
          }
        },
        {
          $lookup: {
            from: 'manufacturers',
            localField: 'manufacturerId',
            foreignField: '_id',
            as: 'manufacturer'
          }
        },
        {
          $lookup: {
            from: 'productcapacities',
            localField: 'capacityId',
            foreignField: '_id',
            as: 'capacity'
          }
        },
        {
          $lookup: {
            from: 'locations',
            localField: 'locationId',
            foreignField: '_id',
            as: 'location'
          }
        },
        {
          $match: {
            $or: [
              { discipline: { $size: 0 } },
              { subcategory: { $size: 0 } },
              { product: { $size: 0 } },
              { manufacturer: { $size: 0 } },
              { capacity: { $size: 0 } },
              { location: { $size: 0 } }
            ]
          }
        }
      ]);
      
      console.log('⚠️  Specifications with missing relationships:', specsWithIssues.length);
      
      if (specsWithIssues.length > 0) {
        console.log('📋 Sample problematic spec:', specsWithIssues[0]);
      }
    }
    
    // Check capacity data structure
    if (results.capacities > 0) {
      const sampleCapacity = await ProductCapacity.findOne();
      console.log('📋 Sample capacity structure:', {
        id: sampleCapacity._id,
        capacity_value: sampleCapacity.capacity_value,
        rating: sampleCapacity.rating,
        unit: sampleCapacity.unit,
        product_id: sampleCapacity.product_id
      });
    }
    
    res.json({
      success: true,
      data: {
        counts: results,
        hasData: results.specifications > 0,
        message: results.specifications > 0 ? 
          'Product comparison data found' : 
          'No product specifications found. Add data through ProductDataForm.jsx'
      }
    });
    
  } catch (error) {
    console.error('❌ Error testing comparison data:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Data validation and repair endpoint
router.get('/validate-data', async (req, res) => {
  try {
    console.log('🔍 Validating product comparison data integrity...');
    
    const ProductSpecification = require('../models/ProductSpecification');
    const Product = require('../models/Product');
    const EngineeringDiscipline = require('../models/EngineeringDiscipline');
    const EngineeringSubCategory = require('../models/EngineeringSubCategory');
    const Manufacturer = require('../models/Manufacturer');
    const ProductCapacity = require('../models/ProductCapacity');
    const Location = require('../models/Location');
    
    const validationResults = {
      totalSpecifications: await ProductSpecification.countDocuments(),
      validSpecifications: 0,
      invalidSpecifications: 0,
      missingRelationships: {
        disciplines: 0,
        subcategories: 0,
        products: 0,
        manufacturers: 0,
        capacities: 0,
        locations: 0
      },
      recommendations: []
    };
    
    if (validationResults.totalSpecifications > 0) {
      const specifications = await ProductSpecification.find()
        .populate('disciplineId')
        .populate('subCategoryId')
        .populate('productId')
        .populate('manufacturerId')
        .populate('locationId')
        .populate('capacityId');
      
      specifications.forEach((spec, index) => {
        const issues = [];
        
        if (!spec.disciplineId) {
          validationResults.missingRelationships.disciplines++;
          issues.push('Missing discipline');
        }
        if (!spec.subCategoryId) {
          validationResults.missingRelationships.subcategories++;
          issues.push('Missing subcategory');
        }
        if (!spec.productId) {
          validationResults.missingRelationships.products++;
          issues.push('Missing product');
        }
        if (!spec.manufacturerId) {
          validationResults.missingRelationships.manufacturers++;
          issues.push('Missing manufacturer');
        }
        if (!spec.capacityId) {
          validationResults.missingRelationships.capacities++;
          issues.push('Missing capacity');
        }
        if (!spec.locationId) {
          validationResults.missingRelationships.locations++;
          issues.push('Missing location');
        }
        
        if (issues.length === 0) {
          validationResults.validSpecifications++;
        } else {
          validationResults.invalidSpecifications++;
          console.log(`⚠️  Spec ${index + 1} issues:`, issues);
        }
      });
    }
    
    // Generate recommendations
    if (validationResults.totalSpecifications === 0) {
      validationResults.recommendations.push('No product specifications found. Add data through ProductDataForm.jsx');
    } else if (validationResults.invalidSpecifications > 0) {
      validationResults.recommendations.push(`${validationResults.invalidSpecifications} specifications have missing relationships`);
      validationResults.recommendations.push('Check that all referenced IDs exist in their respective collections');
    }
    
    console.log('📊 Validation results:', validationResults);
    
    res.json({
      success: true,
      data: validationResults,
      message: `Validation complete. ${validationResults.validSpecifications} valid, ${validationResults.invalidSpecifications} invalid specifications.`
    });
    
  } catch (error) {
    console.error('❌ Error validating data:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get product by ID
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('sub_category_id')
      .populate('discipline_id');
    if (!product) {
      return res.status(404).json({
        success: false,
        error: 'Product not found'
      });
    }
    res.json({
      success: true,
      data: product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Update product
router.put('/:id', async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('sub_category_id').populate('discipline_id');
    
    if (!product) {
      return res.status(404).json({
        success: false,
        error: 'Product not found'
      });
    }
    res.json({
      success: true,
      data: product
    });
  } catch (error) {
    // Handle duplicate key error
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        error: 'Product already exists in this subcategory.'
      });
    }
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// Delete product
router.delete('/:id', async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({
        success: false,
        error: 'Product not found'
      });
    }
    res.json({
      success: true,
      message: 'Product deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Product Specification Endpoints

// POST /api/products/specification
router.post('/specification', (req, res) => {
  try {
    const {
      discipline,
      subcategory,
      productType,
      manufacturer,
      location,
      capacity,
      specifications
    } = req.body;

    // Validate required fields
    if (!discipline || !subcategory || !productType || !manufacturer || !location) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields'
      });
    }

    // Create specification record
    const specificationRecord = {
      id: Date.now().toString(),
      discipline,
      subcategory,
      productType,
      manufacturer,
      location,
      capacity,
      specifications,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    // Add to storage
    productSpecifications.push(specificationRecord);

    res.status(201).json({
      success: true,
      message: 'Product specification saved successfully',
      data: specificationRecord
    });
  } catch (error) {
    console.error('Error saving product specification:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// GET /api/products/specification
router.get('/specification', (req, res) => {
  try {
    const { discipline, subcategory, productType, manufacturer } = req.query;
    
    let filteredSpecifications = productSpecifications;

    // Apply filters if provided
    if (discipline) {
      filteredSpecifications = filteredSpecifications.filter(spec => 
        spec.discipline.toLowerCase().includes(discipline.toLowerCase())
      );
    }

    if (subcategory) {
      filteredSpecifications = filteredSpecifications.filter(spec => 
        spec.subcategory.toLowerCase().includes(subcategory.toLowerCase())
      );
    }

    if (productType) {
      filteredSpecifications = filteredSpecifications.filter(spec => 
        spec.productType.toLowerCase().includes(productType.toLowerCase())
      );
    }

    if (manufacturer) {
      filteredSpecifications = filteredSpecifications.filter(spec => 
        spec.manufacturer.toLowerCase().includes(manufacturer.toLowerCase())
      );
    }

    res.json({
      success: true,
      data: filteredSpecifications
    });
  } catch (error) {
    console.error('Error fetching product specifications:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// GET /api/products/specification/:id
router.get('/specification/:id', (req, res) => {
  try {
    const { id } = req.params;
    
    const specification = productSpecifications.find(spec => spec.id === id);
    
    if (!specification) {
      return res.status(404).json({
        success: false,
        error: 'Product specification not found'
      });
    }

    res.json({
      success: true,
      data: specification
    });
  } catch (error) {
    console.error('Error fetching product specification:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// PUT /api/products/specification/:id
router.put('/specification/:id', (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    
    const specificationIndex = productSpecifications.findIndex(spec => spec.id === id);
    
    if (specificationIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'Product specification not found'
      });
    }

    // Update specification
    productSpecifications[specificationIndex] = {
      ...productSpecifications[specificationIndex],
      ...updateData,
      updatedAt: new Date().toISOString()
    };

    res.json({
      success: true,
      message: 'Product specification updated successfully',
      data: productSpecifications[specificationIndex]
    });
  } catch (error) {
    console.error('Error updating product specification:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// DELETE /api/products/specification/:id
router.delete('/specification/:id', (req, res) => {
  try {
    const { id } = req.params;
    
    const specificationIndex = productSpecifications.findIndex(spec => spec.id === id);
    
    if (specificationIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'Product specification not found'
      });
    }

    // Remove specification
    const deletedSpecification = productSpecifications.splice(specificationIndex, 1)[0];

    res.json({
      success: true,
      message: 'Product specification deleted successfully',
      data: deletedSpecification
    });
  } catch (error) {
    console.error('Error deleting product specification:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Get subcategories by discipline
router.get('/subcategories/:disciplineId', async (req, res) => {
  try {
    const { disciplineId } = req.params;
    
    const subcategories = await EngineeringSubCategory.find({ discipline_id: disciplineId })
      .populate('discipline_id', 'name')
      .sort({ name: 1 });
    
    res.json({
      success: true,
      data: subcategories,
      message: `Found ${subcategories.length} subcategories for discipline`
    });
  } catch (error) {
    console.error('❌ Error fetching subcategories:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get products by subcategory
router.get('/products-by-subcategory/:subCategoryId', async (req, res) => {
  try {
    const { subCategoryId } = req.params;
    
    const products = await Product.find({ sub_category_id: subCategoryId })
      .populate('discipline_id', 'name')
      .populate('sub_category_id', 'name')
      .sort({ name: 1 });
    
    res.json({
      success: true,
      data: products,
      message: `Found ${products.length} products for subcategory`
    });
  } catch (error) {
    console.error('❌ Error fetching products:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get capacities by product
router.get('/capacities-by-product/:productId', async (req, res) => {
  try {
    const { productId } = req.params;
    
    const capacities = await ProductCapacity.find({ product_id: productId })
      .populate('product_id', 'name')
      .sort({ capacity_value: 1 });
    
    res.json({
      success: true,
      data: capacities,
      message: `Found ${capacities.length} capacities for product`
    });
  } catch (error) {
    console.error('❌ Error fetching capacities:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get manufacturers by product and capacity
router.get('/manufacturers-by-product/:productId/:capacityId', async (req, res) => {
  try {
    const { productId, capacityId } = req.params;
    
    // Find specifications that match the product and capacity
    const specifications = await ProductSpecification.find({
      productId: productId,
      capacityId: capacityId
    }).populate('manufacturerId', 'name logoUrl');
    
    // Extract unique manufacturers
    const manufacturers = specifications
      .map(spec => spec.manufacturerId)
      .filter((manufacturer, index, arr) => 
        manufacturer && arr.findIndex(m => m._id.toString() === manufacturer._id.toString()) === index
      );
    
    res.json({
      success: true,
      data: manufacturers,
      message: `Found ${manufacturers.length} manufacturers for product and capacity`
    });
  } catch (error) {
    console.error('❌ Error fetching manufacturers:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get filtered products for comparison
router.post('/filtered-comparison', async (req, res) => {
  try {
    const { service, subService, productType, capacity, brands } = req.body;
    
    let query = {};
    
    // Build query based on filters
    if (service) {
      const discipline = await EngineeringDiscipline.findOne({ name: new RegExp(service, 'i') });
      if (discipline) {
        query.disciplineId = discipline._id;
      }
    }
    
    if (subService) {
      const subCategory = await EngineeringSubCategory.findOne({ 
        name: new RegExp(subService, 'i'),
        discipline_id: query.disciplineId 
      });
      if (subCategory) {
        query.subCategoryId = subCategory._id;
      }
    }
    
    if (productType) {
      const product = await Product.findOne({ 
        name: new RegExp(productType, 'i'),
        sub_category_id: query.subCategoryId 
      });
      if (product) {
        query.productId = product._id;
      }
    }
    
    if (capacity) {
      const capacityDoc = await ProductCapacity.findOne({ 
        capacity_value: new RegExp(capacity, 'i'),
        product_id: query.productId 
      });
      if (capacityDoc) {
        query.capacityId = capacityDoc._id;
      }
    }
    
    if (brands && brands.length > 0) {
      const manufacturers = await Manufacturer.find({ 
        name: { $in: brands.map(brand => new RegExp(brand, 'i')) }
      });
      if (manufacturers.length > 0) {
        query.manufacturerId = { $in: manufacturers.map(m => m._id) };
      }
    }
    
    // Get filtered specifications
    const specifications = await ProductSpecification.find(query)
      .populate('disciplineId')
      .populate('subCategoryId')
      .populate('productId')
      .populate('manufacturerId')
      .populate('locationId')
      .populate('capacityId')
      .sort({ createdAt: -1 });
    
    // Transform to comparison format (reuse the same logic as comparison-data)
    const comparisonData = specifications.map((spec) => {
      const product = spec.productId;
      const discipline = spec.disciplineId;
      const subCategory = spec.subCategoryId;
      const manufacturer = spec.manufacturerId;
      const capacity = spec.capacityId;
      const location = spec.locationId;
      
      const techSpecs = spec.technicalSpecs ? Object.fromEntries(spec.technicalSpecs) : {};
      
      const enhancedTechSpecs = {
        price: techSpecs.price || techSpecs.cost || '₹0',
        modelNumber: techSpecs.modelNumber || techSpecs.model_number || product.name,
        voltage: techSpecs.voltage || techSpecs.voltageRating || 'Unknown',
        wattage: techSpecs.wattage || techSpecs.power || 'Unknown',
        lampType: techSpecs.lampType || techSpecs.lamp_type || 'Unknown',
        ipRatingAFO: techSpecs.ipRatingAFO || techSpecs.ip_rating || 'Unknown',
        ipRatingMOS: techSpecs.ipRatingMOS || '--',
        ikRating: techSpecs.ikRating || techSpecs.impactRating || 'Unknown',
        cri: techSpecs.cri || techSpecs.colorRenderingIndex || 'Unknown',
        ...techSpecs
      };
      
      return {
        id: spec._id,
        service: discipline.name,
        subService: subCategory.name,
        brand: manufacturer.name,
        brandLogo: manufacturer.logoUrl || '',
        price: enhancedTechSpecs.price,
        typesOfFixtures: product.name,
        capacity: capacity.capacity_value || capacity.rating || 'Unknown',
        capacityUnit: capacity.unit || '',
        modelNumber: enhancedTechSpecs.modelNumber,
        technicalSpecs: enhancedTechSpecs,
        voltage: enhancedTechSpecs.voltage,
        wattage: enhancedTechSpecs.wattage,
        lampType: enhancedTechSpecs.lampType,
        ipRatingAFO: enhancedTechSpecs.ipRatingAFO,
        ipRatingMOS: enhancedTechSpecs.ipRatingMOS,
        ikRating: enhancedTechSpecs.ikRating,
        cri: enhancedTechSpecs.cri,
        button: 'View Details',
        productId: product._id,
        disciplineId: discipline._id,
        subCategoryId: subCategory._id,
        manufacturerId: manufacturer._id,
        capacityId: capacity._id,
        locationId: location._id,
        imageUrl: spec.imageUrl,
        location: `${location.city}, ${location.state}, ${location.country}`
      };
    });
    
    res.json({
      success: true,
      data: {
        products: comparisonData,
        totalProducts: comparisonData.length
      },
      message: `Found ${comparisonData.length} products matching your criteria`
    });
    
  } catch (error) {
    console.error('❌ Error filtering products:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router; 