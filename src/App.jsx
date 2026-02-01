/**
 * TO DEPLOY TO GITHUB PAGES:
 * 1. Create a repo on GitHub.
 * 2. In your local project, run: npm install gh-pages --save-dev
 * 3. Add these to your package.json:
 * "homepage": "https://yourusername.github.io/your-repo-name",
 * "scripts": {
 * "predeploy": "npm run build",
 * "deploy": "gh-pages -d build"
 * }
 * 4. Run: npm run deploy
 */

import React, { useState, useEffect, useRef } from 'react';
import { Shield, Brain, Zap, PenTool, CheckCircle2, XCircle, Trophy, RefreshCw, ChevronLeft, Mic, MicOff } from 'lucide-react';

const App = () => {
  // Lista COMPLETA de vocabulario
  const vocabulary = [
    { fr: "Maltraiter", es: "Maltratar" },
    { fr: "Harceler", es: "Acosar" },
    { fr: "Agresser", es: "Agredir" },
    { fr: "Souffrir", es: "Sufrir" },
    { fr: "Sensibiliser", es: "Concienciar" },
    { fr: "Discriminer", es: "Discriminar" },
    { fr: "Respecter", es: "Respetar" },
    { fr: "Se moquer", es: "Burlarse" },
    { fr: "Attaquer", es: "Atacar" },
    { fr: "Isoler", es: "Aislar" },
    { fr: "Humilier", es: "Humillar" },
    { fr: "Rabaisser", es: "Rebajar" },
    { fr: "Rejeter", es: "Rechazar" },
    { fr: "Défendre", es: "Defender" },
    { fr: "Réconforter", es: "Reconfortar" },
    { fr: "Publier", es: "Publicar" },
    { fr: "Agir", es: "Actuar" },
    { fr: "Se cacher", es: "Esconderse" },
    { fr: "Manipuler", es: "Manipular" },
    { fr: "Soutenir quelqu'un", es: "Apoyar a alguien" },
    { fr: "Faire du chantage", es: "Hacer chantaje" },
    { fr: "Faire du mal à quelqu'un", es: "Hacerle daño a alguien" },
    { fr: "Porter plainte", es: "Presentar una denuncia" },
    { fr: "Être mal dans sa peau", es: "Sentirse mal consigo mismo" },
    { fr: "Prendre au sérieux", es: "Tomar en serio" },
    { fr: "Menacer", es: "Amenazar" },
    { fr: "Dénoncer", es: "Denunciar" },
    { fr: "Témoigner", es: "Testificar" },
    { fr: "S'indigner", es: "Indignarse" },
    { fr: "Donner son avis", es: "Dar su opinión" },
    { fr: "Se mettre à la place de quelqu'un", es: "Ponerse en el lugar de alguien" },
    { fr: "Le respect", es: "El respeto" },
    { fr: "L'amitié", es: "La amistad" },
    { fr: "Le soutien", es: "El apoyo" },
    { fr: "L'affection", es: "El afecto" },
    { fr: "L'empathie", es: "La empatía" },
    { fr: "L'entraide", es: "La ayuda mutua" },
    { fr: "La tolérance", es: "La tolerancia" },
    { fr: "La responsabilidad", es: "La responsabilidad" },
    { fr: "Le rejet", es: "El rechazo" },
    { fr: "L'intolérance", es: "La intolerancia" },
    { fr: "L'humiliation", es: "La humillación" },
    { fr: "La maltraitance", es: "El maltrato" },
    { fr: "L'agressivité", es: "La agresividad" },
    { fr: "La haine", es: "El odio" },
    { fr: "La souffrance", es: "El sufrimiento" },
    { fr: "Un défaut", es: "Un defecto" },
    { fr: "La solidarité", es: "La solidaridad" },
    { fr: "La honte", es: "La vergüenza" },
    { fr: "Le chantage", es: "El chantaje" },
    { fr: "L'intimidation", es: "La intimidación" },
    { fr: "Le harcèlement", es: "El acoso" },
    { fr: "La pression", es: "La presión" },
    { fr: "La douleur", es: "El dolor" },
    { fr: "La menace", es: "La amenaza" },
    { fr: "Une rumeur", es: "Un rumor" },
    { fr: "Une moquerie", es: "Una burla" },
    { fr: "Un harceleur", es: "Un acosador" },
    { fr: "La victime", es: "La víctima" },
    { fr: "La cible", es: "El blanco" },
    { fr: "Un camarade", es: "Un compañero de clase" },
    { fr: "Un point faible", es: "Un punto débil" },
    { fr: "Une expérience douloureuse", es: "Una experiencia dolorosa" },
    { fr: "L'égoïsme", es: "El egoísmo" },
    { fr: "Un réseau social", es: "Una red social" },
    { fr: "Les réseaux sociaux", es: "Las redes sociales" },
    { fr: "La presse", es: "La prensa" },
    { fr: "L'actualité", es: "La actualidad" },
    { fr: "Les médias", es: "Los medios de comunicación" },
    { fr: "Une fausse information", es: "Una información falsa" },
    { fr: "Une publication", es: "Una publicación" },
    { fr: "Une inégalité", es: "Una desigualdad" },
    { fr: "Une injustice", es: "Una injusticia" },
    { fr: "La désinformation", es: "La desinformación" }
  ];

  const [gameState, setGameState] = useState('menu');
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [inputValue, setInputValue] = useState('');
  const [isListening, setIsListening] = useState(false);

  // Historial para evitar repeticiones (cola de IDs)
  const [recentWords, setRecentWords] = useState([]);
  const MAX_HISTORY = 15; // No repetir en 15 turnos

  const [matchingPairs, setMatchingPairs] = useState([]);
  const [selected, setSelected] = useState([]);
  const [matchedIds, setMatchedIds] = useState([]);
  const [currentWord, setCurrentWord] = useState(null);
  const [options, setOptions] = useState([]);

  const inputRef = useRef(null);
  const recognitionRef = useRef(null);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.lang = 'fr-FR';
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;

      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInputValue(transcript);
        setIsListening(false);
      };

      recognitionRef.current.onerror = () => setIsListening(false);
      recognitionRef.current.onend = () => setIsListening(false);
    }
  }, []);

  // Función para obtener una palabra aleatoria no repetida recientemente
  const getRandomWord = () => {
    // Filtrar palabras que no estén en el historial reciente
    let available = vocabulary.filter(w => !recentWords.includes(w.fr));

    // Si por alguna razón nos quedamos sin palabras (historial muy largo), vaciamos la mitad
    if (available.length === 0) {
      available = vocabulary;
      setRecentWords([]);
    }

    const picked = available[Math.floor(Math.random() * available.length)];

    // Actualizar historial
    setRecentWords(prev => {
      const next = [picked.fr, ...prev];
      return next.slice(0, MAX_HISTORY);
    });

    return picked;
  };

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
    } else {
      setInputValue('');
      try {
        recognitionRef.current?.start();
        setIsListening(true);
      } catch (e) {
        console.error("Speech recognition already started or not supported");
      }
    }
  };

  const startGame = (type) => {
    setScore(0);
    setRecentWords([]);
    setGameState(type);
    if (type === 'matching') setupMatching();
    if (type === 'quiz') setupNextQuiz();
    if (type === 'writing') setupNextWriting();
  };

  const setupMatching = () => {
    // Para matching no usamos el historial estricto porque son 5 palabras de golpe
    const subset = [...vocabulary].sort(() => 0.5 - Math.random()).slice(0, 5);
    const items = [];
    subset.forEach((item, index) => {
      items.push({ id: index, text: item.es, lang: 'es', pairId: index });
      items.push({ id: index + 100, text: item.fr, lang: 'fr', pairId: index });
    });
    setMatchingPairs(items.sort(() => 0.5 - Math.random()));
    setSelected([]);
    setMatchedIds([]);
  };

  const handleMatch = (item) => {
    if (matchedIds.includes(item.id) || (selected.length === 1 && selected[0].id === item.id)) return;
    const newSelected = [...selected, item];
    setSelected(newSelected);
    if (newSelected.length === 2) {
      if (newSelected[0].pairId === newSelected[1].pairId && newSelected[0].lang !== newSelected[1].lang) {
        setMatchedIds(prev => [...prev, newSelected[0].id, newSelected[1].id]);
        setScore(s => s + 10);
        setSelected([]);
        if (matchedIds.length + 2 === 10) setTimeout(setupMatching, 600);
      } else {
        setTimeout(() => setSelected([]), 500);
      }
    }
  };

  const setupNextQuiz = () => {
    const correct = getRandomWord();
    const others = vocabulary.filter(v => v.es !== correct.es).sort(() => 0.5 - Math.random()).slice(0, 3);
    setCurrentWord(correct);
    setOptions([correct, ...others].sort(() => 0.5 - Math.random()));
  };

  const handleQuizAnswer = (answer) => {
    if (answer.fr === currentWord.fr) {
      setScore(s => s + 20);
      setFeedback({ type: 'success', msg: '¡C\'est correct!' });
      setTimeout(() => { setFeedback(null); setupNextQuiz(); }, 800);
    } else {
      setFeedback({ type: 'error', msg: `Faux. C'est: ${currentWord.fr}` });
      setTimeout(() => { setFeedback(null); setupNextQuiz(); }, 2000);
    }
  };

  const setupNextWriting = () => {
    const word = getRandomWord();
    setCurrentWord(word);
    setInputValue('');
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  const handleWritingSubmit = (e) => {
    if (e) e.preventDefault();
    const cleanInput = inputValue.toLowerCase().trim().replace(/[.,!]/g, "");
    const cleanTarget = currentWord.fr.toLowerCase().trim().replace(/[.,!]/g, "");

    if (cleanInput === cleanTarget) {
      setScore(s => s + 50);
      setFeedback({ type: 'success', msg: '¡Parfait!' });
      setTimeout(() => { setFeedback(null); setupNextWriting(); }, 1000);
    } else {
      setFeedback({ type: 'error', msg: `C'est: "${currentWord.fr}"` });
      setTimeout(() => { setFeedback(null); setupNextWriting(); }, 2500);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans p-4 flex flex-col items-center">
      {/* Header */}
      <div className="w-full max-w-2xl flex justify-between items-center py-6">
        {gameState !== 'menu' ? (
          <button onClick={() => setGameState('menu')} className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors bg-slate-900/50 px-4 py-2 rounded-xl border border-slate-800">
            <ChevronLeft size={20} /> Menú
          </button>
        ) : <div />}

        <div className="flex items-center gap-2 bg-slate-900 px-5 py-2 rounded-2xl border border-slate-800 shadow-xl">
          <Trophy className="text-yellow-500" size={20} />
          <span className="font-black text-xl tabular-nums tracking-tight">{score}</span>
        </div>
      </div>

      {/* Pantalla de Menú */}
      {gameState === 'menu' && (
        <div className="max-w-md w-full text-center space-y-12 py-12">
          <div className="space-y-4">
            <h1 className="text-7xl font-black tracking-tighter bg-gradient-to-b from-white to-slate-500 bg-clip-text text-transparent italic">
              LE DÉFI
            </h1>
            <p className="text-indigo-400 font-bold tracking-[0.2em] uppercase text-sm">Problemes de Société</p>
          </div>

          <div className="grid gap-4">
            <MenuButton
              icon={<Brain className="text-blue-400" />}
              title="Emparejar"
              desc="Relaciona ES ↔ FR"
              onClick={() => startGame('matching')}
            />
            <MenuButton
              icon={<Shield className="text-emerald-400" />}
              title="Quiz Francés"
              desc="Elige la palabra correcta"
              onClick={() => startGame('quiz')}
            />
            <MenuButton
              icon={<Mic className="text-orange-400" />}
              title="Escritura / Voz"
              desc="Escribe o di la frase en francés"
              onClick={() => startGame('writing')}
            />
          </div>
        </div>
      )}

      {/* Matching */}
      {gameState === 'matching' && (
        <div className="grid grid-cols-2 gap-4 w-full max-w-2xl animate-in fade-in duration-500">
          {matchingPairs.map((item) => {
            const isSelected = selected.some(s => s.id === item.id);
            const isMatched = matchedIds.includes(item.id);
            return (
              <button
                key={item.id}
                onClick={() => handleMatch(item)}
                disabled={isMatched}
                className={`h-32 rounded-3xl p-4 font-bold transition-all duration-300 text-sm sm:text-base border-2
                  ${isMatched ? 'bg-slate-900/20 border-transparent text-slate-800 scale-95 opacity-30' :
                    isSelected ? 'bg-indigo-600 border-white scale-105 shadow-[0_0_25px_rgba(79,70,229,0.5)] z-10' :
                      'bg-slate-900 border-slate-800 hover:border-indigo-500/50 hover:bg-slate-800'}
                `}
              >
                {isMatched ? <CheckCircle2 className="mx-auto text-slate-800" /> : item.text}
              </button>
            );
          })}
        </div>
      )}

      {/* Quiz */}
      {gameState === 'quiz' && currentWord && (
        <div className="w-full max-w-md space-y-8 animate-in slide-in-from-bottom-8">
          <div className="bg-slate-900 p-12 rounded-[2.5rem] border-2 border-slate-800 text-center shadow-2xl">
            <span className="text-slate-500 text-xs font-black uppercase tracking-widest">En francés se dice...</span>
            <h2 className="text-4xl font-black mt-4 text-indigo-100">{currentWord.es}</h2>
          </div>
          <div className="grid gap-3">
            {options.map((opt, i) => (
              <button
                key={i}
                onClick={() => handleQuizAnswer(opt)}
                className="w-full p-6 rounded-2xl bg-slate-900 border-2 border-slate-800 hover:border-emerald-500 hover:bg-slate-800 transition-all font-bold text-left flex justify-between items-center group shadow-lg"
              >
                <span className="text-lg">{opt.fr}</span>
                <div className="w-8 h-8 rounded-full border-2 border-slate-700 flex items-center justify-center group-hover:border-emerald-500 transition-colors">
                  <div className="w-3 h-3 rounded-full bg-transparent group-hover:bg-emerald-500 transition-colors" />
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Writing / Voice */}
      {gameState === 'writing' && currentWord && (
        <div className="w-full max-w-md space-y-8 animate-in zoom-in-95">
          <div className="bg-slate-900 p-12 rounded-[2.5rem] border-2 border-slate-800 text-center shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent opacity-50" />
            <span className="text-orange-400 text-xs font-black uppercase tracking-widest italic">¿Cómo se dice en francés?</span>
            <h2 className="text-3xl font-black mt-4 text-white">"{currentWord.es}"</h2>
          </div>

          <div className="space-y-4">
            <div className="relative group">
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleWritingSubmit()}
                placeholder="Escribe o pulsa el micro..."
                className="w-full bg-black border-4 border-slate-900 focus:border-orange-500/50 p-8 pr-20 rounded-3xl text-xl font-bold text-center outline-none transition-all placeholder:text-slate-800 shadow-inner"
              />
              <button
                onClick={toggleListening}
                className={`absolute right-4 top-1/2 -translate-y-1/2 p-4 rounded-2xl transition-all ${isListening ? 'bg-red-500 animate-pulse text-white shadow-[0_0_15px_rgba(239,68,68,0.5)]' : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
              >
                {isListening ? <MicOff size={24} /> : <Mic size={24} />}
              </button>
            </div>

            <button
              onClick={handleWritingSubmit}
              className="w-full bg-white text-black font-black p-6 rounded-3xl shadow-xl hover:bg-slate-200 transition-all active:scale-[0.98] text-lg uppercase tracking-tighter"
            >
              Vérifier la respuesta
            </button>
            <p className="text-center text-slate-600 text-sm font-medium">Truco: ¡Recuerda los acentos y artículos!</p>
          </div>
        </div>
      )}

      {/* Feedback Overlay */}
      {feedback && (
        <div className={`fixed inset-0 flex items-center justify-center z-50 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200`}>
          <div className={`flex flex-col items-center gap-4 px-12 py-8 rounded-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-4 animate-in zoom-in-90 ${feedback.type === 'success' ? 'bg-emerald-600 border-emerald-400' : 'bg-red-600 border-red-400'
            }`}>
            {feedback.type === 'success' ? <CheckCircle2 size={64} /> : <XCircle size={64} />}
            <span className="text-2xl font-black uppercase tracking-tight text-center">{feedback.msg}</span>
          </div>
        </div>
      )}
    </div>
  );
};

const MenuButton = ({ icon, title, desc, onClick }) => (
  <button
    onClick={onClick}
    className="group bg-slate-900 p-6 rounded-[2rem] border-2 border-slate-900 hover:border-slate-800 transition-all flex items-center gap-6 text-left active:scale-[0.97] shadow-xl"
  >
    <div className="p-5 rounded-2xl bg-black group-hover:bg-indigo-950 transition-colors">
      {React.cloneElement(icon, { size: 28 })}
    </div>
    <div>
      <h3 className="font-black text-2xl tracking-tight">{title}</h3>
      <p className="text-slate-500 text-sm font-medium">{desc}</p>
    </div>
  </button>
);

export default App;