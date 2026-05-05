const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json());
app.use(express.static("public"));

const API_KEY = process.env.PEPPER_KEY;

app.post("/pix", async (req, res) => {
  try {
    const { valor } = req.body;

    const response = await axios.post(
      "https://api.pepper.com.br/v1/transactions",
      {
        amount: Math.round(valor * 100),
        payment_method: "pix",
        description: "Compra Roneffz",
      },
      {
        headers: {
          Authorization: `Bearer ${API_KEY}`,
        },
      }
    );

    res.json(response.data);

  } catch (err) {
    res.status(500).json({ erro: "erro pix" });
  }
});

app.listen(3000);
