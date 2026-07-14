// Minimal backend: serves the built React app.
// A portfolio doesn't need a database — this is just for deploying
// the production build (e.g. on Render). Vercel/Netlify don't need it.
//
// Usage:
//   1. In the project root:  npm run build   (creates ../dist)
//   2. In this folder:       npm install && npm start
//   3. Open http://localhost:3000

import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3000;

const distPath = path.join(__dirname, "..", "dist");
app.use(express.static(distPath));

// Health check (useful for hosting platforms)
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", name: "jai-portfolio" });
});

// All other routes → React app
app.get("*", (req, res) => {
  res.sendFile(path.join(distPath, "index.html"));
});

app.listen(PORT, () => {
  console.log(`Portfolio running at http://localhost:${PORT}`);
});
