<<<<<<< HEAD
import React, { useState } from "react";
import { FileText, UploadCloud } from "lucide-react";

const ResumeReview = () => {
  const [file, setFile] = useState(null);
  const [analysis, setAnalysis] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle file upload
  const onFileChange = (e) => {
    const selected = e.target.files[0];
    if (!selected) return;

    setFile(selected);
    setAnalysis("");
  };

  // Fake API simulation
  const analyzeResume = async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(`
✅ Strong points:
- Good structure and formatting
- Clear work experience

⚠️ Improvements:
- Add measurable achievements
- Improve summary section

💡 Suggestions:
- Include keywords for ATS
- Highlight leadership experience
        `);
      }, 1500);
    });
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    if (!file) return;

    setLoading(true);

    try {
      const result = await analyzeResume();
      setAnalysis(result);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full overflow-y-auto p-6 flex flex-col lg:flex-row gap-6 text-slate-700">

      {/* LEFT PANEL */}
      <form
        onSubmit={onSubmitHandler}
        className="w-full max-w-lg p-5 bg-white rounded-xl border border-gray-200 shadow-sm"
      >
        <div className="flex items-center gap-3">
          <UploadCloud className="w-6 text-green-500" />
          <h1 className="text-xl font-semibold">Resume Review</h1>
        </div>

        {/* Upload */}
        <p className="mt-6 text-sm font-medium">Upload Resume</p>
        <input
          type="file"
          accept=".pdf,.png,.jpg"
          onChange={onFileChange}
          className="w-full mt-2 text-sm border border-gray-300 rounded-md p-2 cursor-pointer"
        />

        <p className="text-xs text-gray-400 mt-1">
          Supports PDF, PNG, JPG formats
        </p>

        {/* File preview */}
        {file && (
          <div className="mt-4 text-sm text-gray-600 border p-3 rounded-md">
            📄 {file.name}
          </div>
        )}

        {/* Button */}
        <button
          type="submit"
          disabled={!file || loading}
          className={`w-full flex justify-center items-center gap-2 
          bg-gradient-to-r from-green-500 to-teal-500 text-white px-4 py-2 mt-6 text-sm rounded-lg shadow-md
          ${
            loading || !file
              ? "opacity-50 cursor-not-allowed"
              : "hover:opacity-90 active:scale-[0.98]"
          }`}
        >
          <FileText className="w-5" />
          {loading ? "Analyzing..." : "Review Resume"}
        </button>
      </form>

      {/* RIGHT PANEL */}
      <div className="w-full max-w-lg p-4 bg-white rounded-lg flex flex-col border border-gray-200 min-h-96 max-h-[600px]">

        <div className="flex items-center gap-3">
          <FileText className="w-5 h-5 text-green-500" />
          <h1 className="text-xl font-semibold">Analysis Results</h1>
        </div>

        <div className="flex-1 flex justify-center items-center">
          {!analysis ? (
            <div className="text-sm flex flex-col items-center gap-4 text-gray-400 text-center">
              <FileText className="w-10 h-10" />
              <p>
                Upload your resume and click "Review Resume" to get started
              </p>
            </div>
          ) : (
            <pre className="mt-4 whitespace-pre-wrap text-sm bg-gray-50 p-4 rounded-md border w-full">
              {analysis}
            </pre>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResumeReview;
=======
import React from 'react'

const ReviewResume = () => {
  return (
    <div>
      Review Resume
    </div>
  )
}

export default ReviewResume
>>>>>>> 881c5fab4014bcaeb1f8bae9e456a17dcadcc16f
