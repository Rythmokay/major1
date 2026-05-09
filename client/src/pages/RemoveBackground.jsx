<<<<<<< HEAD
import React, { useState } from 'react';
import { Eraser, Image as ImageIcon, Download, AlertCircle } from 'lucide-react';
import { useAuth } from '@clerk/clerk-react';

const RemoveBackground = () => {
  const [file, setFile]       = useState(null);
  const [preview, setPreview] = useState('');
  const [result, setResult]   = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');

  const { getToken } = useAuth();

  // ── File select ──────────────────────────────────────────
  const onFileChange = (e) => {
    const selected = e.target.files[0];
    if (!selected) return;

    setFile(selected);
    setPreview(URL.createObjectURL(selected));
    setResult('');
    setError('');
  };

  // ── Submit ───────────────────────────────────────────────
  const onSubmitHandler = async (e) => {
    e.preventDefault();
    if (!file) return;

    setLoading(true);
    setError('');
    setResult('');

    try {
      const token = await getToken();           // Clerk JWT

      const formData = new FormData();
      formData.append('file', file);

      const res = await fetch('http://localhost:8000/remove-background', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          // ⚠️ Do NOT set Content-Type here — browser sets it automatically
          //    with the correct multipart boundary for FormData
        },
        body: formData,
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({ detail: 'Unknown error' }));

        // 503 = model still loading on HF free tier
        if (res.status === 503) {
          setError('Model is warming up on HuggingFace. Please wait 20–30 seconds and try again.');
        } else {
          setError(errData.detail || `Request failed with status ${res.status}`);
        }
        return;
      }

      const data = await res.json();
      setResult(data.image);   // base64 data:image/png;base64,...

    } catch (err) {
      // Network-level error (e.g. backend not running, real CORS issue)
      setError('Could not reach the server. Make sure your backend is running on port 8000.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // ── Download helper ──────────────────────────────────────
  const downloadResult = () => {
    const a = document.createElement('a');
    a.href = result;
    a.download = `removed-bg-${Date.now()}.png`;
    a.click();
  };

  // ────────────────────────────────────────────────────────
  return (
    <div className="h-full overflow-y-auto p-6 flex flex-col lg:flex-row gap-6 text-slate-700">

      {/* ── LEFT PANEL ── */}
      <form
        onSubmit={onSubmitHandler}
        className="w-full max-w-lg p-5 bg-white rounded-xl border border-gray-200 shadow-sm"
      >
        <div className="flex items-center gap-3">
          <Eraser className="w-6 text-orange-500" />
          <h1 className="text-xl font-semibold">Background Removal</h1>
        </div>

        {/* Upload */}
        <p className="mt-6 text-sm font-medium">Upload image</p>
        <input
          type="file"
          accept="image/png, image/jpeg, image/webp"
          onChange={onFileChange}
          className="w-full mt-2 text-sm border border-gray-300 rounded-md p-2 cursor-pointer"
        />
        <p className="text-xs text-gray-400 mt-1">
          Supports JPG, PNG, WEBP — max recommended 5 MB
        </p>

        {/* Preview */}
        {preview && (
          <img
            src={preview}
            alt="Preview"
            className="mt-4 rounded-lg max-h-40 w-full object-contain border"
          />
        )}

        {/* Error banner */}
        {error && (
          <div className="mt-4 flex items-start gap-2 bg-red-50 border border-red-200 text-red-600 text-xs rounded-lg p-3">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* Submit button */}
        <button
          type="submit"
          disabled={!file || loading}
          className={`w-full flex justify-center items-center gap-2
            bg-gradient-to-r from-orange-400 to-red-500 text-white px-4 py-2 mt-6 text-sm rounded-lg shadow-md
            transition-all duration-150
            ${loading || !file
              ? 'opacity-50 cursor-not-allowed'
              : 'hover:opacity-90 active:scale-[0.98]'
            }`}
        >
          {loading ? (
            <>
              <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
              </svg>
              Removing background…
            </>
          ) : (
            <>
              <Eraser className="w-4 h-4" />
              Remove background
            </>
          )}
        </button>
      </form>

      {/* ── RIGHT PANEL ── */}
      <div className="w-full max-w-lg p-4 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col min-h-96 max-h-[600px]">

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ImageIcon className="w-5 h-5 text-orange-500" />
            <h1 className="text-xl font-semibold">Processed Image</h1>
          </div>

          {/* Download button — only shown when result is ready */}
          {result && (
            <button
              onClick={downloadResult}
              className="flex items-center gap-1.5 text-xs text-orange-500 border border-orange-300
                         rounded-lg px-3 py-1.5 hover:bg-orange-50 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              Download PNG
            </button>
          )}
        </div>

        {/* Result area */}
        <div className="flex-1 flex justify-center items-center mt-4">
          {loading ? (
            <div className="flex flex-col items-center gap-3 text-gray-400 text-sm">
              <svg className="animate-spin w-8 h-8 text-orange-400" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
              </svg>
              <p>Processing your image…</p>
              <p className="text-xs text-gray-300">This may take up to 30 s on first run</p>
            </div>
          ) : !result ? (
            <div className="text-sm flex flex-col items-center gap-4 text-gray-400">
              <ImageIcon className="w-10 h-10" />
              <p className="text-center">
                Upload an image and click "Remove Background" to get started
              </p>
            </div>
          ) : (
            // Checkerboard background to show transparency
            <div
              className="rounded-lg overflow-hidden border border-gray-200"
              style={{
                backgroundImage:
                  'linear-gradient(45deg,#e5e7eb 25%,transparent 25%),' +
                  'linear-gradient(-45deg,#e5e7eb 25%,transparent 25%),' +
                  'linear-gradient(45deg,transparent 75%,#e5e7eb 75%),' +
                  'linear-gradient(-45deg,transparent 75%,#e5e7eb 75%)',
                backgroundSize: '20px 20px',
                backgroundPosition: '0 0,0 10px,10px -10px,-10px 0',
              }}
            >
              <img
                src={result}
                alt="Background removed"
                className="max-h-[400px] object-contain"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RemoveBackground;
=======
import React from 'react'

const RemoveBackground = () => {
  return (
    <div>
      remove Background
    </div>
  )
}

export default RemoveBackground
>>>>>>> 881c5fab4014bcaeb1f8bae9e456a17dcadcc16f
