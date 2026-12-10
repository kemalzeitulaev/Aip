const mongoose = require('mongoose');
var Porshe = require('./models/porshe.js').Porshe;

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2026');
  var car = new Porshe({
    title: "911",
    nick: "911"
  });
  await car.save();
  console.log('saved', car.nick);
  await mongoose.disconnect();
}

main().catch(function(err) {
  console.error(err);
  process.exit(1);
});
