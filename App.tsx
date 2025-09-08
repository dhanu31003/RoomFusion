import React, { useState, useCallback } from 'react';
import { UploadView } from './components/UploadView';
import { LoadingView } from './components/LoadingView';
import { ResultsView } from './components/ResultsView';
import { WelcomeView } from './components/WelcomeView';
import { generateFusedImage, getShoppingSuggestions, FusionResult, ShoppingItem } from './services/geminiService';

type AppState = 'welcome' | 'upload' | 'loading' | 'results';
type ResultsViewMode = 'comparison' | 'fused_only';

// Helper to convert data URL to Blob
const dataURLtoBlob = (dataurl: string): Blob => {
    const arr = dataurl.split(',');
    const mime = arr[0].match(/:(.*?);/)?.[1];
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) {
        u8arr[n] = bstr.charCodeAt(n);
    }
    return new Blob([u8arr], { type: mime });
}

function App() {
  const [appState, setAppState] = useState<AppState>('welcome');
  const [resultsViewMode, setResultsViewMode] = useState<ResultsViewMode>('comparison');
  const [prompt, setPrompt] = useState('');
  const [initialPrompt, setInitialPrompt] = useState('');
  const [iterativePrompt, setIterativePrompt] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [originalImageUrl, setOriginalImageUrl] = useState<string | null>(null);
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [additiveSuggestions, setAdditiveSuggestions] = useState<string | null>(null);
  const [shoppingResults, setShoppingResults] = useState<ShoppingItem[] | null>(null);
  const [isShoppingLoading, setIsShoppingLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const handleFileChange = useCallback((selectedFile: File | null) => {
    setFile(selectedFile);
    if (selectedFile) {
      setOriginalImageUrl(URL.createObjectURL(selectedFile));
    } else {
      setOriginalImageUrl(null);
    }
    setError(null);
  }, []);

  const handlePromptChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setPrompt(e.target.value);
    setError(null);
  }, []);

  const handleIterativePromptChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setIterativePrompt(e.target.value);
  }, []);

  const handleFuse = async (currentPrompt: string, image: File | Blob) => {
    setAppState('loading');
    setError(null);
    setShoppingResults(null); 
    setResultsViewMode('comparison'); // Reset view mode on new fuse

    try {
      const result: FusionResult = await generateFusedImage(currentPrompt, image);
      
      setGeneratedImageUrl(`data:image/png;base64,${result.generatedImage}`);
      setAdditiveSuggestions(result.suggestions);
      setAppState('results');
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      console.error(e);
      setError(errorMessage);
      setAppState('upload');
    }
  };
  
  const handleInitialFuse = () => {
    if (!file || !prompt) {
      setError("Please upload an image and provide a description of the changes you'd like to see.");
      return;
    }
    setInitialPrompt(prompt);
    handleFuse(prompt, file);
  };

  const handleAdditiveFuse = (suggestionPrompt: string) => {
    if (!generatedImageUrl || !suggestionPrompt) return;
    const imageBlob = dataURLtoBlob(generatedImageUrl);
    setInitialPrompt(suggestionPrompt); 
    handleFuse(suggestionPrompt, imageBlob);
    setIterativePrompt('');
  };

  const handleShopTheLook = async () => {
    if (!generatedImageUrl) return;
    
    setIsShoppingLoading(true);
    setShoppingResults(null);
    setError(null);
    
    try {
        const imageBlob = dataURLtoBlob(generatedImageUrl);
        const results = await getShoppingSuggestions(imageBlob, initialPrompt);
        setShoppingResults(results);
    } catch (e) {
        const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
        setError(errorMessage);
    } finally {
        setIsShoppingLoading(false);
    }
  };

  const confirmAndSwitchView = () => {
    setResultsViewMode('fused_only');
  };

  const handleStart = () => {
    setAppState('upload');
  }

  const handleReset = () => {
    setAppState('upload');
    setResultsViewMode('comparison');
    setPrompt('');
    setInitialPrompt('');
    setIterativePrompt('');
    setFile(null);
    setOriginalImageUrl(null);
    setGeneratedImageUrl(null);
    setAdditiveSuggestions(null);
    setShoppingResults(null);
    setError(null);
  };

  if (appState === 'welcome') {
    return <WelcomeView onStart={handleStart} />;
  }

  if (appState === 'loading') {
    return <LoadingView />;
  }

  if (appState === 'results' && originalImageUrl && generatedImageUrl) {
    return (
      <ResultsView
        viewMode={resultsViewMode}
        originalImageUrl={originalImageUrl}
        generatedImageUrl={generatedImageUrl}
        additiveSuggestions={additiveSuggestions}
        shoppingResults={shoppingResults}
        isShoppingLoading={isShoppingLoading}
        onReset={handleReset}
        onAdditiveFuse={handleAdditiveFuse}
        onShopTheLook={handleShopTheLook}
        onConfirm={confirmAndSwitchView}
        error={error}
        iterativePrompt={iterativePrompt}
        onIterativePromptChange={handleIterativePromptChange}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <UploadView
            prompt={prompt}
            onPromptChange={handlePromptChange}
            onFuse={handleInitialFuse}
            isLoading={false}
            file={file}
            onFileChange={handleFileChange}
            error={error}
            originalImageUrl={originalImageUrl}
        />
    </div>
  );
}

export default App;