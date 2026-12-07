# TensorFlow.js Teachable Machine Model Directory

Place your exported **Teachable Machine Image Model** (TensorFlow.js format) files directly inside this folder:

- `model.json`
- `metadata.json`
- `weights.bin`

## Expected Class Labels
Train your Teachable Machine project with these 7 classes:

1. `Plastic`
2. `Paper`
3. `Cardboard`
4. `Glass`
5. `Metal`
6. `Organic Waste`
7. `E-Waste`

## How WasteWise AI Loads the Model
WasteWise AI loads the model lazily at runtime from:
`${import.meta.env.BASE_URL}models/wastewise/model.json`

This guarantees compatibility both locally (`npm run dev`) and on GitHub Pages (`/wastewise-ai/`).
If these files are not yet added, the scanner safely displays a clear configuration notice instead of generating fake predictions.
