import React from 'react';
import { Header } from './Header';

interface WelcomeViewProps {
    onStart: () => void;
}

const FeatureCard: React.FC<{ icon: string; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
    <div className="bg-white/50 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white/20 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
        <div className="flex items-center justify-center h-12 w-12 rounded-full bg-indigo-500 text-white shadow-lg mb-4">
            <span className="text-2xl">{icon}</span>
        </div>
        <h3 className="text-xl font-bold text-gray-800">{title}</h3>
        <p className="text-gray-600 mt-2">{children}</p>
    </div>
);

const ShowcaseVideo: React.FC<{ src: string; title: string }> = ({ src, title }) => (
    <div className="rounded-xl overflow-hidden shadow-2xl aspect-video bg-slate-800">
        <video
            aria-label={title}
            className="w-full h-full object-cover"
            autoPlay
            loop
            muted
            playsInline
            src={src}
        />
    </div>
);

export const WelcomeView: React.FC<WelcomeViewProps> = ({ onStart }) => {
    return (
        <div className="min-h-screen bg-slate-100 py-10 px-4 animate-fade-in">
            <div className="w-full max-w-5xl mx-auto">
                <Header />

                <main className="mt-12 text-center">
                    <p className="max-w-3xl mx-auto text-lg text-gray-600 mb-10">
                        Welcome to the future of interior design. Transform your living space with the power of generative AI, and bring your vision to life in seconds.
                    </p>

                    <button
                        onClick={onStart}
                        className="py-4 px-10 bg-indigo-600 text-white text-xl font-semibold rounded-lg shadow-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-300 transform hover:scale-105"
                    >
                        Start Designing Now
                    </button>
                </main>

                <section className="mt-24">
                    <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">How It Works</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        <FeatureCard icon="📸" title="1. Upload">
                            Start by uploading a clear photo of any room you want to redesign.
                        </FeatureCard>
                        <FeatureCard icon="✍️" title="2. Transform">
                            Describe the changes you want to see. Add, remove, or change anything with simple text.
                        </FeatureCard>
                        <FeatureCard icon="🛍️" title="3. Shop">
                            Instantly find and buy items from your new design with our "Shop the Look" feature.
                        </FeatureCard>
                    </div>
                </section>
                
                <section className="mt-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="order-2 lg:order-1">
                        <h3 className="text-3xl font-bold text-gray-800 mb-4">Iterate & Perfect</h3>
                        <p className="text-lg text-gray-600">
                            Effortlessly add, remove, or alter elements in your room. See your ideas come to life instantly, allowing for rapid creative exploration until you find the perfect look.
                        </p>
                    </div>
                    <div className="order-1 lg:order-2">
                        <ShowcaseVideo src="https://storage.googleapis.com/gemini-ui-params/f92089539314457e_roomfusion_design_demo.mp4" title="Demonstration of room design iterations" />
                    </div>
                </section>
                
                <section className="mt-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div>
                         <ShowcaseVideo src="https://storage.googleapis.com/gemini-ui-params/61b7f23c91a32338_roomfusion_shop_demo.mp4" title="Demonstration of the shop the look feature" />
                    </div>
                    <div>
                        <h3 className="text-3xl font-bold text-gray-800 mb-4">From Vision to Reality</h3>
                        <p className="text-lg text-gray-600">
                           Discover furniture and decor that match your newly designed space. Our AI identifies shoppable items, making it easy to turn your virtual design into a real-world room.
                        </p>
                    </div>
                </section>

                <footer className="text-center mt-24 text-gray-500 text-sm">
                    <p>Created by Dhanush Pujari</p>
                </footer>
            </div>
        </div>
    );
};
