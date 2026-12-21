const mongoose = require('mongoose');
var Porshe = require('./models/porshe.js').Porshe;

async function main() {
  await mongoose.connect(process.env.MONGOOSE_DEMO_URI || 'mongodb://127.0.0.1:27017/porshe_mongoose_demo');
  var car = await Porshe.findOneAndUpdate(
    { nick: '911' },
    { title: '911' },
    { upsert: true, returnDocument: 'after' }
  );
  console.log('saved', car.nick);
  await mongoose.disconnect();
}

main().catch(function(err) {
  console.error(err);
  process.exit(1);
});
