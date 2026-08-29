# AMVI Intelligence V8 — Evidence PYQ Layer

This build keeps the V7 foundation and adds the first real question-number-level evidence layer.

## Important integrity rule
- Official APPSC PDFs are the source of truth.
- The app does not copy the full historical question text into the database.
- 2019 question-number records are analytical tags derived from the official APPSC final-key PDFs.
- 2023 and 2026 remain source-verified until their question-level extraction/tagging pass is completed.
- Topic counts are analytical, not APPSC-issued weightage.

## Run

```powershell
npm install
npm run dev
```

## Production

```powershell
npm run build
npm start
```

## V8 changes
- Added `data/pyqAnalysis.js` with 300 question-number records for the 2019 AMVI Paper I + Paper II evidence layer.
- Tracks deleted questions separately.
- Added 2019 topic distribution and question index UI.
- Added source links to official APPSC PDFs.
- Removed the low-quality GSV placeholder question block and replaced it with 47 additional original Paper-I practice questions.
- Preserved the hydration-safe theme initialization.
- Added ES module configuration.
