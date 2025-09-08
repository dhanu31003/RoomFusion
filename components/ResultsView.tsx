import React from 'react';
import { ResultDisplay } from './ResultDisplay';
import { ShoppingResults, ShoppingItem } from './ShoppingResults';
import { RoomFusionSuggestions } from './RoomFusionSuggestions';
import { ErrorMessage } from './ErrorMessage';

interface ResultsViewProps {
  viewMode: 'comparison' | 'fused_only';
  originalImageUrl: string;
  generatedImageUrl: string;
  additiveSuggestions: string | null;
  shoppingResults: ShoppingItem[] | null;
  isShoppingLoading: boolean;
  onReset: () => void;
  onAdditiveFuse: (prompt: string) => void;
  onShopTheLook: () => void;
  onConfirm: () => void;
  error: string | null;
  iterativePrompt: string;
  onIterativePromptChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const ResultsView: React.FC<ResultsViewProps> = ({ 
    viewMode,
    originalImageUrl, 
    generatedImageUrl, 
    additiveSuggestions,
    shoppingResults,
    isShoppingLoading,
    onReset,
    onAdditiveFuse,
    onShopTheLook,
    onConfirm,
    error,
    iterativePrompt,
    onIterativePromptChange,
}) => {
  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 animate-fade-in">
        <div className="w-full max-w-7xl mx-auto">
            <header className="text-center mb-10">
                <h1 className="text-5xl sm:text-6xl font-extrabold text-gray-900 tracking-tight">
                    <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Room</span>Fusion ✨
                </h1>
                <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-600">
                    Your vision, brought to life. Iterate on your design or shop the look.
                </p>
            </header>
            
            <main>
                <ResultDisplay 
                    viewMode={viewMode}
                    originalImageUrl={originalImageUrl} 
                    generatedImageUrl={generatedImageUrl}
                >
                    {viewMode === 'fused_only' && (
                      <ShoppingResults 
                          results={shoppingResults}
                          isLoading={isShoppingLoading}
                      />
                    )}
                </ResultDisplay>

                {error && <div className="max-w-4xl mx-auto"><ErrorMessage message={error} /></div>}

                {viewMode === 'comparison' && (
                    <div className="text-center mt-8">
                        <button
                            onClick={onConfirm}
                            className="py-3 px-8 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-300 transform hover:scale-105"
                        >
                            Confirm & View ✨
                        </button>
                    </div>
                )}
                
                {viewMode === 'fused_only' && (
                    <>
                        <div className="my-10 bg-white shadow-xl rounded-xl p-6 sm:p-8 max-w-4xl mx-auto">
                            <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Refine Your Design</h3>
                            <div className="flex flex-col sm:flex-row items-center gap-4">
                                <input
                                    type="text"
                                    value={iterativePrompt}
                                    onChange={onIterativePromptChange}
                                    placeholder="e.g., 'change the floor to light wood'"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-300 shadow-sm"
                                />
                                <button
                                    onClick={() => onAdditiveFuse(iterativePrompt)}
                                    disabled={!iterativePrompt}
                                    className="w-full sm:w-auto flex-shrink-0 py-3 px-6 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-300 transform hover:scale-105 disabled:bg-indigo-400 disabled:cursor-not-allowed"
                                >
                                    Update
                                </button>
                            </div>
                        </div>
                        
                        {additiveSuggestions && !shoppingResults && (
                        <RoomFusionSuggestions 
                            suggestions={additiveSuggestions}
                            onSuggestionClick={onAdditiveFuse}
                        />
                        )}

                        {!shoppingResults && !isShoppingLoading && additiveSuggestions && (
                            <div className="text-center mt-8">
                                <button
                                    onClick={onShopTheLook}
                                    className="py-3 px-6 bg-purple-600 text-white font-semibold rounded-lg shadow-md hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 transition-all duration-300 transform hover:scale-105"
                                >
                                    🛍️ Shop the Look
                                </button>
                            </div>
                        )}
                    </>
                )}
            </main>

            <footer className="text-center mt-12">
                <button
                onClick={onReset}
                className="w-full max-w-xs mx-auto flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-md text-lg font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-300 ease-in-out transform hover:scale-105 active:scale-100 hover:shadow-xl"
                >
                Fuse Another Room
                </button>
            </footer>
        </div>
    </div>
  );
};