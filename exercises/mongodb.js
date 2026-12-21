const assert = require('node:assert/strict');
const unicorns = db.getSiblingDB('porshe_exercises').unicorns;

const examples = [
  { _id: 'Roodles', name: 'Roodles', gender: 'm', color: 'white', weight: 575, vampires: 43, loves: ['carrot'] },
  { _id: 'Kenny', name: 'Kenny', gender: 'm', color: 'black', weight: 590, vampires: 75, loves: ['carrot'] },
  { _id: 'Pilot', name: 'Pilot', gender: 'm', color: 'white', weight: 460, vampires: 61, loves: ['apple', 'carrot'] }
];
for (const example of examples) {
  unicorns.replaceOne({ _id: example._id }, example, { upsert: true });
}

assert.equal(unicorns.updateOne({ _id: 'Roodles', name: 'Roodles' }, { $inc: { weight: -10 } }).modifiedCount, 1);
assert.equal(unicorns.updateOne({ _id: 'Kenny', name: 'Kenny' }, { $set: { weight: 603 } }).modifiedCount, 1);

const fixture = { _id: { $in: examples.map(example => example._id) } };
const names = (filter, sort = { name: 1 }) => unicorns.find({ ...fixture, ...filter }).sort(sort).toArray().map(row => row.name);

assert.equal(names({ gender: 'm', weight: { $gt: 500 } }).join(','), 'Kenny,Roodles');
assert.equal(names({}, { vampires: -1 }).join(','), 'Kenny,Pilot,Roodles');
assert.equal(names({ name: 'Pilot' }).join(','), 'Pilot');
assert.equal(unicorns.updateOne({ _id: 'Pilot', name: 'Pilot' }, { $pull: { loves: 'apple' } }).modifiedCount, 1);
assert.equal(names({ color: 'white', weight: { $lt: 500 } }).join(','), 'Pilot');
assert.equal(unicorns.updateOne({ _id: 'Pilot', name: 'Pilot' }, { $inc: { vampires: 2 } }).modifiedCount, 1);
assert.equal(unicorns.updateOne({ _id: 'Roodles', name: 'Roodles' }, { $inc: { weight: -10 } }).modifiedCount, 1);
assert.equal(names({ color: 'white', weight: { $gt: 500 } }).join(','), 'Roodles');
assert.equal(names({ $or: [{ loves: 'apple' }, { vampires: { $gte: 63 } }] }).join(','), 'Kenny,Pilot');

print('§ 3.4 · Все 11 запросов выполнены');
