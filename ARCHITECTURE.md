# MEP Design API - MCR Architecture Documentation

## 🏗️ Architecture Overview

This backend has been refactored to follow the **MCR (Models, Controllers, Routes)** architecture pattern, providing clean separation of concerns and improved maintainability.

## 📁 Folder Structure

```
server/
├── controllers/           # Business logic and request handling
│   ├── buildingCategory.controller.js
│   ├── buildingType.controller.js
│   ├── floor.controller.js
│   ├── room.controller.js
│   ├── engineeringDiscipline.controller.js
│   ├── engineeringSubCategory.controller.js
│   └── location.controller.js
├── models/               # Mongoose schemas and data models
│   ├── BuildingCategory.js
│   ├── BuildingType.js
│   ├── Floor.js
│   ├── Room.js
│   ├── EngineeringDiscipline.js
│   ├── EngineeringSubCategory.js
│   └── Location.js
├── routes/               # API route definitions
│   ├── buildingCategory.routes.js
│   ├── buildingType.routes.js
│   ├── floor.routes.js
│   ├── room.routes.js
│   ├── engineeringDiscipline.routes.js
│   ├── engineeringSubCategory.routes.js
│   └── location.routes.js
├── config/               # Configuration files
│   └── db.js
├── middlewares/          # Custom middleware
│   └── errorHandler.js
├── utils/                # Utility functions
│   └── helpers.js
├── app.js                # Main application setup
└── server.js             # Server entry point
```

## 🔄 MCR Pattern Explanation

### **Models** (`/models/`)
- **Purpose**: Define data structure and validation rules
- **Responsibility**: Mongoose schemas, field validation, relationships
- **Example**: `BuildingCategory.js` defines the building category schema

### **Controllers** (`/controllers/`)
- **Purpose**: Handle business logic and request/response processing
- **Responsibility**: Data validation, database operations, response formatting
- **Example**: `buildingCategory.controller.js` contains CRUD operations

### **Routes** (`/routes/`)
- **Purpose**: Define API endpoints and HTTP methods
- **Responsibility**: Route mapping, middleware integration
- **Example**: `buildingCategory.routes.js` maps HTTP methods to controller functions

## 🚀 API Endpoints

### Building Categories
```
GET    /api/building-categories     # Get all categories
POST   /api/building-categories     # Create new category
GET    /api/building-categories/:id # Get category by ID
PUT    /api/building-categories/:id # Update category
DELETE /api/building-categories/:id # Delete category
```

### Building Types
```
GET    /api/building-types                    # Get all (hierarchical)
GET    /api/building-types/flat              # Get all (flat list)
GET    /api/building-types/category/:id      # Get by category
POST   /api/building-types                   # Create new type
GET    /api/building-types/:id               # Get by ID
PUT    /api/building-types/:id               # Update type
DELETE /api/building-types/:id               # Delete type
```

### Floors
```
GET    /api/floors                           # Get all (hierarchical)
GET    /api/floors/flat                      # Get all (flat list)
GET    /api/floors/building-type/:id         # Get by building type
POST   /api/floors                           # Create new floor
GET    /api/floors/:id                       # Get by ID
PUT    /api/floors/:id                       # Update floor
DELETE /api/floors/:id                       # Delete floor
```

### Rooms
```
GET    /api/rooms                            # Get all (hierarchical)
GET    /api/rooms/flat                       # Get all (flat list)
GET    /api/rooms/building-type/:id          # Get by building type
GET    /api/rooms/floor/:id                  # Get by floor
POST   /api/rooms                            # Create new room
GET    /api/rooms/:id                        # Get by ID
PUT    /api/rooms/:id                        # Update room
DELETE /api/rooms/:id                        # Delete room
```

### Engineering Disciplines
```
GET    /api/engineering-disciplines          # Get all disciplines
POST   /api/engineering-disciplines          # Create new discipline
GET    /api/engineering-disciplines/:id      # Get by ID
PUT    /api/engineering-disciplines/:id      # Update discipline
DELETE /api/engineering-disciplines/:id      # Delete discipline
```

