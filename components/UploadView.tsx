import React from 'react';
import { Header } from './Header';
import { ActionPanel } from './ActionPanel';
import { FileUpload } from './FileUpload';
import { ErrorMessage } from './ErrorMessage';

interface UploadViewProps {
    prompt: string;
    onPromptChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onFuse: () => void;
    isLoading: boolean;
    file: File | null;
    onFileChange: (file: File | null) => void;
    error: string | null;
    originalImageUrl: string | null;
}

export const UploadView: React.FC<UploadViewProps> = ({
    prompt,
    onPromptChange,
    onFuse,
    isLoading,
    file,
    onFileChange,
    error,
    originalImageUrl
}) => {
    return (
        <div className="w-full max-w-4xl mx-auto">
            <Header />

            <main className="mt-10 bg-white shadow-2xl rounded-2xl p-6 sm:p-10">
                {error && <ErrorMessage message={error} />}
                <ActionPanel
                    prompt={prompt}
                    onPromptChange={onPromptChange}
                    onFuse={onFuse}
                    isLoading={isLoading}
                    file={file}
                >
                    <FileUpload onFileChange={onFileChange} previewUrl={originalImageUrl} />
                </ActionPanel>
            </main>

            <footer className="text-center mt-10 text-gray-500 text-sm">
                <p>Powered by Gemini. Designed for inspiration.</p>
            </footer>
        </div>
    );
};