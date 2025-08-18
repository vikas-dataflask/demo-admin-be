const express = require('express');
const router = express.Router();

// Universal Lighting Specification Template
const universalLightingSpecification = {
  fields: [
    { name: 'model_number', label: 'Model Number', type: 'text', required: true },
    { name: 'voltage', label: 'Voltage', type: 'text', unit: 'V', required: true },
    { name: 'wattage', label: 'Wattage', type: 'number', unit: 'W', required: true },
    { name: 'lamp_type', label: 'Lamp Type', type: 'select', required: true, options: ['LED', 'CFL', 'Halogen', 'Fluorescent'] },
    { name: 'ip_rating_afo', label: 'IP Rating (AFO)', type: 'select', required: true, options: ['IP20', 'IP44', 'IP65', 'IP67', 'IP68'] },
    { name: 'ip_rating_mos', label: 'IP Rating (MOS)', type: 'select', required: true, options: ['IP20', 'IP44', 'IP65', 'IP67', 'IP68'] },
    { name: 'ik_rating', label: 'IK Rating', type: 'select', required: true, options: ['IK01', 'IK02', 'IK03', 'IK04', 'IK05', 'IK06', 'IK07', 'IK08', 'IK09', 'IK10'] },
    { name: 'cri', label: 'Color Rendering Index (CRI)', type: 'number', unit: 'Ra', required: true },
    { name: 'lumens_per_watt', label: 'Lumens per Watt', type: 'number', unit: 'lm/W', required: true },
    { name: 'lamp_lifetime', label: 'Lamp Lifetime (Hours)', type: 'number', unit: 'hrs', required: true },
    { name: 'price', label: 'PRICE', type: 'number', unit: '₹', required: true }
  ]
};

// Universal Switch and Socket Specification Template
const universalSwitchSocketSpecification = {
  fields: [
    { name: 'model_number', label: 'Model Number', type: 'text', required: true },
    { name: 'current_rating', label: 'Current Rating', type: 'number', unit: 'A', required: true },
    { name: 'voltage_rating', label: 'Voltage Rating', type: 'text', unit: 'V', required: true },
    { name: 'material_and_durability', label: 'Material and Durability', type: 'text', required: true },
    { name: 'grounding', label: 'Grounding', type: 'select', required: true, options: ['Earthed', 'Unearthed'] },
    { name: 'type_of_installation', label: 'Type of Installation', type: 'select', required: true, options: ['Modular', 'Industrial', 'Surface'] },
    { name: 'compliance_with_standards', label: 'Compliance with Standards', type: 'text', required: true },
    { name: 'price', label: 'PRICE', type: 'number', unit: '₹', required: true }
  ]
};

// Universal Electrical Panel Specification Template
const universalElectricalPanelSpecification = {
  fields: [
    { name: 'model_number', label: 'Model Number', type: 'text', required: true },
    { name: 'load_rating', label: 'Load Rating', type: 'number', required: true },
    { name: 'short_circuit_protection', label: 'Short Circuit Protection', type: 'text', required: true },
    { name: 'enclosure_type_and_material', label: 'Enclosure Type and Material', type: 'select', required: true, options: ['IP42 – CRCA', 'IP54 – CRCA Powder Coated', 'IP54 – SS304', 'IP65 – SS316', 'IP66 – SS316'] },
    { name: 'voltage_rating', label: 'Voltage Rating', type: 'text', required: true },
    { name: 'num_of_circuits_and_breakers', label: 'Number of Circuits and Breakers', type: 'number', required: true },
    { name: 'price', label: 'PRICE', type: 'number', unit: '₹', required: true }
  ]
};

// Distribution Board (DB) Specification Template
const distributionBoardSpecification = {
  fields: [
    { name: 'model_number', label: 'Model Number', type: 'text', required: true },
    { name: 'load_rating', label: 'Load Rating (Amperes)', type: 'number', unit: 'A', required: true },
    { name: 'num_of_circuits', label: 'Number of Circuits', type: 'number', required: true },
    { name: 'short_circuit_protection', label: 'Short Circuit Protection', type: 'text', required: true },
    { name: 'busbar_rating', label: 'Busbar Rating', type: 'number', unit: 'A', required: true },
    { name: 'ingress_protection', label: 'Ingress Protection (IP Rating)', type: 'select', required: true, options: ['IP42', 'IP54', 'IP65', 'IP66'] },
    { name: 'material_and_construction', label: 'Material and Construction', type: 'select', required: true, options: ['CRCA', 'GI', 'SS304', 'CRCA Powder Coated', 'GI Powder Coated'] },
    { name: 'voltage_rating', label: 'Voltage Rating', type: 'text', required: true },
    { name: 'price', label: 'PRICE', type: 'number', unit: '₹', required: true }
  ]
};

// UPS Specification Template
const upsSpecification = {
  fields: [
    { name: 'model_number', label: 'Model Number', type: 'text', required: true },
    { name: 'power_capacity', label: 'Power Capacity (kVA or kW)', type: 'number', required: true },
    { name: 'power_capacity_unit', label: 'Power Capacity Unit', type: 'select', required: true, options: ['kVA', 'kW'] },
    { name: 'battery_type_and_runtime', label: 'Battery Type and Runtime', type: 'text', required: true },
    { name: 'voltage_rating', label: 'Voltage Rating', type: 'text', required: true },
    { name: 'efficiency', label: 'Efficiency', type: 'number', unit: '%', required: true },
    { name: 'form_factor', label: 'Form Factor', type: 'select', required: true, options: ['Tower', 'Rack Mount', 'Modular'] },
    { name: 'transfer_time', label: 'Transfer Time', type: 'text', required: true },
    { name: 'price', label: 'PRICE', type: 'number', unit: '₹', required: true }
  ]
};

// Diesel Generator Specification Template
const dieselGeneratorSpecification = {
  fields: [
    { name: 'model_number', label: 'Model Number', type: 'text', required: true },
    { name: 'power_capacity', label: 'Power Capacity', type: 'number', required: true },
    { name: 'power_capacity_unit', label: 'Power Capacity Unit', type: 'select', required: true, options: ['kVA', 'kW', 'HP'] },
    { name: 'engine_type', label: 'Engine Type', type: 'select', required: true, options: ['4-Stroke Diesel', '2-Stroke Diesel', 'Natural Gas', 'Bi-Fuel'] },
    { name: 'engine_speed', label: 'Engine Speed', type: 'number', unit: 'RPM', required: true },
    { name: 'fuel_consumption', label: 'Fuel Consumption', type: 'number', unit: 'L/hr', required: true },
    { name: 'voltage_rating', label: 'Voltage Rating', type: 'text', required: true },
    { name: 'frequency', label: 'Frequency', type: 'number', unit: 'Hz', required: true },
    { name: 'cooling_system', label: 'Cooling System', type: 'select', required: true, options: ['Air Cooled', 'Water Cooled', 'Radiator Cooled'] },
    { name: 'starting_system', label: 'Starting System', type: 'select', required: true, options: ['Electric Start', 'Manual Start', 'Air Start'] },
    { name: 'noise_level', label: 'Noise Level', type: 'number', unit: 'dB', required: true },
    { name: 'fuel_tank_capacity', label: 'Fuel Tank Capacity', type: 'number', unit: 'L', required: true },
    { name: 'runtime_at_full_load', label: 'Runtime at Full Load', type: 'number', unit: 'hrs', required: true },
    { name: 'price', label: 'PRICE', type: 'number', unit: '₹', required: true }
  ]
};

// Universal Cable Specification Template
const universalCableSpecification = {
  fields: [
    { name: 'model_number', label: 'Model Number', type: 'text', required: true },
    { name: 'voltage_rating', label: 'Voltage Rating', type: 'text', required: true },
    { name: 'current_rating', label: 'Current Rating (Ampacity)', type: 'number', unit: 'A', required: true },
    { name: 'type_test', label: 'TYPE TEST', type: 'multi-select', required: true, options: ['High Voltage', 'Insulation Resistance', 'Conductor Resistance', 'Voltage Drop', 'Flame Retardant', 'Smoke Emission', 'Halogen Free', 'Oil Resistance', 'Aging Test', 'Bending Test'] },
    { name: 'fire_test', label: 'FIRE TEST', type: 'select', required: true, options: ['IEC 60331', 'IS 1554', 'BS 6387', 'IEC 60754', 'IEC 61034', 'UL 1666', 'UL 1685', 'EN 50266', 'EN 50267', 'Not Applicable'] },
    { name: 'water_swell_test', label: 'WATER SWELL TEST', type: 'select', required: true, options: ['Passed', 'Failed', 'Yes', 'No', 'Not Applicable'] },
    { name: 'insulation_material', label: 'Insulation Material', type: 'select', required: true, options: ['PVC', 'XLPE', 'PE', 'FRLS', 'LSZH', 'EPR', 'Silicone', 'Teflon', 'Rubber', 'Paper'] },
    { name: 'temperature_rating', label: 'Temperature Rating', type: 'number', unit: '°C', required: true },
    { name: 'flexibility', label: 'Flexibility (Bend Radius)', type: 'text', required: true },
    { name: 'shielding_armoring', label: 'Shielding and Armoring', type: 'text', required: true },
    { name: 'price', label: 'PRICE', type: 'number', unit: '₹', required: true }
  ]
};

