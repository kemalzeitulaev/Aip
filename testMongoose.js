const mongoose = require('mongoose');

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/porshe_mongoose_demo');
  const Porshe = mongoose.model('Porshe', { name: String });
  const car = new Porshe({ name: '911' });
  await car.save();
  console.log(car.name);
  await mongoose.disconnect();
}

main().catch(function(err) {
  console.error(err);
  process.exit(1);
});
