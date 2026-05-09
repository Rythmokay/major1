<<<<<<< HEAD
import React, { useState } from 'react';
import { Sparkles, Hash } from 'lucide-react';
import { useAuth } from '@clerk/clerk-react';
import ReactMarkdown from 'react-markdown';

const BlogTitles = () => {
  const { getToken } = useAuth();

  const categories = [
    'General', 'Technology', 'Business', 'Health',
    'Lifestyle', 'Education', 'Travel', 'Food'
  ];

  const [selectedCategory, setSelectedCategory] = useState('General');
  const [input, setInput] = useState('');
  const [titles, setTitles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setTitles([]);

    try {
      const token = await getToken();

      const res = await fetch('http://localhost:8000/generate-titles', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          keyword: input,
          category: selectedCategory
        })
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.detail || 'Something went wrong');
      }

      const data = await res.json();
      setTitles(data.titles || []);

    } catch (err) {
      setError(err.message || 'Error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='h-full overflow-y-auto p-6 flex flex-col lg:flex-row gap-6 text-slate-700 bg-gray-50'>

      {/* FORM */}
      <form
        onSubmit={onSubmitHandler}
        className='w-full max-w-lg p-5 bg-white rounded-xl border border-gray-200 shadow-sm'
      >
        <div className='flex items-center gap-3'>
          <Sparkles className='w-6 text-purple-500' />
          <h1 className='text-xl font-semibold'>AI Title Generator</h1>
        </div>

        <p className='mt-6 text-sm font-medium'>Keyword</p>
        <input
          type='text'
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className='w-full p-2.5 px-3 mt-2 outline-none text-sm rounded-md border border-gray-300 focus:ring-2 focus:ring-purple-300'
          placeholder='The future of artificial intelligence'
          required
        />

        <p className='mt-4 text-sm font-medium'>Category</p>
        <div className='mt-3 flex gap-3 flex-wrap'>
          {categories.map((cat) => (
            <span
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`text-xs px-4 py-1 border rounded-full cursor-pointer transition ${
                selectedCategory === cat
                  ? 'bg-purple-100 text-purple-800 border-purple-400'
                  : 'text-gray-500 border-gray-300 hover:bg-gray-100'
              }`}
            >
              {cat}
            </span>
          ))}
        </div>

        {error && <p className='mt-3 text-xs text-red-500'>{error}</p>}

        <button
          type="submit"
          disabled={!input || loading}
          className={`w-full flex justify-center items-center gap-2 
          bg-gradient-to-r from-purple-500 to-indigo-500 
          text-white px-4 py-2 mt-6 text-sm rounded-lg shadow-md
          ${(!input || loading)
            ? 'opacity-50 cursor-not-allowed'
            : 'hover:opacity-90 active:scale-[0.98]'
          }`}
        >
          <Hash className='w-5' />
          {loading ? 'Generating...' : 'Generate Titles'}
        </button>
      </form>

      {/* RESULTS */}
      <div className='w-full max-w-lg p-4 bg-white rounded-lg flex flex-col border border-gray-200 min-h-96 max-h-[600px]'>
        <div className='flex items-center gap-3'>
          <Hash className='w-5 h-5 text-purple-500' />
          <h1 className='text-xl font-semibold'>Generated Titles</h1>
        </div>

        <div className='flex-1 flex justify-center items-center'>
          {loading ? (
            <p className='text-sm text-gray-400 animate-pulse'>Generating titles...</p>
          ) : titles.length === 0 ? (
            <div className='text-sm flex flex-col items-center gap-5 text-gray-400'>
              <Hash className='w-9 h-9' />
              <p>Enter keywords and click "Generate Titles"</p>
            </div>
          ) : (
            <ul className='overflow-y-auto text-sm text-gray-700 mt-4 space-y-2 w-full'>
              {titles.map((title, index) => (
                <li
                  key={index}
                  className='p-3 border rounded-md hover:bg-gray-50 cursor-pointer'
                >
                  <ReactMarkdown
                    components={{
                      h1: 'span',
                      h2: 'span',
                      h3: 'span',
                      p: 'span'
                    }}
                  >
                    {title}
                  </ReactMarkdown>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

    </div>
  );
};

export default BlogTitles;
=======
import React from 'react'

const BlogTitles = () => {
  return (
    <div>
      <h1>Blogs </h1>
    </div>
  )
}

export default BlogTitles
>>>>>>> 881c5fab4014bcaeb1f8bae9e456a17dcadcc16f
