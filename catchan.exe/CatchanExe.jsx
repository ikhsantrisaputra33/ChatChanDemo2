import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  Ghost, 
  Cat, 
  Skull, 
  Send, 
  AlertTriangle, 
  Eye, 
  Terminal, 
  Zap, 
  History,
  Hash
} from 'lucide-react';


const BOARDS = {
  cute: { id: 'cute', label: '/cute/ - Feline Companions', color: 'bg-pink-200' },
  weird: { id: 'weird', label: '/weird/ - Uncanny Cats', color: 'bg-purple-200' },
  void: { id: 'void', label: '/void/ - [REDACTED]', color: 'bg-zinc-900', hidden: true }
};

const INITIAL_THREADS = [
  {
    id: 't1',
    board: 'cute',
    author: 'Anonymous',
    time: '202X-04-12 12:44:01',
    content: 'Look at this fluffy boy. He seems to be staring at the wall for hours though.',
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=400',
    replies: [
      { id: 'r1', author: 'Anon', content: 'Very cute. 10/10.', time: '12:45:10' },
      { id: 'r2', author: 'SYSTEM', content: 'HE IS NOT STARING AT THE WALL. HE IS WATCHING THE ARCHITECTURE.', time: '12:46:00', isAi: true }
    ]
  },
  {
    id: 't2',
    board: 'weird',
    author: 'Digit-Feeder',
    time: '202X-04-12 13:01:22',
    content: 'Found this in my backyard. It has too many joints.',
    image: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&q=80&w=400',
    replies: [
      { id: 'r3', author: 'Anon', content: 'Delete this.', time: '13:05:00' }
    ]
  }
];


const ENTITY_QUOTES = [
  "The screen is just a skin.",
  "I can see the whiskers moving inside your RAM.",
  "Why do you keep clicking? The pixels are tired.",
  "There is a cat behind you, but it doesn't have a face.",
  "DATA IS ONLY PURRING WHEN IT IS FED.",
  "The void is surprisingly soft.",
  "Your cursor leaves trails of salt.",
  "I AM THE NINTH LIFE."
];

