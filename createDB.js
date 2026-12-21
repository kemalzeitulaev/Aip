const { MongoClient } = require('mongodb');

const url = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/test2026';
const client = new MongoClient(url);

async function main() {
  await client.connect();
  const collection = client.db().collection('documents');
  const result = await collection.insertMany([{ a: 1 }, { a: 2 }, { a: 3 }]);
  console.log('Добавлено документов:', result.insertedCount);
}

main()
  .catch(function(error) {
    console.error(error.message);
    process.exitCode = 1;
  })
  .finally(() => client.close());
