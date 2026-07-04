# PC Value Model

A WIP static web app for comparing PC builds by workload-weighted performance-per-price, with the intended functionalities described below.

## What it does

- Compares builds using a modular formula:

  `Pᵢ = ∏w [ CPUᵢ,w^c · GPUᵢ,w^g · RAMᵢ,w^r · VRAMᵢ,w^v · IOᵢ,w^d · SUSTAINᵢ,w^s · LIMITᵢ,w ]^Ww`

- Uses Amdahl-style CPU scaling:

  `CPUᵢ,w = 1 / ((1-pw)/Sᵢ + pw/Mᵢ) · Kᵢ^kw · Hᵢ^hw`

- Scores gaming, compile/productivity, render/encode, and VM/multitasking.
- Defaults to a neutral profile: 50% gaming and 50% workstation aggregate.
- Treats RAM and VRAM as threshold variables rather than linear “more is always faster” multipliers.
- Splits active SSD performance/capacity from archive storage.
- Treats platform, power, thermals, BIOS, and PCIe constraints as penalties rather than performance bonuses.
- Falls back to the CPU's iGPU when no discrete GPU is selected and the CPU has an iGPU.
- Includes the three builds from the discussion as sample data.

## How to run

Open `index.html` in a browser.

For deployment, upload the folder to GitHub Pages, Netlify, Vercel, or any static host.

## PCPartPicker import note

This MVP runs entirely in the browser. It does not scrape PCPartPicker pages server-side. Paste a copied PCPartPicker parts table or exported text into the importer, then review the parsed fields manually.

For a production app, use one of these approaches:

1. Ask users to paste/export the parts table.
2. Build a browser extension that reads the page with the user's consent.
3. Add a backend only if you have a compliant data-source/API arrangement.

## Data caveat

The bundled benchmark database is a starter reference only. Replace `CPU_DB`, `GPU_DB`, and `IGPU_DB` in `app.js` with maintained benchmark data before treating the output as production-grade.
