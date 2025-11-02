export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center">
      <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
      <p className="mt-3 text-gray-700">Generating 3D mesh...</p>
    </div>
  );
}