// Chiller Specification Template
const chillerSpecification = {
  fields: [
    { name: 'model_number', label: 'Model Number', type: 'text', required: true },
    { name: 'cooling_capacity', label: 'Cooling Capacity', type: 'number', required: true },
    { name: 'cooling_capacity_unit', label: 'Cooling Capacity Unit', type: 'select', required: true, options: ['TR', 'kW'] },
    { name: 'energy_efficiency', label: 'Energy Efficiency', type: 'number', required: true },
    { name: 'energy_efficiency_unit', label: 'Energy Efficiency Unit', type: 'select', required: true, options: ['EER', 'COP'] },
    { name: 'type_of_chiller', label: 'Type of Chiller', type: 'select', required: true, options: ['Air-cooled', 'Water-cooled', 'Absorption', 'Hybrid', 'Modular'] },
    { name: 'refrigerant_type', label: 'Refrigerant Type', type: 'select', required: true, options: ['R-134a', 'R-410A', 'R-1234yf', 'R-22', 'R-407C', 'R-404A', 'R-507', 'R-717 (Ammonia)', 'R-744 (CO2)', 'Water/LiBr'] },
    { name: 'heat_exchanger_type', label: 'Heat Exchanger Type', type: 'select', required: true, options: ['Shell & Tube', 'Plate Type', 'Brazed Plate', 'Microchannel', 'Finned Tube', 'Coaxial'] },
    { name: 'compressor_type', label: 'Compressor Type', type: 'select', required: true, options: ['Screw', 'Scroll', 'Centrifugal', 'Reciprocating', 'Rotary', 'Turbine'] },
    { name: 'control_systems', label: 'Control Systems', type: 'text', required: true },
    { name: 'ambient_temperature_range', label: 'Ambient Temperature Range', type: 'text', required: true },
    { name: 'size', label: 'Size', type: 'text', required: true },
    { name: 'price', label: 'PRICE', type: 'number', unit: '₹', required: true }
  ]
};

// Air Handling Unit (AHU) Specification Template
const ahuSpecification = {
  fields: [
    { name: 'model_number', label: 'Model Number', type: 'text', required: true },
    { name: 'airflow', label: 'Airflow', type: 'number', required: true },
    { name: 'airflow_unit', label: 'Airflow Unit', type: 'select', required: true, options: ['CFM', 'CMH'] },
    { name: 'cooling_heating_capacity', label: 'Cooling and Heating Capacity', type: 'text', required: true },
    { name: 'air_filtration_efficiency', label: 'Air Filtration Efficiency', type: 'select', required: true, options: ['G4', 'F7', 'F8', 'F9', 'HEPA', 'ULPA', 'MERV 13', 'MERV 14', 'MERV 15', 'MERV 16'] },
    { name: 'fan_type', label: 'Fan Type', type: 'select', required: true, options: ['Forward Curved', 'Backward Curved', 'EC Fan', 'Airfoil', 'Radial', 'Vane Axial'] },
    { name: 'external_static_pressure', label: 'External Static Pressure', type: 'number', unit: 'Pa', required: true },
    { name: 'noise_levels', label: 'Noise Levels', type: 'number', unit: 'dB', required: true },
    { name: 'energy_efficiency', label: 'Energy Efficiency', type: 'text', required: true },
    { name: 'temperature_humidity_control', label: 'Temperature and Humidity Control', type: 'text', required: true },
    { name: 'size', label: 'Size', type: 'text', required: true },
    { name: 'control_systems', label: 'Control Systems', type: 'text', required: true },
    { name: 'price', label: 'PRICE', type: 'number', unit: '₹', required: true }
  ]
};

// Fan Coil Unit (FCU) Specification Template
const fcuSpecification = {
  fields: [
    { name: 'model_number', label: 'Model Number', type: 'text', required: true },
    { name: 'airflow', label: 'Airflow', type: 'number', required: true },
    { name: 'airflow_unit', label: 'Airflow Unit', type: 'select', required: true, options: ['CFM', 'CMH'] },
    { name: 'cooling_heating_capacity', label: 'Cooling and Heating Capacity', type: 'text', required: true },
    { name: 'air_filtration_efficiency', label: 'Air Filtration Efficiency', type: 'select', required: true, options: ['G4', 'F5', 'F7', 'F8', 'F9', 'HEPA'] },
    { name: 'fan_type', label: 'Fan Type', type: 'select', required: true, options: ['Centrifugal', 'Tangential', 'EC Fan', 'Forward Curved', 'Backward Curved'] },
    { name: 'noise_levels', label: 'Noise Levels', type: 'number', unit: 'dB', required: true },
    { name: 'temperature_humidity_control', label: 'Temperature and Humidity Control', type: 'text', required: true },
    { name: 'size', label: 'Size', type: 'text', required: true },
    { name: 'control_systems', label: 'Control Systems', type: 'text', required: true },
    { name: 'price', label: 'PRICE', type: 'number', unit: '₹', required: true }
  ]
};

// Outdoor Unit Specification Template
const outdoorUnitSpecification = {
  fields: [
    { name: 'model_number', label: 'Model Number', type: 'text', required: true },
    { name: 'cooling_heating_capacity', label: 'Cooling and Heating Capacity', type: 'text', required: true },
    { name: 'compressor_type', label: 'Compressor Type', type: 'select', required: true, options: ['Scroll', 'Inverter Scroll', 'Twin Rotary', 'Reciprocating', 'Centrifugal', 'Screw'] },
    { name: 'energy_efficiency', label: 'Energy Efficiency', type: 'number', required: true },
    { name: 'energy_efficiency_unit', label: 'Energy Efficiency Unit', type: 'select', required: true, options: ['EER', 'IEER', 'COP'] },
    { name: 'noise_levels', label: 'Noise Levels', type: 'number', unit: 'dB', required: true },
    { name: 'temperature_humidity_control', label: 'Temperature and Humidity Control', type: 'text', required: true },
    { name: 'size', label: 'Size', type: 'text', required: true },
    { name: 'refrigerant_type', label: 'Refrigerant Type', type: 'select', required: true, options: ['R-410A', 'R-32', 'R-134a', 'R-407C', 'R-404A', 'R-507', 'R-22'] },
    { name: 'outdoor_air_conditions', label: 'Outdoor Air Conditions', type: 'text', required: true },
    { name: 'anti_corrosion_protection', label: 'Anti-corrosion Protection', type: 'select', required: true, options: ['Blue Fin', 'Gold Fin', 'Epoxy Coated', 'Zinc Coated', 'Galvanized', 'Stainless Steel'] },
    { name: 'price', label: 'PRICE', type: 'number', unit: '₹', required: true }
  ]
};

// Indoor Unit Specification Template (for VRV/VRF Indoor Units)
const indoorUnitSpecification = {
  fields: [
    { name: 'model_number', label: 'Model Number', type: 'text', required: true },
    { name: 'airflow', label: 'Airflow', type: 'number', required: true },
    { name: 'airflow_unit', label: 'Airflow Unit', type: 'select', required: true, options: ['CFM', 'CMH'] },
    { name: 'cooling_heating_capacity', label: 'Cooling and Heating Capacity', type: 'text', required: true },
    { name: 'air_filtration_efficiency', label: 'Air Filtration Efficiency', type: 'select', required: true, options: ['G3', 'G4', 'F5', 'F7', 'F8', 'F9'] },
    { name: 'fan_type', label: 'Fan Type', type: 'select', required: true, options: ['Cross Flow', 'Centrifugal', 'EC Fan', 'Tangential', 'Forward Curved', 'Backward Curved'] },
    { name: 'noise_levels', label: 'Noise Levels', type: 'number', unit: 'dB', required: true },
    { name: 'temperature_humidity_control', label: 'Temperature and Humidity Control', type: 'text', required: true },
    { name: 'size', label: 'Size', type: 'text', required: true },
    { name: 'control_systems', label: 'Control Systems', type: 'text', required: true },
    { name: 'price', label: 'PRICE', type: 'number', unit: '₹', required: true }
  ]
};

// Ventilation Fan Specification Template
const ventilationFanSpecification = {
  fields: [
    { name: 'model_number', label: 'Model Number', type: 'text', required: true },
    { name: 'airflow', label: 'Airflow', type: 'number', required: true },
    { name: 'airflow_unit', label: 'Airflow Unit', type: 'select', required: true, options: ['CFM', 'CMH'] },
    { name: 'fan_efficiency', label: 'Fan Efficiency', type: 'number', unit: '%', required: true },
    { name: 'pressure', label: 'Pressure', type: 'number', required: true },
    { name: 'pressure_unit', label: 'Pressure Unit', type: 'select', required: true, options: ['Pa', 'mmWC'] },
    { name: 'noise_levels', label: 'Noise Levels', type: 'number', unit: 'dB', required: true },
    { name: 'fan_size', label: 'Fan Size', type: 'text', required: true },
    { name: 'power_requirements', label: 'Power Requirements', type: 'text', required: true },
    { name: 'speed_control', label: 'Speed Control', type: 'select', required: true, options: ['Step Controller', 'VFD', 'Not Available', 'Electronic Speed Control', 'Manual Speed Control'] },
    { name: 'price', label: 'PRICE', type: 'number', unit: '₹', required: true }
  ]
};

