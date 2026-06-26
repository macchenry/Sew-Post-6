import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { 
  ArrowRight, 
  Sparkles, 
  MessageSquare, 
  X, 
  Send 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Import authentic African fashion images
import kenteGown from "../assets/images/kente_gown_1782307335160.jpg";
import ankaraDress from "../assets/images/ankara_dress_1782307348765.jpg";
import smockDress from "../assets/images/smock_dress_1782307362580.jpg";
import kabaSlit from "../assets/images/kaba_slit_1782307375426.jpg";

// Map names to imported images for fallback
const MOCK_IMAGES: Record<string, string> = {
  "Royal Kente Gown": kenteGown,
  "Modern Ankara Flare": ankaraDress,
  "Northern Smock Couture": smockDress,
  "Kaba & Slit Elegance": kabaSlit,
};

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

export function Home() {
  const navigate = useNavigate();
  const [activeEntries, setActiveEntries] = useState<any[]>([]);
  const [loadingEntries, setLoadingEntries] = useState(true);

  // Chatbot State
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [chatHistory, setChatHistory] = useState<Array<{ role: 'user' | 'model', text: string }>>([
    { role: 'model', text: "Akwaaba! I am S&P Beta, your personal African Fashion & Voting Buddy. Ask me about custom fabrics, local tailor shops, how to vote, or how watching ads boosts your favorite designer's score! How can I inspire your style today?" }
  ]);
  
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Suggested questions
  const suggestionPills = [
    "How does vote boosting work?",
    "Suggest a dress for a traditional gala",
    "What is the difference between Ankara & Kente?",
    "List Ghanaian shops I can visit"
  ];

  // Load active competition entries dynamically from database
  useEffect(() => {
    setLoadingEntries(true);
    fetch('/api/competitions')
      .then(res => res.json())
      .then(comps => {
        const activeComp = comps.find((c: any) => c.status === 'active') || comps[0];
        if (activeComp) {
          fetch(`/api/competitions/${activeComp.id}`)
            .then(res => res.json())
            .then(data => {
              if (data && data.entries) {
                setActiveEntries(data.entries);
              }
              setLoadingEntries(false);
            })
            .catch(() => setLoadingEntries(false));
        } else {
          setLoadingEntries(false);
        }
      })
      .catch(err => {
        console.error("Error loading entries:", err);
        setLoadingEntries(false);
      });
  }, []);

  // Scroll chatbot to bottom
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatHistory, chatLoading]);

  // Handle chatbot submit
  const handleChatSubmit = async (textToSend: string) => {
    if (!textToSend.trim()) return;
    
    const userMessage = textToSend;
    setChatInput("");
    setChatHistory(prev => [...prev, { role: 'user', text: userMessage }]);
    setChatLoading(true);

    try {
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMessage,
          history: chatHistory.map(h => ({ role: h.role === 'user' ? 'user' : 'model', text: h.text }))
        })
      });

      const data = await response.json();
      setChatHistory(prev => [...prev, { role: 'model', text: data.text || "I apologize, but I had trouble processing that request." }]);
    } catch (e) {
      console.error(e);
      setChatHistory(prev => [...prev, { role: 'model', text: "I'm having a bit of trouble connecting to the network. Please verify your connection!" }]);
    } finally {
      setChatLoading(false);
    }
  };

  return (
    <div className="w-full bg-white min-h-screen font-sans text-stone-900 pb-20">
      
      {/* 1. HERO SECTION */}
      <section className="relative w-full h-[70vh] sm:h-[80vh] min-h-[500px]">
        <div className="absolute inset-0">
          <img 
            src={kabaSlit} 
            alt="Hero Background" 
            className="w-full h-full object-cover object-top"
          />
          {/* Subtle gradient overlay to ensure text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-stone-900/20 to-transparent"></div>
        </div>
        
        <div className="absolute inset-0 flex flex-col items-center justify-end pb-16 sm:pb-24 px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-white space-y-4"
          >
            <p className="text-xs sm:text-sm tracking-[0.2em] uppercase font-medium">
              NEW ARRIVALS '24 <span className="mx-2 opacity-50">✻</span> AUTHENTIC AFRICAN PRINTS
            </p>
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[5rem] font-serif uppercase tracking-tight leading-none mb-8">
              DISCOVER | BESPOKE ELEGANCE
            </h1>
            <div>
              <Link 
                to="/competitions" 
                className="inline-block bg-white text-stone-900 px-10 py-3.5 text-sm font-semibold tracking-widest uppercase transition-transform hover:scale-105"
              >
                Shop Now
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. PERKS BAR */}
      <section className="border-b border-stone-200">
        <div className="max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-stone-200 text-center text-xs sm:text-sm font-semibold tracking-widest uppercase py-6 text-stone-800">
          <div className="py-2 px-4">Free Shipping</div>
          <div className="py-2 px-4">Easy Returns</div>
          <div className="py-2 px-4">Premium Quality</div>
          <div className="py-2 px-4">Authentic Prints</div>
        </div>
      </section>

      {/* 3. SHOP BY CATEGORY */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-[1400px] mx-auto">
        <h2 className="text-2xl sm:text-3xl font-serif font-bold uppercase mb-8">Shop By Category</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {[
            { img: ankaraDress, title: "New Arrivals", link: "/shops?category=New" },
            { img: kenteGown, title: "Bespoke", link: "/shops?category=Bespoke" },
            { img: smockDress, title: "Kente & Ankara", link: "/shops?category=Traditional" },
            { img: kabaSlit, title: "Accessories", link: "/shops?category=Accessories" },
          ].map((cat, idx) => (
            <Link key={idx} to={cat.link} className="relative group block overflow-hidden aspect-[4/5] sm:aspect-auto sm:h-[450px]">
              <img 
                src={cat.img} 
                alt={cat.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-stone-900/30 group-hover:bg-stone-900/40 transition-colors"></div>
              <div className="absolute inset-0 flex flex-col items-center justify-end pb-8">
                <h3 className="text-white text-lg font-bold tracking-widest uppercase mb-1">{cat.title}</h3>
                <span className="text-white text-xs tracking-widest uppercase border-b border-white pb-0.5">Shop Now</span>
              </div>
            </Link>
          ))}

        </div>
      </section>

      {/* 4. LATEST ARRIVALS (Using activeEntries) */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-[1400px] mx-auto">
        <h2 className="text-2xl sm:text-3xl font-serif font-bold uppercase mb-8">Latest Arrivals</h2>
        
        {loadingEntries ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[1, 2, 3, 4, 5].map(n => (
              <div key={n} className="animate-pulse flex flex-col gap-3">
                <div className="bg-stone-200 aspect-[3/4] w-full"></div>
                <div className="h-4 bg-stone-200 w-3/4"></div>
                <div className="h-4 bg-stone-200 w-1/4"></div>
              </div>
            ))}
          </div>
        ) : activeEntries.length === 0 ? (
          <div className="text-center py-16 bg-stone-50 border border-stone-200">
            <p className="text-stone-500 text-sm">No latest arrivals found. Explore our shops!</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 gap-y-12">
            {activeEntries.slice(0, 5).map((entry) => {
              const displayImg = MOCK_IMAGES[entry.product_name] || entry.image_url || kenteGown;
              return (
                <div key={entry.id} className="flex flex-col group cursor-pointer" onClick={() => navigate(`/competitions/${entry.competition_id}`)}>
                  <div className="relative aspect-[3/4] overflow-hidden mb-4 bg-stone-100">
                    <img 
                      loading="lazy" 
                      src={displayImg} 
                      alt={entry.product_name} 
                      className="w-full h-full object-cover object-top" 
                    />
                  </div>
                  <div className="flex flex-col flex-1">
                    <h3 className="font-medium text-sm text-stone-900 leading-snug line-clamp-2 min-h-[40px]">
                      {entry.product_name}
                    </h3>
                    <p className="font-bold text-sm text-stone-900 mt-1">${entry.price?.toFixed(2) || '150.00'}</p>
                    
                    {/* Mock Color Swatches */}
                    <div className="flex gap-1.5 mt-3 mb-4">
                      <div className="w-3.5 h-3.5 rounded-full bg-stone-800 border border-stone-300"></div>
                      <div className="w-3.5 h-3.5 rounded-full bg-orange-800 border border-stone-300"></div>
                      <div className="w-3.5 h-3.5 rounded-full bg-stone-400 border border-stone-300"></div>
                    </div>
                    
                    <div className="mt-auto">
                      <button className="w-full bg-[#202020] text-white text-xs font-semibold uppercase tracking-widest py-3 hover:bg-black transition-colors">
                        Add to Bag
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* 5. THE JOURNAL */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-[1400px] mx-auto">
        <h2 className="text-2xl sm:text-3xl font-serif font-bold uppercase mb-8">The Journal</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div className="aspect-video md:aspect-[4/3] overflow-hidden bg-stone-100 relative">
            <img 
              src={ankaraDress} 
              alt="The Art of Kente" 
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div className="space-y-4 max-w-lg">
            <h3 className="text-xl sm:text-2xl font-serif font-bold uppercase">The Art of African Prints</h3>
            <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
              The art of tailoring is a continuous and beautiful journey. It entails understanding the nuances of fabric, from vibrant Ankara to majestic Kente, and making sure the fitting aligns with the wearer's personal image and cultural heritage.
            </p>
            <div>
              <Link to="/journal" className="inline-block text-sm font-bold uppercase tracking-widest border-b-2 border-stone-900 pb-0.5 hover:text-stone-600 hover:border-stone-600 transition-colors">
                Read More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FLOATING CHATBOT ASSISTANT */}
      <div className="fixed bottom-6 right-6 z-50">
        
        {/* Toggle Button */}
        <button
          onClick={() => setIsChatOpen(!isChatOpen)}
          className="bg-[#202020] hover:bg-black text-white rounded-full p-4 shadow-2xl flex items-center justify-center relative group focus:outline-none transition-all active:scale-95"
        >
          {isChatOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <>
              <MessageSquare className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF6A38] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-[#FF6A38]"></span>
              </span>
            </>
          )}
        </button>

        {/* Chat Window */}
        <AnimatePresence>
          {isChatOpen && (
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.95 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="absolute bottom-20 right-0 w-[350px] sm:w-[400px] h-[550px] bg-white border border-stone-200 shadow-2xl flex flex-col z-50"
            >
              {/* Chat Header */}
              <div className="bg-[#202020] p-6 text-white flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-stone-800 p-2 rounded-full">
                    <Sparkles className="w-4 h-4 text-[#FF6A38]" />
                  </div>
                  <div className="text-left">
                    <p className="font-serif font-bold text-base tracking-wide flex items-center gap-1.5">
                      S&P Beta <span className="bg-[#FF6A38] text-white text-[8px] uppercase tracking-widest px-1.5 py-0.5 font-sans font-bold">AI Helper</span>
                    </p>
                    <p className="text-[10px] text-gray-400 font-light">Sew & Post Smart Stylist</p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsChatOpen(false)}
                  className="text-gray-400 hover:text-white p-1 hover:bg-stone-800 rounded-full transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Chat Messages */}
              <div className="flex-1 p-6 overflow-y-auto bg-[#FAF6EE] space-y-4 scrollbar-hide text-left">
                {chatHistory.map((msg, index) => (
                  <div 
                    key={index} 
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div 
                      className={`max-w-[85%] px-4 py-3 text-xs leading-relaxed ${
                        msg.role === 'user' 
                          ? 'bg-[#202020] text-white' 
                          : 'bg-white border border-stone-200 text-[#202020] shadow-sm'
                      }`}
                    >
                      <p className="whitespace-pre-wrap">{msg.text}</p>
                    </div>
                  </div>
                ))}
                
                {chatLoading && (
                  <div className="flex justify-start">
                    <div className="bg-white border border-stone-200 px-4 py-3 text-xs text-gray-500 shadow-sm flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-[#FF6A38] rounded-full animate-bounce"></span>
                      <span className="w-1.5 h-1.5 bg-[#FF6A38] rounded-full animate-bounce delay-100"></span>
                      <span className="w-1.5 h-1.5 bg-[#FF6A38] rounded-full animate-bounce delay-200"></span>
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              {/* Chat Suggestion Pills */}
              <div className="p-4 bg-white border-t border-stone-100 text-left">
                <p className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold mb-2 ml-1">Suggestions</p>
                <div className="flex flex-wrap gap-1.5 max-h-20 overflow-y-auto scrollbar-hide">
                  {suggestionPills.map((pill) => (
                    <button
                      key={pill}
                      onClick={() => handleChatSubmit(pill)}
                      className="text-[10px] text-gray-600 hover:text-[#202020] bg-stone-50 hover:bg-stone-100 border border-stone-200 px-3 py-1.5 transition-colors font-medium cursor-pointer"
                    >
                      {pill}
                    </button>
                  ))}
                </div>
              </div>

              {/* Chat Input form */}
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  handleChatSubmit(chatInput);
                }}
                className="p-4 border-t border-stone-200 bg-white flex items-center gap-2"
              >
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Ask about fabrics, voting rules, shops..."
                  className="flex-1 bg-stone-50 border border-stone-200 px-4 py-2.5 text-xs focus:ring-1 focus:ring-[#202020] focus:bg-white outline-none font-light"
                />
                <button
                  type="submit"
                  disabled={!chatInput.trim() || chatLoading}
                  className="bg-[#FF6A38] hover:bg-[#e55a28] disabled:bg-gray-200 text-white p-2.5 flex items-center justify-center transition-colors shadow-sm active:scale-95 disabled:scale-100 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>

            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}


