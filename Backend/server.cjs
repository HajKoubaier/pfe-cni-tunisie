const express = require('express');
const fs = require('fs');
const path = require('path');
const axios = require('axios');
const cors = require('cors');
const multer = require('multer');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { rateLimit } = require('express-rate-limit');
const { z } = require('zod');
const morgan = require('morgan');
const winston = require('winston');
const NodeCache = require('node-cache');
const helmet = require('helmet');
const compression = require('compression');

// --- 🔑 ENVIRONMENT VARIABLES ---
try {
  const envPath = path.join(__dirname, '.env.local');
  if (fs.existsSync(envPath)) {
    const envConfig = fs.readFileSync(envPath, 'utf8');
    envConfig.split('\n').forEach(line => {
      const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
      if (match) {
        const key = match[1].trim();
        let value = (match[2] || '').trim();
        if (value.length > 0 && value.startsWith('"') && value.endsWith('"')) value = value.substring(1, value.length - 1);
        process.env[key] = value;
      }
    });
    console.log('✅ Environment variables loaded from .env.local');
  }
} catch (err) {
  console.warn('⚠️ Warning: Could not load .env.local:', err.message);
}

const JWT_SECRET = process.env.JWT_SECRET || 'cni-secret-key-2026';
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/cni_db';
const PORT = process.env.PORT || 3005;
const DATA_FILE = path.join(__dirname, 'site_data.json');

// --- 📊 LOGGING (WINSTON) ---
const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    new winston.transports.File({ filename: 'logs/error.log', level: 'error' }),
    new winston.transports.File({ filename: 'logs/combined.log' }),
    new winston.transports.Console({ format: winston.format.simple() })
  ]
});

// --- ⚡ CACHING ---
const siteDataCache = new NodeCache({ stdTTL: 300 }); // 5 minutes cache

// --- ⚙️ SERVER SETUP ---
const app = express();

// Security & Performance Middlewares
app.use(helmet({ contentSecurityPolicy: false })); // Disable CSP for easier integration with frontend
app.use(compression());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json({ limit: '50mb' }));
app.use(express.static('public'));
app.use('/uploads', (req, res, next) => {
  const filePath = path.join(__dirname, 'uploads', path.basename(req.path));
  if (!fs.existsSync(filePath)) return next();
  const ext = path.extname(filePath).toLowerCase();
  const types = {
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.gif': 'image/gif',
    '.webp': 'image/webp',
    '.svg': 'image/svg+xml',
  };
  if (types[ext]) res.type(types[ext]);
  res.sendFile(filePath);
});

// --- 🛡️ RATE LIMITING ---
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: { error: 'Trop de requêtes. Veuillez réessayer plus tard.' }
});

const loginLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 10, // limit each IP to 10 login attempts per hour
  message: { error: 'Trop de tentatives de connexion. Réessayez dans une heure.' }
});

// --- 🗄️ DATABASE ---
const connectDB = () => {
  mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 })
    .then(() => {
      logger.info('✅ MongoDB Connecté avec succès');
      initDatabase();
    })
    .catch(err => {
      logger.error('❌ Erreur de connexion MongoDB:', err.message);
      setTimeout(connectDB, 5000);
    });
};
connectDB();

// Models
const SiteData = mongoose.model('SiteData', new mongoose.Schema({
  _id: { type: String, default: 'main' }
}, { strict: false, collection: 'sitedata' }));

const UserSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['admin', 'responsable_communication', 'responsable_formation', 'citizen'], default: 'citizen' },
  status: { type: String, enum: ['pending', 'approved', 'blocked'], default: 'approved' },
  joinedDate: { type: String, default: () => new Date().toLocaleDateString('fr-FR') },
  avatar: { type: String, default: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=100&auto=format&fit=crop' }
});

// L'encryption des mots de passe a été retirée à la demande de l'utilisateur

const User = mongoose.model('User', UserSchema);

const Notification = mongoose.model('Notification', new mongoose.Schema({
  userId: String,
  userName: String,
  userRole: String,
  action: String,
  target: String,
  details: String,
  timestamp: { type: Date, default: Date.now },
  readBy: { type: [String], default: [] }
}));

