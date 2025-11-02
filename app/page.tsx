"use client";

import { useState } from "react";
import UploadBox from "@/components/UploadBox";
import ThreeViewer from "@/components/ThreeViewer";
import LoadingSpinner from "@/components/LoadingSpinner";

export default function Home() {
  const [frontImage, setFrontImage] = useState<File | null>(null);
  const [sideImage, setSideImage] = useState<File | null>(null);
  const [modelUrl, setModelUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!frontImage || !sideImage) {
      setError("Please upload both front and side photos.");
      return;
    }

    setLoading(true);
    setError(null);
    setModelUrl(null);

    const formData = new FormData();
    formData.append("front", frontImage);
    formData.append("side", sideImage);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Generation failed");

      setModelUrl(data.modelUrl);
    } catch (err: any) {
      setError(err.message);
      setModelUrl("/fallback.obj");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-2">
          3D Face Mesh Generator
        </h1>
        <p className="text-center text-gray-600 mb-10">
          Upload front + side face photos ? Get 3D model (.glb)
        </p>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <UploadBox label="Front Face" onFileSelect={setFrontImage} preview={frontImage} />
          <UploadBox label="Side Face (Profile)" onFileSelect={setSideImage} preview={sideImage} />
        </div>

        <div className="text-center mb-8">
          <button
            onClick={handleGenerate}
            disabled={loading || !frontImage || !sideImage}
            className="px-8 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            {loading ? "Generating..." : "Generate 3D Model"}
          </button>
        </div>

        {loading && (
          <div className="flex justify-center mb-8">
            <LoadingSpinner />
          </div>
        )}

        {error && (
          <div className="text-red-600 text-center mb-4 p-3 bg-red-50 rounded-lg">
            {error}
          </div>
        )}

        {modelUrl && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-semibold mb-4 text-center">
              Your 3D Face Mesh
            </h2>
            <div className="h-96 bg-gray-50 rounded-lg overflow-hidden mb-4">
              <ThreeViewer modelUrl={modelUrl} />
            </div>
            <div className="text-center">
              <a
                href={modelUrl}
                download={modelUrl.endsWith(".glb") ? "face.glb" : "face.obj"}
                className="inline-block px-6 py-2 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition"
              >
                Download Model ({modelUrl.endsWith(".glb") ? ".glb" : ".obj"})
              </a>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
