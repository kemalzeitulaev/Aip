const { MongoClient } = require('mongodb');
const { mongoUri } = require('./config');
const { data } = require('./data');

async function seed() {
  const client = new MongoClient(mongoUri);
  try {
    await client.connect();
    const collection = client.db().collection('porshe');
    await collection.bulkWrite(data.map(car => ({
      replaceOne: { filter: { nick: car.nick }, replacement: car, upsert: true }
    })));
    console.log(`Загружено моделей: ${data.length}`);
  } finally {
    await client.close();
  }
}

seed().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
