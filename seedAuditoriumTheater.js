require('dotenv').config();
const mongoose = require('mongoose');

// Import models
const BuildingCategory = require('./models/BuildingCategory');
const BuildingType = require('./models/BuildingType');

// Auditorium/Theater building type data with detailed level and room mapping
const auditoriumTheaterData = {
  buildingCategory: "Assembly & Recreational Buildings",
  buildingType: "Auditorium / Theater",
  levels: [
    {
      levelName: "Basement / Lower Ground Floor",
      level_number: -1,
      typical_usage: "Service and support areas",
      floor_area_sqm: 2500,
      rooms: [
        {
          name: "Green Rooms / Dressing Rooms",
          typical_area_sqm: 200,
          occupancy_density: 0.1,
          ventilation_type: "Mechanical",
          daylight_requirement: "Low",
          technical_parameters: {
            lighting_lux: 300,
            hvac_ach: 8,
            electrical_load: 2.5
          }
        },
        {
          name: "Makeup Rooms",
          typical_area_sqm: 80,
          occupancy_density: 0.15,
          ventilation_type: "Mechanical",
          daylight_requirement: "Medium",
          technical_parameters: {
            lighting_lux: 500,
            hvac_ach: 10,
            electrical_load: 3.0
          }
        },
        {
          name: "Costume Storage",
          typical_area_sqm: 150,
          occupancy_density: 0.05,
          ventilation_type: "Natural",
          daylight_requirement: "Low",
          technical_parameters: {
            lighting_lux: 200,
            hvac_ach: 4,
            electrical_load: 1.0
          }
        },
        {
          name: "Electrical Room",
          typical_area_sqm: 100,
          occupancy_density: 0.02,
          ventilation_type: "Mechanical",
          daylight_requirement: "None",
          technical_parameters: {
            lighting_lux: 200,
            hvac_ach: 6,
            electrical_load: 15.0
          }
        },
        {
          name: "HVAC Plant Room",
          typical_area_sqm: 200,
          occupancy_density: 0.02,
          ventilation_type: "Mechanical",
          daylight_requirement: "None",
          technical_parameters: {
            lighting_lux: 200,
            hvac_ach: 8,
            electrical_load: 25.0
          }
        },
        {
          name: "Fire Pump Room",
          typical_area_sqm: 80,
          occupancy_density: 0.02,
          ventilation_type: "Mechanical",
          daylight_requirement: "None",
          technical_parameters: {
            lighting_lux: 200,
            hvac_ach: 6,
            electrical_load: 20.0
          }
        },
        {
          name: "Staff Lounge / Pantry",
          typical_area_sqm: 120,
          occupancy_density: 0.1,
          ventilation_type: "Mixed",
          daylight_requirement: "Medium",
          technical_parameters: {
            lighting_lux: 300,
            hvac_ach: 8,
            electrical_load: 2.0
          }
        },
        {
          name: "Storage / Utility Room",
          typical_area_sqm: 200,
          occupancy_density: 0.05,
          ventilation_type: "Natural",
          daylight_requirement: "Low",
          technical_parameters: {
            lighting_lux: 150,
            hvac_ach: 4,
            electrical_load: 1.0
          }
        },
        {
          name: "Service Corridors & Shafts",
          typical_area_sqm: 300,
          occupancy_density: 0.01,
          ventilation_type: "Natural",
          daylight_requirement: "None",
          technical_parameters: {
            lighting_lux: 100,
            hvac_ach: 2,
            electrical_load: 0.5
          }
        }
      ]
    },
    {
      levelName: "Ground Floor",
      level_number: 0,
      typical_usage: "Main public areas and auditorium",
      floor_area_sqm: 3500,
      rooms: [
        {
          name: "Main Entrance Lobby / Foyer",
          typical_area_sqm: 400,
          occupancy_density: 0.2,
          ventilation_type: "Mixed",
          daylight_requirement: "High",
          technical_parameters: {
            lighting_lux: 300,
            hvac_ach: 6,
            electrical_load: 2.0
          }
        },
        {
          name: "Ticket Counter / Box Office",
          typical_area_sqm: 60,
          occupancy_density: 0.3,
          ventilation_type: "Mechanical",
          daylight_requirement: "Medium",
          technical_parameters: {
            lighting_lux: 400,
            hvac_ach: 8,
            electrical_load: 3.0
          }
        },
        {
          name: "Security Check Area",
          typical_area_sqm: 80,
          occupancy_density: 0.4,
          ventilation_type: "Mechanical",
          daylight_requirement: "Medium",
          technical_parameters: {
            lighting_lux: 400,
            hvac_ach: 8,
            electrical_load: 2.5
          }
        },
        {
          name: "Waiting Area",
          typical_area_sqm: 300,
          occupancy_density: 0.3,
          ventilation_type: "Mixed",
          daylight_requirement: "High",
          technical_parameters: {
            lighting_lux: 300,
            hvac_ach: 6,
            electrical_load: 1.5
          }
        },
        {
          name: "Main Auditorium Hall",
          typical_area_sqm: 1200,
          occupancy_density: 0.8,
          ventilation_type: "Mechanical",
          daylight_requirement: "None",
          technical_parameters: {
            lighting_lux: 200,
            hvac_ach: 12,
            electrical_load: 5.0
          }
        },
        {
          name: "Control Room (Audio/Visual Booth)",
          typical_area_sqm: 40,
          occupancy_density: 0.2,
          ventilation_type: "Mechanical",
          daylight_requirement: "None",
          technical_parameters: {
            lighting_lux: 300,
            hvac_ach: 10,
            electrical_load: 8.0
          }
        },
        {
          name: "Public Toilets (Male/Female/Accessible)",
          typical_area_sqm: 200,
          occupancy_density: 0.1,
          ventilation_type: "Mechanical",
          daylight_requirement: "Low",
          technical_parameters: {
            lighting_lux: 200,
            hvac_ach: 10,
            electrical_load: 1.5
          }
        },
        {
          name: "Wheelchair Holding Space",
          typical_area_sqm: 50,
          occupancy_density: 0.1,
          ventilation_type: "Mixed",
          daylight_requirement: "Medium",
          technical_parameters: {
            lighting_lux: 300,
            hvac_ach: 6,
            electrical_load: 1.0
          }
        },
        {
          name: "Drinking Water Point",
          typical_area_sqm: 20,
          occupancy_density: 0.2,
          ventilation_type: "Natural",
          daylight_requirement: "Medium",
          technical_parameters: {
            lighting_lux: 200,
            hvac_ach: 4,
            electrical_load: 0.5
          }
        },
        {
          name: "Lift Lobby",
          typical_area_sqm: 80,
          occupancy_density: 0.1,
          ventilation_type: "Natural",
          daylight_requirement: "Medium",
          technical_parameters: {
            lighting_lux: 200,
            hvac_ach: 4,
            electrical_load: 1.0
          }
        },
        {
          name: "Staircases & Emergency Exits",
          typical_area_sqm: 200,
          occupancy_density: 0.05,
          ventilation_type: "Natural",
          daylight_requirement: "Low",
          technical_parameters: {
            lighting_lux: 100,
            hvac_ach: 2,
            electrical_load: 0.5
          }
        },
        {
          name: "Cloak Room / Lost & Found",
          typical_area_sqm: 60,
          occupancy_density: 0.1,
          ventilation_type: "Natural",
          daylight_requirement: "Medium",
          technical_parameters: {
            lighting_lux: 200,
            hvac_ach: 4,
            electrical_load: 1.0
          }
        }
      ]
    },
    {
      levelName: "Mezzanine / Balcony Level",
      level_number: 1,
      typical_usage: "Upper seating and secondary facilities",
      floor_area_sqm: 1800,
      rooms: [
        {
          name: "Upper Balcony Seating Area",
          typical_area_sqm: 800,
          occupancy_density: 0.8,
          ventilation_type: "Mechanical",
          daylight_requirement: "None",
          technical_parameters: {
            lighting_lux: 200,
            hvac_ach: 12,
            electrical_load: 3.0
          }
        },
        {
          name: "AV/Projection Booth (Secondary)",
          typical_area_sqm: 30,
          occupancy_density: 0.2,
          ventilation_type: "Mechanical",
          daylight_requirement: "None",
          technical_parameters: {
            lighting_lux: 300,
            hvac_ach: 10,
            electrical_load: 6.0
          }
        },
        {
          name: "Balcony Toilets",
          typical_area_sqm: 120,
          occupancy_density: 0.1,
          ventilation_type: "Mechanical",
          daylight_requirement: "Low",
          technical_parameters: {
            lighting_lux: 200,
            hvac_ach: 10,
            electrical_load: 1.0
          }
        },
        {
          name: "Corridor & Egress Paths",
          typical_area_sqm: 250,
          occupancy_density: 0.05,
          ventilation_type: "Natural",
          daylight_requirement: "Low",
          technical_parameters: {
            lighting_lux: 100,
            hvac_ach: 2,
            electrical_load: 0.5
          }
        }
      ]
    },
    {
      levelName: "First Floor",
      level_number: 2,
      typical_usage: "Administrative and support facilities",
      floor_area_sqm: 1200,
      rooms: [
        {
          name: "Administrative Offices",
          typical_area_sqm: 300,
          occupancy_density: 0.1,
          ventilation_type: "Mixed",
          daylight_requirement: "High",
          technical_parameters: {
            lighting_lux: 400,
            hvac_ach: 8,
            electrical_load: 3.0
          }
        },
        {
          name: "Conference / Meeting Room",
          typical_area_sqm: 100,
          occupancy_density: 0.2,
          ventilation_type: "Mechanical",
          daylight_requirement: "Medium",
          technical_parameters: {
            lighting_lux: 400,
            hvac_ach: 8,
            electrical_load: 2.5
          }
        },
        {
          name: "Cafeteria / Food Court",
          typical_area_sqm: 200,
          occupancy_density: 0.3,
          ventilation_type: "Mechanical",
          daylight_requirement: "High",
          technical_parameters: {
            lighting_lux: 300,
            hvac_ach: 10,
            electrical_load: 4.0
          }
        },
        {
          name: "VIP Lounge / Guest Room",
          typical_area_sqm: 150,
          occupancy_density: 0.1,
          ventilation_type: "Mechanical",
          daylight_requirement: "Medium",
          technical_parameters: {
            lighting_lux: 300,
            hvac_ach: 8,
            electrical_load: 2.0
          }
        },
        {
          name: "Public Toilets (Male/Female)",
          typical_area_sqm: 120,
          occupancy_density: 0.1,
          ventilation_type: "Mechanical",
          daylight_requirement: "Low",
          technical_parameters: {
            lighting_lux: 200,
            hvac_ach: 10,
            electrical_load: 1.0
          }
        },
        {
          name: "Lift & Stair Lobbies",
          typical_area_sqm: 80,
          occupancy_density: 0.05,
          ventilation_type: "Natural",
          daylight_requirement: "Medium",
          technical_parameters: {
            lighting_lux: 200,
            hvac_ach: 4,
            electrical_load: 1.0
          }
        },
        {
          name: "Pantry / Service Counter",
          typical_area_sqm: 60,
          occupancy_density: 0.1,
          ventilation_type: "Mechanical",
          daylight_requirement: "Medium",
          technical_parameters: {
            lighting_lux: 300,
            hvac_ach: 8,
            electrical_load: 2.0
          }
        },
        {
          name: "Janitor Room / Housekeeping",
          typical_area_sqm: 40,
          occupancy_density: 0.05,
          ventilation_type: "Natural",
          daylight_requirement: "Low",
          technical_parameters: {
            lighting_lux: 200,
            hvac_ach: 4,
            electrical_load: 1.0
          }
        }
      ]
    },
    {
      levelName: "Second Floor and Above",
      level_number: 3,
      typical_usage: "Additional facilities and equipment rooms",
      floor_area_sqm: 800,
      rooms: [
        {
          name: "Studio / Rehearsal Rooms",
          typical_area_sqm: 200,
          occupancy_density: 0.2,
          ventilation_type: "Mechanical",
          daylight_requirement: "Medium",
          technical_parameters: {
            lighting_lux: 400,
            hvac_ach: 8,
            electrical_load: 3.0
          }
        },
        {
          name: "Seminar Hall / Multipurpose Room",
          typical_area_sqm: 150,
          occupancy_density: 0.3,
          ventilation_type: "Mechanical",
          daylight_requirement: "Medium",
          technical_parameters: {
            lighting_lux: 400,
            hvac_ach: 8,
            electrical_load: 2.5
          }
        },
        {
          name: "Lighting/Acoustic Control Room",
          typical_area_sqm: 50,
          occupancy_density: 0.1,
          ventilation_type: "Mechanical",
          daylight_requirement: "None",
          technical_parameters: {
            lighting_lux: 300,
            hvac_ach: 10,
            electrical_load: 5.0
          }
        },
        {
          name: "Archive / Documentation Room",
          typical_area_sqm: 100,
          occupancy_density: 0.05,
          ventilation_type: "Natural",
          daylight_requirement: "Low",
          technical_parameters: {
            lighting_lux: 200,
            hvac_ach: 4,
            electrical_load: 1.5
          }
        },
        {
          name: "Roof Access / HVAC Equipment",
          typical_area_sqm: 100,
          occupancy_density: 0.02,
          ventilation_type: "Natural",
          daylight_requirement: "None",
          technical_parameters: {
            lighting_lux: 100,
            hvac_ach: 2,
            electrical_load: 1.0
          }
        }
      ]
    },
    {
      levelName: "Roof Level / Terrace",
      level_number: 4,
      typical_usage: "Equipment and maintenance access",
      floor_area_sqm: 500,
      rooms: [
        {
          name: "Cooling Tower / HVAC Units",
          typical_area_sqm: 200,
          occupancy_density: 0.01,
          ventilation_type: "Natural",
          daylight_requirement: "None",
          technical_parameters: {
            lighting_lux: 100,
            hvac_ach: 0,
            electrical_load: 15.0
          }
        },
        {
          name: "Solar Panels / Green Roof",
          typical_area_sqm: 200,
          occupancy_density: 0.01,
          ventilation_type: "Natural",
          daylight_requirement: "None",
          technical_parameters: {
            lighting_lux: 100,
            hvac_ach: 0,
            electrical_load: 0.5
          }
        },
        {
          name: "Maintenance Access",
          typical_area_sqm: 100,
          occupancy_density: 0.01,
          ventilation_type: "Natural",
          daylight_requirement: "None",
          technical_parameters: {
            lighting_lux: 100,
            hvac_ach: 0,
            electrical_load: 0.5
          }
        }
      ]
    }
  ],
  metadata: {
    total_floors: 6,
    total_area_sqm: 10300,
    typical_height_m: 25,
    construction_type: "RCC",
    occupancy_type: "Assembly"
  }
};

