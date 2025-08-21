const express = require('express');
const router = express.Router();
const Manufacturer = require('../models/Manufacturer');
const upload = require('../middlewares/uploadMiddleware');

// GET all manufacturers with optional filtering
router.get('/', async (req, res) => {
  try {
    const { discipline, subCategory } = req.query;
    
    let query = {};
    
    if (discipline) {
      query.discipline = discipline;
    }
    
    if (subCategory) {
      query.subCategory = subCategory;
    }
    
    const manufacturers = await Manufacturer.find(query).sort({ name: 1 });
    
    res.json({
      success: true,
      data: manufacturers
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Special endpoint for product comparison
router.get('/comparison/list', async (req, res) => {
  try {
    const manufacturers = await Manufacturer.find().sort({ name: 1 });
    
    res.json({
      success: true,
      data: manufacturers,
      message: 'Manufacturers fetched successfully for product comparison'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// GET manufacturer by ID
router.get('/:id', async (req, res) => {
  try {
    const manufacturer = await Manufacturer.findById(req.params.id);
    
    if (!manufacturer) {
      return res.status(404).json({
        success: false,
        message: 'Manufacturer not found'
      });
    }
    
    res.json({
      success: true,
      data: manufacturer
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// POST create new manufacturer
router.post('/', async (req, res) => {
  try {
    const { name, discipline, subCategory, description, website, country } = req.body;
    
    // Check if manufacturer already exists for this discipline-subcategory combination
    const existingManufacturer = await Manufacturer.findOne({
      name: name.trim(),
      discipline: discipline.trim(),
      subCategory: subCategory.trim()
    });
    
    if (existingManufacturer) {
      return res.status(400).json({
        success: false,
        message: 'Manufacturer already exists for this discipline and subcategory'
      });
    }
    
    const manufacturer = await Manufacturer.create({
      name: name.trim(),
      discipline: discipline.trim(),
      subCategory: subCategory.trim(),
      description: description?.trim() || '',
      website: website?.trim() || '',
      country: country?.trim() || 'India'
    });
    
    res.status(201).json({
      success: true,
      data: manufacturer
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// PUT update manufacturer
router.put('/:id', async (req, res) => {
  try {
    const { name, discipline, subCategory, description, website, country, isActive } = req.body;
    
    const manufacturer = await Manufacturer.findById(req.params.id);
    
    if (!manufacturer) {
      return res.status(404).json({
        success: false,
        message: 'Manufacturer not found'
      });
    }
    
    // Check if updated name conflicts with existing manufacturer
    if (name && name !== manufacturer.name) {
      const existingManufacturer = await Manufacturer.findOne({
        name: name.trim(),
        discipline: discipline?.trim() || manufacturer.discipline,
        subCategory: subCategory?.trim() || manufacturer.subCategory,
        _id: { $ne: req.params.id }
      });
      
      if (existingManufacturer) {
        return res.status(400).json({
          success: false,
          message: 'Manufacturer already exists for this discipline and subcategory'
        });
      }
    }
    
    const updatedManufacturer = await Manufacturer.findByIdAndUpdate(
      req.params.id,
      {
        name: name?.trim() || manufacturer.name,
        discipline: discipline?.trim() || manufacturer.discipline,
        subCategory: subCategory?.trim() || manufacturer.subCategory,
        description: description?.trim() || manufacturer.description,
        website: website?.trim() || manufacturer.website,
        country: country?.trim() || manufacturer.country,
        isActive: isActive !== undefined ? isActive : manufacturer.isActive
      },
      { new: true, runValidators: true }
    );
    
    res.json({
      success: true,
      data: updatedManufacturer
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// PUT - Upload logo for a manufacturer
router.put('/upload-logo/:id', upload.single('logo'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        error: 'No logo file uploaded.'
      });
    }

    const manufacturer = await Manufacturer.findById(req.params.id);
    
    if (!manufacturer) {
      return res.status(404).json({
        success: false,
        error: 'Manufacturer not found'
      });
    }

    // Update the logoUrl field
    manufacturer.logoUrl = `/uploads/${req.file.filename}`;
    await manufacturer.save();

    res.json({
      success: true,
      data: manufacturer,
      message: 'Logo uploaded successfully'
    });

  } catch (error) {
    console.error('Error uploading logo:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// DELETE manufacturer
router.delete('/:id', async (req, res) => {
  try {
    const manufacturer = await Manufacturer.findById(req.params.id);
    
    if (!manufacturer) {
      return res.status(404).json({
        success: false,
        message: 'Manufacturer not found'
      });
    }
    
    await Manufacturer.findByIdAndDelete(req.params.id);
    
    res.json({
      success: true,
      message: 'Manufacturer deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// GET manufacturers by discipline and subcategory (for dropdowns)
router.get('/filter/by-category', async (req, res) => {
  try {
    const { discipline, subCategory } = req.query;
    
    if (!discipline || !subCategory) {
      return res.status(400).json({
        success: false,
        message: 'Discipline and subCategory are required'
      });
    }
    
    const manufacturers = await Manufacturer.find({
      discipline: discipline.trim(),
      subCategory: subCategory.trim(),
      isActive: true
    }).sort({ name: 1 });
    
    res.json({
      success: true,
      data: manufacturers
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router; 