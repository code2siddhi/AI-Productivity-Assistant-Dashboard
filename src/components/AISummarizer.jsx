import React, { useState } from 'react';
import { Sparkles, Loader } from 'lucide-react';

function AISummarizer({ content, onSummary }) {
  const [loading, setLoading] = useState(false);

  const generateSummary = async () => {
    setLoading(true);
    try {
      // Mock AI summary - replace with actual API call
      const words = content.split(' ');
      const summary = words.length > 20 
        ? `Summary: ${words.slice(0, 15).join(' ')}... (Key points extracted from ${words.length} words)`
        : 'Content is already concise.';
      
      setTimeout(() => {
        onSummary(summary);
        setLoading(false);
      }, 1500);
    } catch (error) {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={generateSummary}
      disabled={loading || !content}
      className="flex items-center px-3 py-1 text-sm bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 rounded-lg hover:bg-purple-200 dark:hover:bg-purple-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
    >
      {loading ? (
        <Loader className="h-3 w-3 mr-1 animate-spin" />
      ) : (
        <Sparkles className="h-3 w-3 mr-1" />
      )}
      {loading ? 'Summarizing...' : 'AI Summary'}
    </button>
  );
}

export default AISummarizer;