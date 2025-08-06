const { MongoClient } = require('mongodb');

let dbConnectionUrl = 'mongodb://127.0.0.1:27017';
const client = new MongoClient(dbConnectionUrl);

const DbConnection = async () => {
  await client.connect();
  let db = client.db('mongoDBProgect_Database'); // You can rename DB if needed
  return db;
};

module.exports = { DbConnection };
