# Quick Start Guide

## 🚀 Running the System Analyzer Dashboard

### Option 1: Using the Start Script (Windows)
Simply double-click `start.bat` in the Odin folder. This will:
1. Start the Python API server in a new window
2. Start the Electron app automatically

### Option 2: Manual Start

**Step 1:** Open a terminal and start the API server
```bash
cd ../Analyser
python api_server.py
```

**Step 2:** Open another terminal and start the app
```bash
cd ../Odin
npm run dev
```

## 📊 Using the Dashboard

1. **Initial Scan**
   - Click the "Start Scan" button
   - Wait 30-60 seconds for the scan to complete
   - The scan will analyze all installed software and hardware

2. **View Results**
   - **Overview Tab**: See key metrics at a glance
   - **NIRD Score Tab**: Detailed scoring breakdown with visual charts
   - **Software Tab**: Browse all installed applications with search
   - **Hardware Tab**: View complete system specifications

3. **Refresh Data**
   - Click "Refresh Scan" to update with latest system state
   - Previous scans are cached for quick access

## 🎨 Features

### NIRD Score Breakdown
- **Software Freedom**: Open source percentage, OS openness, privacy
- **Hardware Sustainability**: Age factor, energy efficiency, repairability
- **Digital Sobriety**: Resource efficiency, carbon footprint
- **Digital Inclusion**: Accessibility, hardware compatibility
- **Interoperability**: Open formats, protocols, data exportability

### Software Inventory
- Search through all installed applications
- View vendor information and versions
- See installation dates
- Sort and filter results

### Hardware Specifications
- CPU details with cores and threads
- RAM capacity and type
- GPU information with VRAM
- Storage devices and capacity
- System manufacturer and model

## 🔧 Troubleshooting

### API Server Won't Start
- Ensure Python 3.8+ is installed
- Install required packages: `pip install fastapi uvicorn`
- Check if port 8000 is available

### Electron App Won't Start
- Run `npm install` to ensure all dependencies are installed
- Check if port 5173 is available
- Clear cache: `npm run dev --force`

### No Scan Data Showing
- Make sure the API server is running (check http://localhost:8000)
- Click "Start Scan" to perform initial scan
- Check browser console for errors

### CORS Errors
- The API server is configured to allow localhost:5173
- Make sure both servers are running on default ports

## 📝 Notes

- First scan takes 30-60 seconds
- Subsequent scans use cached data when available
- NIRD score is recalculated with each complete scan
- All data is stored locally in JSON files
