// aiImage.ts
export async function generateOutfitImage(formData: FormData) {
  try {
    // Pointing to the Python FastAPI backend![cite: 4]
    const res = await fetch("http://localhost:8000/generate-image", {
      method: "POST",
      // CRITICAL: Do NOT set "Content-Type" here. 
      // The browser automatically sets it to "multipart/form-data" with the correct boundary when passing FormData.
      body: formData, 
    });

    if (!res.ok) throw new Error("Backend threw an error");

    const data = await res.json();
    return data.imageUrl; // Returns the clean URL to the frontend[cite: 4]
    
  } catch (err) {
    console.error("Frontend API error:", err);
    return null;
  }
}