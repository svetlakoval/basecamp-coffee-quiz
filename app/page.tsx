"use client";

import { useState } from "react";

// --- Types ---
type Personality =
  | "explorer"
  | "cozy"
  | "zen"
  | "healthy"
  | "pragmatist";

interface PersonalityData {
  name: string;
  drink: string;
  tagline: string;
  color: string;
  bgColor: string;
  imageEmoji: string;
  imageLabel: string;
}

interface AnswerOption {
  emoji: string;
  text: string;
  personality: Personality;
}

interface Question {
  id: number;
  text: string;
  answers: AnswerOption[];
}

// --- Data ---
const personalities: Record<Personality, PersonalityData> = {
  explorer: {
    name: "Смелый Исследователь",
    drink: "Двойной Эспрессо",
    tagline: "Ты живёшь ради интенсивности",
    color: "#e76f51",
    bgColor: "bg-gradient-to-br from-[#e76f51] to-[#f4a261]",
    imageEmoji: "☕",
    imageLabel: "Двойной Эспрессо",
  },
  cozy: {
    name: "Уютная Классика",
    drink: "Средняя Обжарка Дрип",
    tagline: "Комфорт в каждой чашке",
    color: "#6d4c41",
    bgColor: "bg-gradient-to-br from-[#8d6e63] to-[#bcaaa4]",
    imageEmoji: "🫖",
    imageLabel: "Средняя Обжарка Дрип",
  },
  zen: {
    name: "Дзен Минималист",
    drink: "Черный кофе, Одиночное Происхождение",
    tagline: "Просто. Чисто. Идеально.",
    color: "#546e7a",
    bgColor: "bg-gradient-to-br from-[#546e7a] to-[#90a4ae]",
    imageEmoji: "🍵",
    imageLabel: "Одиночное Происхождение",
  },
  healthy: {
    name: "Здоровяк",
    drink: "Американо с Овсяным Молоком",
    tagline: "Здоровье в каждом глотке",
    color: "#2d6a4f",
    bgColor: "bg-gradient-to-br from-[#40916c] to-[#95d5b2]",
    imageEmoji: "🥛",
    imageLabel: "Американо + Овсяное",
  },
  pragmatist: {
    name: "Практичный Прагматик",
    drink: "Большой Дрип, Свежий что есть",
    tagline: "Просто пусть работает",
    color: "#ff8f00",
    bgColor: "bg-gradient-to-br from-[#ff8f00] to-[#ffc107]",
    imageEmoji: "☕",
    imageLabel: "Большой Дрип",
  },
};

