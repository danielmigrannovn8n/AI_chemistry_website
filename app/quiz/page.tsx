'use client';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import FadingVideo from '@/components/FadingVideo';
import BlurText from '@/components/BlurText';

const questions = [
  {
    q: "Мономеры — это...",
    options: ["Многократно повторяющаяся группа", "Низкомолекулярные вещества, из которых образуются полимеры", "Продукты химической модификации", "Пространственные структуры"],
    a: 1
  },
  {
    q: "Какой полимер относится к природным (биополимерам)?",
    options: ["Полиэтилен", "Капрон", "Целлюлоза", "Фенолформальдегидная смола"],
    a: 2
  },
  {
    q: "Что происходит в процессе поликонденсации, чего нет при полимеризации?",
    options: ["Разрыв двойных связей", "Выделение энергии", "Образование линейных цепей", "Выделение побочного низкомолекулярного продукта (например, воды)"],
    a: 3
  },
  {
    q: "К какому классу относится резина по структуре?",
    options: ["К пространственным (сетчатым)", "К линейным", "К разветвленным", "К олигомерам"],
    a: 0
  },
  {
    q: "Чем термопласты отличаются от реактопластов?",
    options: ["Термопласты нельзя расплавить повторно", "Реактопласты образуют трехмерную сетку при отвердевании и не плавятся повторно", "Они полностью идентичны по свойствам", "Термопласты всегда состоят из белков"],
    a: 1
  },
  {
    q: "Что такое химический рециклинг пластика?",
    options: ["Измельчение пластика в хлопья", "Процесс расщепления полимера обратно на исходные мономеры", "Сжигание для получения энергии", "Захоронение на полигоне с химикатами"],
    a: 1
  },
  {
    q: "Как называется многократно повторяющаяся группа атомов в макромолекуле?",
    options: ["Мономер", "Структурное звено", "Радикал", "Инициатор"],
    a: 1
  },
  {
    q: "Каков главный недостаток обычных пластиков (ПЭТ) с точки зрения экологии?",
    options: ["Они слишком тяжелые", "Они очень хрупкие", "Срок их разложения достигает сотен лет", "Они легко растворяются в дождевой воде"],
    a: 2
  }
];

const getResultMessage = (s: number) => {
  if (s === 8) return "Идеально! Ты — 💎 Алмаз среди полимеров (идеальная кристаллическая решетка).";
  if (s >= 6) return "Отлично! Ты — 🛡️ Кевлар (суперпрочный и надежный).";
  if (s >= 4) return "Неплохо! Ты — 🛍️ Полиэтилен (универсальный, но есть куда стремиться).";
  if (s >= 2) return "Так себе. Ты — 🧴 ПЭТ-бутылка (нужно срочно на переработку и повторить материал).";
  return "Ой... Ты — 🍂 Опавший лист крахмала (разложился при первом же вопросе).";
};

export default function QuizPage() {
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (index: number) => {
    if (index === questions[currentQ].a) {
      setScore(score + 1);
    }
    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      setShowResult(true);
    }
  };

  return (
    <main className="w-full min-h-screen relative flex items-center justify-center pt-24 pb-16 px-6 lg:px-16 overflow-y-auto">
      <FadingVideo
        src="https://www.image2url.com/r2/default/videos/1778132528234-67ab9973-15e0-48c3-b370-fb400dfa153f.mp4"
        className="fixed inset-0 w-full h-full object-cover z-0"
      />
      <div className="fixed inset-0 bg-black/60 z-0"/> 

      <div className="relative z-10 max-w-2xl mx-auto w-full text-center flex flex-col items-center">
         <p className="text-sm font-body text-white/80 mb-4 tracking-wide uppercase">// Раздел 5</p>
         <BlurText 
           text="Проверка знаний" 
           className="text-5xl md:text-7xl font-heading italic text-white leading-none mb-6 tracking-tight" 
         />
         <p className="text-white/80 font-light mb-12">Этот интерактивный тест поможет закрепить основные понятия темы «Полимеры и мономеры».</p>

         <div className="w-full liquid-glass rounded-3xl p-8 relative min-h-[350px] flex items-center justify-center transition-all duration-300">
            <AnimatePresence mode="wait">
              {!showResult ? (
                <motion.div 
                  key={currentQ}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="w-full flex flex-col"
                >
                  <h3 className="text-2xl font-heading italic text-white mb-6 text-left">{currentQ + 1}. {questions[currentQ].q}</h3>
                  <div className="space-y-3">
                    {questions[currentQ].options.map((opt, i) => (
                      <button
                        key={i}
                        onClick={() => handleAnswer(i)}
                        className="w-full text-left px-5 py-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors border border-white/10 text-white/90 text-sm font-light hover:border-white/30"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="w-full flex flex-col items-center"
                >
                  <div className="w-20 h-20 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mb-6 border border-green-500/30">
                    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  </div>
                  <h3 className="text-4xl font-heading italic text-white mb-2">Тест завершен!</h3>
                  <p className="text-lg text-white/80 mb-2 font-light">Ваш результат: {score} из {questions.length}</p>
                  <p className="text-white font-medium mb-8 bg-white/10 px-4 py-2 rounded-xl border border-white/10 max-w-sm">{getResultMessage(score)}</p>
                  <button onClick={() => { setCurrentQ(0); setScore(0); setShowResult(false); }} className="px-6 py-3 liquid-glass-strong rounded-full text-white font-medium text-sm hover:opacity-80 transition-opacity">
                    Пройти еще раз
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
         </div>
      </div>
    </main>
  )
}
