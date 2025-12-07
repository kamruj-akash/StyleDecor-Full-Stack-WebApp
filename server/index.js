const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const express = require("express");
const cors = require("cors");
const app = express();
const port = process.env.PORT || 3000;
require("dotenv").config();

// middleware
app.use(cors());
app.use(express.json());

// mongodb://localhost:27017/
const uri = "mongodb://localhost:27017/";

// iso time
const isoTime = () => {
  const date = new Date().toISOString();
  return date;
};

const jwtVerify = (req, res, next) => {
  console.log(req.body);
  const userToken = req.headers.Authorization;
  console.log(userToken);
};

// Create a MongoClient with a MongoClientOptions
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    const styleDecorDB = client.db("styleDecor_database");
    const userColl = styleDecorDB.collection("users");

    // users related API
    app.post("/user", async (req, res) => {
      const userInfo = {
        ...req.body,
        role: "user",
        createdAt: isoTime(),
        lastLoginAt: isoTime(),
      };
      try {
        const existUser = await userColl.findOne({ email: req.body.email });
        if (existUser) {
          const updateUser = await userColl.updateOne(
            {
              email: req.body.email,
            },
            { $set: { lastLoginAt: isoTime() } }
          );
          return res.send(updateUser, { message: "Email already exists" });
        } else {
          const user = await userColl.insertOne(userInfo);
          return res.send(user);
        }
      } catch (error) {
        console.error(error);
        res.status(500).send("internal server Error");
      }
    });
    app.get("/users", async (req, res) => {
      try {
        const users = await userColl.find().toArray();
        res.send(users);
      } catch (error) {
        console.error(error);
        res.status(500).send("internal server Error");
      }
    });
    app.patch("/user/login", async (req, res) => {
      try {
        const updateLogin = await userColl.updateOne(
          { email: req.body.email },
          { $set: { lastLoginAt: isoTime() } }
        );
        res.send(updateLogin);
      } catch (error) {
        console.error(error);
        res.status(500).send("internal server Error");
      }
    });

    // get role
    app.get("/user/role", jwtVerify, async (req, res) => {
      try {
      } catch (error) {
        console.error(error);
        res.status(500).send("internal server Error");
      }
    });

    //
  } finally {
  }
}
run().catch(console.dir);

app.get("/", (req, res) => {
  res.send("api working fine!");
});
app.listen(port, () => {
  console.log(`app running on: ${port}`);
});