### Engineering SubCategories
```
GET    /api/engineering-subcategories                    # Get all
GET    /api/engineering-subcategories/discipline/:id     # Get by discipline
POST   /api/engineering-subcategories                    # Create new
GET    /api/engineering-subcategories/:id                # Get by ID
PUT    /api/engineering-subcategories/:id                # Update
DELETE /api/engineering-subcategories/:id                # Delete
```

### Locations
```
GET    /api/locations                        # Get all locations
POST   /api/locations                        # Create new location
GET    /api/locations/:id                    # Get by ID
PUT    /api/locations/:id                    # Update location
DELETE /api/locations/:id                    # Delete location
```

## 🛠️ Key Features

### **1. Consistent Response Format**
All endpoints return standardized responses:
```javascript
// Success Response
{
  "success": true,
  "data": {...}
}

// Error Response
{
  "success": false,
  "error": "Error message"
}
```

### **2. Comprehensive Validation**
- **Required Fields**: Validated in controllers
- **Relationship Validation**: Ensures data integrity
- **Mongoose Validation**: Schema-level validation

### **3. Hierarchical Data Support**
- **Building Types**: Grouped by category
- **Floors**: Grouped by building type
- **Rooms**: Grouped by floor and building type

### **4. Error Handling**
- **Global Error Handler**: Catches all unhandled errors
- **Validation Errors**: Proper error messages
- **404 Handler**: Route not found responses

### **5. Database Operations**
- **Population**: Automatic relationship loading
- **Sorting**: Consistent data ordering
- **Filtering**: Query parameter support

## 🔧 Configuration

### **Database Connection** (`config/db.js`)
```javascript
const connectDB = async () => {
  const conn = await mongoose.connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
  console.log('✅ Connected to MongoDB');
};
```

### **Error Handling** (`middlewares/errorHandler.js`)
- Mongoose validation errors
- Duplicate key errors
- Invalid ObjectId errors
- Generic error handling

### **Utility Functions** (`utils/helpers.js`)
- Response formatting
- Query sanitization
- ObjectId validation
- Pagination helpers

## 🚀 Getting Started

### **1. Install Dependencies**
```bash
npm install
```

### **2. Environment Setup**
```bash
cp env.example .env
# Edit .env with your MongoDB URI
```

### **3. Start Server**
```bash
node server.js
```

### **4. Health Check**
```bash
curl http://localhost:3001/health
```

## 📊 API Testing

### **Health Check**
```bash
curl http://localhost:3001/health
```

### **Get Building Categories**
```bash
curl http://localhost:3001/api/building-categories
```

### **Create Building Category**
```bash
curl -X POST http://localhost:3001/api/building-categories \
  -H "Content-Type: application/json" \
  -d '{"name": "Commercial", "description": "Commercial buildings"}'
```

## 🔄 Migration from Legacy

### **Completed Refactoring**
- ✅ Building Categories
- ✅ Building Types
- ✅ Floors
- ✅ Rooms
- ✅ Engineering Disciplines
- ✅ Engineering SubCategories
- ✅ Locations

### **Pending Refactoring** (Legacy Routes)
- 🔄 Engineering Services
- 🔄 Engineering Calculations
- 🔄 Products
- 🔄 Manufacturers
- 🔄 Product Specifications

## 🎯 Benefits of MCR Architecture

### **1. Separation of Concerns**
- **Models**: Data structure and validation
- **Controllers**: Business logic
- **Routes**: API endpoint definitions

### **2. Maintainability**
- Clear file organization
- Easy to locate and modify code
- Consistent patterns across modules

### **3. Scalability**
- Easy to add new features
- Modular structure supports growth
- Reusable components

### **4. Testing**
- Controllers can be unit tested
- Routes can be integration tested
- Clear boundaries for testing

### **5. Documentation**
- Self-documenting structure
- Clear API endpoint definitions
- Consistent response formats

## 🔮 Future Enhancements

### **1. Authentication & Authorization**
- JWT middleware
- Role-based access control
- User management

### **2. Advanced Features**
- Pagination support
- Search and filtering
- Bulk operations
- Data export/import

### **3. Performance**
- Caching layer
- Database indexing
- Query optimization

### **4. Monitoring**
- Request logging
- Performance metrics
- Error tracking

---

**Architecture**: MCR (Models, Controllers, Routes)  
**Version**: 1.0.0  
**Status**: ✅ Refactored and Tested 