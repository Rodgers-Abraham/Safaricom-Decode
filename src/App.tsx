import React, { useState } from 'react';

export default function App() {
  const [acreage, setAcreage] = useState<number>(1200);
  const [yieldPerAcre, setYieldPerAcre] = useState<number>(175);
  
  // Using the price from the UI design ($4.38/bu)
  const pricePerBu = 4.38;
  const estimatedRevenue = acreage * yieldPerAcre * pricePerBu;

  return (
    <div className="bg-background text-on-surface min-h-screen pb-24 relative overflow-hidden">
      <div className="scanlines"></div>
      <div className="static-noise"></div>
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-black/90 border-b border-primary/30 backdrop-blur-md">
        <div className="flex items-center justify-between px-6 h-16 w-full max-w-screen-xl mx-auto">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-primary" data-icon="analytics">analytics</span>
            <h1 className="font-headline font-extrabold text-lg tracking-tighter text-primary glitch-text" data-text="Farm-to-Fortune">Farm-to-Fortune</h1>
          </div>
          <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-primary/20 transition-colors active:scale-95 duration-150">
            <span className="material-symbols-outlined text-primary" data-icon="notifications">notifications</span>
          </button>
        </div>
      </header>

      <main className="pt-20 px-4 space-y-8 max-w-screen-xl mx-auto">
        {/* Hero: Market Price Predictor */}
        <section className="space-y-4 relative z-10">
          <div className="flex justify-between items-end">
            <div>
              <span className="font-label text-xs font-semibold text-tertiary uppercase tracking-widest">Market Intel</span>
              <h2 className="font-headline text-2xl font-bold text-primary glitch-text" data-text="Price Predictor">Price Predictor</h2>
            </div>
            <div className="flex gap-1">
              <span className="px-3 py-1 rounded-full bg-primary/20 border border-primary text-primary text-xs font-bold">Corn</span>
              <span className="px-3 py-1 rounded-full text-secondary text-xs font-medium border border-transparent">Wheat</span>
            </div>
          </div>
          <div className="bg-surface-container-highest border border-primary/30 rounded-xl p-6 shadow-[0_0_15px_rgba(0,255,255,0.2)] overflow-hidden relative">
            <div className="flex justify-between items-start mb-6">
              <div>
                <div className="text-3xl font-headline font-extrabold text-primary">$4.38<span className="text-sm font-medium text-on-surface-variant ml-1">/bu</span></div>
                <div className="flex items-center gap-1 text-tertiary-fixed-variant font-label text-xs font-bold">
                  <span className="material-symbols-outlined text-[14px]" data-icon="trending_up">trending_up</span>
                  +12.4% Predicted
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs font-label text-on-surface-variant uppercase tracking-tighter">AI Target (30d)</div>
                <div className="text-xl font-headline font-bold text-secondary">$4.92</div>
              </div>
            </div>
            {/* Simple SVG Line Chart Visualization */}
            <div className="h-32 w-full mt-4">
              <svg className="w-full h-full overflow-visible" viewBox="0 0 400 100">
                {/* Current Trace */}
                <path className="text-primary-container" d="M0,80 Q50,75 100,85 T200,60 T300,70 T400,55" fill="none" stroke="currentColor" strokeWidth={2}></path>
                {/* AI Forecast (Dashed) */}
                <path className="text-secondary" d="M400,55 Q450,40 500,30" fill="none" stroke="currentColor" strokeDasharray="4 2" strokeWidth={2}></path>
                {/* Gradient Fill */}
                <defs>
                  <linearGradient id="chartGrad" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#b1f0ce" stopOpacity={0.3}></stop>
                    <stop offset="100%" stopColor="#b1f0ce" stopOpacity={0}></stop>
                  </linearGradient>
                </defs>
                <path d="M0,80 Q50,75 100,85 T200,60 T300,70 T400,55 V100 H0 Z" fill="url(#chartGrad)"></path>
              </svg>
            </div>
            <div className="flex justify-between mt-2 font-label text-[10px] text-on-surface-variant opacity-60">
              <span>NOW</span>
              <span>15 DAYS</span>
              <span>30 DAYS AI FORECAST</span>
            </div>
          </div>
        </section>

        {/* Profitability Calculator Section */}
        <section className="bg-surface-container-highest border border-tertiary/30 rounded-xl p-6 space-y-6 relative z-10 shadow-[0_0_15px_rgba(255,0,255,0.1)]">
          <h2 className="font-headline text-xl font-bold text-tertiary glitch-text" data-text="Profitability Simulator">Profitability Simulator</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="font-label text-xs text-primary font-medium">Acreage</label>
              <div className="bg-black border border-primary/50 rounded-lg p-3 flex items-center gap-2">
                <input 
                  className="bg-transparent border-none p-0 w-full font-headline font-bold text-primary focus:ring-0 outline-none" 
                  type="number" 
                  value={acreage}
                  onChange={(e) => setAcreage(Number(e.target.value))}
                />
                <span className="text-xs font-label text-tertiary">AC</span>
              </div>
            </div>
            <div className="space-y-2">
              <label className="font-label text-xs text-primary font-medium">Exp. Yield</label>
              <div className="bg-black border border-primary/50 rounded-lg p-3 flex items-center gap-2">
                <input 
                  className="bg-transparent border-none p-0 w-full font-headline font-bold text-primary focus:ring-0 outline-none" 
                  type="number" 
                  value={yieldPerAcre}
                  onChange={(e) => setYieldPerAcre(Number(e.target.value))}
                />
                <span className="text-xs font-label text-tertiary">BU/AC</span>
              </div>
            </div>
          </div>
          <div className="bg-black border border-tertiary rounded-xl p-5 text-tertiary flex justify-between items-center relative overflow-hidden">
            <div className="absolute right-0 top-0 w-32 h-32 bg-tertiary rounded-full -mr-16 -mt-16 opacity-20 blur-xl"></div>
            <div className="z-10">
              <div className="text-[10px] font-label uppercase tracking-widest opacity-80 text-primary">Estimated Revenue</div>
              <div className="text-2xl font-headline font-extrabold tracking-tight glitch-text" data-text={estimatedRevenue.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}>
                {estimatedRevenue.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
              </div>
            </div>
            <button className="bg-tertiary/10 hover:bg-tertiary/30 border border-tertiary/50 p-2 rounded-full backdrop-blur-sm z-10 transition-all active:scale-90">
              <span className="material-symbols-outlined text-tertiary" data-icon="refresh">refresh</span>
            </button>
          </div>
        </section>

        {/* What to Plant AI Insights */}
        <section className="space-y-4 relative z-10">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-xl font-bold text-primary glitch-text" data-text="AI Recommendations">AI Recommendations</h2>
            <span className="text-xs font-label text-tertiary font-bold cursor-pointer hover:underline">See All</span>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4 -mx-4 px-4 snap-x no-scrollbar">
            {/* Card 1 */}
            <div className="min-w-[180px] bg-black border border-tertiary/50 p-4 rounded-xl shadow-[0_0_10px_rgba(255,0,255,0.2)] snap-start border-l-4 border-l-tertiary">
              <div className="w-10 h-10 rounded-full bg-tertiary/20 mb-3 flex items-center justify-center border border-tertiary">
                <span className="material-symbols-outlined text-tertiary" data-icon="potted_plant">potted_plant</span>
              </div>
              <div className="font-headline font-bold text-primary">Quinoa</div>
              <div className="font-label text-xs text-tertiary mt-1 font-semibold">+15% Demand</div>
              <div className="mt-4 flex items-center gap-2">
                <div className="flex-1 h-1 bg-surface-container-highest rounded-full overflow-hidden">
                  <div className="w-1/3 h-full bg-tertiary shadow-[0_0_5px_#ff00ff]"></div>
                </div>
                <span className="text-[10px] font-label font-bold text-tertiary">LOW RISK</span>
              </div>
            </div>
            {/* Card 2 */}
            <div className="min-w-[180px] bg-black border border-secondary/50 p-4 rounded-xl shadow-[0_0_10px_rgba(0,255,255,0.2)] snap-start border-l-4 border-l-secondary">
              <div className="w-10 h-10 rounded-full bg-secondary/20 mb-3 flex items-center justify-center border border-secondary">
                <span className="material-symbols-outlined text-secondary" data-icon="water_drop">water_drop</span>
              </div>
              <div className="font-headline font-bold text-primary">Sorghum</div>
              <div className="font-label text-xs text-secondary mt-1 font-semibold">+8% Resilience</div>
              <div className="mt-4 flex items-center gap-2">
                <div className="flex-1 h-1 bg-surface-container-highest rounded-full overflow-hidden">
                  <div className="w-1/2 h-full bg-secondary shadow-[0_0_5px_#00ffff]"></div>
                </div>
                <span className="text-[10px] font-label font-bold text-secondary">MED RISK</span>
              </div>
            </div>
            {/* Card 3 */}
            <div className="min-w-[180px] bg-black border border-primary/50 p-4 rounded-xl shadow-[0_0_10px_rgba(0,255,255,0.2)] snap-start border-l-4 border-l-primary">
              <div className="w-10 h-10 rounded-full bg-primary/20 mb-3 flex items-center justify-center border border-primary">
                <span className="material-symbols-outlined text-primary" data-icon="eco">eco</span>
              </div>
              <div className="font-headline font-bold text-primary">Organic Soy</div>
              <div className="font-label text-xs text-primary mt-1 font-semibold">+22% Margin</div>
              <div className="mt-4 flex items-center gap-2">
                <div className="flex-1 h-1 bg-surface-container-highest rounded-full overflow-hidden">
                  <div className="w-3/4 h-full bg-primary shadow-[0_0_5px_#00ffff]"></div>
                </div>
                <span className="text-[10px] font-label font-bold text-primary">HIGH RISK</span>
              </div>
            </div>
          </div>
        </section>

        {/* Logistics Map Simulation */}
        <section className="space-y-4 relative z-10">
          <h2 className="font-headline text-xl font-bold text-primary glitch-text" data-text="Supply Chain Flow">Supply Chain Flow</h2>
          <div className="aspect-video bg-black border border-primary/50 rounded-xl overflow-hidden relative shadow-[0_0_20px_rgba(0,255,255,0.15)]">
            {/* Abstract Map Image */}
            <img 
              className="w-full h-full object-cover opacity-30 mix-blend-screen filter hue-rotate-180 contrast-150" 
              alt="minimalist aerial topography map of farmland with clean graphic overlays of logistics routes and nodes" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC7V2ntCwl1i33RQWhBa0O8ss0JPWVpgfCTEcI_Y-Y5JbbH83GR0Gccc6DqO_MSjrH7x6SO78BeESOcVR0tjcHONJRQ8yT4r5HvfT3wWr9b4P9bfMIiRTy74QEBtuTGSCO8Xrt6zaPDvmDUTzg7MV79Y60kdeXBvvF92iDWp-AcIkgCnZPB121KWgf5ivByGH0A8UGoXKhpMS6lun7kMfxuev6PpsNIaf4186GWOiaq-GxbU5d2-NEEDxe9SaapZ8idmZMP4Px3xsL4"
              referrerPolicy="no-referrer"
            />
            {/* SVG Route Simulation Overlays */}
            <div className="absolute inset-0 p-8 flex flex-col justify-between">
              <div className="flex justify-between">
                <div className="w-6 h-6 bg-tertiary rounded-full flex items-center justify-center ring-4 ring-tertiary/30 shadow-[0_0_10px_#ff00ff]">
                  <span className="material-symbols-outlined text-[14px] text-black" data-icon="home">home</span>
                </div>
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center shadow-[0_0_10px_#00ffff]">
                  <span className="material-symbols-outlined text-[14px] text-black" data-icon="factory">factory</span>
                </div>
              </div>
              <div className="flex justify-end gap-12">
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center shadow-[0_0_10px_#00ffff]">
                  <span className="material-symbols-outlined text-[14px] text-black" data-icon="hub">hub</span>
                </div>
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center shadow-[0_0_10px_#00ffff]">
                  <span className="material-symbols-outlined text-[14px] text-black" data-icon="ferry">boat_bus</span>
                </div>
              </div>
            </div>
            {/* Animated Route Line (Simulated via SVG) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              <path d="M 40,40 C 120,40 180,120 320,40" fill="none" opacity="0.8" stroke="#ff00ff" strokeDasharray="6,4" strokeWidth={3} className="drop-shadow-[0_0_5px_#ff00ff]"></path>
              <path d="M 40,40 C 60,100 120,150 200,160" fill="none" opacity="0.8" stroke="#00ffff" strokeDasharray="6,4" strokeWidth={3} className="drop-shadow-[0_0_5px_#00ffff]"></path>
            </svg>
            <div className="absolute bottom-3 left-3 bg-black/80 border border-primary/50 backdrop-blur p-2 rounded-lg text-[10px] font-label font-bold flex gap-3 shadow-[0_0_10px_rgba(0,255,255,0.2)]">
              <div className="flex items-center gap-1 text-tertiary"><span className="w-2 h-2 rounded-full bg-tertiary shadow-[0_0_5px_#ff00ff]"></span> FARM</div>
              <div className="flex items-center gap-1 text-primary"><span className="w-2 h-2 rounded-full bg-primary shadow-[0_0_5px_#00ffff]"></span> HUBS</div>
            </div>
          </div>
          <div className="bg-black border border-primary/30 rounded-lg p-4 flex items-center justify-between shadow-[0_0_10px_rgba(0,255,255,0.1)]">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/20 border border-primary/50 rounded-lg">
                <span className="material-symbols-outlined text-primary" data-icon="local_shipping">local_shipping</span>
              </div>
              <div>
                <div className="text-xs font-bold text-primary">In Transit: Route A-12</div>
                <div className="text-[10px] text-tertiary font-label">ETA: 4h 20m • Est. Fuel Cost: $1.2k</div>
              </div>
            </div>
            <span className="material-symbols-outlined text-primary" data-icon="chevron_right">chevron_right</span>
          </div>
        </section>
      </main>

      {/* BottomNavBar */}
      <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 py-3 pb-safe bg-black/90 backdrop-blur-md z-50 border-t border-primary/50 shadow-[0_-4px_20px_rgba(0,255,255,0.15)] rounded-t-xl">
        <button className="flex flex-col items-center justify-center bg-primary/20 border border-primary text-primary rounded-xl p-2 min-w-[64px] transition-all tap-highlight-transparent active:scale-90 shadow-[0_0_10px_rgba(0,255,255,0.2)]">
          <span className="material-symbols-outlined" data-icon="trending_up">trending_up</span>
          <span className="font-label text-[11px] font-medium uppercase tracking-wider mt-1">Markets</span>
        </button>
        <button className="flex flex-col items-center justify-center text-tertiary/70 p-2 hover:text-tertiary hover:bg-tertiary/10 rounded-xl transition-all tap-highlight-transparent active:scale-90">
          <span className="material-symbols-outlined" data-icon="calculate">calculate</span>
          <span className="font-label text-[11px] font-medium uppercase tracking-wider mt-1">Profit</span>
        </button>
        <button className="flex flex-col items-center justify-center text-tertiary/70 p-2 hover:text-tertiary hover:bg-tertiary/10 rounded-xl transition-all tap-highlight-transparent active:scale-90">
          <span className="material-symbols-outlined" data-icon="psychology">psychology</span>
          <span className="font-label text-[11px] font-medium uppercase tracking-wider mt-1">Insights</span>
        </button>
        <button className="flex flex-col items-center justify-center text-tertiary/70 p-2 hover:text-tertiary hover:bg-tertiary/10 rounded-xl transition-all tap-highlight-transparent active:scale-90">
          <span className="material-symbols-outlined" data-icon="local_shipping">local_shipping</span>
          <span className="font-label text-[11px] font-medium uppercase tracking-wider mt-1">Logistics</span>
        </button>
      </nav>

      {/* Contextual FAB */}
      <button className="fixed right-6 bottom-24 bg-tertiary border border-tertiary text-black w-14 h-14 rounded-full shadow-[0_0_20px_#ff00ff] flex items-center justify-center active:scale-90 transition-transform z-40 hover:bg-black hover:text-tertiary">
        <span className="material-symbols-outlined" data-icon="add_chart" style={{ fontVariationSettings: "'FILL' 1" }}>add_chart</span>
      </button>
    </div>
  );
}

