<<<<<<< HEAD
import React, { useState } from 'react';
import { Sparkles, Edit } from 'lucide-react';
import { useAuth } from '@clerk/clerk-react';
import ReactMarkdown from 'react-markdown';

const WriteArticle = () => {
  const { getToken } = useAuth();

  const articleLength = [
    { length: 800, text: 'Short (500-800 words)' },
    { length: 1200, text: 'Medium (800-1200 words)' },
    { length: 1600, text: 'Long (1200+ words)' }
  ];

  const [selectedLength, setSelectedLength] = useState(articleLength[0]);
  const [input, setInput] = useState('');
  const [article, setArticle] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setArticle('');

    try {
      const token = await getToken();

      const res = await fetch('http://localhost:8000/generate-article', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          topic: input,
          length: selectedLength.length
        })
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.detail || 'Something went wrong');
      }

      const data = await res.json();
      setArticle(data.content || '');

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
          <Sparkles className='w-6 text-[#4A7AFF]' />
          <h1 className='text-xl font-semibold'>Article Configuration</h1>
        </div>

        <p className='mt-6 text-sm font-medium'>Article Topic</p>
        <input
          type='text'
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className='w-full p-2.5 px-3 mt-2 outline-none text-sm rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-300'
          placeholder='The future of artificial intelligence is...'
          required
        />

        <p className='mt-4 text-sm font-medium'>Article Length</p>
        <div className='mt-3 flex gap-3 flex-wrap sm:max-w-[82%]'>
          {articleLength.map((item) => (
            <span
              key={item.length}
              onClick={() => setSelectedLength(item)}
              className={`text-xs px-4 py-1 border rounded-full cursor-pointer transition ${
                selectedLength.text === item.text
                  ? 'bg-blue-100 text-blue-800 border-blue-400'
                  : 'text-gray-500 border-gray-300 hover:bg-gray-100'
              }`}
            >
              {item.text}
            </span>
          ))}
        </div>

        {error && <p className='mt-3 text-xs text-red-500'>{error}</p>}

        <button
          type="submit"
          disabled={!input || loading}
          className={`w-full flex justify-center items-center gap-2 
          bg-gradient-to-r from-[#1E4ED8] to-[#2563EB] 
          text-white px-4 py-2 mt-6 text-sm rounded-lg shadow-md
          ${(!input || loading)
            ? 'opacity-50 cursor-not-allowed'
            : 'hover:opacity-90 active:scale-[0.98]'
          }`}
        >
          <Edit className='w-5' />
          {loading ? 'Generating...' : 'Generate Article'}
        </button>
      </form>

      {/* OUTPUT */}
      <div className='w-full max-w-lg p-4 bg-white rounded-lg flex flex-col border border-gray-200 min-h-96 max-h-[600px]'>
        <div className='flex items-center gap-3'>
          <Edit className='w-5 h-5 text-[#4A7AFF]' />
          <h1 className='text-xl font-semibold'>Generated Article</h1>
        </div>

        <div className='flex-1 flex justify-center items-center'>
          {loading ? (
            <p className='text-sm text-gray-400 animate-pulse'>Generating your article...</p>
          ) : !article ? (
            <div className='text-sm flex flex-col items-center gap-5 text-gray-400'>
              <Edit className='w-9 h-9' />
              <p>Enter a topic and click "Generate article"</p>
            </div>
          ) : (
            <div className='overflow-y-auto mt-4 w-full pr-2'>
              
              {/* MARKDOWN RENDER */}
              <div className='prose prose-sm max-w-none'>
                <ReactMarkdown
                  components={{
                    h1: ({node, ...props}) => <h1 className="text-lg font-bold mt-4" {...props} />,
                    h2: ({node, ...props}) => <h2 className="text-md font-semibold mt-3" {...props} />,
                    p: ({node, ...props}) => <p className="mb-2" {...props} />,
                    li: ({node, ...props}) => <li className="ml-4 list-disc" {...props} />
                  }}
                >
                  {article}
                </ReactMarkdown>
              </div>

            </div>
          )}
        </div>
      </div>

    </div>
  );
};

export default WriteArticle;
=======
import React from 'react'

const WriteArticle = () => {
  return (
    <div>
      
    </div>
  )
}

export default WriteArticle
>>>>>>> 881c5fab4014bcaeb1f8bae9e456a17dcadcc16f
