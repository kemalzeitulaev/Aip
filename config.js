if (process.env.NODE_ENV === 'production' && !process.env.SESSION_SECRET) {
  throw new Error('В production необходимо задать SESSION_SECRET');
}

module.exports = {
  mongoUri: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/porshe2026',
  sessionSecret: process.env.SESSION_SECRET || 'porshe-local-development'
};