const questions: Question[] = [
  {
    id: 1,
    text: "Как ты проводишь идеальные выходные?",
    answers: [
      { emoji: "🏔️", text: "Активный отдых — поход, велосипед, что-то новое", personality: "explorer" },
      { emoji: "🏠", text: "Дома с книгой и пледом", personality: "cozy" },
      { emoji: "🧘", text: "Полный покой, минимум планов", personality: "zen" },
      { emoji: "🥗", text: "Здоровый завтрак, йога, прогулка", personality: "healthy" },
      { emoji: "📋", text: "План дел, всё по расписанию", personality: "pragmatist" },
    ],
  },
  {
    id: 2,
    text: "Куда ты поедешь в отпуск?",
    answers: [
      { emoji: "🌍", text: "Экспедиция в новую страну, без маршрута", personality: "explorer" },
      { emoji: "🏡", text: "Уютный коттедж в горах", personality: "cozy" },
      { emoji: "🏝️", text: "Тихий остров, телефон выключен", personality: "zen" },
      { emoji: "🚴", text: "Велотур или эко-отель", personality: "healthy" },
      { emoji: "🗺️", text: "Чёткий маршрут, забронировано всё заранее", personality: "pragmatist" },
    ],
  },
  {
    id: 3,
    text: "Твой подход к еде?",
    answers: [
      { emoji: "🌶️", text: "Острые, яркие вкусы, экзотика", personality: "explorer" },
      { emoji: "🍲", text: "Домашняя кухня, проверенные рецепты", personality: "cozy" },
      { emoji: "🍵", text: "Простые ингредиенты, ничего лишнего", personality: "zen" },
      { emoji: "🥑", text: "Суперфуды, полезное и вкусное", personality: "healthy" },
      { emoji: "🍝", text: "Проверенное меню, знаешь что заказываешь", personality: "pragmatist" },
    ],
  },
  {
    id: 4,
    text: "Как ты работаешь лучше всего?",
    answers: [
      { emoji: "🔥", text: "Под давлением дедлайна, адреналин", personality: "explorer" },
      { emoji: "☕", text: "В тихой кофейне с хорошей атмосферой", personality: "cozy" },
      { emoji: "🎧", text: "В полной тишине, никаких отвлечений", personality: "zen" },
      { emoji: "🏃", text: "С перерывами на движение, баланс работы и тела", personality: "healthy" },
      { emoji: "📝", text: "Чёткий to-do list, эффективность", personality: "pragmatist" },
    ],
  },
  {
    id: 5,
    text: "Что слушаешь?",
    answers: [
      { emoji: "🎸", text: "Рок, электроника, что-то мощное", personality: "explorer" },
      { emoji: "🎻", text: "Джаз, инди, что-то душевное", personality: "cozy" },
      { emoji: "🎵", text: "Лоу-фай, ambient, фоновая", personality: "zen" },
      { emoji: "🎤", text: "Плейлист для тренировки, энергия", personality: "healthy" },
      { emoji: "📻", text: "Радио или плейлист «хиты»", personality: "pragmatist" },
    ],
  },
  {
    id: 6,
    text: "Твоё хобби?",
    answers: [
      { emoji: "🧗", text: "Экстремальные виды спорта, путешествия", personality: "explorer" },
      { emoji: "🧶", text: "Рукоделие, кулинария, чтение", personality: "cozy" },
      { emoji: "🧘", text: "Медитация, минимализм, йога", personality: "zen" },
      { emoji: "🏋️", text: "Фитнес, бег, здоровый образ жизни", personality: "healthy" },
      { emoji: "🔧", text: "DIY, ремонт, сборка мебели", personality: "pragmatist" },
    ],
  },
  {
    id: 7,
    text: "Какой жанр фильмов тебе нравится?",
    answers: [
      { emoji: "🎬", text: "Приключения, экшн, адреналин", personality: "explorer" },
      { emoji: "🎥", text: "Драма, инди, трогательное", personality: "cozy" },
      { emoji: "📽️", text: "Документалка или ничего", personality: "zen" },
      { emoji: "🎞️", text: "Что-то позитивное и мотивирующее", personality: "healthy" },
      { emoji: "📺", text: "Попкорн и блокбастер, без глубокого смысла", personality: "pragmatist" },
    ],
  },
];

