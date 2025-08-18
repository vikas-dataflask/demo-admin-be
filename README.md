# MEP Design Automation - Backend API

A Node.js/Express backend for MEP (Mechanical, Electrical, Plumbing) design data management.

## 🚀 Features

- **CRUD Operations**: Full Create, Read, Update, Delete support for all entities
- **Relational Data**: Proper foreign key relationships between entities
- **Data Validation**: Mongoose schema validation with custom rules
- **RESTful API**: Clean, consistent API endpoints
- **Error Handling**: Comprehensive error handling and responses
- **CORS Support**: Cross-origin resource sharing enabled

## 📊 Database Schema

### Entities

1. **BuildingCategory** - Building classifications (Healthcare, Commercial, etc.)
2. **BuildingType** - Specific building types (Hospital, Office, etc.)
3. **Floor** - Building floors with usage and area data
4. **Room** - Room types with specifications and requirements
5. **EngineeringService** - MEP services (Lighting, HVAC, etc.)
6. **EngineeringCalculationParameter** - Design parameters for calculations

### Relationships

- BuildingType → BuildingCategory (Many-to-One)
- Floor → BuildingType (Many-to-One)
- Room → BuildingType, Floor (Many-to-One)
- EngineeringService → Room (Many-to-Many)
- EngineeringCalculationParameter → BuildingType, Room (Many-to-One)

## 🛠️ Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment:**
   ```bash
   cp env.example .env
   # Edit .env with your MongoDB URI
   ```

3. **Seed the database:**
   ```bash
   npm run seed
   ```

4. **Start the server:**
   ```bash
   npm start
   # or for development
   npm run dev
   ```

## 📡 API Endpoints

### Building Categories
- `GET /api/building-categories` - Get all categories
- `POST /api/building-categories` - Create new category
- `GET /api/building-categories/:id` - Get single category
- `PUT /api/building-categories/:id` - Update category
- `DELETE /api/building-categories/:id` - Delete category

### Building Types
- `GET /api/building-types` - Get all building types
- `GET /api/building-types/category/:categoryId` - Get by category
- `POST /api/building-types` - Create new building type
- `GET /api/building-types/:id` - Get single building type
- `PUT /api/building-types/:id` - Update building type
- `DELETE /api/building-types/:id` - Delete building type

### Floors
- `GET /api/floors` - Get all floors
- `GET /api/floors/building/:buildingTypeId` - Get by building type
- `POST /api/floors` - Create new floor
- `GET /api/floors/:id` - Get single floor
- `PUT /api/floors/:id` - Update floor
- `DELETE /api/floors/:id` - Delete floor

### Rooms
- `GET /api/rooms` - Get all rooms
- `GET /api/rooms/building/:buildingTypeId` - Get by building type
- `GET /api/rooms/floor/:floorId` - Get by floor
- `POST /api/rooms` - Create new room
- `GET /api/rooms/:id` - Get single room
- `PUT /api/rooms/:id` - Update room
- `DELETE /api/rooms/:id` - Delete room

### Engineering Services
- `GET /api/engineering-services` - Get all services
- `POST /api/engineering-services` - Create new service
- `GET /api/engineering-services/:id` - Get single service
- `PUT /api/engineering-services/:id` - Update service
- `DELETE /api/engineering-services/:id` - Delete service

### Engineering Parameters
- `GET /api/engineering-parameters` - Get all parameters
- `GET /api/engineering-parameters/city/:city` - Get by city
- `GET /api/engineering-parameters/service/:service` - Get by service
- `GET /api/engineering-parameters/building/:buildingTypeId` - Get by building type
- `POST /api/engineering-parameters` - Create new parameter
- `GET /api/engineering-parameters/:id` - Get single parameter
- `PUT /api/engineering-parameters/:id` - Update parameter
- `DELETE /api/engineering-parameters/:id` - Delete parameter

## 🔧 Response Format

All API responses follow this format:

```json
{
  "success": true,
  "data": { ... },
  "message": "Optional message"
}
```

Error responses:

```json
{
  "success": false,
  "error": "Error message"
}
```

## 🗄️ Database Models

### BuildingCategory
```javascript
{
  name: String (required, unique),
  description: String,
  timestamps: true
}
```

### BuildingType
```javascript
{
  name: String (required, unique),
  category_id: ObjectId (ref: BuildingCategory),
  description: String,
  timestamps: true
}
```

### Floor
```javascript
{
  building_type_id: ObjectId (ref: BuildingType),
  floor_name: String (required),
  typical_usage: String,
  floor_area_sqm: Number,
  timestamps: true
}
```

### Room
```javascript
{
  building_type_id: ObjectId (ref: BuildingType),
  floor_id: ObjectId (ref: Floor),
  name: String (required),
  typical_area_sqm: Number,
  occupancy_density: Number,
  ventilation_type: String (enum),
  daylight_requirement: String (enum),
  timestamps: true
}
```

### EngineeringService
```javascript
{
  name: String (required, unique),
  applicable_to_room_types: [ObjectId] (ref: Room),
  notes: String,
  timestamps: true
}
```

### EngineeringCalculationParameter
```javascript
{
  city: String (required),
  building_type_id: ObjectId (ref: BuildingType),
  room_type_id: ObjectId (ref: Room),
  service: String (enum),
  lux_level: Number,
  ach: Number,
  equipment_load_kw: Number,
  sensible_load_kw: Number,
  latent_load_kw: Number,
  water_demand_lph: Number,
  power_density_wsqm: Number,
  diversity_factor: Number,
  fixture_type: String,
  cooling_type: String,
  timestamps: true
}
```

## 🚀 Development

- **Port**: 3001 (configurable via .env)
- **Database**: MongoDB with Mongoose ODM
- **Validation**: Built-in Mongoose validation
- **CORS**: Enabled for frontend integration
- **Error Handling**: Global error handler with proper HTTP status codes

## 📝 Environment Variables

```env
PORT=3001
MONGODB_URI=mongodb://localhost:27017/mep_design
```

## 🔍 Health Check

Visit `http://localhost:3001/health` to check if the API is running. 