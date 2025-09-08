import React from 'react';

export const PacmanLoader: React.FC = () => {
  return (
    <>
      <style>{`
        .pacman-loader {
          display: flex;
          align-items: center;
          justify-content: center;
          height: 60px;
        }
        .pacman {
          width: 0;
          height: 0;
          border-right: 30px solid transparent;
          border-top: 30px solid #facc15; /* yellow-400 */
          border-left: 30px solid #facc15;
          border-bottom: 30px solid #facc15;
          border-top-left-radius: 30px;
          border-top-right-radius: 30px;
          border-bottom-left-radius: 30px;
          border-bottom-right-radius: 30px;
          animation: pacman-mouth 0.5s infinite;
          position: relative;
        }
        .dot {
          width: 12px;
          height: 12px;
          background-color: #facc15;
          border-radius: 50%;
          margin-left: 15px;
          animation: dot-disappear 1s infinite linear;
        }
        .dot:nth-of-type(1) { animation-delay: -0.25s; }
        .dot:nth-of-type(2) { animation-delay: -0.5s; }
        .dot:nth-of-type(3) { animation-delay: -0.75s; }
        @keyframes pacman-mouth {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(-35deg); }
        }
        @keyframes dot-disappear {
          0% { transform: translateX(0); opacity: 1; }
          99.99% { transform: translateX(-60px); opacity: 1; }
          100% { transform: translateX(-60px); opacity: 0; }
        }
      `}</style>
      <div className="pacman-loader">
        <div className="pacman"></div>
        <div className="dot"></div>
        <div className="dot"></div>
        <div className="dot"></div>
      </div>
    </>
  );
};