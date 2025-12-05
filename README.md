# System Analyzer Dashboard

A modern UI/UX interface for the System Analyzer project with NIRD (Numérique Inclusif, Responsable et Durable) scoring.

## Features

- 🎨 Modern blue-themed UI using shadcn/ui components
- 📊 NIRD Score visualization with detailed breakdowns
- 💻 Software inventory with search functionality
- 🖥️ Hardware specifications display
- 🔄 Real-time system scanning
- 📱 Responsive design

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- Python 3.8+
- pip

### Installation

1. **Install Python dependencies** (if not already installed):
   ```bash
   cd ../Analyser
   pip install -r requirements.txt
   pip install fastapi uvicorn
   ```

2. **Install Node.js dependencies**:
   ```bash
   npm install
   ```

### Running the Application

You need to run both the Python API server and the Electron app:

#### Terminal 1 - Start Python API Server
```bash
cd ../Analyser
python api_server.py
```

The API will be available at `http://localhost:8000`
API docs at `http://localhost:8000/docs`

#### Terminal 2 - Start Electron App
```bash
npm run dev
```

The app will open automatically in Electron.

## Usage

1. **First Scan**: Click "Start Scan" to analyze your system
2. **View Results**: Navigate through tabs to see:
   - Overview: Key metrics at a glance
   - NIRD Score: Detailed scoring breakdown
   - Software: Complete software inventory
   - Hardware: System specifications
3. **Refresh**: Click "Refresh Scan" to update data

## API Endpoints

- `GET /api/scan/status` - Check if scan data exists
- `GET /api/scan/latest` - Get latest scan results
- `POST /api/scan/trigger` - Trigger new system scan
- `GET /api/nird/score` - Get NIRD score data
- `GET /api/software` - Get software scan data
- `GET /api/hardware` - Get hardware scan data

## Theme

The application uses a modern blue color palette:
- Primary: Ocean Blue (#3B82F6)
- Accent: Cyan (#06B6D4)
- Background: Light Gray with blue tint

## Tech Stack

### Frontend
- React 19
- Vite 7
- Electron
- shadcn/ui (Tailwind CSS)
- Axios for API calls
- Lucide React icons

### Backend
- FastAPI
- Python 3
- System scanners (Windows)
- NIRD scoring algorithms

## Project Structure

```
Odin/
├── src/
│   ├── components/
│   │   ├── Dashboard.jsx      # Main dashboard
│   │   ├── NirdScoreCard.jsx  # NIRD score visualization
│   │   ├── SoftwareTable.jsx  # Software inventory
│   │   ├── HardwareSpecs.jsx  # Hardware display
│   │   └── ScanControl.jsx    # Scan control panel
│   ├── services/
│   │   └── api.js             # API service layer
│   └── App.jsx
└── electron/
    └── main.cjs               # Electron main process

Analyser/
├── api_server.py              # FastAPI server
└── src/                       # Analysis modules
```

## Development

- Hot reload enabled for both React and Electron
- API documentation available at `/docs` endpoint
- Scan data cached in JSON files

