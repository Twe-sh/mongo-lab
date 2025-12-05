const express = require("express");

const router = express.Router();

// connect to the database
const dbo = require("../db/conn");

// list 50 posts.
router.route("/").get(async function (req, res) {
  let collection = await dbo.getDb().collection("posts");
  let results = await collection.find({})
    .limit(50)
    .toArray();
  res.send(results).status(200);
});

// list recent
router.get("/latest", async (req, res) => {
  let collection = await dbo.getDb().collection("posts");
  let results = await collection.aggregate([
    {"$project": {"author": 1, "title": 1, "tags": 1, "date": 1}},
    {"$sort": {"date": -1}},
    {"$limit": 3}
  ]).toArray();
  res.send(results).status(200);
});

// read single post
router.get("/:id", async (req, res) => {
  let collection = await dbo.getDb().collection("posts");
  let query = {_id: ObjectId(req.params.id)};
  let result = await collection.findOne(query);
  if (!result) res.send("Not found").status(404);
  else res.send(result).status(200);
});

// add new post
router.post("/", async (req, res) => {
  let collection = await dbo.getDb().collection("posts");
  let newDocument = req.body;
  newDocument.date = new Date();
  let result = await collection.insertOne(newDocument);
  res.send(result).status(204);
});

// update post with new comment
router.patch("/comment/:id", async (req, res) => {
  const query = { _id: ObjectId(req.params.id) };
  const updates = {
    $push: { comments: req.body }
  };
  let collection = await dbo.getDb().collection("posts");
  let result = await collection.updateOne(query, updates);
  res.send(result).status(200);
});

// Delete a post
router.delete("/:id", async (req, res) => {
  const query = { _id: ObjectId(req.params.id) };
  const collection = dbo.getDb().collection("posts");
  let result = await collection.deleteOne(query);
  res.send(result).status(200);
});

module.exports = router;
