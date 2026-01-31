import React from 'react';
import { NyanGame } from './components/NyanGame';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col items-center p-4 bg-slate-900">
      <h1 className="text-3xl md:text-5xl text-white mb-6 drop-shadow-md text-center font-bold">
        CRYPTO ENJOYER <span className="text-xs align-top text-yellow-500">v1.3</span>
      </h1>
      
      {/* Layout Grid */}
      <div className="flex flex-col xl:flex-row gap-6 w-full max-w-[1600px] items-start">
        
        {/* Left Column: Legend */}
        <div className="w-full xl:w-64 bg-black/40 border border-white/20 rounded-lg p-6 text-white text-xs md:text-sm shadow-xl order-2 xl:order-1">
          <h2 className="text-lg text-yellow-400 mb-4 border-b border-white/20 pb-2">LEGEND</h2>
          
          <div className="space-y-4">
            <div>
              <p className="text-gray-400 mb-1">CONTROLS</p>
              <div className="flex gap-2 items-center flex-wrap">
                <span className="border border-white/40 px-2 py-1 rounded">W</span>
                <span className="border border-white/40 px-2 py-1 rounded">A</span>
                <span className="border border-white/40 px-2 py-1 rounded">S</span>
                <span className="border border-white/40 px-2 py-1 rounded">D</span>
              </div>
              <div className="mt-1 text-gray-500">or MOUSE</div>
              <div className="mt-1 flex gap-2 items-center">
                 <span className="border border-white/40 px-2 py-1 rounded">SHIFT</span>
                 <span>Panic Sell</span>
              </div>
            </div>

            <div>
              <p className="text-gray-400 mb-1">INCOME</p>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-[#FFD700] border border-white"></div>
                <div className="w-4 h-4 rounded-full bg-[#D946EF] border border-white"></div>
                <span>Collectibles (+$15)</span>
              </div>
            </div>

            <div>
              <p className="text-gray-400 mb-1">EXPENSES</p>
              <div className="flex items-center gap-2 text-green-400">
                <span>🔫 Auto-Shoot (-$5)</span>
              </div>
            </div>

            <div>
              <p className="text-gray-400 mb-1">ENEMIES</p>
              <div className="flex items-center gap-2">
                 <div className="w-4 h-4 bg-red-500 border border-white"></div>
                 <span>L2 Chains</span>
              </div>
              <div className="flex items-center gap-2 mt-1">
                 <div className="w-4 h-4 bg-red-900 border border-red-500"></div>
                 <span>Bogdanoff (DUMP IT)</span>
              </div>
            </div>

            <div>
              <p className="text-gray-400 mb-1">POWERUPS</p>
               <div className="flex items-center gap-2">
                <span>🚀 Moon Mode</span>
              </div>
               <div className="flex items-center gap-2">
                <span>🧲 Bull Magnet</span>
              </div>
            </div>
          </div>
        </div>

        {/* Center Column: Game */}
        <div className="flex-1 w-full order-1 xl:order-2 flex flex-col items-center">
          <div className="relative border-4 border-white rounded-lg shadow-2xl overflow-hidden bg-black w-full max-w-[1024px]">
            <NyanGame />
          </div>
        </div>

        {/* Right Column: BNB Image */}
        <div className="w-full xl:w-64 bg-black border border-white/20 rounded-lg overflow-hidden shadow-xl order-3 min-h-[300px] xl:min-h-[600px] relative">
            <img 
              src="https://i.ibb.co/Jjnfxd5g/bnb.png" 
              alt="BNB" 
              className="absolute inset-0 w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity"
            />
             <div className="absolute bottom-0 w-full bg-black/60 p-2 text-center text-white text-xs">
                FUNDS ARE SAFU
            </div>
        </div>

      </div>
    </div>
  );
};

export default App;