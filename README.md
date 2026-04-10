# StackDekho — Indian Startup Tech Stack Advisor

## Project Structure

```
stackdekho/
├── index.html   ← Page structure (HTML only, no inline styles/scripts)
├── style.css    ← All styling
├── data.js      ← All stack recommendation data
├── app.js       ← All interaction logic and rendering
└── .vscode/
    └── settings.json
```

## How to Run

### Option A — VS Code + Live Server (recommended)
1. Open this folder in VS Code (`File → Open Folder`)
2. Install the **Live Server** extension by Ritwick Dey (if not already installed)
3. Right-click `index.html` in the Explorer → **"Open with Live Server"**
4. Opens at `http://127.0.0.1:5500`

### Option B — Just open the file
- Double-click `index.html` in Windows Explorer or macOS Finder
- Opens directly in your default browser — no server needed

## Does this need a backend or database?
**No.** Zero dependencies:
- No Node.js / npm
- No server
- No database
- No API calls
- All data lives in `data.js` as a plain JavaScript object
- All logic runs in your browser via `app.js`

## How to extend it
- **Add a new sector:** Add a new key to `STACKS` in `data.js`, add a button in `index.html`, add a label in `SECTOR_LABELS` in `app.js`
- **Change styles:** Edit `style.css`
- **Change logic:** Edit `app.js`
- **Change content:** Edit `data.js`
