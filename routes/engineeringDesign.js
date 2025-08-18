const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

// Create a schema for engineering design submissions
const EngineeringDesignSchema = new mongoose.Schema({
  // Project selections
  discipline: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'EngineeringDiscipline',
    required: true
  },
  subCategory: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'EngineeringSubCategory',
    required: true
  },
  calculation: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'EngineeringCalculation',
    required: true
  },
  location: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Location',
    required: true
  },
  buildingCategory: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'BuildingCategory',
    required: true
  },
  buildingType: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'BuildingType',
    required: true
  },
  
  // Global calculation parameters
  calculationData: {
    type: Map,
    of: mongoose.Schema.Types.Mixed
  },
  
  // Room-level data
  roomData: {
    type: Map,
    of: {
      type: Map,
      of: mongoose.Schema.Types.Mixed
    }
  },
  
  // Metadata
  projectName: {
    type: String,
    default: 'Engineering Design Project'
  },
  description: String,
  status: {
    type: String,
    enum: ['draft', 'submitted', 'approved', 'rejected'],
    default: 'draft'
  },
  submittedBy: String,
  submittedAt: {
    type: Date,
    default: Date.now
  },
  lastModified: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Create the model
const EngineeringDesign = mongoose.model('EngineeringDesign', EngineeringDesignSchema);

// Create new engineering design submission
router.post('/', async (req, res) => {
  try {
    const {
      discipline,
      subCategory,
      calculation,
      location,
      buildingCategory,
      buildingType,
      calculationData,
      roomData,
      projectName,
      description
    } = req.body;

    const engineeringDesign = new EngineeringDesign({
      discipline,
      subCategory,
      calculation,
      location,
      buildingCategory,
      buildingType,
      calculationData,
      roomData,
      projectName,
      description,
      status: 'submitted',
      submittedAt: new Date(),
      lastModified: new Date()
    });

    const savedDesign = await engineeringDesign.save();
    
    // Populate references for response
    const populatedDesign = await EngineeringDesign.findById(savedDesign._id)
      .populate('discipline')
      .populate('subCategory')
      .populate('calculation')
      .populate('location')
      .populate('buildingCategory')
      .populate('buildingType');

    res.status(201).json({
      success: true,
      data: populatedDesign,
      message: 'Engineering design submitted successfully'
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// Get all engineering design submissions
router.get('/', async (req, res) => {
  try {
    const { status, buildingType, calculation } = req.query;
    
    let filter = {};
    
    if (status) {
      filter.status = status;
    }
    
    if (buildingType) {
      filter.buildingType = buildingType;
    }
    
    if (calculation) {
      filter.calculation = calculation;
    }

    const designs = await EngineeringDesign.find(filter)
      .populate('discipline')
      .populate('subCategory')
      .populate('calculation')
      .populate('location')
      .populate('buildingCategory')
      .populate('buildingType')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: designs
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get single engineering design submission
router.get('/:id', async (req, res) => {
  try {
    const design = await EngineeringDesign.findById(req.params.id)
      .populate('discipline')
      .populate('subCategory')
      .populate('calculation')
      .populate('location')
      .populate('buildingCategory')
      .populate('buildingType');

    if (!design) {
      return res.status(404).json({
        success: false,
        error: 'Engineering design not found'
      });
    }

    res.json({
      success: true,
      data: design
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Update engineering design submission
router.put('/:id', async (req, res) => {
  try {
    const {
      calculationData,
      roomData,
      projectName,
      description,
      status
    } = req.body;

    const updateData = {
      lastModified: new Date()
    };

    if (calculationData !== undefined) updateData.calculationData = calculationData;
    if (roomData !== undefined) updateData.roomData = roomData;
    if (projectName !== undefined) updateData.projectName = projectName;
    if (description !== undefined) updateData.description = description;
    if (status !== undefined) updateData.status = status;

    const design = await EngineeringDesign.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    )
      .populate('discipline')
      .populate('subCategory')
      .populate('calculation')
      .populate('location')
      .populate('buildingCategory')
      .populate('buildingType');

    if (!design) {
      return res.status(404).json({
        success: false,
        error: 'Engineering design not found'
      });
    }

    res.json({
      success: true,
      data: design,
      message: 'Engineering design updated successfully'
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// Delete engineering design submission
router.delete('/:id', async (req, res) => {
  try {
    const design = await EngineeringDesign.findByIdAndDelete(req.params.id);

    if (!design) {
      return res.status(404).json({
        success: false,
        error: 'Engineering design not found'
      });
    }

    res.json({
      success: true,
      message: 'Engineering design deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get engineering design statistics
router.get('/stats/summary', async (req, res) => {
  try {
    const totalDesigns = await EngineeringDesign.countDocuments();
    const statusCounts = await EngineeringDesign.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    const buildingTypeCounts = await EngineeringDesign.aggregate([
      {
        $group: {
          _id: '$buildingType',
          count: { $sum: 1 }
        }
      },
      {
        $lookup: {
          from: 'buildingtypes',
          localField: '_id',
          foreignField: '_id',
          as: 'buildingTypeInfo'
        }
      }
    ]);

    const calculationCounts = await EngineeringDesign.aggregate([
      {
        $group: {
          _id: '$calculation',
          count: { $sum: 1 }
        }
      },
      {
        $lookup: {
          from: 'engineeringcalculations',
          localField: '_id',
          foreignField: '_id',
          as: 'calculationInfo'
        }
      }
    ]);

    res.json({
      success: true,
      data: {
        totalDesigns,
        statusCounts,
        buildingTypeCounts,
        calculationCounts
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router; 