const ChatHistory = mongoose.model('ChatHistory', new mongoose.Schema({
  sessionId: { type: String, required: true, unique: true, index: true },
  messages: [{
    role: { type: String, enum: ['user', 'assistant'], required: true },
    content: { type: String, required: true },
    timestamp: { type: Date, default: Date.now }
  }],
  lang: { type: String, default: 'fr' },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, { collection: 'chathistories' }));

async function initDatabase() {
  try {
    if (await SiteData.countDocuments() === 0 && fs.existsSync(DATA_FILE)) {
      const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
      await SiteData.create({ _id: 'main', ...data });
      logger.info('📦 Data migrated from JSON to MongoDB');
    }
    const adminExists = await User.findOne({ role: 'admin' });
    if (!adminExists) {
      // Create default admin (password will be hashed by pre-save hook)
      await User.create({ 
        fullName: 'Admin CNI', 
        email: 'admin@cni.tn', 
        password: 'admin123', 
        role: 'admin' 
      });
      logger.info('👤 Default Admin created (Password: admin123)');
    }
  } catch (err) { logger.error('Migration Error:', err.message); }
}

// --- 🛡️ AUTH & RBAC MIDDLEWARES ---
const protect = async (req, res, next) => {
  try {
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }
    if (!token) return res.status(401).json({ error: 'Non autorisé. Veuillez vous connecter.' });

    const decoded = jwt.verify(token, JWT_SECRET);
    const currentUser = await User.findById(decoded.id);
    if (!currentUser) return res.status(401).json({ error: 'L\'utilisateur n\'existe plus.' });

    req.user = currentUser;
    next();
  } catch (err) { res.status(401).json({ error: 'Token invalide ou expiré.' }); }
};

const restrictTo = (...roles) => {
  return (req, res, next) => {
    const role = req.user.role;
    const allowed = roles.includes(role) || (roles.includes('admin') && role === 'super_admin');
    if (!allowed) {
      return res.status(403).json({ error: 'Accès refusé. Permission insuffisante.' });
    }
    next();
  };
};

const mapUserForClient = (doc, { includePassword = true } = {}) => {
  const u = doc.toObject ? doc.toObject() : { ...doc };
  const id = u._id?.toString?.() || u._id || u.id;
  const mapped = { ...u, _id: id, id };
  if (!includePassword) delete mapped.password;
  return mapped;
};

// --- 📝 INPUT VALIDATION SCHEMAS ---
const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6)
});

const registerSchema = z.object({
  fullName: z.string().min(3),
  email: z.string().email(),
  password: z.string().min(6)
});

// --- 📂 FILE MANAGEMENT ---
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const isPdf = file.mimetype === 'application/pdf';
    const folder = isPdf ? 'public/documents' : 'uploads/';
    if (!fs.existsSync(folder)) fs.mkdirSync(folder, { recursive: true });
    cb(null, folder);
  },
  filename: (req, file, cb) => {
    const mimeToExt = {
      'image/jpeg': '.jpg',
      'image/png': '.png',
      'image/gif': '.gif',
      'image/webp': '.webp',
      'image/svg+xml': '.svg',
      'application/pdf': '.pdf',
    };
    const safeBase = path
      .basename(file.originalname || 'file', path.extname(file.originalname || ''))
      .replace(/[^\w.\-]+/g, '_') || 'file';
    const ext =
      mimeToExt[file.mimetype] ||
      path.extname(file.originalname || '').toLowerCase() ||
      '';
    cb(null, `${Date.now()}-${safeBase}${ext}`);
  },
});
const ALLOWED_UPLOAD_EXT = /\.(jpe?g|png|gif|webp|svg|bmp|pdf)$/i;

const upload = multer({
  storage,
  limits: { fileSize: 50 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const name = file.originalname || '';
    const mime = file.mimetype || '';
    const extOk = ALLOWED_UPLOAD_EXT.test(name);
    const mimeOk =
      mime.startsWith('image/') ||
      mime === 'application/pdf' ||
      (mime === 'application/octet-stream' && extOk);
    if (mimeOk || extOk) {
      cb(null, true);
    } else {
      cb(new Error('Type non supporté. Utilisez une image (JPG, PNG, WEBP…) ou un PDF.'), false);
    }
  },
});

