<<<<<<< HEAD
import React, { useState } from 'react';
import { Scissors, Image as ImageIcon } from 'lucide-react';

const RemoveObject = () => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState('');
  const [result, setResult] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  // Handle file upload
  const onFileChange = (e) => {
    const selected = e.target.files[0];
    if (!selected) return;

    setFile(selected);
    setPreview(URL.createObjectURL(selected));
    setResult('');
  };

  const removeObject = async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(preview);
      }, 1500);
    });
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    if (!file || !description) return;

    setLoading(true);

    try {
      const processed = await removeObject();
      console.log('Remove:', description);
      setResult(processed);
    } catch (err) {
      console.error('Error:', err);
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
          <Scissors className="w-6 text-blue-500" />
          <h1 className="text-xl font-semibold">Object Removal</h1>
        </div>

        {/* Upload */}
        <p className="mt-6 text-sm font-medium">Upload image</p>
        <input
          type="file"
          accept="image/png, image/jpeg"
          onChange={onFileChange}
          className="w-full mt-2 text-sm border border-gray-300 rounded-md p-2 cursor-pointer"
        />

        {/* Preview */}
        {preview && (
          <img
            src={preview}
            alt="Preview"
            className="mt-4 rounded-lg max-h-40 object-contain border"
          />
        )}

        {/* Description */}
        <p className="mt-4 text-sm font-medium">Describe object to remove</p>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="e.g. car in background, tree from the image"
          className="w-full p-3 mt-2 outline-none text-sm rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-300 resize-none h-24"
          required
        />

        <p className="text-xs text-gray-400 mt-1">
          Be specific about what you want to remove
        </p>

        {/* Button */}
        <button
          type="submit"
          disabled={!file || !description || loading}
          className={`w-full flex justify-center items-center gap-2 
          bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-2 mt-6 text-sm rounded-lg shadow-md
          ${
            loading || !file || !description
              ? 'opacity-50 cursor-not-allowed'
              : 'hover:opacity-90 active:scale-[0.98]'
          }`}
        >
          <Scissors className="w-5" />
          {loading ? 'Removing...' : 'Remove object'}
        </button>
      </form>

      {/* RIGHT PANEL */}
      <div className="w-full max-w-lg p-4 bg-white rounded-lg flex flex-col border border-gray-200 min-h-96 max-h-[600px]">

        <div className="flex items-center gap-3">
          <ImageIcon className="w-5 h-5 text-blue-500" />
          <h1 className="text-xl font-semibold">Processed Image</h1>
        </div>

        <div className="flex-1 flex justify-center items-center">
          {!result ? (
            <div className="text-sm flex flex-col items-center gap-5 text-gray-400">
              <Scissors className="w-10 h-10" />
              <p>
                Upload an image and describe what to remove
              </p>
            </div>
          ) : (
            <img
              src={result}
              alt="Processed"
              className="mt-4 rounded-lg max-h-[400px] object-contain border"
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default RemoveObject;
=======
import React from 'react'

const RemoveObject = () => {
  return (
    <div>
      RemoveOBject
    </div>
  )
}

export default RemoveObject
>>>>>>> 881c5fab4014bcaeb1f8bae9e456a17dcadcc16f
