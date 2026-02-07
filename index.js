import express from "express";
import axios from "axios";
import bodyParser from "body-parser";
import "dotenv/config";

const app = express();
const port = 3000;
app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.get("/", (req, res) => {
  res.render("index.ejs", {
    uvValue: null,
    error: null
  });
});
app.get("/about", (req, res) => {
  res.render("about.ejs");
});

app.post("/uv", async (req, res) => {
  const { location } = req.body;

  if (!location || location.trim() === "") {
    return res.status(400).send("Location is required");
  }

  try {
    // 🌍 1️⃣ Geocoding: location → lat/lng
    const geoResponse = await axios.get(
      "https://nominatim.openstreetmap.org/search",
      {
        params: {
          q: location,
          format: "json",
          limit: 1
        },
        headers: {
          "User-Agent": "UV-Index-App"
        }
      }
    );

    if (!geoResponse.data || geoResponse.data.length === 0) {
      return res.status(404).send("Location not found");
    }

    const { lat, lon: lng } = geoResponse.data[0];

    // ☀️ 2️⃣ OpenUV API call
    const uvResponse = await axios.get(
      "https://api.openuv.io/api/v1/uv",
      {
        params: {
          lat,
          lng,
          alt: 0,
          dt: new Date().toISOString()
        },
        headers: {
          "x-access-token": process.env.OPENUV_API_KEY
        }
      }
    );

    const data = uvResponse.data.result;

    // We pass these variables directly so EJS can see them
    res.render("index", {
      uvValue: data.uv.toFixed(1),
      maxUV: data.uv_max.toFixed(1),
      sunset: new Date(data.sun_info.sun_times.sunset).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      uvStatus: data.uv <= 2 ? "low" : data.uv <= 5 ? "moderate" : "high",
      location: location,
      error: null // Clear any previous errors
    });

  } catch (error) {
    console.error("Error:", error.message);
    res.status(500).send("Failed to fetch UV data");
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