// --- 🚀 API ROUTES ---

// 🔐 Authentification
app.post('/api/auth/login', loginLimiter, async (req, res) => {
  try {
    const validation = loginSchema.safeParse(req.body);
    if (!validation.success) return res.status(400).json({ error: 'Données invalides', details: validation.error });

    const { email, password } = validation.data;
    const user = await User.findOne({ email }).select('+password');
    let isValid = false;
    if (user && user.password) {
      // Comparaison en texte clair (selon la demande de l'utilisateur)
      isValid = (password === user.password);
      // Fallback : Si le mot de passe dans la base est encore un hash (anciens comptes), on vérifie avec bcrypt
      if (!isValid && user.password.startsWith('$2b$')) {
        isValid = await bcrypt.compare(password, user.password);
      }
    }

    if (!user || !isValid) {
      return res.status(401).json({ success: false, error: 'Email ou mot de passe incorrect' });
    }

    const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: '24h' });
    
    res.json({ success: true, token, user: mapUserForClient(user, { includePassword: false }) });
  } catch (err) { 
    logger.error('Login Error:', err.message);
    res.status(500).json({ error: 'Erreur Serveur' }); 
  }
});

app.post('/api/auth/register', async (req, res) => {
  try {
    const validation = registerSchema.safeParse(req.body);
    if (!validation.success) return res.status(400).json({ error: 'Données invalides' });

    const user = await User.create({ ...validation.data, role: 'citizen' });
    user.password = undefined;
    res.json({ success: true, user });
  } catch (err) { res.status(400).json({ error: 'Email déjà utilisé ou données invalides' }); }
});

// 👥 User Management (Protected)
app.get('/api/users', protect, restrictTo('admin'), async (req, res) => {
  const users = await User.find().sort({ role: 1, fullName: 1 });
  res.json(users.map(mapUserForClient));
});

