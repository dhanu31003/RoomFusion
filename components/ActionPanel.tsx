import React from 'react';

interface ActionPanelProps {
    prompt: string;
    onPromptChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onFuse: () => void;
    isLoading: boolean;
    file: File | null;
    children: React.ReactNode;
}

export const ActionPanel: React.FC<ActionPanelProps> = ({ prompt, onPromptChange, onFuse, isLoading, file, children }) => (
    <div className="space-y-6">
        {children}
        <input
            type="text"
            value={prompt}
            onChange={onPromptChange}
            placeholder="e.g., 'add a modern blue sofa' or 'make the walls light gray'"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-300 shadow-sm"
            disabled={isLoading}
        />
        <button
            onClick={onFuse}
            disabled={isLoading || !file || !prompt}
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-md text-lg font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-400 disabled:cursor-not-allowed transition-all duration-300 ease-in-out transform hover:scale-105 active:scale-100 disabled:scale-100 hover:shadow-xl"
        >
            {isLoading ? 'Fusing...' : 'Fuse It!'}
        </button>
    </div>
);