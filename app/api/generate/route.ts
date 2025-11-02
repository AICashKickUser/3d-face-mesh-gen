import { NextRequest, NextResponse } from "next/server";

const HF_API_URL = "https://sherwinwu-deep3dfacereconpy.hf.space/api/predict";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const front = formData.get("front") as File;
    const side = formData.get("side") as File;

    if (!front || !side) {
      return NextResponse.json(
        { error: "Both front and side images are required." },
        { status: 400 }
      );
    }

    const hfForm = new FormData();
    hfForm.append("front_image", front);
    hfForm.append("side_image", side);

    const response = await fetch(HF_API_URL, {
      method: "POST",
      body: hfForm,
    });

    if (!response.ok) {
      const err = await response.text();
      console.error("HF API Error:", err);
      return NextResponse.json(
        { error: "Failed to generate 3D model. Try again." },
        { status: 500 }
      );
    }

    const result = await response.json();
    const modelUrl = result.data?.[0]?.url;

    if (!modelUrl) {
      return NextResponse.json(
        { error: "No model URL returned." },
        { status: 500 }
      );
    }

    return NextResponse.json({ modelUrl });
  } catch (error: any) {
    console.error("Backend error:", error);
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
