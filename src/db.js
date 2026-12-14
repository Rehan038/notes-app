const { MongoClient } = require('mongodb');

async function connect({ mongoUrl, dbName }) {
  const client = new MongoClient(mongoUrl);
  await client.connect();
  const notes = client.db(dbName).collection('notes');
  return {
    list: () => notes.find({}, { projection: { _id: 0 } }).toArray(),
    add: (text) => notes.insertOne({ text, createdAt: new Date() }),
  };
}

module.exports = { connect };
