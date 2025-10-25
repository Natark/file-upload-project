import React from "react";
import FileUploadManager from "./components/FileUploadManager";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">
      <h1 className="text-3xl font-bold text-blue-600 mb-8">
        File Upload Manager
      </h1>
      <FileUploadManager />
    </div>
  );
}

export default App;
