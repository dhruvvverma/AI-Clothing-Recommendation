import express from "express"
import cors from "cors"
import Replicate from "replicate"
import dotenv from "dotenv"

import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

dotenv.config({ path: path.join(__dirname, '../.env') })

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

    // ✨ FIXED: Replaced deprecated model version hash with the current one!
    const output = await replicate.run(
      "bytedance/sdxl-lightning-4step:5f24084160c9089501c1b3545d9be3c27883ae2239b6f412990e82d4a6210f8f",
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

    // ✅ REFINED OUTPUT PARSING
    // The current Replicate JS client for sdxl-lightning returns an array of strings (URLs).
    // Array.isArray(output) is the standard and correct check.
    let imageUrl = null

    if (Array.isArray(output) && output.length > 0) {
      imageUrl = output[0] // Valid image URL string
    } else if (typeof output === "string") {
      imageUrl = output // Sometimes it can be just a single string URL
    } else if (output?.[0]?.url) {
      imageUrl = output[0].url // Legacy handling, good to keep as safety
    }

    if (!imageUrl) {
      throw new Error("No image returned from model; raw output was empty or unexpected.")
    }

    // Backend returns { imageUrl } which is exactly what the frontend is expecting.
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
})

app.get("/favicon.ico", (req, res) => res.status(204))