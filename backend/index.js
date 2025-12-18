const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();
const port = 3000;

const apiUrl = "https://pokeapi.co/api/v2";

app.use(express.json()); // there are many as such middleware need to check

app.use(
  cors({
    origin: "http://localhost:4200",
  })
);

app.get("/pokemon/", async (req, res) => {
  const limit = parseInt(req.query.limit);
  const offset = parseInt(req.query.offset);

  console.log("Limit:", limit, "Offset:", offset);

  let url = "";
  url = `${apiUrl}/pokemon?limit=${limit}&offset=${offset}`;
  console.log("Fetching URL:", url);

  try {
    const apiResponse = await axios.get(url);
    res.status(200).json(apiResponse.data);
  } catch (error) {
    console.error(error);
    res.status(500).send("Error fetching external data");
  }
});

app.get("/pokemon/:name", async (req, res) => {
  const pokemonName = req.params.name.toLowerCase();

  let url = `${apiUrl}/pokemon/${pokemonName}`;

  try {
    const apiResponse = await axios.get(url);
    res.status(200).json(apiResponse.data);
  } catch (error) {
    console.error(error);
    res.status(500).send("Error fetching external data");
  }
});

app.get("/pokemon-species/:name", async (req, res) => {
  const pokemonName = req.params.name.toLowerCase();

  let url = `${apiUrl}/pokemon-species/${pokemonName}`;
  try {
    const apiResponse = await axios.get(url);
    res.status(200).json(apiResponse.data);
  } catch (error) {
    console.error(error);
    res.status(500).send("Error fetching external data");
  }
});

app.use((req, res) => {
  res.status(404).json({ message: `The URL ${req.originalUrl} doesn't exist` });
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
