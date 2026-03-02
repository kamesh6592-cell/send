import { Download, PlayCircle, Figma, Diamond } from "lucide-react";

export default function Home() {
  const gradientStyle = {
    background: "linear-gradient(180deg, #FFCCC7 0%, #A8C5FF 35%, #FACCD0 70%, #ABFCF4 100%)",
  };

  return (
    <div className="min-h-screen bg-[#E5E7EB] flex items-center justify-center p-4 md:p-8 lg:p-16">
      {/* Main App Container simulating the window in the image */}
      <div className="w-full max-w-[1200px] bg-[#050505] rounded-[2rem] overflow-hidden shadow-2xl relative flex flex-col min-h-[750px]">
        
        {/* Navbar */}
        <nav className="flex items-center justify-between px-12 py-10">
          <div className="text-2xl font-semibold tracking-tight text-white">
            Gradient
          </div>
          
          <div className="hidden md:flex items-center gap-10">
            <div className="flex items-center gap-8 text-[15px] font-medium text-gray-200">
              <a href="#" className="hover:text-white transition-colors">Pricing</a>
              <a href="#" className="hover:text-white transition-colors">Customers</a>
              <a href="#" className="hover:text-white transition-colors">FAQ</a>
            </div>
            <button 
              className="px-8 py-3 rounded-full text-black font-semibold text-[15px] transition-transform hover:scale-105"
              style={gradientStyle}
            >
              Try it
            </button>
          </div>
        </nav>

        {/* Hero Section */}
        <main className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-12 px-12 pb-20 items-center">
          
          {/* Left Column */}
          <div className="flex flex-col gap-8 max-w-xl z-10">
            <h1 className="text-5xl md:text-6xl lg:text-[72px] font-medium leading-[1.05] tracking-tight text-white">
              Create The <br />
              <span 
                className="text-transparent bg-clip-text"
                style={{ backgroundImage: "linear-gradient(90deg, #FFCCC7 0%, #A8C5FF 50%, #ABFCF4 100%)" }}
              >
                Sliky Gradients
              </span> <br />
              Nicely!
            </h1>
            
            <p className="text-[#8E8E8E] text-[17px] leading-relaxed max-w-md mt-2">
              Discover your favorite gradient with few clicks in the fastest time. Available in every platforms!
            </p>
            
            <div className="flex flex-wrap items-center gap-5 mt-4">
              <button 
                className="flex items-center gap-3 px-8 py-4 rounded-full text-black font-semibold text-[17px] transition-transform hover:scale-105"
                style={gradientStyle}
              >
                <Download className="w-5 h-5" />
                Get it now
              </button>
              
              <button className="flex items-center gap-3 px-8 py-4 rounded-full border border-[#333333] text-white font-semibold text-[17px] hover:bg-white/5 transition-colors">
                <PlayCircle className="w-5 h-5" />
                Watch Video
              </button>
            </div>
            
            <div className="flex items-center gap-4 mt-16 text-[15px] text-gray-400">
              <span>Available on</span>
              <div className="w-px h-4 bg-gray-600"></div>
              <div className="flex items-center gap-4">
                <Figma className="w-5 h-5 text-white opacity-80 hover:opacity-100 cursor-pointer" />
                <Diamond className="w-5 h-5 text-white opacity-80 hover:opacity-100 cursor-pointer" />
              </div>
            </div>
          </div>

          {/* Right Column - Visuals */}
          <div className="relative flex items-center justify-center lg:justify-end w-full h-[500px] mt-10 lg:mt-0 pr-16">
            
            {/* Slider Track */}
            <div className="relative w-10 h-[460px] rounded-full mr-14" style={gradientStyle}>
              {/* Thumbs */}
              <div className="absolute -left-4 top-[8%] w-10 h-14 rounded-full border-[6px] border-[#050505] bg-[#FFCCC7]"></div>
              <div className="absolute -left-4 top-[38%] w-10 h-14 rounded-full border-[6px] border-[#050505] bg-[#A8C5FF]"></div>
              <div className="absolute -left-4 top-[68%] w-10 h-14 rounded-full border-[6px] border-[#050505] bg-[#FACCD0]"></div>
              <div className="absolute -left-4 top-[88%] w-10 h-14 rounded-full border-[6px] border-[#050505] bg-[#ABFCF4]"></div>
            </div>

            {/* Main Gradient Box */}
            <div className="relative w-[280px] h-[460px] rounded-[2.5rem]" style={gradientStyle}>
              {/* Color Tags */}
              <div className="absolute -right-12 top-[8%] bg-white text-black text-[13px] font-semibold px-5 py-3 rounded-full flex items-center gap-3 shadow-xl">
                <div className="w-4 h-4 rounded-full bg-[#FFCCC7]"></div>
                FFCCC7
              </div>
              <div className="absolute -right-12 top-[38%] bg-white text-black text-[13px] font-semibold px-5 py-3 rounded-full flex items-center gap-3 shadow-xl">
                <div className="w-4 h-4 rounded-full bg-[#A8C5FF]"></div>
                A8C5FF
              </div>
              <div className="absolute -right-12 top-[68%] bg-white text-black text-[13px] font-semibold px-5 py-3 rounded-full flex items-center gap-3 shadow-xl">
                <div className="w-4 h-4 rounded-full bg-[#FACCD0]"></div>
                FACCD0
              </div>
              <div className="absolute -right-12 top-[88%] bg-white text-black text-[13px] font-semibold px-5 py-3 rounded-full flex items-center gap-3 shadow-xl">
                <div className="w-4 h-4 rounded-full bg-[#ABFCF4]"></div>
                ABFCF4
              </div>
            </div>
            
          </div>
          
        </main>
      </div>
    </div>
  );
}
