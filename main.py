from fastapi import FastAPI, HTTPException, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
import replicate
import base64
import json
from dotenv import load_dotenv  

load_dotenv()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/generate-image")
async def generate_outfit(
    image: UploadFile = File(...),
    gender: str = Form(None),
    height: str = Form(None),
    weight: str = Form(None),
    bodyType: str = Form(None),
    skinToneLabel: str = Form(None),
    colorText: str = Form(None),
    season: str = Form(None),
    occasion: str = Form(None),
    variationSuffix: str = Form(None)
):
    # --- DEBUG MODE ACTIVATED (Great for College Demos) ---
    data_received = {
        "gender": gender,
        "height": height,
        "weight": weight,
        "bodyType": bodyType,
        "skinToneLabel": skinToneLabel,
        "colorText": colorText,
        "season": season,
        "occasion": occasion,
        "variationSuffix": variationSuffix
    }
    print("\n------------------- DEBUG: PAYLOAD RECEIVED -------------------")
    print(json.dumps(data_received, indent=4))
    print("---------------------------------------------------------------\n")
    # --- END DEBUG ---

    try:
        # ✨ THE FIX: RAM-based Base64 Encoding (No slow disk writing)
        image_content = await image.read()
        b64_encoded = base64.b64encode(image_content).decode("utf-8")
        data_uri = f"data:{image.content_type};base64,{b64_encoded}"

        # THE GOATED WEB-TESTED PROMPT
        prompt = (
            f"Ultra realistic full-body fashion photo. "
            f"A {gender} model wearing a stylish {occasion} outfit for {season} (which must be completely different from the outfit the person is wearing in the input image). "
            f"Height: {height or '170'}cm, Weight: {weight or '65'}kg. "
            f"Body type: {bodyType}, well-fitted clothing. "
            f"Skin tone: {skinToneLabel or 'medium'}. "
            f"Color palette: {colorText or 'neutral tones'}. Use ONLY these colors. "
            f"CRITICAL: The face must stay EXACTLY consistent and the same as the person in the input image. Do not change their facial features. "
            f"Add a clean, high-fashion professional background which looks like a studio photoshoot and add a visible slight shadow of the person. "
            f"Sharp details. {variationSuffix or ''}"
        )
        
        print(f"DEBUG: Executing Nano-Banana identity swap for {gender} ({occasion}/{season})...")

        # Call Nano Banana with the bulletproof Base64 string
        output = replicate.run(
            "google/nano-banana",
            input={
                "image_input": [data_uri],  # Passing the Data URI guarantees the model sees it
                "prompt": prompt,
                "aspect_ratio": "1:1" 
            }
        )
            
        raw_result = output[0] if isinstance(output, list) else output
        image_url = raw_result.url if hasattr(raw_result, "url") else str(raw_result)
        
        print(f"Success! Image generated: {image_url}")
        
        return {"imageUrl": image_url}
        
    except Exception as e:
        print(f"CRITICAL API ERROR: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/")
def read_root():
    return {"status": "Backend is running flawlessly 🚀"}