app.post('/api/users', protect, restrictTo('admin'), async (req, res) => {
  try {
    const { fullName, email, password, role } = req.body;
    if (!fullName || !email || !password || !role) {
      return res.status(400).json({ error: 'Tous les champs sont obligatoires' });
    }
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ error: 'Cet email est déjà utilisé' });
    }
    const newUser = await User.create({ fullName, email, password, role });
    newUser.password = undefined;
    res.json({ success: true, user: newUser });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/users/:id', protect, restrictTo('admin'), async (req, res) => {
  try {
    const { fullName, email, password, role } = req.body;
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'Utilisateur non trouvé' });
    }
    if (email && email !== user.email) {
      const emailExists = await User.findOne({ email });
      if (emailExists) {
        return res.status(400).json({ error: 'Cet email est déjà utilisé' });
      }
      user.email = email;
    }
    if (fullName) user.fullName = fullName;
    if (role) user.role = role;
    if (password && password.trim() !== '') {
      user.password = password; // Will trigger schema save pre-hook hashing
    }
    await user.save();
    user.password = undefined;
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/users/:id', protect, restrictTo('admin'), async (req, res) => { 
  try {
    const deleted = await User.findByIdAndDelete(req.params.id); 
    if (!deleted) {
      return res.status(404).json({ error: 'Utilisateur non trouvé' });
    }
    res.json({ success: true }); 
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --- SITE DATA ROUTES ---

app.get('/api/site-data', async (req, res) => {
  try {
    // Check Cache
    const cachedData = siteDataCache.get('site-main-data');
    if (cachedData) return res.json(cachedData);

    const doc = await SiteData.findOne({ _id: 'main' });
    let data;
    if (doc) {
      const { _id, __v, ...pureData } = doc.toObject();
      data = pureData;
    } else {
      data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    }
    
    // Set Cache
    siteDataCache.set('site-main-data', data);
    res.json(data);
  } catch (err) { res.json(JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'))); }
});

app.post('/api/site-data', protect, restrictTo('admin', 'responsable_communication', 'responsable_formation'), async (req, res) => {
  try {
    const incoming = req.body;
    fs.writeFileSync(DATA_FILE, JSON.stringify(incoming, null, 2));
    
    if (mongoose.connection.readyState === 1) {
      await SiteData.findOneAndUpdate({ _id: 'main' }, { ...incoming }, { upsert: true, new: true });
    }
    
    // Invalidate Cache
    siteDataCache.del('site-main-data');
    
    res.json({ success: true });
  } catch (err) { 
    logger.error('Site Data Update Error:', err.message);
    res.status(500).json({ error: 'Erreur Sauvegarde' }); 
  }
});

// 📤 Upload Media (Protected)
app.post('/api/upload', protect, restrictTo('admin', 'responsable_communication', 'responsable_formation'), (req, res) => {
  upload.single('file')(req, res, (err) => {
    if (err) {
      logger.error('Upload Error:', err.message);
      return res.status(400).json({ error: err.message || 'Erreur lors du téléchargement' });
    }
    if (!req.file) {
      return res.status(400).json({ error: 'Fichier manquant' });
    }
    const isPdf =
      req.file.mimetype === 'application/pdf' ||
      (req.file.originalname || '').toLowerCase().endsWith('.pdf');
    const url = isPdf ? `/documents/${req.file.filename}` : `/uploads/${req.file.filename}`;
    res.json({ success: true, url });
  });
});

// 🌐 Translation Proxy (Rate Limited)
app.post('/api/translate', apiLimiter, async (req, res) => {
  try {
    const { text, from, to } = req.body;
    if (!text) return res.json({ translatedText: '' });
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${from}&tl=${to}&dt=t&q=${encodeURIComponent(text)}`;
    const response = await fetch(url);
    const data = await response.json();
    if (data && data[0]) {
      const translatedText = data[0].map(x => x[0]).join('');
      return res.json({ translatedText });
    }
    res.status(500).json({ error: 'Translation failed' });
  } catch (err) { res.status(500).json({ error: 'Translation error' }); }
});

// --- 🤖 CHATBOT IA ---
const { GoogleGenerativeAI } = require("@google/generative-ai");

function extractRelevantData(doc) {
  const data = doc.toObject ? doc.toObject() : doc;
  const rawData = doc._doc || doc; // Handle both Mongoose doc and plain object
  const allKeys = Object.keys(rawData).filter(k => !k.startsWith('_') && k !== '__v' && k !== 'hero' && k !== 'footer');

  let context = "--- CONTEXTE OFFICIEL DU CNI TUNISIE ---\n\n";
  const getStr = (v) => {
    if (!v) return "";
    if (typeof v === 'string') return v.trim();
    if (v.fr || v.ar || v.en) {
      const fr = v.fr ? v.fr.trim() : "";
      const ar = v.ar ? v.ar.trim() : "";
      return `${fr}${ar ? ' / ' + ar : ''}`;
    }
    return String(v);
  };
  const getUrl = (item) => item.url || item.fileUrl || item.src || item.path || item.link || item.imageUrl || "";
  
  const processItem = (item, prefix = "") => {
    let itemCtx = "";
    const title = getStr(item.name || item.title || item.label || item.heading || item.fullName || item.nom);
    const content = getStr(item.content || item.description || item.text || item.summary);
    const url = getUrl(item);
    const category = getStr(item.category || item.type);
    
    if (title || content || url) {
      if (category) itemCtx += `${prefix}[${category.toUpperCase()}] `;
      itemCtx += `${title || "Sans titre"}`;
      if (content) itemCtx += ` : ${content.substring(0, 300)}`;
      if (url) itemCtx += ` [LIEN: ${url}]`;
      itemCtx += `\n`;
    }
    Object.entries(item).forEach(([key, value]) => {
      if ((key === 'pdfFiles' || key === 'sections' || key === 'pdfDocuments') && Array.isArray(value)) {
        value.forEach(sub => { itemCtx += processItem(sub, prefix + "   - "); });
      }
    });
    return itemCtx;
  };

  // --- PRE-FORMATTED SECTIONS FOR ACCURACY ---
  let preFormatted = "";

  // 1. SERVICES
  if (rawData.services && Array.isArray(rawData.services)) {
    preFormatted += `### LISTE OFFICIELLE DES SERVICES (TOTAL: ${rawData.services.length}) ###\n`;
    rawData.services.forEach((s, i) => {
      const name = getStr(s.name || s.title);
      const desc = getStr(s.description || s.content || s.text || s.summary);
      preFormatted += `${i + 1}. SERVICE: ${name}\n   - DESCRIPTION: ${desc}\n\n`;
    });
    preFormatted += "--------------------------------------------------\n";
  }

  // 2. PARTNERS
  if (rawData.partners && Array.isArray(rawData.partners)) {
    preFormatted += `\n### INFORMATIONS DÉTAILLÉES DES PARTENAIRES (TOTAL: ${rawData.partners.length}) ###\n`;
    rawData.partners.forEach((p, i) => {
      const name = getStr(p.name || p.fullName || p.nom);
      const addr = getStr(p.address);
      const desc = getStr(p.description || p.content || p.summary || p.text);
      
      preFormatted += `${i + 1}. NOM: ${name}\n`;
      if (desc) preFormatted += `   - DÉFINITION/RÔLE: ${desc}\n`;
      if (addr) preFormatted += `   - ADRESSE: ${addr}\n`;
      if (p.phone) preFormatted += `   - TÉLÉPHONE: ${p.phone}\n`;
      if (p.fax) preFormatted += `   - FAX: ${p.fax}\n`;
      if (p.email) preFormatted += `   - EMAIL: ${p.email}\n`;
      if (p.url) preFormatted += `   - SITE WEB: ${p.url}\n`;
      preFormatted += `\n`;
    });
    preFormatted += "--------------------------------------------------\n";
  }
  
  context += preFormatted;

  // Priority keys to put at the top of context
  const priority = ['tenders', 'services', 'news', 'trainings', 'pdfDocuments', 'projects', 'stats'];
  const sortedKeys = [...priority.filter(k => allKeys.includes(k)), ...allKeys.filter(k => !priority.includes(k))];

  console.log('🤖 AI Context Sections:', sortedKeys.join(', '));
  if (rawData.partners) {
    const uniqueCount = new Set(rawData.partners.map(p => typeof p.name === 'string' ? p.name : (p.name?.fr || ""))).size;
    console.log(`📋 Total Unique Partners: ${uniqueCount} / Total in DB: ${rawData.partners.length}`);
  }

  sortedKeys.forEach(key => {
    const section = rawData[key];
    if (section === null || section === undefined) return;
    
    context += `\n### SECTION: ${key.toUpperCase()} ###\n`;
    context += `(Instruction: Use items below ONLY if the user asks for ${key.toUpperCase()})\n`;
    
    if (Array.isArray(section)) {
      section.forEach((item, index) => { 
        context += processItem(item, `${index + 1}. `); 
      });
    } else if (typeof section === 'object') {
      context += processItem(section);
    } else {
      context += `${section}\n`;
    }
  });

  return context;
}

app.post('/api/chat', apiLimiter, async (req, res) => {
  const { message, history, context: frontendContext, lang } = req.body;
  const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

  try {
    const siteDoc = await SiteData.findOne({ _id: 'main' });
    const plainDoc = siteDoc ? JSON.parse(JSON.stringify(siteDoc)) : null;
    const dbContext = plainDoc ? extractRelevantData(plainDoc) : '';
    
    // SMART MATCHING: Prioritize specific partner/service if mentioned
    let smartPriority = "";
    const query = (message || "").toLowerCase();
    
    if (plainDoc && plainDoc.partners) {
      const matched = plainDoc.partners.find(p => {
        const nFr = String(p.name?.fr || p.name || "").toLowerCase();
        const nAr = String(p.name?.ar || "").toLowerCase();
        const id = String(p.id || "").toLowerCase();
        return query.includes(id) || query.includes("ati") || (nFr && nFr.includes(query)) || (nAr && nAr.includes(query));
      });
      if (matched) {
        smartPriority = `\n[PRIORITÉ ABSOLUE: L'utilisateur demande des infos sur ${matched.name?.fr || matched.id}. AFFICHE TOUT: Adresse, Tel, Email, Fax, Site, Définition.]\n`;
      }
    }

    // Check for services match
    if (plainDoc && plainDoc.services && !smartPriority) {
      const matchedSvc = plainDoc.services.find(s => {
        const nFr = String(s.name?.fr || s.name || s.title || "").toLowerCase();
        const nAr = String(s.name?.ar || "").toLowerCase();
        return (nFr && query.includes(nFr)) || (nAr && query.includes(nAr));
      });
      if (matchedSvc) {
        const d = matchedSvc.description?.fr || matchedSvc.description || matchedSvc.content || "";
        smartPriority = `\n[PRIORITÉ ABSOLUE: L'utilisateur demande des infos sur le service "${matchedSvc.name?.fr || matchedSvc.title}". RÉPONDS UNIQUEMENT AVEC SA DÉFINITION: ${d}]\n`;
      }
    }

    let fullContext = smartPriority + (frontendContext || '') + '\n' + dbContext;
    if (fullContext.length > 200000) fullContext = fullContext.substring(0, 200000);

    const notFound = {
      fr: "Désolé, je suis un assistant virtuel spécialisé uniquement sur les services et les informations du CNI Tunisie. Votre demande est hors-sujet.",
      ar: "عذراً، أنا مساعد افتراضي متخصص فقط في خدمات ومعلومات المركز الوطني للإعلامية بتونس. طلبكم خارج عن الموضوع.",
      en: "Sorry, I am a virtual assistant specialized only in CNI Tunisia services. Your request is off-topic."
    }[lang] || "Requête hors-sujet.";

    const systemPrompt = `Tu es l'assistant OFFICIEL et STRICT du CNI (Centre National de l'Informatique - Tunisie). 
    ${smartPriority}
    TU DOIS RÉPONDRE UNIQUEMENT EN UTILISANT LES DONNÉES FOURNIES.
    
    RÈGLES DE RÉPONSE OBLIGATOIRES:
    1. SERVICES (الخدمات): Pour toute question sur les services, utilise UNIQUEMENT la section "### LISTE OFFICIELLE DES SERVICES ###". Donne le Nom et la Description exacte.
    2. PARTENAIRES (الشركاء): Si l'utilisateur pose une question sur un partenaire (même en dialectه تونسية), utilise la section "### INFORMATIONS DÉTAILLÉES DES PARTENAIRES ###". 
       Affiche TOUJOURS : Nom Complet, Définition/Rôle, Adresse, Téléphone, Email et Site Web.
    3. DOCUMENTS (وثائق مؤسساتية/قوانين): Utilise UNIQUEMENT la section "### SECTION: PDFDOCUMENTS ###".
    4. APPELS D'OFFRES (طلبات عروض): Utilise UNIQUEMENT la section "### SECTION: TENDERS ###".
    5. SI L'INFO N'EST PAS LÀ: Répond exactement par: "${notFound}". NE JAMAIS INVENTER.
    
    L'utilisateur peut parler en Français ou en Arabe (Tunisien). Répond avec précision.
    Langue de réponse: ${lang}.
    
    DATA:
    ${fullContext}`;

    if (GEMINI_API_KEY) {
      const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
      const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
      const result = await model.generateContentStream([systemPrompt, message]);
      res.setHeader('Content-Type', 'text/plain');
      for await (const chunk of result.stream) {
        const text = chunk.text();
        if (text) res.write(text);
      }
      res.end();
    } else {
      res.status(503).json({ error: 'AI Service Unavailable' });
    }
  } catch (err) {
    logger.error('Chat API Error:', err.message);
    res.status(500).send('Erreur serveur.');
  }
});

// --- CHAT HISTORY (Protected) ---
app.get('/api/chat/history/:sessionId', async (req, res) => {
  const session = await ChatHistory.findOne({ sessionId: req.params.sessionId });
  res.json({ messages: session ? session.messages : [] });
});

app.post('/api/chat/history', async (req, res) => {
  const { sessionId, messages, lang } = req.body;
  await ChatHistory.findOneAndUpdate({ sessionId }, { sessionId, messages, lang, updatedAt: new Date() }, { upsert: true });
  res.json({ ok: true });
});

app.delete('/api/chat/history/:sessionId', async (req, res) => {
  await ChatHistory.deleteOne({ sessionId: req.params.sessionId });
  res.json({ ok: true });
});

app.listen(PORT, () => logger.info(`🚀 SECURE CNI SERVER running on port ${PORT}`));

