const mongoose = require('mongoose');

async function main() {
  await mongoose.connect(process.env.MONGOOSE_DEMO_URI || 'mongodb://127.0.0.1:27017/porshe_mongoose_demo');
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
