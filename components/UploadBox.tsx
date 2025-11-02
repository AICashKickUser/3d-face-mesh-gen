import { useState } from "react";
import Image from "next/image";

interface UploadBoxProps {
  label: string;
  onFileSelect: (file: File | null) => void;
  preview: File | null;
}

export default function UploadBox({ label, onFileSelect, preview }: UploadBoxProps) {
  const [dragActive, setDragActive] = useState(false);

  const handleFile = (file: File) => {
    if (file && file.type.startsWith("image/")) {
      onFileSelect(file);
    }
  };

  return (
    <div
      className={`border-2 border-dashed rounded-xl p-6 text-center transition ${
        dragActive ? "border-indigo-500 bg-indigo-50" : "border-gray-300"
      }`}
      onDragOver={(e) => {
        e.preventDefault();
        setDragActive(true);
      }}
      onDragLeave={(e) => {
        e.preventDefault();
        setDragActive(false);
      }}
      onDrop={(e) => {
        e.preventDefault();
        setDragActive(false);
        if (e.dataTransfer.files[0]) {
          handleFile(e.dataTransfer.files[0]);
        }
      }}
    >
      <input
        type="file"
        accept="image/*"
        className="hidden"
        id={`upload-${label}`}
        onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
      />
      <label
        htmlFor={`upload-${label}`}
        className="cursor-pointer block"
      >
        {preview ? (
          <div className="relative h-48 mx-auto mb-4">
            <Image
              src={URL.createObjectURL(preview)}
              alt={label}
              fill
              className="object-cover rounded-lg"
            />
          </div>
        ) : (
          <div className="h-32 flex items-center justify-center">
            <div>
              <div className="text-4xl mb-2">Photo</div>
              <p className="text-sm text-gray-600">{label}</p>
              <p className="text-xs text-gray-500 mt-1">Click or drop image</p>
            </div>
          </div>
        )}
      </label>
      {preview && (
        <button
          onClick={() => onFileSelect(null)}
          className="text-xs text-red-600 hover:underline mt-2"
        >
          Remove
        </button>
      )}
    </div>
  );
}
