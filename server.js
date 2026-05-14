// =============================================================================
// PEG 80 CONTRIBUTIONS SERVER
// =============================================================================
// One Express server that:
//   - serves a mobile-first form at /jim, /sisters, /kids, /grandkids
//   - accepts submissions at POST /api/submit (text answers + photos)
//   - stores responses in a JSON file, files on disk
//   - admin view at /admin?key=ADMIN_SECRET (env var, default: peg80admin)
//
// Pure JS — no native compile, fast install on any machine with Node 18+.

const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const questions = require("./questions");

const PORT = process.env.PORT || 3456;
const ADMIN_SECRET = process.env.ADMIN_SECRET || "peg80admin";
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, "data");
const UPLOADS_DIR = path.join(DATA_DIR, "uploads");
const DB_FILE = path.join(DATA_DIR, "submissions.json");

fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(UPLOADS_DIR, { recursive: true });

// ---- Simple JSON storage ----
function loadDb() {
  if (!fs.existsSync(DB_FILE)) return { submissions: [], nextId: 1 };
  try {
    return JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
  } catch (e) {
    console.error("Could not parse db file, starting fresh:", e.message);
    return { submissions: [], nextId: 1 };
  }
}
function saveDb(db) {
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
}

// ---- Multer for uploads ----
const storage = multer.diskStorage({
  destination: UPLOADS_DIR,
  filename: (req, file, cb) => {
    const safe = file.originalname.replace(/[^a-zA-Z0-9._-]/g, "_");
    cb(null, `${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${safe}`);
  },
});
const upload = multer({
  storage,
  limits: { fileSize: 25 * 1024 * 1024, files: 15 },
});

// ---- App ----
const app = express();
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));
app.use(express.static(path.join(__dirname, "public")));

const VALID_GROUPS = Object.keys(questions);
for (const g of VALID_GROUPS) {
  app.get(`/${g}`, (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
  });
}

app.get("/api/config/:group", (req, res) => {
  const g = req.params.group;
  if (!VALID_GROUPS.includes(g)) return res.status(404).json({ error: "unknown group" });
  res.json(questions[g]);
});

app.post("/api/submit", upload.any(), (req, res) => {
  try {
    const { group, name, answers } = req.body;
    if (!group || !name) return res.status(400).json({ error: "missing group or name" });
    if (!VALID_GROUPS.includes(group)) return res.status(400).json({ error: "unknown group" });

    let parsedAnswers = {};
    try {
      parsedAnswers = JSON.parse(answers || "{}");
    } catch (e) {
      return res.status(400).json({ error: "answers must be valid JSON" });
    }

    const db = loadDb();
    const files = (req.files || []).map(f => {
      const [kind, qid] = f.fieldname.split("_");
      return {
        kind,
        question_id: qid || null,
        filename: f.filename,
        original_name: f.originalname,
        mime_type: f.mimetype,
        size: f.size,
      };
    });

    const submission = {
      id: db.nextId++,
      group_slug: group,
      name,
      submitted_at: new Date().toISOString(),
      answers: parsedAnswers,
      files,
    };
    db.submissions.unshift(submission);
    saveDb(db);

    res.json({ ok: true, id: submission.id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "internal error", detail: err.message });
  }
});

// ---- Admin ----
function adminAuth(req, res, next) {
  const key = req.query.key || req.headers["x-admin-key"];
  if (key !== ADMIN_SECRET) return res.status(401).send("Unauthorized — append ?key=YOUR_SECRET");
  next();
}

app.get("/admin", adminAuth, (req, res) => {
  res.sendFile(path.join(__dirname, "public", "admin.html"));
});

app.get("/admin/api/submissions", adminAuth, (req, res) => {
  const db = loadDb();
  res.json({ submissions: db.submissions });
});

app.get("/admin/uploads/:filename", adminAuth, (req, res) => {
  const safe = req.params.filename.replace(/\.\./g, "");
  res.sendFile(path.join(UPLOADS_DIR, safe));
});

app.get("/", (req, res) => {
  res.send(`
    <html><body style="font-family:system-ui;max-width:600px;margin:60px auto;padding:0 20px;color:#2a1a0f;">
      <h1>Peggie's 80th — Contributions</h1>
      <p>This is a private form. If you've been sent a link, please open it directly on your phone.</p>
      <p style="color:#888;font-size:13px;">Available group links: ${VALID_GROUPS.map((g) => `<a href="/${g}">/${g}</a>`).join(" · ")}</p>
      <p style="color:#888;font-size:13px;">Admin: <a href="/admin?key=${ADMIN_SECRET}">/admin</a></p>
    </body></html>
  `);
});

const server = app.listen(PORT, () => {
  console.log("");
  console.log("============================================");
  console.log("  Peg 80 form server is running!");
  console.log("============================================");
  console.log(`  Open: http://localhost:${PORT}`);
  console.log(`  Or test groups directly:`);
  for (const g of VALID_GROUPS) console.log(`    http://localhost:${PORT}/${g}`);
  console.log(`  Admin: http://localhost:${PORT}/admin?key=${ADMIN_SECRET}`);
  console.log("");
  console.log("  Press Ctrl+C to stop.");
  console.log("============================================");
});

server.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    console.error("");
    console.error(`  Port ${PORT} is already in use.`);
    console.error("  Another copy of this server may still be running.");
    console.error("  Close it (or run start.command again — it clears the port first).");
    console.error("");
    process.exit(1);
  } else {
    throw err;
  }
});
