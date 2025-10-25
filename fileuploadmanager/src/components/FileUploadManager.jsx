import React, { useState } from "react";

const FileUploadManager = () => {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [uploadProgress, setUploadProgress] = useState({});

  const handleFileChange = (e) => {
    setSelectedFiles([...e.target.files]);
  };

  const handleUpload = async () => {
    if (selectedFiles.length === 0) {
      alert("Please select files first!");
      return;
    }

    for (const file of selectedFiles) {
      const formData = new FormData();
      formData.append("file", file);

      try {
        const response = await fetch("http://localhost:5000/upload", {
          method: "POST",
          body: formData,
        });

        if (response.ok) {
          setUploadProgress((prev) => ({
            ...prev,
            [file.name]: 100,
          }));
        } else {
          console.error("Upload failed:", response.statusText);
        }
      } catch (error) {
        console.error("Error uploading file:", error);
      }
    }

    alert("Upload complete!");
    setSelectedFiles([]);
    setUploadProgress({});
  };

  return (
    <div className="w-full max-w-lg bg-white rounded-2xl shadow-lg p-6">
      <div className="flex flex-col items-center border-2 border-dashed border-blue-400 rounded-lg p-6 mb-4 bg-blue-50">
        <div className="text-5xl mb-2">⬆️</div>
        <p className="text-gray-700 mb-2">Select files to upload</p>
        <input
          type="file"
          multiple
          onChange={handleFileChange}
          className="mt-2"
        />
      </div>

      {selectedFiles.length > 0 && (
        <div className="mb-4">
          <h3 className="font-semibold text-gray-700 mb-2">Selected Files:</h3>
          <ul className="space-y-2">
            {selectedFiles.map((file) => (
              <li
                key={file.name}
                className="flex justify-between items-center bg-gray-100 rounded-lg p-2 text-sm"
              >
                <span>{file.name}</span>
                <div className="w-1/3 bg-gray-300 rounded-full h-2 ml-2">
                  <div
                    className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                    style={{
                      width: `${uploadProgress[file.name] || 0}%`,
                    }}
                  ></div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      <button
        onClick={handleUpload}
        className="w-full bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 transition duration-300"
      >
        Upload Files
      </button>
    </div>
  );
};

export default FileUploadManager;
