export async function generateOutfitImage(prompt: string) {
  try {
    const res = await fetch("http://localhost:5000/generate-image", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prompt }),
    })

    const data = await res.json()

    return data.image
  } catch (err) {
    console.error("Frontend API error:", err)
    return null
  }
}