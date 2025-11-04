require('dotenv').config(); 

const express = require('express');
const morgan = require('morgan');
const cors = require('cors');

const connectDB = require('./config/db');
const errorHandler = require('./app/middleware/error.middleware');

const authRoutes = require('./app/routes/auth.routes');
const customerRoutes = require('./app/routes/customer.routes');
const caseRoutes = require('./app/routes/case.routes');

const app = express();

// ===== Debug section: check what URI is being read =====
console.log("Raw MONGO_URI value:", JSON.stringify(process.env.MONGO_URI));
if (!process.env.MONGO_URI) {
  console.error("⚠️  MONGO_URI is undefined. Check that your .env file exists in the project root and is spelled correctly.");
}
// =======================================================

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/cases', caseRoutes);

app.use(errorHandler);

// Port setup
const PORT = process.env.PORT || 4000;

const uri = (process.env.MONGO_URI || '').trim();
if (!uri.startsWith('mongodb://') && !uri.startsWith('mongodb+srv://')) {
  console.error('❌ Invalid MongoDB URI format. It must start with "mongodb://" or "mongodb+srv://".');
  console.error('Check your .env file — no spaces, no smart quotes, and correct password encoding.');
  process.exit(1);
}

connectDB(uri).then(() => {
  app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
});
