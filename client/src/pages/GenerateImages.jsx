<<<<<<< HEAD
import React, { useState } from 'react';
import { Sparkles, Image as ImageIcon } from 'lucide-react';

const GenerateImages = () => {
  const styles = [
    'Realistic',
    'Ghibli style',
    'Anime style',
    'Cartoon style',
    'Fantasy style',
    '3D style',
    'Portrait style'
  ];

  const [prompt, setPrompt] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('Realistic');
  const [image, setImage] = useState('');
  const [loading, setLoading] = useState(false);
  const [isPublic, setIsPublic] = useState(true);

  const generateImage = async (prompt, style) => {
    // Replace this with real API later
    return `https://via.placeholder.com/600x400.png?text=${encodeURIComponent(
      style + ' - ' + prompt
    )}`;
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const result = await generateImage(prompt, selectedStyle);

      console.log('Public:', isPublic); // send to backend later

      setImage(result);
    } catch (error) {
      console.error('Error generating image:', error);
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
          <Sparkles className="w-6 text-green-500" />
          <h1 className="text-xl font-semibold">AI Image Generator</h1>
        </div>

        {/* Prompt */}
        <p className="mt-6 text-sm font-medium">Describe Your Image</p>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="w-full p-3 mt-2 outline-none text-sm rounded-md border border-gray-300 focus:ring-2 focus:ring-green-300 resize-none h-28"
          placeholder="Describe what you want to see in the image..."
          required
        />

        {/* Styles */}
        <p className="mt-4 text-sm font-medium">Style</p>
        <div className="mt-3 flex gap-2 flex-wrap">
          {styles.map((style) => (
            <span
              key={style}
              onClick={() => setSelectedStyle(style)}
              className={`text-xs px-4 py-1 rounded-full cursor-pointer border transition ${
                selectedStyle === style
                  ? 'bg-purple-100 text-purple-700 border-purple-400'
                  : 'text-gray-500 border-gray-300 hover:bg-gray-100'
              }`}
            >
              {style}
            </span>
          ))}
        </div>

        {/* Public Toggle */}
        <div className="flex items-center justify-between mt-5">
          <p className="text-sm font-medium">Make this image public</p>
          <button
            type="button"
            onClick={() => setIsPublic(!isPublic)}
            className={`w-11 h-6 flex items-center rounded-full p-1 transition ${
              isPublic ? 'bg-green-500' : 'bg-gray-300'
            }`}
          >
            <div
              className={`bg-white w-4 h-4 rounded-full shadow-md transform transition ${
                isPublic ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Button */}
        <button
          type="submit"
          disabled={!prompt || loading}
          className={`w-full flex justify-center items-center gap-2 
          bg-green-500 text-white px-4 py-2 mt-6 text-sm rounded-lg shadow-md
          ${
            loading || !prompt
              ? 'opacity-50 cursor-not-allowed'
              : 'hover:bg-green-600 active:scale-[0.98]'
          }`}
        >
          <ImageIcon className="w-5" />
          {loading ? 'Generating...' : 'Generate Image'}
        </button>
      </form>

      {/* RIGHT PANEL */}
      <div className="w-full max-w-lg p-4 bg-white rounded-lg flex flex-col border border-gray-200 min-h-96 max-h-[600px]">

        <div className="flex items-center gap-3">
          <ImageIcon className="w-5 h-5 text-green-500" />
          <h1 className="text-xl font-semibold">Generated image</h1>
        </div>

        <div className="flex-1 flex justify-center items-center">
          {!image ? (
            <div className="text-sm flex flex-col items-center gap-5 text-gray-400">
              <ImageIcon className="w-10 h-10" />
              <p>Enter a topic and click “Generate image” to get started</p>
            </div>
          ) : (
            <img
              src={image}
              alt="Generated"
              className="mt-4 rounded-lg max-h-[400px] object-contain border"
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default GenerateImages;
=======
import React from 'react'

const GenerateImages = () => {
  return (
    <div>
      <h1>Generate Images</h1>
    </div>
  )
}

export default GenerateImages
>>>>>>> 881c5fab4014bcaeb1f8bae9e456a17dcadcc16f
