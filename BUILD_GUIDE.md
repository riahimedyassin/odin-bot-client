# Building Odin Electron App with Bundled API Server

This guide explains how to build the Odin Electron application with the Python API server bundled inside.

## Prerequisites

1. **Node.js** (v18 or higher)
2. **Python** (v3.9 or higher)
3. **PyInstaller** for creating Python executable

## Step 1: Install Python Dependencies

```bash
cd Analyser
pip install pyinstaller
pip install -r requirements.txt
```

## Step 2: Build the API Server Executable

```bash
cd Analyser
python build_exe.py
```

This will create `api_server.exe` in the `Analyser/dist/` folder.

## Step 3: Install Electron Dependencies

```bash
cd ../Odin
npm install
```

## Step 4: Build the Electron App

```bash
npm run dist
```

This will:
- Build the React frontend
- Bundle the API server executable
- Create an installer in the `release/` folder

## Step 5: Install the Application

Navigate to `Odin/release/` and run the installer.

## Development Mode

For development (without building executables):

```bash
# Terminal 1 - Run API server
cd Analyser
python api_server.py

# Terminal 2 - Run Electron app
cd Odin
npm run dev
```

## File Structure After Build

```
Odin/
├── release/
│   └── Odin System Analyzer Setup.exe  # Installer
└── ...

When installed, the app structure will be:
Program Files/Odin System Analyzer/
├── Odin System Analyzer.exe
└── resources/
    └── api_server/
        └── api_server.exe
```

## Troubleshooting

### API Server Not Starting

If the API server doesn't start automatically:
1. Check the Electron console for errors
2. Verify `api_server.exe` exists in the resources folder
3. Check Windows Firewall settings

### Port Already in Use

If port 8000 is in use:
- Close any running instances of the API server
- Change the port in `api_server.py` (line with `uvicorn.run`)

### Build Errors

If PyInstaller fails:
- Ensure all dependencies are installed: `pip install -r requirements.txt`
- Check for missing imports in the error message
- Add them to `build_exe.py` under `--hidden-import`

## Environment Variables

The application uses these environment variables (from `.env`):
- `OPENAI_API_KEY` - Required for AI features
- `TAVILY_API_KEY` - Required for web search features

Make sure to set these before running in production.
