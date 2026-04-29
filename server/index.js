import express from "express"
import cors from "cors"
import Replicate from "replicate"
import dotenv from "dotenv"

dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())

// ✅ INIT REPLICATE (ONCE)
const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN,
})

// ✅ TEST ROUTE
app.get("/", (req, res) => {
  res.send("Backend is running 🚀")
})

// ✅ IMAGE GENERATION ROUTE (FINAL FIXED)
app.post("/generate-image", async (req, res) => {
  try {
    const { prompt } = req.body

    if (!prompt) {
      return res.status(400).json({ error: "Prompt missing" })
    }

    console.log("PROMPT:", prompt)

    const output = await replicate.run(
      "bytedance/sdxl-lightning-4step:6f7a773af6fc3e8de9d5a3c00be77c17308914bf6772726aff83496ba1e3bbe",
      {
        input: {
          prompt,
          width: 768,
          height: 1024,
          num_outputs: 1,
          guidance_scale: 0,
          num_inference_steps: 4
        }
      }
    )

    console.log("RAW OUTPUT:", output)

    // ✅ SAFE OUTPUT PARSING
    let imageUrl = null

    if (Array.isArray(output)) {
      imageUrl = output[0]
    } else if (typeof output === "string") {
      imageUrl = output
    } else if (output?.[0]?.url) {
      imageUrl = output[0].url
    }

    if (!imageUrl) {
      throw new Error("No image returned from model")
    }

    res.json({ imageUrl })

  } catch (error) {
    console.error("FULL ERROR:", error.message || error)

    res.status(500).json({
      error: "Image generation failed",
      details: error.message
    })
  }
})

// ✅ START SERVER
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000")
  console.log("TOKEN:", process.env.REPLICATE_API_TOKEN)
})

app.get("/favicon.ico", (req, res) => res.status(204))