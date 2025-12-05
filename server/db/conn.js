
const { MongoClient } = require("mongodb");
const connectionString = process.env.ATLAS_URI;
const client = new MongoClient(connectionString, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

let dbConnection;

module.exports = {
  connectToServer: async function (callback) {
    try {
      dbConnection = await client.connect();
      callback()
    } catch(e) {
      console.error(e);
    }
  },

  getDb: function () {
    return dbConnection.db("sample_training");;
  },
};
