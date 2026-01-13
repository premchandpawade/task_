console.log("Starting backend...");

const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();
app.use(cors());
app.use(express.json());

// ⚠️ Move these to env variables later
const CLIENT_ID = "3MVG9HtWXcDGV.nGsSSMfX6WdtZLAfMpgvrZGD17I46XNOJNmwvcXdU_jRBqPbMlT2Z2rIEdVuS1hZ7V0pWhq";
const CLIENT_SECRET = "CFE4FA8E8DCDF747A175CF455B56886682F1E3F6C2846D0D92F02AEC9FBF0B28";
const REDIRECT_URI = "http://localhost:3000/callback";

/* ---------- TEST ---------- */
app.get("/", (req, res) => {
  res.send("Backend is running");
});

/* ---------- OAUTH TOKEN ---------- */
app.post("/token", async (req, res) => {
  const { code } = req.body;

  try {
    const response = await axios.post(
      "https://login.salesforce.com/services/oauth2/token",
      null,
      {
        params: {
          grant_type: "authorization_code",
          client_id: CLIENT_ID,
          client_secret: CLIENT_SECRET,
          redirect_uri: REDIRECT_URI,
          code: code,
        },
      }
    );

    res.json(response.data);
  } catch (error) {
    console.error(error.response.data);
    res.status(500).json(error.response.data);
  }
});

app.listen(5000, () => {
  console.log("Server started on http://localhost:5000");
});