// Product specification templates based on Admin codebase analysis
const productSpecifications = {
  // Electrical - Lighting (Universal Specification)
  'LED Downlight': universalLightingSpecification,
  'LED Panel Light': universalLightingSpecification,
  'Bulkhead Light': universalLightingSpecification,
  'Recessed Light': universalLightingSpecification,
  'Recessed Modular Fitting': universalLightingSpecification,
  'Batten Light': universalLightingSpecification,
  'Flood Light': universalLightingSpecification,
  'Surface Light': universalLightingSpecification,
  'Street Light': universalLightingSpecification,
  'Suspended Light': universalLightingSpecification,
  'Landscape Light': universalLightingSpecification,
  'Floresent Light': universalLightingSpecification,
  'HiBay Light': universalLightingSpecification,
  'LowBay Light': universalLightingSpecification,
  'Solar Light': universalLightingSpecification,
  'Tunnel Light': universalLightingSpecification,
  'Cove Light': universalLightingSpecification,
  'LED Downlight (Round/Square recessed)': universalLightingSpecification,
  'Surface-Mounted LED Light': universalLightingSpecification,
  'LED Tube Light': universalLightingSpecification,
  'LED Tube Light (Batton or T5/T8 style)': universalLightingSpecification,
  'Recessed Modular Fitting (fluorescent or LED grid)': universalLightingSpecification,
  'Suspended Linear Light': universalLightingSpecification,
  'Cove Light (LED strip for false ceiling)': universalLightingSpecification,
  'Track Light (Spotlight on rails)': universalLightingSpecification,
  'Wall Washer Light': universalLightingSpecification,
  'Bollard Light (for corridors, lobbies)': universalLightingSpecification,
  'High Mast Light': universalLightingSpecification,
  'Wall Mounted Bulkhead Light': universalLightingSpecification,
  'Facade Light / Building Uplighter': universalLightingSpecification,
  'Landscape Light / In-ground Light': universalLightingSpecification,
  'Gate Light / Pillar Light': universalLightingSpecification,
  'Garden Spike Light': universalLightingSpecification,
  'Bollard Light': universalLightingSpecification,
  'Track Light': universalLightingSpecification,
  'Wall Washer Light': universalLightingSpecification,
  'Facade Light': universalLightingSpecification,
  'Building Uplighter': universalLightingSpecification,
  'In-ground Light': universalLightingSpecification,
  'Gate Light': universalLightingSpecification,
  'Pillar Light': universalLightingSpecification,
  'LED Strip': universalLightingSpecification,
  'Linear Light': universalLightingSpecification,
  'Grid Light': universalLightingSpecification,
  'T5 Light': universalLightingSpecification,
  'T8 Light': universalLightingSpecification,
  'Batton Light': universalLightingSpecification,
  'Round Recessed Light': universalLightingSpecification,
  'Square Recessed Light': universalLightingSpecification,

  // Electrical - Power (Switch and Socket Products)
  '1 Gang 1 Way Switch': universalSwitchSocketSpecification,
  '1 Gang 2 Way Switch': universalSwitchSocketSpecification,
  '2 Gang 1 Way Switch': universalSwitchSocketSpecification,
  'Bell Push Switch': universalSwitchSocketSpecification,
  'Dimmer Switch': universalSwitchSocketSpecification,
  'Fan Regulator': universalSwitchSocketSpecification,
  '20A DP Switch with Indicator': universalSwitchSocketSpecification,
  '32A DP Switch with Indicator': universalSwitchSocketSpecification,
  '5A 2-Pin Socket': universalSwitchSocketSpecification,
  '5A 3-Pin Socket': universalSwitchSocketSpecification,
  '6A Universal Socket': universalSwitchSocketSpecification,
  '16A 3-Pin Socket': universalSwitchSocketSpecification,
  '20A Power Socket': universalSwitchSocketSpecification,
  '25A Socket (Industrial)': universalSwitchSocketSpecification,
  '32A 3-Pin Socket (Industrial)': universalSwitchSocketSpecification,
  'USB Charger Socket': universalSwitchSocketSpecification,
  'USB + 16A Combo Socket': universalSwitchSocketSpecification,

  // Electrical - Equipment (Panel Products)
  'Main LT Panel (MLTP)': universalElectricalPanelSpecification,
  'Main HT Panel': universalElectricalPanelSpecification,
  'Sub Main LT Panel (SMDB)': universalElectricalPanelSpecification,
  'Automatic Power Factor Correction (APFC) Panel': universalElectricalPanelSpecification,

  // Electrical - Equipment
  'UPS': upsSpecification,
  'Uninterruptible Power Supply (UPS)': upsSpecification,
  'Diesel Generator (DG Set)': dieselGeneratorSpecification,
  'Distribution Board': distributionBoardSpecification,
  'Main Distribution Board': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'load_rating', label: 'Load Rating', type: 'number', unit: 'V', required: true },
      { name: 'short_circuit_protection', label: 'Short Circuit Protection', type: 'text', required: true },
      { name: 'enclosure_type_and_material', label: 'Enclosure Type and Material', type: 'text', required: true },
      { name: 'voltage_rating', label: 'Voltage Rating', type: 'number', unit: 'V', required: true },
      { name: 'num_of_circuits_and_breakers', label: 'Number of Circuits and Breakers', type: 'number', required: true },
      { name: 'compliance_with_standards', label: 'Compliance with Standards', type: 'text', required: true }
    ]
  },
  'ACDB': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'load_rating', label: 'Load Rating', type: 'number', unit: 'V', required: true },
      { name: 'short_circuit_protection', label: 'Short Circuit Protection', type: 'text', required: true },
      { name: 'enclosure_type_and_material', label: 'Enclosure Type and Material', type: 'text', required: true },
      { name: 'voltage_rating', label: 'Voltage Rating', type: 'number', unit: 'V', required: true },
      { name: 'num_of_circuits_and_breakers', label: 'Number of Circuits and Breakers', type: 'number', required: true },
      { name: 'compliance_with_standards', label: 'Compliance with Standards', type: 'text', required: true }
    ]
  },
  'AMF': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'load_rating', label: 'Load Rating', type: 'number', unit: 'V', required: true },
      { name: 'short_circuit_protection', label: 'Short Circuit Protection', type: 'text', required: true },
      { name: 'enclosure_type_and_material', label: 'Enclosure Type and Material', type: 'text', required: true },
      { name: 'voltage_rating', label: 'Voltage Rating', type: 'number', unit: 'V', required: true },
      { name: 'num_of_circuits_and_breakers', label: 'Number of Circuits and Breakers', type: 'number', required: true },
      { name: 'compliance_with_standards', label: 'Compliance with Standards', type: 'text', required: true }
    ]
  },
  'Main Lighting Panel': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'load_rating', label: 'Load Rating', type: 'number', unit: 'V', required: true },
      { name: 'short_circuit_protection', label: 'Short Circuit Protection', type: 'text', required: true },
      { name: 'enclosure_type_and_material', label: 'Enclosure Type and Material', type: 'text', required: true },
      { name: 'voltage_rating', label: 'Voltage Rating', type: 'number', unit: 'V', required: true },
      { name: 'num_of_circuits_and_breakers', label: 'Number of Circuits and Breakers', type: 'number', required: true },
      { name: 'compliance_with_standards', label: 'Compliance with Standards', type: 'text', required: true }
    ]
  },
  'Emergency Power Panel': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'load_rating', label: 'Load Rating', type: 'number', unit: 'V', required: true },
      { name: 'short_circuit_protection', label: 'Short Circuit Protection', type: 'text', required: true },
      { name: 'enclosure_type_and_material', label: 'Enclosure Type and Material', type: 'text', required: true },
      { name: 'voltage_rating', label: 'Voltage Rating', type: 'number', unit: 'V', required: true },
      { name: 'num_of_circuits_and_breakers', label: 'Number of Circuits and Breakers', type: 'number', required: true },
      { name: 'compliance_with_standards', label: 'Compliance with Standards', type: 'text', required: true }
    ]
  },
  'Emergency Main Lighting Panel': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'load_rating', label: 'Load Rating', type: 'number', unit: 'V', required: true },
      { name: 'short_circuit_protection', label: 'Short Circuit Protection', type: 'text', required: true },
      { name: 'enclosure_type_and_material', label: 'Enclosure Type and Material', type: 'text', required: true },
      { name: 'voltage_rating', label: 'Voltage Rating', type: 'number', unit: 'V', required: true },
      { name: 'num_of_circuits_and_breakers', label: 'Number of Circuits and Breakers', type: 'number', required: true },
      { name: 'compliance_with_standards', label: 'Compliance with Standards', type: 'text', required: true }
    ]
  },
  'PAP': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'load_rating', label: 'Load Rating', type: 'number', unit: 'V', required: true },
      { name: 'short_circuit_protection', label: 'Short Circuit Protection', type: 'text', required: true },
      { name: 'enclosure_type_and_material', label: 'Enclosure Type and Material', type: 'text', required: true },
      { name: 'voltage_rating', label: 'Voltage Rating', type: 'number', unit: 'V', required: true },
      { name: 'num_of_circuits_and_breakers', label: 'Number of Circuits and Breakers', type: 'number', required: true },
      { name: 'compliance_with_standards', label: 'Compliance with Standards', type: 'text', required: true }
    ]
  },
  'Fire Pump Panel': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'load_rating', label: 'Load Rating', type: 'number', unit: 'V', required: true },
      { name: 'short_circuit_protection', label: 'Short Circuit Protection', type: 'text', required: true },
      { name: 'enclosure_type_and_material', label: 'Enclosure Type and Material', type: 'text', required: true },
      { name: 'voltage_rating', label: 'Voltage Rating', type: 'number', unit: 'V', required: true },
      { name: 'num_of_circuits_and_breakers', label: 'Number of Circuits and Breakers', type: 'number', required: true },
      { name: 'compliance_with_standards', label: 'Compliance with Standards', type: 'text', required: true }
    ]
  },
  'Water Pump Panel': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'load_rating', label: 'Load Rating', type: 'number', unit: 'V', required: true },
      { name: 'short_circuit_protection', label: 'Short Circuit Protection', type: 'text', required: true },
      { name: 'enclosure_type_and_material', label: 'Enclosure Type and Material', type: 'text', required: true },
      { name: 'voltage_rating', label: 'Voltage Rating', type: 'number', unit: 'V', required: true },
      { name: 'num_of_circuits_and_breakers', label: 'Number of Circuits and Breakers', type: 'number', required: true },
      { name: 'compliance_with_standards', label: 'Compliance with Standards', type: 'text', required: true }
    ]
  },
  'DG Panel': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'load_rating', label: 'Load Rating', type: 'number', unit: 'V', required: true },
      { name: 'short_circuit_protection', label: 'Short Circuit Protection', type: 'text', required: true },
      { name: 'enclosure_type_and_material', label: 'Enclosure Type and Material', type: 'text', required: true },
      { name: 'voltage_rating', label: 'Voltage Rating', type: 'number', unit: 'V', required: true },
      { name: 'num_of_circuits_and_breakers', label: 'Number of Circuits and Breakers', type: 'number', required: true },
      { name: 'compliance_with_standards', label: 'Compliance with Standards', type: 'text', required: true }
    ]
  },
  'Escalator Panel': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'load_rating', label: 'Load Rating', type: 'number', unit: 'V', required: true },
      { name: 'short_circuit_protection', label: 'Short Circuit Protection', type: 'text', required: true },
      { name: 'enclosure_type_and_material', label: 'Enclosure Type and Material', type: 'text', required: true },
      { name: 'voltage_rating', label: 'Voltage Rating', type: 'number', unit: 'V', required: true },
      { name: 'num_of_circuits_and_breakers', label: 'Number of Circuits and Breakers', type: 'number', required: true },
      { name: 'compliance_with_standards', label: 'Compliance with Standards', type: 'text', required: true }
    ]
  },

  // Electrical - Power Supply
  'Switch': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'voltage_rating', label: 'Voltage Rating', type: 'number', unit: 'V', required: true },
      { name: 'current_rating', label: 'Current Rating', type: 'number', unit: 'A', required: true },
      { name: 'material_and_durability', label: 'Material and Durability', type: 'text', required: true },
      { name: 'grounding', label: 'Grounding', type: 'text', required: true },
      { name: 'type_of_installation', label: 'Type of Installation', type: 'text', required: true },
      { name: 'compliance_with_standards', label: 'Compliance with Standards', type: 'text', required: true }
    ]
  },
  '1 Gang 2 Way Switch': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'voltage_rating', label: 'Voltage Rating', type: 'number', unit: 'V', required: true },
      { name: 'current_rating', label: 'Current Rating', type: 'number', unit: 'A', required: true },
      { name: 'material_and_durability', label: 'Material and Durability', type: 'text', required: true },
      { name: 'grounding', label: 'Grounding', type: 'text', required: true },
      { name: 'type_of_installation', label: 'Type of Installation', type: 'text', required: true },
      { name: 'compliance_with_standards', label: 'Compliance with Standards', type: 'text', required: true }
    ]
  },
  'Socket': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'voltage_rating', label: 'Voltage Rating', type: 'number', unit: 'V', required: true },
      { name: 'current_rating', label: 'Current Rating', type: 'number', unit: 'A', required: true },
      { name: 'material_and_durability', label: 'Material and Durability', type: 'text', required: true },
      { name: 'grounding', label: 'Grounding', type: 'text', required: true },
      { name: 'type_of_installation', label: 'Type of Installation', type: 'text', required: true },
      { name: 'compliance_with_standards', label: 'Compliance with Standards', type: 'text', required: true }
    ]
  },

  // Electrical - Containment (Cable Products)
  'XLPE Cable': universalCableSpecification,
  'FRLSZH Cable': universalCableSpecification,
  'LSZH Cable': universalCableSpecification,
  
  // New Cable Product Types
  'PVC Insulated Single Core Copper Cable (1.1 kV)': universalCableSpecification,
  'XLPE Copper Armoured Cable (3.5C/4C)': universalCableSpecification,
  'XLPE Aluminium Armoured Cable (3.5C/4C)': universalCableSpecification,
  'Control Cable (Multicore Copper)': universalCableSpecification,
  'Instrumentation Cable (Shielded)': universalCableSpecification,
  'CAT6 LAN Cable (UTP/STP)': universalCableSpecification,
  'Coaxial Cable': universalCableSpecification,
  'Fiber Optic Cable': universalCableSpecification,
  'Fire Alarm Cable (Red)': universalCableSpecification,

  // HVAC - Chilled Water System
  'Air Cooled Chiller': chillerSpecification,
  'Water Cooled Chiller': chillerSpecification,
  'Chiller (Air-Cooled / Water-Cooled)': chillerSpecification,
  'Air Handling Unit': ahuSpecification,
  'Outdoor Unit': outdoorUnitSpecification,
  'Cassette Type Unit': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'cooling_heating_capacity', label: 'Cooling/Heating Capacity', type: 'number', unit: 'TR', required: true },
      { name: 'compressor_type', label: 'Compressor Type', type: 'text', required: true },
      { name: 'energy_efficiency', label: 'Energy Efficiency', type: 'number', unit: 'kW/TR', required: true },
      { name: 'size_and_space_availability', label: 'Size and Space Availability', type: 'text', required: true },
      { name: 'noise_levels', label: 'Noise Levels', type: 'number', unit: 'dB', required: true },
      { name: 'refrigerant_type', label: 'Refrigerant Type', type: 'text', required: true }
    ]
  },
  'In line Fan': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'airflow_requirement', label: 'Airflow Requirement', type: 'number', unit: 'CFM', required: true },
      { name: 'fan_efficiency', label: 'Fan Efficiency', type: 'number', unit: '%', required: true },
      { name: 'pressure', label: 'Pressure', type: 'number', unit: 'Pa', required: true },
      { name: 'noise_levels', label: 'Noise Levels', type: 'number', unit: 'dB', required: true },
      { name: 'fan_size_and_footprint', label: 'Fan Size and Footprint', type: 'text', required: true },
      { name: 'power_requirements', label: 'Power Requirements', type: 'number', unit: 'kW', required: true }
    ]
  },
  'Exhaust Fan': ventilationFanSpecification,
  'Fresh Air Fan (FAF)': ventilationFanSpecification,
  'Jet Fan': ventilationFanSpecification,
  'Inline Fan': ventilationFanSpecification,
  'Ceiling Suspended Unit': indoorUnitSpecification,
  'Wall-Mounted Indoor Unit': indoorUnitSpecification,
  'Cassette Type Indoor Unit (4-way)': indoorUnitSpecification,
  'Fan Coil Unit': fcuSpecification,
  'Axial Fan': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'airflow_requirement', label: 'Airflow Requirement', type: 'number', unit: 'CFM', required: true },
      { name: 'fan_efficiency', label: 'Fan Efficiency', type: 'number', unit: '%', required: true },
      { name: 'pressure', label: 'Pressure', type: 'number', unit: 'Pa', required: true },
      { name: 'noise_levels', label: 'Noise Levels', type: 'number', unit: 'dB', required: true },
      { name: 'fan_size_and_footprint', label: 'Fan Size and Footprint', type: 'text', required: true },
      { name: 'power_requirements', label: 'Power Requirements', type: 'number', unit: 'kW', required: true }
    ]
  },
  'Propeller Fan': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'airflow_requirement', label: 'Airflow Requirement', type: 'number', unit: 'CFM', required: true },
      { name: 'fan_efficiency', label: 'Fan Efficiency', type: 'number', unit: '%', required: true },
      { name: 'pressure', label: 'Pressure', type: 'number', unit: 'Pa', required: true },
      { name: 'noise_levels', label: 'Noise Levels', type: 'number', unit: 'dB', required: true },
      { name: 'fan_size_and_footprint', label: 'Fan Size and Footprint', type: 'text', required: true },
      { name: 'power_requirements', label: 'Power Requirements', type: 'number', unit: 'kW', required: true }
    ]
  },

  // Fire Fighting
  'ABC Type Fire Extinguisher': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'capacity', label: 'Capacity', type: 'number', unit: 'kg', required: true },
      { name: 'fire_class_rating', label: 'Fire Class Rating', type: 'text', required: true },
      { name: 'operating_temperature', label: 'Operating Temperature', type: 'text', required: true },
      { name: 'discharge_time', label: 'Discharge Time', type: 'number', unit: 'seconds', required: true },
      { name: 'effective_range', label: 'Effective Range', type: 'number', unit: 'm', required: true },
      { name: 'material_and_construction', label: 'Material and Construction', type: 'text', required: true },
      { name: 'compliance_with_standards', label: 'Compliance with Standards', type: 'text', required: true }
    ]
  },
  'ABC Type Fire Extinguisher (Dry Powder)': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'capacity', label: 'Capacity', type: 'number', unit: 'kg', required: true },
      { name: 'fire_class_rating', label: 'Fire Class Rating', type: 'text', required: true },
      { name: 'operating_temperature', label: 'Operating Temperature', type: 'text', required: true },
      { name: 'discharge_time', label: 'Discharge Time', type: 'number', unit: 'seconds', required: true },
      { name: 'effective_range', label: 'Effective Range', type: 'number', unit: 'm', required: true },
      { name: 'material_and_construction', label: 'Material and Construction', type: 'text', required: true },
      { name: 'compliance_with_standards', label: 'Compliance with Standards', type: 'text', required: true }
    ]
  },
  'CO2 Type Fire Extinguisher': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'capacity', label: 'Capacity', type: 'number', unit: 'kg', required: true },
      { name: 'fire_class_rating', label: 'Fire Class Rating', type: 'text', required: true },
      { name: 'operating_temperature', label: 'Operating Temperature', type: 'text', required: true },
      { name: 'discharge_time', label: 'Discharge Time', type: 'number', unit: 'seconds', required: true },
      { name: 'effective_range', label: 'Effective Range', type: 'number', unit: 'm', required: true },
      { name: 'material_and_construction', label: 'Material and Construction', type: 'text', required: true },
      { name: 'compliance_with_standards', label: 'Compliance with Standards', type: 'text', required: true }
    ]
  },
  'Water Type Fire Extinguisher': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'capacity', label: 'Capacity', type: 'number', unit: 'L', required: true },
      { name: 'fire_class_rating', label: 'Fire Class Rating', type: 'text', required: true },
      { name: 'operating_temperature', label: 'Operating Temperature', type: 'text', required: true },
      { name: 'discharge_time', label: 'Discharge Time', type: 'number', unit: 'seconds', required: true },
      { name: 'effective_range', label: 'Effective Range', type: 'number', unit: 'm', required: true },
      { name: 'material_and_construction', label: 'Material and Construction', type: 'text', required: true },
      { name: 'compliance_with_standards', label: 'Compliance with Standards', type: 'text', required: true }
    ]
  },

  // Plumbing
  'Pump': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'flow_rate', label: 'Flow Rate', type: 'number', unit: 'LPM', required: true },
      { name: 'head', label: 'Head', type: 'number', unit: 'm', required: true },
      { name: 'power', label: 'Power', type: 'number', unit: 'kW', required: true },
      { name: 'efficiency', label: 'Efficiency', type: 'number', unit: '%', required: false },
      { name: 'impeller_diameter', label: 'Impeller Diameter', type: 'number', unit: 'mm', required: false }
    ]
  },

  // Fire Fighting - Pumps
  'Fire Pumps (Main Electric Pump)': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'flow_rate', label: 'Flow Rate', type: 'number', unit: 'LPM', required: true },
      { name: 'head', label: 'Head', type: 'number', unit: 'm', required: true },
      { name: 'power', label: 'Power', type: 'number', unit: 'kW', required: true },
      { name: 'efficiency', label: 'Efficiency', type: 'number', unit: '%', required: true },
      { name: 'impeller_diameter', label: 'Impeller Diameter', type: 'number', unit: 'mm', required: true },
      { name: 'pump_type', label: 'Pump Type', type: 'select', required: true, options: ['Centrifugal', 'Positive Displacement', 'Vertical Turbine', 'Horizontal Split Case'] },
      { name: 'motor_type', label: 'Motor Type', type: 'select', required: true, options: ['Electric', 'Diesel Engine', 'Gas Engine'] },
      { name: 'voltage_rating', label: 'Voltage Rating', type: 'number', unit: 'V', required: true },
      { name: 'current_rating', label: 'Current Rating', type: 'number', unit: 'A', required: true },
      { name: 'speed', label: 'Speed', type: 'number', unit: 'RPM', required: true },
      { name: 'suction_diameter', label: 'Suction Diameter', type: 'number', unit: 'mm', required: true },
      { name: 'discharge_diameter', label: 'Discharge Diameter', type: 'number', unit: 'mm', required: true },
      { name: 'material_construction', label: 'Material Construction', type: 'select', required: true, options: ['Cast Iron', 'Ductile Iron', 'Stainless Steel', 'Bronze'] },
      { name: 'fire_rating', label: 'Fire Rating', type: 'text', required: true },
      { name: 'compliance_standards', label: 'Compliance Standards', type: 'text', required: true },
      { name: 'price', label: 'PRICE', type: 'number', unit: '₹', required: true }
    ]
  },

  // Fire Detection & Alarm - Universal Templates
  'Smoke Detector (Photoelectric)': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'detection_type', label: 'Detection Type', type: 'select', required: true, options: ['Photoelectric', 'Ionization', 'Dual Sensor', 'Aspirating'] },
      { name: 'sensitivity', label: 'Sensitivity', type: 'text', required: true },
      { name: 'operating_voltage', label: 'Operating Voltage', type: 'number', unit: 'V', required: true },
      { name: 'operating_temperature', label: 'Operating Temperature', type: 'text', required: true },
      { name: 'humidity_range', label: 'Humidity Range', type: 'text', required: true },
      { name: 'response_time', label: 'Response Time', type: 'number', unit: 'seconds', required: true },
      { name: 'led_indicator', label: 'LED Indicator', type: 'select', required: true, options: ['Yes', 'No'] },
      { name: 'test_method', label: 'Test Method', type: 'select', required: true, options: ['Magnetic Test', 'Aerosol Test', 'Remote Test'] },
      { name: 'compliance_standards', label: 'Compliance Standards', type: 'text', required: true },
      { name: 'price', label: 'PRICE', type: 'number', unit: '₹', required: true }
    ]
  },

  'Heat Detector (Fixed/Rate of Rise)': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'detection_type', label: 'Detection Type', type: 'select', required: true, options: ['Fixed Temperature', 'Rate of Rise', 'Combination'] },
      { name: 'activation_temperature', label: 'Activation Temperature', type: 'number', unit: '°C', required: true },
      { name: 'rate_of_rise', label: 'Rate of Rise', type: 'number', unit: '°C/min', required: false },
      { name: 'operating_voltage', label: 'Operating Voltage', type: 'number', unit: 'V', required: true },
      { name: 'operating_temperature', label: 'Operating Temperature', type: 'text', required: true },
      { name: 'response_time', label: 'Response Time', type: 'number', unit: 'seconds', required: true },
      { name: 'led_indicator', label: 'LED Indicator', type: 'select', required: true, options: ['Yes', 'No'] },
      { name: 'test_method', label: 'Test Method', type: 'select', required: true, options: ['Heat Test', 'Magnetic Test', 'Remote Test'] },
      { name: 'compliance_standards', label: 'Compliance Standards', type: 'text', required: true },
      { name: 'price', label: 'PRICE', type: 'number', unit: '₹', required: true }
    ]
  },

  'Multi-Sensor Detector': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'sensor_types', label: 'Sensor Types', type: 'multi-select', required: true, options: ['Smoke', 'Heat', 'CO', 'Flame', 'Gas'] },
      { name: 'sensitivity_levels', label: 'Sensitivity Levels', type: 'text', required: true },
      { name: 'operating_voltage', label: 'Operating Voltage', type: 'number', unit: 'V', required: true },
      { name: 'operating_temperature', label: 'Operating Temperature', type: 'text', required: true },
      { name: 'humidity_range', label: 'Humidity Range', type: 'text', required: true },
      { name: 'response_time', label: 'Response Time', type: 'number', unit: 'seconds', required: true },
      { name: 'led_indicator', label: 'LED Indicator', type: 'select', required: true, options: ['Yes', 'No'] },
      { name: 'test_method', label: 'Test Method', type: 'select', required: true, options: ['Multi-Sensor Test', 'Individual Sensor Test', 'Remote Test'] },
      { name: 'compliance_standards', label: 'Compliance Standards', type: 'text', required: true },
      { name: 'price', label: 'PRICE', type: 'number', unit: '₹', required: true }
    ]
  },

  'Manual Call Point (MCP)': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'activation_type', label: 'Activation Type', type: 'select', required: true, options: ['Break Glass', 'Push Button', 'Lever Type'] },
      { name: 'operating_voltage', label: 'Operating Voltage', type: 'number', unit: 'V', required: true },
      { name: 'operating_temperature', label: 'Operating Temperature', type: 'text', required: true },
      { name: 'ip_rating', label: 'IP Rating', type: 'select', required: true, options: ['IP54', 'IP65', 'IP66'] },
      { name: 'material_construction', label: 'Material Construction', type: 'select', required: true, options: ['Plastic', 'Metal', 'Stainless Steel'] },
      { name: 'led_indicator', label: 'LED Indicator', type: 'select', required: true, options: ['Yes', 'No'] },
      { name: 'test_method', label: 'Test Method', type: 'select', required: true, options: ['Manual Test', 'Remote Test', 'Key Test'] },
      { name: 'compliance_standards', label: 'Compliance Standards', type: 'text', required: true },
      { name: 'price', label: 'PRICE', type: 'number', unit: '₹', required: true }
    ]
  },

  'Addressable Fire Alarm Panel': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'panel_type', label: 'Panel Type', type: 'select', required: true, options: ['Addressable', 'Conventional', 'Hybrid'] },
      { name: 'max_devices', label: 'Maximum Devices', type: 'number', required: true },
      { name: 'max_loops', label: 'Maximum Loops', type: 'number', required: true },
      { name: 'operating_voltage', label: 'Operating Voltage', type: 'number', unit: 'V', required: true },
      { name: 'battery_backup', label: 'Battery Backup', type: 'select', required: true, options: ['Yes', 'No'] },
      { name: 'backup_time', label: 'Backup Time', type: 'number', unit: 'hours', required: true },
      { name: 'display_type', label: 'Display Type', type: 'select', required: true, options: ['LCD', 'LED', 'Touch Screen'] },
      { name: 'communication_ports', label: 'Communication Ports', type: 'text', required: true },
      { name: 'compliance_standards', label: 'Compliance Standards', type: 'text', required: true },
      { name: 'price', label: 'PRICE', type: 'number', unit: '₹', required: true }
    ]
  },

  // Fire Fighting Equipment - Universal Templates
  'Fire Hydrant Valve (Landing Valve)': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'valve_type', label: 'Valve Type', type: 'select', required: true, options: ['Landing Valve', 'Hose Reel Valve', 'Hydrant Valve'] },
      { name: 'connection_size', label: 'Connection Size', type: 'number', unit: 'mm', required: true },
      { name: 'working_pressure', label: 'Working Pressure', type: 'number', unit: 'bar', required: true },
      { name: 'test_pressure', label: 'Test Pressure', type: 'number', unit: 'bar', required: true },
      { name: 'material_construction', label: 'Material Construction', type: 'select', required: true, options: ['Cast Iron', 'Ductile Iron', 'Stainless Steel', 'Bronze'] },
      { name: 'thread_type', label: 'Thread Type', type: 'select', required: true, options: ['BSP', 'NPT', 'Metric'] },
      { name: 'fire_rating', label: 'Fire Rating', type: 'text', required: true },
      { name: 'compliance_standards', label: 'Compliance Standards', type: 'text', required: true },
      { name: 'price', label: 'PRICE', type: 'number', unit: '₹', required: true }
    ]
  },

  'Sprinkler Head (Pendant / Upright / Sidewall)': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'sprinkler_type', label: 'Sprinkler Type', type: 'select', required: true, options: ['Pendant', 'Upright', 'Sidewall', 'Concealed', 'ESFR'] },
      { name: 'activation_temperature', label: 'Activation Temperature', type: 'number', unit: '°C', required: true },
      { name: 'k_factor', label: 'K-Factor', type: 'number', required: true },
      { name: 'coverage_area', label: 'Coverage Area', type: 'number', unit: 'm²', required: true },
      { name: 'working_pressure', label: 'Working Pressure', type: 'number', unit: 'bar', required: true },
      { name: 'material_construction', label: 'Material Construction', type: 'select', required: true, options: ['Brass', 'Stainless Steel', 'Chrome Plated'] },
      { name: 'finish_type', label: 'Finish Type', type: 'select', required: true, options: ['Chrome', 'White', 'Black', 'Bronze'] },
      { name: 'fire_rating', label: 'Fire Rating', type: 'text', required: true },
      { name: 'compliance_standards', label: 'Compliance Standards', type: 'text', required: true },
      { name: 'price', label: 'PRICE', type: 'number', unit: '₹', required: true }
    ]
  },

  // Electrical Equipment - Universal Templates
  'Circuit Breaker': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'breaker_type', label: 'Breaker Type', type: 'select', required: true, options: ['MCB', 'MCCB', 'ACB', 'RCCB', 'RCBO'] },
      { name: 'current_rating', label: 'Current Rating', type: 'number', unit: 'A', required: true },
      { name: 'voltage_rating', label: 'Voltage Rating', type: 'number', unit: 'V', required: true },
      { name: 'breaking_capacity', label: 'Breaking Capacity', type: 'number', unit: 'kA', required: true },
      { name: 'trip_curve', label: 'Trip Curve', type: 'select', required: true, options: ['B', 'C', 'D', 'K', 'Z'] },
      { name: 'number_of_poles', label: 'Number of Poles', type: 'select', required: true, options: ['1P', '2P', '3P', '4P'] },
      { name: 'mounting_type', label: 'Mounting Type', type: 'select', required: true, options: ['DIN Rail', 'Panel Mount', 'Surface Mount'] },
      { name: 'compliance_standards', label: 'Compliance Standards', type: 'text', required: true },
      { name: 'price', label: 'PRICE', type: 'number', unit: '₹', required: true }
    ]
  },

  'Automatic Transfer Switch (ATS)': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'ats_type', label: 'ATS Type', type: 'select', required: true, options: ['Manual', 'Automatic', 'Intelligent'] },
      { name: 'current_rating', label: 'Current Rating', type: 'number', unit: 'A', required: true },
      { name: 'voltage_rating', label: 'Voltage Rating', type: 'number', unit: 'V', required: true },
      { name: 'number_of_poles', label: 'Number of Poles', type: 'select', required: true, options: ['3P', '4P'] },
      { name: 'transfer_time', label: 'Transfer Time', type: 'number', unit: 'seconds', required: true },
      { name: 'operating_voltage', label: 'Operating Voltage', type: 'number', unit: 'V', required: true },
      { name: 'control_type', label: 'Control Type', type: 'select', required: true, options: ['Electromechanical', 'Solid State', 'Microprocessor'] },
      { name: 'communication_protocol', label: 'Communication Protocol', type: 'text', required: false },
      { name: 'compliance_standards', label: 'Compliance Standards', type: 'text', required: true },
      { name: 'price', label: 'PRICE', type: 'number', unit: '₹', required: true }
    ]
  },

  'Battery Bank': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'battery_type', label: 'Battery Type', type: 'select', required: true, options: ['Lead Acid', 'VRLA', 'Gel', 'Lithium Ion', 'Nickel Cadmium'] },
      { name: 'capacity', label: 'Capacity', type: 'number', unit: 'Ah', required: true },
      { name: 'voltage', label: 'Voltage', type: 'number', unit: 'V', required: true },
      { name: 'number_of_cells', label: 'Number of Cells', type: 'number', required: true },
      { name: 'backup_time', label: 'Backup Time', type: 'number', unit: 'hours', required: true },
      { name: 'charging_current', label: 'Charging Current', type: 'number', unit: 'A', required: true },
      { name: 'operating_temperature', label: 'Operating Temperature', type: 'text', required: true },
      { name: 'life_cycle', label: 'Life Cycle', type: 'number', unit: 'cycles', required: true },
      { name: 'compliance_standards', label: 'Compliance Standards', type: 'text', required: true },
      { name: 'price', label: 'PRICE', type: 'number', unit: '₹', required: true }
    ]
  },

  // HVAC Equipment - Universal Templates
  'Chilled Water Pump (End suction / Inline / Split casing)': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'pump_type', label: 'Pump Type', type: 'select', required: true, options: ['End Suction', 'Inline', 'Split Casing', 'Double Suction'] },
      { name: 'flow_rate', label: 'Flow Rate', type: 'number', unit: 'LPM', required: true },
      { name: 'head', label: 'Head', type: 'number', unit: 'm', required: true },
      { name: 'power', label: 'Power', type: 'number', unit: 'kW', required: true },
      { name: 'efficiency', label: 'Efficiency', type: 'number', unit: '%', required: true },
      { name: 'speed', label: 'Speed', type: 'number', unit: 'RPM', required: true },
      { name: 'suction_diameter', label: 'Suction Diameter', type: 'number', unit: 'mm', required: true },
      { name: 'discharge_diameter', label: 'Discharge Diameter', type: 'number', unit: 'mm', required: true },
      { name: 'material_construction', label: 'Material Construction', type: 'select', required: true, options: ['Cast Iron', 'Stainless Steel', 'Bronze'] },
      { name: 'motor_type', label: 'Motor Type', type: 'select', required: true, options: ['IE1', 'IE2', 'IE3', 'IE4'] },
      { name: 'compliance_standards', label: 'Compliance Standards', type: 'text', required: true },
      { name: 'price', label: 'PRICE', type: 'number', unit: '₹', required: true }
    ]
  },

  'Cooling Tower (Induced draft)': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'tower_type', label: 'Tower Type', type: 'select', required: true, options: ['Induced Draft', 'Forced Draft', 'Natural Draft', 'Cross Flow', 'Counter Flow'] },
      { name: 'cooling_capacity', label: 'Cooling Capacity', type: 'number', unit: 'TR', required: true },
      { name: 'water_flow_rate', label: 'Water Flow Rate', type: 'number', unit: 'LPM', required: true },
      { name: 'fan_power', label: 'Fan Power', type: 'number', unit: 'kW', required: true },
      { name: 'approach_temperature', label: 'Approach Temperature', type: 'number', unit: '°C', required: true },
      { name: 'range_temperature', label: 'Range Temperature', type: 'number', unit: '°C', required: true },
      { name: 'material_construction', label: 'Material Construction', type: 'select', required: true, options: ['FRP', 'Galvanized Steel', 'Stainless Steel'] },
      { name: 'fill_material', label: 'Fill Material', type: 'select', required: true, options: ['PVC', 'PP', 'Wood'] },
      { name: 'drift_eliminator', label: 'Drift Eliminator', type: 'select', required: true, options: ['Yes', 'No'] },
      { name: 'compliance_standards', label: 'Compliance Standards', type: 'text', required: true },
      { name: 'price', label: 'PRICE', type: 'number', unit: '₹', required: true }
    ]
  },

  'Fan Coil Unit (FCU)': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'fcu_type', label: 'FCU Type', type: 'select', required: true, options: ['Ceiling Mounted', 'Wall Mounted', 'Floor Standing', 'Cassette'] },
      { name: 'cooling_capacity', label: 'Cooling Capacity', type: 'number', unit: 'TR', required: true },
      { name: 'heating_capacity', label: 'Heating Capacity', type: 'number', unit: 'kW', required: false },
      { name: 'air_flow_rate', label: 'Air Flow Rate', type: 'number', unit: 'CFM', required: true },
      { name: 'static_pressure', label: 'Static Pressure', type: 'number', unit: 'Pa', required: true },
      { name: 'fan_power', label: 'Fan Power', type: 'number', unit: 'W', required: true },
      { name: 'noise_level', label: 'Noise Level', type: 'number', unit: 'dB', required: true },
      { name: 'coil_material', label: 'Coil Material', type: 'select', required: true, options: ['Copper', 'Aluminum', 'Stainless Steel'] },
      { name: 'control_type', label: 'Control Type', type: 'select', required: true, options: ['Manual', 'Thermostat', 'BMS'] },
      { name: 'compliance_standards', label: 'Compliance Standards', type: 'text', required: true },
      { name: 'price', label: 'PRICE', type: 'number', unit: '₹', required: true }
    ]
  },

  // Plumbing Equipment - Universal Templates
  'Water Pump (Transfer / Boosting Pump)': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'pump_type', label: 'Pump Type', type: 'select', required: true, options: ['Transfer Pump', 'Boosting Pump', 'Submersible', 'Surface'] },
      { name: 'flow_rate', label: 'Flow Rate', type: 'number', unit: 'LPM', required: true },
      { name: 'head', label: 'Head', type: 'number', unit: 'm', required: true },
      { name: 'power', label: 'Power', type: 'number', unit: 'kW', required: true },
      { name: 'efficiency', label: 'Efficiency', type: 'number', unit: '%', required: true },
      { name: 'speed', label: 'Speed', type: 'number', unit: 'RPM', required: true },
      { name: 'suction_diameter', label: 'Suction Diameter', type: 'number', unit: 'mm', required: true },
      { name: 'discharge_diameter', label: 'Discharge Diameter', type: 'number', unit: 'mm', required: true },
      { name: 'material_construction', label: 'Material Construction', type: 'select', required: true, options: ['Cast Iron', 'Stainless Steel', 'Bronze'] },
      { name: 'motor_protection', label: 'Motor Protection', type: 'select', required: true, options: ['Thermal Overload', 'Electronic Protection', 'None'] },
      { name: 'compliance_standards', label: 'Compliance Standards', type: 'text', required: true },
      { name: 'price', label: 'PRICE', type: 'number', unit: '₹', required: true }
    ]
  },

  'Pressure Pump / Hydro-pneumatic System': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'system_type', label: 'System Type', type: 'select', required: true, options: ['Hydro-pneumatic', 'Pressure Booster', 'Variable Speed'] },
      { name: 'flow_rate', label: 'Flow Rate', type: 'number', unit: 'LPM', required: true },
      { name: 'pressure_range', label: 'Pressure Range', type: 'text', required: true },
      { name: 'tank_capacity', label: 'Tank Capacity', type: 'number', unit: 'L', required: true },
      { name: 'pump_power', label: 'Pump Power', type: 'number', unit: 'kW', required: true },
      { name: 'number_of_pumps', label: 'Number of Pumps', type: 'number', required: true },
      { name: 'control_type', label: 'Control Type', type: 'select', required: true, options: ['Pressure Switch', 'Variable Speed Drive', 'PLC'] },
      { name: 'material_construction', label: 'Material Construction', type: 'select', required: true, options: ['Stainless Steel', 'Mild Steel', 'FRP'] },
      { name: 'compliance_standards', label: 'Compliance Standards', type: 'text', required: true },
      { name: 'price', label: 'PRICE', type: 'number', unit: '₹', required: true }
    ]
  },

  // Fire Fighting Equipment - Additional Templates
  'Fire Hose Reel': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'hose_length', label: 'Hose Length', type: 'number', unit: 'm', required: true },
      { name: 'hose_diameter', label: 'Hose Diameter', type: 'number', unit: 'mm', required: true },
      { name: 'working_pressure', label: 'Working Pressure', type: 'number', unit: 'bar', required: true },
      { name: 'test_pressure', label: 'Test Pressure', type: 'number', unit: 'bar', required: true },
      { name: 'hose_material', label: 'Hose Material', type: 'select', required: true, options: ['Rubber Lined', 'PVC', 'Polyurethane', 'Synthetic'] },
      { name: 'nozzle_type', label: 'Nozzle Type', type: 'select', required: true, options: ['Jet', 'Spray', 'Jet/Spray Combination'] },
      { name: 'mounting_type', label: 'Mounting Type', type: 'select', required: true, options: ['Wall Mounted', 'Floor Standing', 'Ceiling Mounted'] },
      { name: 'material_construction', label: 'Material Construction', type: 'select', required: true, options: ['Mild Steel', 'Stainless Steel', 'Galvanized Steel'] },
      { name: 'fire_rating', label: 'Fire Rating', type: 'text', required: true },
      { name: 'compliance_standards', label: 'Compliance Standards', type: 'text', required: true },
      { name: 'price', label: 'PRICE', type: 'number', unit: '₹', required: true }
    ]
  },

  'Hose Box / Cabinet': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'cabinet_type', label: 'Cabinet Type', type: 'select', required: true, options: ['Hose Box', 'Hose Cabinet', 'Fire Hose Cabinet'] },
      { name: 'cabinet_size', label: 'Cabinet Size', type: 'text', required: true },
      { name: 'hose_capacity', label: 'Hose Capacity', type: 'number', unit: 'm', required: true },
      { name: 'mounting_type', label: 'Mounting Type', type: 'select', required: true, options: ['Wall Mounted', 'Recessed', 'Surface Mounted'] },
      { name: 'material_construction', label: 'Material Construction', type: 'select', required: true, options: ['Mild Steel', 'Stainless Steel', 'Galvanized Steel'] },
      { name: 'finish_type', label: 'Finish Type', type: 'select', required: true, options: ['Powder Coated', 'Painted', 'Galvanized'] },
      { name: 'lock_type', label: 'Lock Type', type: 'select', required: true, options: ['Key Lock', 'Break Glass', 'No Lock'] },
      { name: 'glass_type', label: 'Glass Type', type: 'select', required: true, options: ['Tempered Glass', 'Acrylic', 'No Glass'] },
      { name: 'fire_rating', label: 'Fire Rating', type: 'text', required: true },
      { name: 'compliance_standards', label: 'Compliance Standards', type: 'text', required: true },
      { name: 'price', label: 'PRICE', type: 'number', unit: '₹', required: true }
    ]
  },

  'Valves (Gate / NRV / Butterfly)': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'valve_type', label: 'Valve Type', type: 'select', required: true, options: ['Gate Valve', 'Non-Return Valve', 'Butterfly Valve', 'Ball Valve', 'Globe Valve'] },
      { name: 'connection_size', label: 'Connection Size', type: 'number', unit: 'mm', required: true },
      { name: 'working_pressure', label: 'Working Pressure', type: 'number', unit: 'bar', required: true },
      { name: 'test_pressure', label: 'Test Pressure', type: 'number', unit: 'bar', required: true },
      { name: 'operating_temperature', label: 'Operating Temperature', type: 'text', required: true },
      { name: 'material_construction', label: 'Material Construction', type: 'select', required: true, options: ['Cast Iron', 'Ductile Iron', 'Stainless Steel', 'Bronze', 'Carbon Steel'] },
      { name: 'connection_type', label: 'Connection Type', type: 'select', required: true, options: ['Flanged', 'Threaded', 'Welded', 'Grooved'] },
      { name: 'actuation_type', label: 'Actuation Type', type: 'select', required: true, options: ['Manual', 'Electric', 'Pneumatic', 'Hydraulic'] },
      { name: 'fire_rating', label: 'Fire Rating', type: 'text', required: true },
      { name: 'compliance_standards', label: 'Compliance Standards', type: 'text', required: true },
      { name: 'price', label: 'PRICE', type: 'number', unit: '₹', required: true }
    ]
  },

  'Piping (MS Class B/C)': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'pipe_class', label: 'Pipe Class', type: 'select', required: true, options: ['Class B', 'Class C', 'Schedule 40', 'Schedule 80'] },
      { name: 'nominal_diameter', label: 'Nominal Diameter', type: 'number', unit: 'mm', required: true },
      { name: 'wall_thickness', label: 'Wall Thickness', type: 'number', unit: 'mm', required: true },
      { name: 'working_pressure', label: 'Working Pressure', type: 'number', unit: 'bar', required: true },
      { name: 'test_pressure', label: 'Test Pressure', type: 'number', unit: 'bar', required: true },
      { name: 'material_grade', label: 'Material Grade', type: 'select', required: true, options: ['IS 1239', 'IS 3589', 'ASTM A53', 'ASTM A106'] },
      { name: 'finish_type', label: 'Finish Type', type: 'select', required: true, options: ['Black', 'Galvanized', 'Epoxy Coated', 'Paint Coated'] },
      { name: 'length', label: 'Length', type: 'number', unit: 'm', required: true },
      { name: 'fire_rating', label: 'Fire Rating', type: 'text', required: true },
      { name: 'compliance_standards', label: 'Compliance Standards', type: 'text', required: true },
      { name: 'price', label: 'PRICE', type: 'number', unit: '₹', required: true }
    ]
  },

  'Sprinkler Piping': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'pipe_type', label: 'Pipe Type', type: 'select', required: true, options: ['Black Steel', 'Galvanized Steel', 'Stainless Steel', 'CPVC'] },
      { name: 'nominal_diameter', label: 'Nominal Diameter', type: 'number', unit: 'mm', required: true },
      { name: 'wall_thickness', label: 'Wall Thickness', type: 'number', unit: 'mm', required: true },
      { name: 'working_pressure', label: 'Working Pressure', type: 'number', unit: 'bar', required: true },
      { name: 'test_pressure', label: 'Test Pressure', type: 'number', unit: 'bar', required: true },
      { name: 'material_grade', label: 'Material Grade', type: 'select', required: true, options: ['Schedule 10', 'Schedule 40', 'Schedule 80', 'Light Wall'] },
      { name: 'finish_type', label: 'Finish Type', type: 'select', required: true, options: ['Black', 'Galvanized', 'Epoxy Coated', 'Paint Coated'] },
      { name: 'length', label: 'Length', type: 'number', unit: 'm', required: true },
      { name: 'fire_rating', label: 'Fire Rating', type: 'text', required: true },
      { name: 'compliance_standards', label: 'Compliance Standards', type: 'text', required: true },
      { name: 'price', label: 'PRICE', type: 'number', unit: '₹', required: true }
    ]
  },

  'Fire Pump (Sprinkler Pump – Electric / Diesel)': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'pump_type', label: 'Pump Type', type: 'select', required: true, options: ['Electric', 'Diesel Engine', 'Gas Engine'] },
      { name: 'flow_rate', label: 'Flow Rate', type: 'number', unit: 'LPM', required: true },
      { name: 'head', label: 'Head', type: 'number', unit: 'm', required: true },
      { name: 'power', label: 'Power', type: 'number', unit: 'kW', required: true },
      { name: 'efficiency', label: 'Efficiency', type: 'number', unit: '%', required: true },
      { name: 'speed', label: 'Speed', type: 'number', unit: 'RPM', required: true },
      { name: 'suction_diameter', label: 'Suction Diameter', type: 'number', unit: 'mm', required: true },
      { name: 'discharge_diameter', label: 'Discharge Diameter', type: 'number', unit: 'mm', required: true },
      { name: 'material_construction', label: 'Material Construction', type: 'select', required: true, options: ['Cast Iron', 'Ductile Iron', 'Stainless Steel', 'Bronze'] },
      { name: 'fire_rating', label: 'Fire Rating', type: 'text', required: true },
      { name: 'compliance_standards', label: 'Compliance Standards', type: 'text', required: true },
      { name: 'price', label: 'PRICE', type: 'number', unit: '₹', required: true }
    ]
  },

  'Jockey Pump (Common for Hydrant and Sprinkler)': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'pump_type', label: 'Pump Type', type: 'select', required: true, options: ['Centrifugal', 'Positive Displacement'] },
      { name: 'flow_rate', label: 'Flow Rate', type: 'number', unit: 'LPM', required: true },
      { name: 'head', label: 'Head', type: 'number', unit: 'm', required: true },
      { name: 'power', label: 'Power', type: 'number', unit: 'kW', required: true },
      { name: 'efficiency', label: 'Efficiency', type: 'number', unit: '%', required: true },
      { name: 'speed', label: 'Speed', type: 'number', unit: 'RPM', required: true },
      { name: 'suction_diameter', label: 'Suction Diameter', type: 'number', unit: 'mm', required: true },
      { name: 'discharge_diameter', label: 'Discharge Diameter', type: 'number', unit: 'mm', required: true },
      { name: 'material_construction', label: 'Material Construction', type: 'select', required: true, options: ['Cast Iron', 'Stainless Steel', 'Bronze'] },
      { name: 'fire_rating', label: 'Fire Rating', type: 'text', required: true },
      { name: 'compliance_standards', label: 'Compliance Standards', type: 'text', required: true },
      { name: 'price', label: 'PRICE', type: 'number', unit: '₹', required: true }
    ]
  },

  'Sprinkler Tank (Dedicated / Combined)': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'tank_type', label: 'Tank Type', type: 'select', required: true, options: ['Dedicated', 'Combined', 'Overhead', 'Underground'] },
      { name: 'capacity', label: 'Capacity', type: 'number', unit: 'L', required: true },
      { name: 'working_pressure', label: 'Working Pressure', type: 'number', unit: 'bar', required: true },
      { name: 'test_pressure', label: 'Test Pressure', type: 'number', unit: 'bar', required: true },
      { name: 'material_construction', label: 'Material Construction', type: 'select', required: true, options: ['Mild Steel', 'Stainless Steel', 'FRP', 'RCC'] },
      { name: 'shape', label: 'Shape', type: 'select', required: true, options: ['Cylindrical', 'Rectangular', 'Spherical'] },
      { name: 'coating_type', label: 'Coating Type', type: 'select', required: true, options: ['Epoxy', 'Zinc', 'Paint', 'No Coating'] },
      { name: 'fire_rating', label: 'Fire Rating', type: 'text', required: true },
      { name: 'compliance_standards', label: 'Compliance Standards', type: 'text', required: true },
      { name: 'price', label: 'PRICE', type: 'number', unit: '₹', required: true }
    ]
  },

  // Fire Extinguisher Templates
  'CO₂ Type Fire Extinguisher': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'capacity', label: 'Capacity', type: 'number', unit: 'kg', required: true },
      { name: 'fire_class_rating', label: 'Fire Class Rating', type: 'text', required: true },
      { name: 'operating_temperature', label: 'Operating Temperature', type: 'text', required: true },
      { name: 'discharge_time', label: 'Discharge Time', type: 'number', unit: 'seconds', required: true },
      { name: 'effective_range', label: 'Effective Range', type: 'number', unit: 'm', required: true },
      { name: 'material_and_construction', label: 'Material and Construction', type: 'text', required: true },
      { name: 'compliance_with_standards', label: 'Compliance with Standards', type: 'text', required: true },
      { name: 'price', label: 'PRICE', type: 'number', unit: '₹', required: true }
    ]
  },

  'Water CO₂ Type Fire Extinguisher (Stored Pressure)': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'capacity', label: 'Capacity', type: 'number', unit: 'L', required: true },
      { name: 'fire_class_rating', label: 'Fire Class Rating', type: 'text', required: true },
      { name: 'operating_temperature', label: 'Operating Temperature', type: 'text', required: true },
      { name: 'discharge_time', label: 'Discharge Time', type: 'number', unit: 'seconds', required: true },
      { name: 'effective_range', label: 'Effective Range', type: 'number', unit: 'm', required: true },
      { name: 'material_and_construction', label: 'Material and Construction', type: 'text', required: true },
      { name: 'compliance_with_standards', label: 'Compliance with Standards', type: 'text', required: true },
      { name: 'price', label: 'PRICE', type: 'number', unit: '₹', required: true }
    ]
  },

  'Foam Type Fire Extinguisher (AFFF – Aqueous Film Forming Foam)': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'capacity', label: 'Capacity', type: 'number', unit: 'L', required: true },
      { name: 'fire_class_rating', label: 'Fire Class Rating', type: 'text', required: true },
      { name: 'operating_temperature', label: 'Operating Temperature', type: 'text', required: true },
      { name: 'discharge_time', label: 'Discharge Time', type: 'number', unit: 'seconds', required: true },
      { name: 'effective_range', label: 'Effective Range', type: 'number', unit: 'm', required: true },
      { name: 'material_and_construction', label: 'Material and Construction', type: 'text', required: true },
      { name: 'compliance_with_standards', label: 'Compliance with Standards', type: 'text', required: true },
      { name: 'price', label: 'PRICE', type: 'number', unit: '₹', required: true }
    ]
  },

  'Clean Agent Type Fire Extinguisher (HFC-227ea / FE-36)': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'capacity', label: 'Capacity', type: 'number', unit: 'kg', required: true },
      { name: 'fire_class_rating', label: 'Fire Class Rating', type: 'text', required: true },
      { name: 'operating_temperature', label: 'Operating Temperature', type: 'text', required: true },
      { name: 'discharge_time', label: 'Discharge Time', type: 'number', unit: 'seconds', required: true },
      { name: 'effective_range', label: 'Effective Range', type: 'number', unit: 'm', required: true },
      { name: 'material_and_construction', label: 'Material and Construction', type: 'text', required: true },
      { name: 'compliance_with_standards', label: 'Compliance with Standards', type: 'text', required: true },
      { name: 'price', label: 'PRICE', type: 'number', unit: '₹', required: true }
    ]
  },

  'Class D Powder Extinguisher (for metal fires)': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'capacity', label: 'Capacity', type: 'number', unit: 'kg', required: true },
      { name: 'fire_class_rating', label: 'Fire Class Rating', type: 'text', required: true },
      { name: 'operating_temperature', label: 'Operating Temperature', type: 'text', required: true },
      { name: 'discharge_time', label: 'Discharge Time', type: 'number', unit: 'seconds', required: true },
      { name: 'effective_range', label: 'Effective Range', type: 'number', unit: 'm', required: true },
      { name: 'material_and_construction', label: 'Material and Construction', type: 'text', required: true },
      { name: 'compliance_with_standards', label: 'Compliance with Standards', type: 'text', required: true },
      { name: 'price', label: 'PRICE', type: 'number', unit: '₹', required: true }
    ]
  },

  'K-Class Wet Chemical Extinguisher (for kitchen fires)': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'capacity', label: 'Capacity', type: 'number', unit: 'L', required: true },
      { name: 'fire_class_rating', label: 'Fire Class Rating', type: 'text', required: true },
      { name: 'operating_temperature', label: 'Operating Temperature', type: 'text', required: true },
      { name: 'discharge_time', label: 'Discharge Time', type: 'number', unit: 'seconds', required: true },
      { name: 'effective_range', label: 'Effective Range', type: 'number', unit: 'm', required: true },
      { name: 'material_and_construction', label: 'Material and Construction', type: 'text', required: true },
      { name: 'compliance_with_standards', label: 'Compliance with Standards', type: 'text', required: true },
      { name: 'price', label: 'PRICE', type: 'number', unit: '₹', required: true }
    ]
  },

  'Fire Extinguisher Trolley': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'trolley_type', label: 'Trolley Type', type: 'select', required: true, options: ['Wheeled', 'Portable', 'Stationary'] },
      { name: 'extinguisher_capacity', label: 'Extinguisher Capacity', type: 'number', unit: 'kg/L', required: true },
      { name: 'wheel_type', label: 'Wheel Type', type: 'select', required: true, options: ['Rubber', 'Polyurethane', 'Steel'] },
      { name: 'wheel_count', label: 'Wheel Count', type: 'number', required: true },
      { name: 'material_construction', label: 'Material Construction', type: 'select', required: true, options: ['Mild Steel', 'Stainless Steel', 'Aluminum'] },
      { name: 'finish_type', label: 'Finish Type', type: 'select', required: true, options: ['Powder Coated', 'Painted', 'Galvanized'] },
      { name: 'compliance_standards', label: 'Compliance Standards', type: 'text', required: true },
      { name: 'price', label: 'PRICE', type: 'number', unit: '₹', required: true }
    ]
  },

  'Fire Extinguisher': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'extinguisher_type', label: 'Extinguisher Type', type: 'select', required: true, options: ['ABC Powder', 'CO2', 'Foam', 'Water', 'Clean Agent', 'Class D', 'K-Class'] },
      { name: 'capacity', label: 'Capacity', type: 'number', unit: 'kg/L', required: true },
      { name: 'fire_class_rating', label: 'Fire Class Rating', type: 'text', required: true },
      { name: 'operating_temperature', label: 'Operating Temperature', type: 'text', required: true },
      { name: 'discharge_time', label: 'Discharge Time', type: 'number', unit: 'seconds', required: true },
      { name: 'effective_range', label: 'Effective Range', type: 'number', unit: 'm', required: true },
      { name: 'material_and_construction', label: 'Material and Construction', type: 'text', required: true },
      { name: 'compliance_with_standards', label: 'Compliance with Standards', type: 'text', required: true },
      { name: 'price', label: 'PRICE', type: 'number', unit: '₹', required: true }
    ]
  },

  // Electrical Equipment - Cable Management Templates
  'Cable Tray': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'tray_type', label: 'Tray Type', type: 'select', required: true, options: ['Ladder Type', 'Perforated Type', 'Solid Bottom', 'Wire Mesh', 'Channel Type'] },
      { name: 'width', label: 'Width', type: 'number', unit: 'mm', required: true },
      { name: 'depth', label: 'Depth', type: 'number', unit: 'mm', required: true },
      { name: 'length', label: 'Length', type: 'number', unit: 'm', required: true },
      { name: 'thickness', label: 'Thickness', type: 'number', unit: 'mm', required: true },
      { name: 'material_construction', label: 'Material Construction', type: 'select', required: true, options: ['Galvanized Steel', 'Stainless Steel', 'Aluminum', 'Fiberglass', 'PVC'] },
      { name: 'finish_type', label: 'Finish Type', type: 'select', required: true, options: ['Hot Dip Galvanized', 'Pre-Galvanized', 'Powder Coated', 'Anodized', 'No Finish'] },
      { name: 'load_capacity', label: 'Load Capacity', type: 'number', unit: 'kg/m', required: true },
      { name: 'fire_rating', label: 'Fire Rating', type: 'text', required: true },
      { name: 'compliance_standards', label: 'Compliance Standards', type: 'text', required: true },
      { name: 'price', label: 'PRICE', type: 'number', unit: '₹', required: true }
    ]
  },

  'Cable Ladder': {
    fields: [
      { name: 'model_number', label: 'Model Number', type: 'text', required: true },
      { name: 'ladder_type', label: 'Ladder Type', type: 'select', required: true, options: ['Standard Ladder', 'Heavy Duty Ladder', 'Extra Heavy Duty Ladder', 'Light Duty Ladder'] },
      { name: 'width', label: 'Width', type: 'number', unit: 'mm', required: true },
      { name: 'depth', label: 'Depth', type: 'number', unit: 'mm', required: true },
      { name: 'length', label: 'Length', type: 'number', unit: 'm', required: true },
      { name: 'rung_spacing', label: 'Rung Spacing', type: 'number', unit: 'mm', required: true },
      { name: 'rung_thickness', label: 'Rung Thickness', type: 'number', unit: 'mm', required: true },
      { name: 'side_rail_thickness', label: 'Side Rail Thickness', type: 'number', unit: 'mm', required: true },
      { name: 'material_construction', label: 'Material Construction', type: 'select', required: true, options: ['Galvanized Steel', 'Stainless Steel', 'Aluminum', 'Fiberglass'] },
      { name: 'finish_type', label: 'Finish Type', type: 'select', required: true, options: ['Hot Dip Galvanized', 'Pre-Galvanized', 'Powder Coated', 'Anodized'] },
      { name: 'load_capacity', label: 'Load Capacity', type: 'number', unit: 'kg/m', required: true },
      { name: 'fire_rating', label: 'Fire Rating', type: 'text', required: true },
      { name: 'compliance_standards', label: 'Compliance Standards', type: 'text', required: true },
      { name: 'price', label: 'PRICE', type: 'number', unit: '₹', required: true }
    ]
  }
};

// GET product specifications by product type
router.get('/', async (req, res) => {
  try {
    const { productType } = req.query;
    
    if (!productType) {
      return res.status(400).json({
        success: false,
        error: 'Product type is required'
      });
    }

    const specification = productSpecifications[productType];
    
    if (!specification) {
      return res.status(404).json({
        success: false,
        error: `No specification template found for product type: ${productType}`
      });
    }

    res.json({
      success: true,
      data: specification
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// GET all available product types
router.get('/product-types', async (req, res) => {
  try {
    const productTypes = Object.keys(productSpecifications);
    
    res.json({
      success: true,
      data: productTypes
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router; 