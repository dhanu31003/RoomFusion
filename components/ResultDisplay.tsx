import React from 'react';

interface ImageCardProps {
    imageUrl: string;
    title: string;
    children?: React.ReactNode;
    isSingleView?: boolean;
}

const ImageCard: React.FC<ImageCardProps> = ({ imageUrl, title, children, isSingleView }) => (
    <div className={`p-3 group ${isSingleView ? 'w-full max-w-md mx-auto' : 'w-full md:w-1/2'}`}>
        <h3 className="text-lg font-semibold text-center text-gray-700 mb-3">{title}</h3>
        <div className="relative aspect-w-1 aspect-h-1 bg-white rounded-xl overflow-hidden shadow-lg transition-all duration-300 ease-in-out group-hover:shadow-2xl group-hover:-translate-y-1">
            <img src={imageUrl} alt={title} className="w-full h-full object-contain" />
            {children}
        </div>
    </div>
);

interface ResultDisplayProps {
    viewMode: 'comparison' | 'fused_only';
    originalImageUrl: string;
    generatedImageUrl: string;
    children?: React.ReactNode; 
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ viewMode, originalImageUrl, generatedImageUrl, children }) => {
    return (
        <div className="my-6">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">Fusion Result</h2>
            <div className="flex flex-col md:flex-row justify-center items-start">
                {viewMode === 'comparison' && (
                  <ImageCard imageUrl={originalImageUrl} title="Original" />
                )}
                <ImageCard 
                  imageUrl={generatedImageUrl} 
                  title="Fused ✨"
                  isSingleView={viewMode === 'fused_only'}
                >
                    {children}
                </ImageCard>
            </div>
        </div>
    );
};