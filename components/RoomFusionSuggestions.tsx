import React from 'react';

interface SuggestionsProps {
  suggestions: string;
  onSuggestionClick: (prompt: string) => void;
}

const parseSuggestions = (text: string): string[] => {
  const items: string[] = [];
  // Regex to find items in a markdown list, ignoring the "**"
  const regex = /^\s*[\*\-]\s*(.*?)\s*$/gm;
  let match;

  while ((match = regex.exec(text)) !== null) {
    // Clean up any bold/italic markdown that might be included
    const cleanedItem = match[1].replace(/\*\*/g, '').replace(/_/g, '');
    items.push(cleanedItem);
  }
  return items;
};

export const RoomFusionSuggestions: React.FC<SuggestionsProps> = ({ suggestions, onSuggestionClick }) => {
  if (!suggestions) {
    return null;
  }
  
  const parsedItems = parseSuggestions(suggestions);

  if (parsedItems.length === 0) {
      return null;
  }

  return (
    <div className="my-10 bg-white shadow-xl rounded-xl p-6 sm:p-8 max-w-4xl mx-auto">
      <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">RoomFusion Suggestions ✨</h3>
      <div className="flex flex-wrap items-center justify-center gap-4">
        {parsedItems.map((item, index) => (
          <button
            key={index}
            onClick={() => onSuggestionClick(item)}
            title={`Add a ${item} to the room`}
            className="group text-center p-3 px-5 bg-slate-100 rounded-lg hover:bg-indigo-100 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            <span className="font-medium text-indigo-700 group-hover:text-indigo-800">{`Add a ${item}`}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
