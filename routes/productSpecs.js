const express = require('express');
const router = express.Router();
const ProductSpecification = require('../models/ProductSpecification');
const multer = require('multer');
const path = require('path');

// Configure multer for image upload
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    // Generate unique filename with timestamp
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

// File filter for images only
const fileFilter = (req, file, cb) => {
  // Accept only jpg, jpeg, png
  if (file.mimetype === 'image/jpeg' || file.mimetype === 'image/jpg' || file.mimetype === 'image/png') {
    cb(null, true);
  } else {
    cb(new Error('Only JPG, JPEG, and PNG files are allowed!'), false);
  }
};

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 2 * 1024 * 1024 // 2MB limit
  },
  fileFilter: fileFilter
});

// GET - Fetch product specifications by all identifiers
router.get('/', async (req, res) => {
  try {
    const {
      disciplineId,
      subCategoryId,
      productId,
      manufacturerId,
      locationId,
      capacityId
    } = req.query;

    // Validate required parameters
    if (!disciplineId || !subCategoryId || !productId || !manufacturerId || !locationId || !capacityId) {
      return res.status(400).json({
        success: false,
        error: 'All parameters (disciplineId, subCategoryId, productId, manufacturerId, locationId, capacityId) are required'
      });
    }

    const specification = await ProductSpecification.findOne({
      disciplineId,
      subCategoryId,
      productId,
      manufacturerId,
      locationId,
      capacityId
    }).populate([
      { path: 'disciplineId', select: 'name' },
      { path: 'subCategoryId', select: 'name' },
      { path: 'productId', select: 'name' },
      { path: 'manufacturerId', select: 'name' },
      { path: 'locationId', select: 'name' },
      { path: 'capacityId', select: 'capacity_value' }
    ]);

    if (!specification) {
      return res.status(200).json({
        success: false,
        message: 'No specifications found for the given combination',
        data: null
      });
    }

    res.json({
      success: true,
      data: specification,
      message: 'Specifications retrieved successfully'
    });

  } catch (error) {
    console.error('Error fetching product specifications:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// POST - Create new product specifications
router.post('/', async (req, res) => {
  try {
    const {
      disciplineId,
      subCategoryId,
      productId,
      manufacturerId,
      locationId,
      capacityId,
      technicalSpecs
    } = req.body;

    // Validate required fields
    if (!disciplineId || !subCategoryId || !productId || !manufacturerId || !locationId || !capacityId || !technicalSpecs) {
      return res.status(400).json({
        success: false,
        error: 'All fields are required'
      });
    }

    // Check if specification already exists
    const existingSpec = await ProductSpecification.findOne({
      disciplineId,
      subCategoryId,
      productId,
      manufacturerId,
      locationId,
      capacityId
    });

    if (existingSpec) {
      return res.status(409).json({
        success: false,
        error: 'Specifications already exist for this combination. Use PUT to update.'
      });
    }

    // Create new specification
    const specification = new ProductSpecification({
      disciplineId,
      subCategoryId,
      productId,
      manufacturerId,
      locationId,
      capacityId,
      technicalSpecs,
      createdBy: 'system',
      lastModifiedBy: 'system'
    });

    await specification.save();

    const populatedSpec = await ProductSpecification.findById(specification._id).populate([
      { path: 'disciplineId', select: 'name' },
      { path: 'subCategoryId', select: 'name' },
      { path: 'productId', select: 'name' },
      { path: 'manufacturerId', select: 'name' },
      { path: 'locationId', select: 'name' },
      { path: 'capacityId', select: 'capacity_value' }
    ]);

    res.status(201).json({
      success: true,
      data: populatedSpec,
      message: 'Product specifications created successfully'
    });

  } catch (error) {
    console.error('Error creating product specifications:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// PUT - Update existing product specifications (upsert)
router.put('/', async (req, res) => {
  try {
    const {
      disciplineId,
      subCategoryId,
      productId,
      manufacturerId,
      locationId,
      capacityId,
      technicalSpecs
    } = req.body;

    // Validate required fields
    if (!disciplineId || !subCategoryId || !productId || !manufacturerId || !locationId || !capacityId || !technicalSpecs) {
      return res.status(400).json({
        success: false,
        error: 'All fields are required'
      });
    }

    // Find and update or create new
    const specification = await ProductSpecification.findOneAndUpdate(
      {
        disciplineId,
        subCategoryId,
        productId,
        manufacturerId,
        locationId,
        capacityId
      },
      {
        technicalSpecs,
        lastModifiedBy: 'system',
        $setOnInsert: {
          createdBy: 'system'
        }
      },
      {
        new: true,
        upsert: true,
        runValidators: true
      }
    );

    const populatedSpec = await ProductSpecification.findById(specification._id).populate([
      { path: 'disciplineId', select: 'name' },
      { path: 'subCategoryId', select: 'name' },
      { path: 'productId', select: 'name' },
      { path: 'manufacturerId', select: 'name' },
      { path: 'locationId', select: 'name' },
      { path: 'capacityId', select: 'capacity_value' }
    ]);

    res.json({
      success: true,
      data: populatedSpec,
      message: specification.createdAt === specification.updatedAt 
        ? 'Product specifications created successfully' 
        : 'Product specifications updated successfully'
    });

  } catch (error) {
    console.error('Error updating product specifications:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// PUT - Upload image for a product specification
router.put('/upload-image', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        error: 'No image file uploaded.'
      });
    }

    const {
      disciplineId,
      subCategoryId,
      productId,
      manufacturerId,
      locationId,
      capacityId
    } = req.body;

    // Validate required parameters
    if (!disciplineId || !subCategoryId || !productId || !manufacturerId || !locationId || !capacityId) {
      return res.status(400).json({
        success: false,
        error: 'All parameters are required'
      });
    }

    const specification = await ProductSpecification.findOne({
      disciplineId,
      subCategoryId,
      productId,
      manufacturerId,
      locationId,
      capacityId
    });

    if (!specification) {
      return res.status(200).json({
        success: false,
        error: 'Specifications not found'
      });
    }

    // Update the imageUrl field
    specification.imageUrl = `/uploads/${req.file.filename}`;
    await specification.save();

    const populatedSpec = await ProductSpecification.findById(specification._id).populate([
      { path: 'disciplineId', select: 'name' },
      { path: 'subCategoryId', select: 'name' },
      { path: 'productId', select: 'name' },
      { path: 'manufacturerId', select: 'name' },
      { path: 'locationId', select: 'name' },
      { path: 'capacityId', select: 'capacity_value' }
    ]);

    res.json({
      success: true,
      data: populatedSpec,
      message: 'Image uploaded successfully'
    });

  } catch (error) {
    console.error('Error uploading image:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// DELETE - Delete product specifications
router.delete('/', async (req, res) => {
  try {
    const {
      disciplineId,
      subCategoryId,
      productId,
      manufacturerId,
      locationId,
      capacityId
    } = req.query;

    // Validate required parameters
    if (!disciplineId || !subCategoryId || !productId || !manufacturerId || !locationId || !capacityId) {
      return res.status(400).json({
        success: false,
        error: 'All parameters are required'
      });
    }

    const specification = await ProductSpecification.findOneAndDelete({
      disciplineId,
      subCategoryId,
      productId,
      manufacturerId,
      locationId,
      capacityId
    });

    if (!specification) {
      return res.status(404).json({
        success: false,
        error: 'Specifications not found'
      });
    }

    res.json({
      success: true,
      message: 'Product specifications deleted successfully'
    });

  } catch (error) {
    console.error('Error deleting product specifications:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// GET - Get change history for a specification
router.get('/history', async (req, res) => {
  try {
    const {
      disciplineId,
      subCategoryId,
      productId,
      manufacturerId,
      locationId,
      capacityId
    } = req.query;

    // Validate required parameters
    if (!disciplineId || !subCategoryId || !productId || !manufacturerId || !locationId || !capacityId) {
      return res.status(400).json({
        success: false,
        error: 'All parameters are required'
      });
    }

    const specification = await ProductSpecification.findOne({
      disciplineId,
      subCategoryId,
      productId,
      manufacturerId,
      locationId,
      capacityId
    }).populate([
      { path: 'changeHistory.changedBy', select: 'name email' }
    ]);

    if (!specification) {
      return res.status(404).json({
        success: false,
        error: 'Specifications not found'
      });
    }

    res.json({
      success: true,
      data: {
        changeHistory: specification.changeHistory,
        createdAt: specification.createdAt,
        updatedAt: specification.updatedAt
      },
      message: 'Change history retrieved successfully'
    });

  } catch (error) {
    console.error('Error fetching change history:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router; 