async function seedAuditoriumTheater() {
  try {
    console.log('🏗️ Starting Auditorium/Theater Building Type seeding...');
    
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB');

    // Find the Assembly & Recreational Buildings category
    const category = await BuildingCategory.findOne({ 
      name: auditoriumTheaterData.buildingCategory 
    });
    
    if (!category) {
      console.log(`❌ Category not found: ${auditoriumTheaterData.buildingCategory}`);
      console.log('Available categories:');
      const categories = await BuildingCategory.find({});
      categories.forEach(cat => console.log(`  - ${cat.name}`));
      return;
    }

    console.log(`✅ Found category: ${category.name} (ID: ${category._id})`);

    // Check if building type already exists
    const existingBuildingType = await BuildingType.findOne({ 
      name: auditoriumTheaterData.buildingType 
    });
    
    if (existingBuildingType) {
      console.log(`⚠️ Building type already exists: ${auditoriumTheaterData.buildingType}`);
      console.log('Updating with new level and room mapping...');
      
      // Update existing building type with new levels data
      const updatedBuildingType = await BuildingType.findByIdAndUpdate(
        existingBuildingType._id,
        {
          levels: auditoriumTheaterData.levels,
          metadata: auditoriumTheaterData.metadata,
          description: 'Auditorium and theater building with detailed floor-level and room mapping for MEP design'
        },
        { new: true }
      );
      
      console.log(`✅ Updated building type: ${updatedBuildingType.name}`);
      console.log(`📊 Total levels: ${updatedBuildingType.levels.length}`);
      
      let totalRooms = 0;
      updatedBuildingType.levels.forEach(level => {
        totalRooms += level.rooms.length;
      });
      console.log(`🏠 Total rooms: ${totalRooms}`);
      
    } else {
      console.log(`➕ Creating new building type: ${auditoriumTheaterData.buildingType}`);
      
      // Create new building type
      const newBuildingType = await BuildingType.create({
        name: auditoriumTheaterData.buildingType,
        category_id: category._id,
        description: 'Auditorium and theater building with detailed floor-level and room mapping for MEP design',
        levels: auditoriumTheaterData.levels,
        metadata: auditoriumTheaterData.metadata
      });
      
      console.log(`✅ Created building type: ${newBuildingType.name}`);
      console.log(`📊 Total levels: ${newBuildingType.levels.length}`);
      
      let totalRooms = 0;
      newBuildingType.levels.forEach(level => {
        totalRooms += level.rooms.length;
      });
      console.log(`🏠 Total rooms: ${totalRooms}`);
    }

    // Summary
    console.log('\n📊 Summary:');
    console.log(`Building Category: ${auditoriumTheaterData.buildingCategory}`);
    console.log(`Building Type: ${auditoriumTheaterData.buildingType}`);
    console.log(`Total Levels: ${auditoriumTheaterData.levels.length}`);
    
    let totalRooms = 0;
    auditoriumTheaterData.levels.forEach(level => {
      totalRooms += level.rooms.length;
      console.log(`  - ${level.levelName}: ${level.rooms.length} rooms`);
    });
    
    console.log(`Total Rooms: ${totalRooms}`);
    console.log(`Total Area: ${auditoriumTheaterData.metadata.total_area_sqm} sqm`);
    console.log(`Construction Type: ${auditoriumTheaterData.metadata.construction_type}`);
    console.log(`Occupancy Type: ${auditoriumTheaterData.metadata.occupancy_type}`);

    console.log('\n🎭 Auditorium/Theater building type seeding completed successfully!');

  } catch (error) {
    console.error('❌ Error seeding Auditorium/Theater building type:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
}

// Run the seeding function
seedAuditoriumTheater(); 