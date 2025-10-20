# 🏠 Mini Property Listing Dashboard

A modern React + TypeScript application with json-server API for managing property listings. Features a clean, responsive UI with filtering, search, and modal dialogs.

![Property Dashboard](screenshots/property-listings.png)

## ✨ Features

- **Property Grid**: Display properties in responsive card layout
- **Filter & Search**: Filter by type and search by name/location
- **Add Properties**: Modal form to add new properties
- **View Details**: Detailed property view with images
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Modern UI**: Clean design with smooth animations

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/hotel-listing.git
cd hotel-listing

# Install dependencies
npm install

# Start development servers
npm run dev
```

- **Frontend**: http://localhost:5173
- **API**: http://localhost:5174

## 📁 Project Structure

```
src/
├── App.tsx          # Main application component
├── api.ts           # API client functions
├── types.ts         # TypeScript type definitions
├── main.tsx         # Application entry point
└── styles.css       # Global styles

db.json              # Mock database
routes.json          # API route configuration
```

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Custom CSS with modern design system
- **API**: json-server for mock REST API
- **Icons**: Emoji icons for visual elements

## 📸 Screenshots

- [Property Listings](screenshots/property-listings.png)
- [Add Property Form](screenshots/add-property-form.png)
- [Property Details](screenshots/property-details.png)

## 🔧 API Endpoints

- `GET /api/properties` - Fetch all properties
- `POST /api/properties` - Create new property

## 📝 Development

```bash
# Install dependencies
npm install

# Run frontend + API together
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🎯 Requirements Met

✅ Fetch properties from mock API  
✅ Display properties in card layout  
✅ Filter by property type  
✅ Search by name/location  
✅ Add new properties via form  
✅ View property details in modal  
✅ Responsive design  
✅ Modern UI matching provided screenshot  

## 📄 License

MIT License - feel free to use this project for learning and development.