// --- Welcome Screen ---
function WelcomeScreen({ onStart }: { onStart: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 py-12 animate-pop-in">
      <div className="max-w-lg w-full bg-white rounded-3xl shadow-xl p-8 md:p-12 text-center">
        {/* Logo / branding area */}
        <div className="mb-6">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-[#2d6a4f] to-[#40916c] text-white text-4xl shadow-lg mb-4">
            ☕
          </div>
          <div className="text-sm font-semibold tracking-widest uppercase text-[#2d6a4f] mb-2">
            Basecamp Coffee
          </div>
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-[#2b2b2b] mb-4" style={{ fontFamily: "var(--font-display)" }}>
          Какая твоя кофейная личность?
        </h1>

        <p className="text-lg text-[#6b6b6b] mb-8 leading-relaxed">
          Ответь на 7 вопросов и узнай, какой напиток создан для тебя
        </p>

        {/* Decorative cups */}
        <div className="flex justify-center gap-4 mb-8 text-3xl">
          <span className="animate-bounce-subtle" style={{ animationDelay: "0s" }}>☕</span>
          <span className="animate-bounce-subtle" style={{ animationDelay: "0.15s" }}>🫖</span>
          <span className="animate-bounce-subtle" style={{ animationDelay: "0.3s" }}>🍵</span>
          <span className="animate-bounce-subtle" style={{ animationDelay: "0.45s" }}>🥛</span>
          <span className="animate-bounce-subtle" style={{ animationDelay: "0.6s" }}>☕</span>
        </div>

        <button
          onClick={onStart}
          className="w-full py-4 px-8 bg-gradient-to-r from-[#2d6a4f] to-[#40916c] text-white text-xl font-bold rounded-2xl shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer"
        >
          Начать викторину 🚀
        </button>
      </div>
    </div>
  );
}

// --- Question Screen ---
function QuestionScreen({
  question,
  questionIndex,
  totalQuestions,
  selectedAnswer,
  onSelect,
  onNext,
}: {
  question: Question;
  questionIndex: number;
  totalQuestions: number;
  selectedAnswer: number | null;
  onSelect: (index: number) => void;
  onNext: () => void;
}) {
  const progress = ((questionIndex + 1) / totalQuestions) * 100;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 py-8">
      <div className="max-w-xl w-full">
        {/* Progress */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-semibold text-[#2d6a4f]">
              Вопрос {questionIndex + 1} из {totalQuestions}
            </span>
            <span className="text-sm text-[#999]">{Math.round(progress)}%</span>
          </div>
          <div className="w-full h-3 bg-[#e8e0d6] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#2d6a4f] to-[#40916c] rounded-full progress-bar"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Question card */}
        <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8 animate-pop-in" key={question.id}>
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 text-[#2b2b2b]" style={{ fontFamily: "var(--font-display)" }}>
            {question.text}
          </h2>

          <div className="space-y-3">
            {question.answers.map((answer, index) => (
              <button
                key={index}
                onClick={() => onSelect(index)}
                className={`answer-option w-full flex items-center gap-4 p-4 md:p-5 rounded-2xl border-2 text-left cursor-pointer transition-all duration-200 ${
                  selectedAnswer === index
                    ? "border-[#2d6a4f] bg-[#f0faf5] shadow-md"
                    : "border-[#e8e0d6] bg-[#fafaf8] hover:border-[#b5d5c8] hover:bg-[#f5faf8]"
                }`}
              >
                <span className="text-2xl md:text-3xl flex-shrink-0">{answer.emoji}</span>
                <span className="text-base md:text-lg font-medium text-[#3b3b3b]">{answer.text}</span>
              </button>
            ))}
          </div>

          {selectedAnswer !== null && (
            <div className="mt-6 animate-slide-up">
              <button
                onClick={onNext}
                className="w-full py-4 px-8 bg-gradient-to-r from-[#2d6a4f] to-[#40916c] text-white text-lg font-bold rounded-2xl shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer"
              >
                {questionIndex < totalQuestions - 1 ? "Следующий вопрос →" : "Узнать результат! 🎉"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// --- Result Screen ---
function ResultScreen({
  scores,
  onRestart,
}: {
  scores: Record<Personality, number>;
  onRestart: () => void;
}) {
  const total = Object.values(scores).reduce((a, b) => a + b, 0);

  // Sort personalities by score descending
  const sorted = (Object.entries(scores) as [Personality, number][])
    .sort(([, a], [, b]) => b - a)
    .filter(([, score]) => score > 0);

  const topPersonality = sorted[0]?.[0] ?? "explorer";
  const topData = personalities[topPersonality];

  // Other recommendations (top 2 and 3)
  const alsoTry = sorted.slice(1, 3).map(([p]) => personalities[p]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 py-8 animate-pop-in">
      <div className="max-w-lg w-full">
        {/* Result header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-white shadow-lg text-5xl mb-4 animate-bounce-subtle">
            {topData.imageEmoji}
          </div>
          <div className="text-sm font-semibold tracking-widest uppercase text-[#2d6a4f] mb-2">
            Твой результат
          </div>
        </div>

        {/* Main result card */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden mb-6">
          {/* Image placeholder */}
          <div className={`${topData.bgColor} h-48 flex flex-col items-center justify-center text-white`}>
            <div className="text-6xl mb-3">{topData.imageEmoji}</div>
            <div className="text-lg font-bold">{topData.imageLabel}</div>
          </div>

          <div className="p-6 md:p-8 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-2" style={{ fontFamily: "var(--font-display)" }}>
              {topData.name}
            </h2>
            <p className="text-[#6b6b6b] italic mb-4">{topData.tagline}</p>

            <div className="bg-[#f0faf5] rounded-2xl p-4 mb-6">
              <div className="text-sm text-[#2d6a4f] font-semibold mb-1">Твой идеальный напиток:</div>
              <div className="text-xl font-bold text-[#2b2b2b]">{topData.drink}</div>
            </div>
          </div>
        </div>

        {/* Percentage breakdown */}
        <div className="bg-white rounded-3xl shadow-xl p-6 mb-6">
          <h3 className="text-lg font-bold mb-4 text-[#2b2b2b]">Твой профиль</h3>
          <div className="space-y-4">
            {sorted.map(([key, score]) => {
              const pct = Math.round((score / total) * 100);
              const p = personalities[key];
              return (
                <div key={key}>
                  <div className="flex justify-between mb-1">
                    <span className="font-medium text-sm">
                      {p.imageEmoji} {p.name}
                    </span>
                    <span className="font-bold text-sm" style={{ color: p.color }}>
                      {pct}%
                    </span>
                  </div>
                  <div className="w-full h-3 bg-[#e8e0d6] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full result-bar"
                      style={{ width: `${pct}%`, backgroundColor: p.color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Also try */}
        {alsoTry.length > 0 && (
          <div className="bg-white rounded-3xl shadow-xl p-6 mb-6">
            <h3 className="text-lg font-bold mb-3 text-[#2b2b2b]">Но также попробуй:</h3>
            <div className="space-y-2">
              {alsoTry.map((p) => (
                <div key={p.name} className="flex items-center gap-3 p-3 rounded-xl bg-[#fafaf8]">
                  <span className="text-2xl">{p.imageEmoji}</span>
                  <div>
                    <div className="font-semibold text-sm">{p.drink}</div>
                    <div className="text-xs text-[#999]">{p.name}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CTA buttons */}
        <div className="space-y-3 mb-8">
          <button
            onClick={() => {
              // Copy result text to clipboard
              const lines = sorted.map(([key, score]) => {
                const pct = Math.round((score / total) * 100);
                return `${pct}% ${personalities[key].name}`;
              });
              const text = `☕ Мой результат викторины Basecamp Coffee:\n${lines.join(", ")}\n\n🎯 Мой напиток: ${topData.drink}\n\nПройди и ты: ${typeof window !== "undefined" ? window.location.href : ""}`;
              navigator.clipboard?.writeText(text).then(() => {
                alert("Результат скопирован! Вставь в мессенджер или соцсети 🎉");
              });
            }}
            className="w-full py-4 px-8 bg-gradient-to-r from-[#e8a94e] to-[#f4a261] text-white text-lg font-bold rounded-2xl shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer"
          >
            Поделиться результатом 📤
          </button>
          <button
            onClick={onRestart}
            className="w-full py-4 px-8 bg-white border-2 border-[#2d6a4f] text-[#2d6a4f] text-lg font-bold rounded-2xl shadow hover:shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer"
          >
            Попробовать ещё раз 🔄
          </button>
          <a
            href="#"
            className="block w-full py-4 px-8 bg-gradient-to-r from-[#2d6a4f] to-[#40916c] text-white text-lg font-bold rounded-2xl shadow-lg text-center hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
          >
            Попробовать в ближайшей Basecamp ☕
          </a>
        </div>

        {/* Footer branding */}
        <div className="text-center text-sm text-[#999] pb-4">
          <div className="font-semibold text-[#2d6a4f] mb-1">Basecamp Coffee</div>
          <div>Сделано с ❤️ для любителей кофе</div>
        </div>
      </div>
    </div>
  );
}

// --- Main Page ---
type Screen = "welcome" | "quiz" | "result";

export default function Home() {
  const [screen, setScreen] = useState<Screen>("welcome");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [finalScores, setFinalScores] = useState<Record<Personality, number> | null>(null);
  const [scores, setScores] = useState<Record<Personality, number>>({
    explorer: 0,
    cozy: 0,
    zen: 0,
    healthy: 0,
    pragmatist: 0,
  });

  const handleStart = () => {
    setScores({ explorer: 0, cozy: 0, zen: 0, healthy: 0, pragmatist: 0 });
    setFinalScores(null);
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setScreen("quiz");
  };

  const handleSelect = (index: number) => {
    setSelectedAnswer(index);
  };

  const handleNext = () => {
    if (selectedAnswer === null) return;

    const answer = questions[currentQuestion].answers[selectedAnswer];
    const newScores = {
      ...scores,
      [answer.personality]: scores[answer.personality] + 1,
    };
    setScores(newScores);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
      setSelectedAnswer(null);
    } else {
      setFinalScores(newScores);
      setScreen("result");
    }
  };

  const handleRestart = () => {
    setScreen("welcome");
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setScores({ explorer: 0, cozy: 0, zen: 0, healthy: 0, pragmatist: 0 });
    setFinalScores(null);
  };

  if (screen === "welcome") {
    return <WelcomeScreen onStart={handleStart} />;
  }

  if (screen === "result" && finalScores) {
    return <ResultScreen scores={finalScores} onRestart={handleRestart} />;
  }

  return (
    <QuestionScreen
      question={questions[currentQuestion]}
      questionIndex={currentQuestion}
      totalQuestions={questions.length}
      selectedAnswer={selectedAnswer}
      onSelect={handleSelect}
      onNext={handleNext}
    />
  );
}
