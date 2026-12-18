/**
 * src/db/models.js
 * MongoDB connection and data models using mongoose.
 */

const mongoose = require('mongoose');

const DEFAULT_MONGO_URI = 'mongodb://localhost:27017/vulnflow_demo';

async function connectDatabase() {
  return mongoose.connect(DEFAULT_MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
}

const auditSchema = new mongoose.Schema({
  actor: { type: String, required: true },
  action: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

const AuditEvent = mongoose.model('AuditEvent', auditSchema);

module.exports = {
  connectDatabase,
  AuditEvent,
};