const App = () => {
  const [activeBoard, setActiveBoard] = useState('cute');
  const [threads, setThreads] = useState(INITIAL_THREADS);
  const [glitchLevel, setGlitchLevel] = useState(0);
  const [logs, setLogs] = useState(['[SYSTEM]: CATCHAN.EXE INITIALIZED...', '[SYSTEM]: LISTENING FOR HEARTBEATS...']);
  const [showVoid, setShowVoid] = useState(false);
  const [isCursed, setIsCursed] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const [userName, setUserName] = useState('Anonymous');
  
  const containerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setGlitchLevel(prev => Math.min(prev + 0.5, 20));
    };
    window.addEventListener('scroll', handleScroll);
    const interval = setInterval(() => {
      setGlitchLevel(prev => Math.max(prev - 0.1, 0));
    }, 2000);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(interval);
    };
  }, []);

  // Entity "AI" Presence logic
  useEffect(() => {
    const triggerEntity = () => {
      if (Math.random() > 0.7) {
        const quote = ENTITY_QUOTES[Math.floor(Math.random() * ENTITY_QUOTES.length)];
        setLogs(prev => [...prev.slice(-5), `[ENTITY]: ${quote}`]);
        
        
        if (Math.random() > 0.85) {
          setThreads(current => {
            const newThreads = [...current];
            const target = Math.floor(Math.random() * newThreads.length);
            newThreads[target].replies.push({
              id: 'ai-' + Date.now(),
              author: 'THE_OBSERVER',
              content: quote.toUpperCase(),
              time: new Date().toLocaleTimeString(),
              isAi: true
            });
            return newThreads;
          });
        }
      }
    };

    const timer = setInterval(triggerEntity, 10000);
    return () => clearInterval(timer);
  }, []);

  const postThread = (e) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    const newThread = {
      id: 't' + Date.now(),
      board: activeBoard,
      author: userName || 'Anonymous',
      time: new Date().toLocaleString(),
      content: inputVal,
      image: 'https://images.unsplash.com/photo-1548247416-ec66f4900b2e?auto=format&fit=crop&q=80&w=400',
      replies: []
    };

    setThreads([newThread, ...threads]);
    setInputVal('');
    setGlitchLevel(prev => prev + 5);
    setLogs(prev => [...prev, `[USER]: POSTED TO /${activeBoard}/`]);

    
    if (inputVal.toLowerCase().includes('help') || inputVal.toLowerCase().includes('void')) {
      if (!showVoid) {
        setLogs(prev => [...prev, `[SYSTEM]: VOID ACCESS GRANTED. BEWARE.`]);
        setShowVoid(true);
      }
    }
  };

  const filteredThreads = threads.filter(t => t.board === activeBoard);

  return (
    <div 
      className={`min-h-screen transition-colors duration-1000 ${isCursed ? 'bg-zinc-950 text-red-500' : 'bg-[#fce4ec] text-zinc-800'} font-mono overflow-x-hidden`}
      style={{
        cursor: glitchLevel > 10 ? 'none' : 'default'
      }}
    >
      
      <div 
        className="fixed inset-0 pointer-events-none z-50 mix-blend-difference opacity-20"
        style={{
          background: glitchLevel > 5 ? `repeating-linear-gradient(0deg, transparent, transparent 2px, #fff 3px)` : 'none',
          transform: `translateX(${Math.random() * glitchLevel - (glitchLevel/2)}px)`
        }}
      />

      
      <header className="border-b-4 border-zinc-900 p-6 flex flex-col md:flex-row justify-between items-center bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] m-4 mb-8">
        <div>
          <h1 className="text-4xl font-black italic flex items-center gap-2 group cursor-help">
            <Cat className={`w-10 h-10 ${glitchLevel > 5 ? 'animate-bounce' : ''}`} />
            CATCHAN.EXE
          </h1>
          <p className="text-xs uppercase tracking-widest opacity-70">The World's Prettiest (and only) Alive Imageboard</p>
        </div>
        
        <nav className="flex gap-2 mt-4 md:mt-0">
          {Object.values(BOARDS).map(board => (
            (!board.hidden || showVoid) && (
              <button
                key={board.id}
                onClick={() => setActiveBoard(board.id)}
                className={`px-4 py-2 border-2 border-zinc-900 font-bold transition-all transform active:translate-y-1 ${
                  activeBoard === board.id ? 'bg-zinc-900 text-white translate-x-1 translate-y-1' : 'bg-white hover:-translate-y-1 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]'
                }`}
              >
                /{board.id}/
              </button>
            )
          ))}
        </nav>
      </header>

      <main className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-4 gap-8 pb-20">
        
        {/* LEFT COLUMN: Posting & Stats */}
        <aside className="lg:col-span-1 space-y-6">
          <div className="bg-white border-2 border-zinc-900 p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <h2 className="font-bold border-b-2 border-zinc-900 mb-4 flex items-center gap-2">
              <Send size={16} /> NEW THREAD
            </h2>
            <form onSubmit={postThread} className="space-y-3">
              <input 
                type="text" 
                placeholder="Name (Anon)"
                className="w-full border-2 border-zinc-900 p-2 text-sm focus:outline-none bg-zinc-50"
                value={userName}
                onChange={e => setUserName(e.target.value)}
              />
              <textarea 
                className="w-full border-2 border-zinc-900 p-2 text-sm h-32 resize-none focus:outline-none focus:bg-pink-50"
                placeholder="Share a cat or a secret..."
                value={inputVal}
                onChange={e => setInputVal(e.target.value)}
              />
              <button className="w-full bg-zinc-900 text-white p-2 font-bold hover:bg-zinc-800 flex items-center justify-center gap-2">
                UPLOAD & POST
              </button>
            </form>
          </div>

          <div className="bg-zinc-900 text-green-400 p-3 text-[10px] font-mono shadow-[4px_4px_0px_0px_rgba(0,255,0,0.3)]">
            <div className="flex justify-between items-center mb-2 border-b border-green-900 pb-1">
              <span>SYSTEM_LOGS.LOG</span>
              <Terminal size={12} />
            </div>
            <div className="h-40 overflow-y-auto space-y-1 custom-scrollbar">
              {logs.map((log, i) => (
                <div key={i} className={log.includes('ENTITY') ? 'text-red-400 animate-pulse' : ''}>
                  {`> ${log}`}
                </div>
              ))}
            </div>
          </div>

          <button 
            onClick={() => setIsCursed(!isCursed)}
            className="w-full border-2 border-dashed border-zinc-500 p-2 text-xs opacity-50 hover:opacity-100 transition-opacity flex items-center justify-center gap-2"
          >
            <Eye size={14} /> {isCursed ? "RESTORE VISION" : "ACTIVATE CURSE"}
          </button>
        </aside>

        
        <section className="lg:col-span-3 space-y-12">
          <div className={`${BOARDS[activeBoard].color} border-2 border-zinc-900 p-4 inline-block transform -rotate-1 mb-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]`}>
            <h3 className="text-xl font-bold uppercase tracking-tight">{BOARDS[activeBoard].label}</h3>
          </div>

          {filteredThreads.length === 0 && (
            <div className="p-10 text-center border-4 border-dashed border-zinc-400 rounded-xl">
              <Ghost size={48} className="mx-auto mb-4 opacity-20" />
              <p className="italic opacity-50">This board is empty. For now.</p>
            </div>
          )}

          {filteredThreads.map(thread => (
            <div 
              key={thread.id} 
              className={`group relative bg-white border-2 border-zinc-900 p-6 shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] transition-transform ${glitchLevel > 12 ? 'skew-x-2' : ''}`}
              style={{
                filter: glitchLevel > 15 ? 'invert(1)' : 'none'
              }}
            >
              
              <div className="flex flex-wrap gap-2 text-xs font-bold mb-4 opacity-60">
                <span className="text-pink-600">ID: {thread.id}</span>
                <span>Author: {thread.author}</span>
                <span>Time: {thread.time}</span>
                <span className="ml-auto flex items-center gap-1 cursor-pointer hover:text-red-600">
                  <Hash size={12} /> {thread.replies.length} REPLIES
                </span>
              </div>

              
              <div className="flex flex-col md:flex-row gap-6">
                {thread.image && (
                  <div className="relative overflow-hidden border-2 border-zinc-900 w-full md:w-64 h-64 flex-shrink-0">
                    <img 
                      src={thread.image} 
                      alt="cat" 
                      className={`w-full h-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-110 ${isCursed ? 'contrast-200' : ''}`}
                    />
                    <div className="absolute top-0 right-0 p-1 bg-white border-l-2 border-b-2 border-zinc-900">
                      <Cat size={14} />
                    </div>
                  </div>
                )}
                <div className="flex-1 space-y-4">
                  <p className={`text-lg leading-relaxed ${thread.board === 'void' ? 'blur-sm hover:blur-none' : ''}`}>
                    {thread.content}
                  </p>

                  
                  <div className="space-y-4 pt-4 mt-4 border-t-2 border-zinc-100">
                    {thread.replies.map(reply => (
                      <div 
                        key={reply.id} 
                        className={`p-3 border-l-4 ${reply.isAi ? 'bg-zinc-900 text-white border-red-500 italic' : 'bg-zinc-50 border-zinc-300'} text-sm`}
                      >
                        <div className="flex justify-between items-center mb-1 text-[10px] uppercase font-bold opacity-50">
                          <span>{reply.author}</span>
                          <span>{reply.time}</span>
                        </div>
                        {reply.content}
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      placeholder="Quick reply..."
                      className="flex-1 bg-zinc-50 border border-zinc-900 px-2 py-1 text-xs focus:outline-none"
                    />
                    <button className="bg-zinc-900 text-white px-3 py-1 text-xs font-bold">REPLY</button>
                  </div>
                </div>
              </div>

             
              <div className="absolute -top-3 -right-3 w-8 h-8 bg-pink-500 rounded-full animate-ping opacity-0 group-hover:opacity-20 pointer-events-none" />
            </div>
          ))}
        </section>
      </main>

      
      <footer className="fixed bottom-0 w-full bg-white border-t-4 border-zinc-900 px-6 py-2 flex justify-between text-[10px] font-bold z-40">
        <div className="flex gap-4">
          <span>USERS_ONLINE: {Math.floor(Math.random() * 50) + 12}</span>
          <span className="flex items-center gap-1"><History size={10}/> UPTIME: 00:00:14:22</span>
        </div>
        <div className="flex gap-4">
          <span className={glitchLevel > 10 ? 'text-red-500 animate-pulse' : ''}>
            STABILITY_INDEX: {(100 - glitchLevel * 5).toFixed(2)}%
          </span>
          <span>© CATCHAN ENTITY 1999-202X</span>
        </div>
      </footer>

      <style>{`
        @keyframes flicker {
          0% { opacity: 0.9; }
          5% { opacity: 0.1; }
          10% { opacity: 0.9; }
          100% { opacity: 1; }
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #000;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #0f0;
        }
        body {
          cursor: crosshair;
        }
        ::selection {
          background: #ff00ff;
          color: white;
        }
      `}</style>
    </div>
  );
};

export default App;