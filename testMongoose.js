const mongoose = require('mongoose');

async function main() {
  await mongoose.connect(process.env.MONGOOSE_DEMO_URI || 'mongodb://127.0.0.1:27017/porshe_mongoose_demo');
  var schema = mongoose.Schema({ name: String });
  schema.methods.printName = function() {
    console.log(this.name);
  };
  const Porshe = mongoose.model('Porshe', schema);
  const car = new Porshe({ name: '911' });
  await car.save();
  car.printName();
  await mongoose.disconnect();
}

main().catch(function(err) {
  console.error(err);
  process.exit(1);
});
