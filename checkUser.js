const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const mongoose = require('mongoose');
const { User } = require('./models/user');

async function checkUser() {
  await mongoose.connect(process.env.MONGOOSE_DEMO_URI || 'mongodb://127.0.0.1:27017/porshe_mongoose_demo');
  try {
    const username = 'demo-' + crypto.randomUUID();
    const password = crypto.randomBytes(16).toString('hex');
    const user = new User({ username, password });
    await user.save();
    const saved = await User.findById(user._id).lean();
    assert.equal(saved.username, username);
    assert.ok(saved.salt && saved.hashedPassword);
    assert.notEqual(saved.hashedPassword, password);
    assert.equal(saved.password, undefined);
    console.log('Пользователь сохранён в коллекции users:', username);
  } finally {
    await mongoose.disconnect();
  }
}

checkUser().catch(function(error) {
  console.error(error.message);
  process.exitCode = 1;
});
