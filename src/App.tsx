/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  RotateCcw, 
  Play, 
  CheckCircle2, 
  XCircle, 
  ChevronRight,
  BookOpen,
  Volume2,
  Zap,
  Timer,
  Sparkles,
  Star
} from 'lucide-react';
import { WORD_LIST, WordChallenge, LEVEL_LABELS, LEVEL_DESCRIPTIONS, LEVEL_COLORS, GRADE_MESSAGES } from './constants';

type GameState = 'start' | 'playing' | 'finished';
type Level = WordChallenge['level'];

const TIMER_SECONDS = 10;
const WORDS_PER_ROUND = 15;

// Simple sound effects using Web Audio API
function playSound(type: 'correct' | 'incorrect' | 'tick' | 'finish') {
  try {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    switch (type) {
      case 'correct':
        osc.frequency.setValueAtTime(523.25, ctx.currentTime);
        osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.1);
        osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.2);
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.4);
        break;
      case 'incorrect':
        osc.frequency.setValueAtTime(300, ctx.currentTime);
        osc.frequency.setValueAtTime(200, ctx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.3);
        break;
      case 'tick':
        osc.frequency.setValueAtTime(880, ctx.currentTime);
        gain.gain.setValueAtTime(0.05, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.05);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.05);
        break;
      case 'finish':
        osc.frequency.setValueAtTime(523.25, ctx.currentTime);
        osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.15);
        osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.3);
        osc.frequency.setValueAtTime(1046.50, ctx.currentTime + 0.45);
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.7);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.7);
        break;
    }
  } catch (e) {
    // Audio not supported – fail silently
  }
}

function speakCharacter(character: string) {
  try {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(character);
      utterance.lang = 'zh-CN';
      utterance.rate = 0.8;
      utterance.pitch = 1;
      window.speechSynthesis.speak(utterance);
    }
  } catch (e) {
    // Speech not supported – fail silently
  }
}

export default function App() {
  const [gameState, setGameState] = useState<GameState>('start');
  const [selectedLevel, setSelectedLevel] = useState<Level | 'all'>('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [missedWords, setMissedWords] = useState<WordChallenge[]>([]);
  const [shuffledList, setShuffledList] = useState<WordChallenge[]>([]);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [timeLeft, setTimeLeft] = useState(TIMER_SECONDS);
  const [showHint, setShowHint] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Filter and shuffle based on level
  const startGame = (level: Level | 'all') => {
    setSelectedLevel(level);
    const pool = level === 'all' ? WORD_LIST : WORD_LIST.filter(w => w.level === level);
    const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, WORDS_PER_ROUND);
    setShuffledList(shuffled);
    setCurrentIndex(0);
    setScore(0);
    setStreak(0);
    setMaxStreak(0);
    setMissedWords([]);
    setGameState('playing');
    setFeedback(null);
    setTimeLeft(TIMER_SECONDS);
    setShowHint(false);
  };

  // Timer logic
  useEffect(() => {
    if (gameState !== 'playing' || feedback !== null) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    setTimeLeft(TIMER_SECONDS);
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          // Time's up — treat as incorrect
          if (timerRef.current) clearInterval(timerRef.current);
          handleTimeout();
          return 0;
        }
        if (prev <= 4) playSound('tick');
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [gameState, currentIndex, feedback]);

  const handleTimeout = useCallback(() => {
    if (feedback !== null) return;
    const currentWord = shuffledList[currentIndex];
    if (!currentWord) return;

    setMissedWords(prev => [...prev, currentWord]);
    setStreak(0);
    setFeedback('incorrect');
    playSound('incorrect');
    speakCharacter(currentWord.character);

    setTimeout(() => {
      if (currentIndex < shuffledList.length - 1) {
        setCurrentIndex(i => i + 1);
        setFeedback(null);
        setShowHint(false);
      } else {
        playSound('finish');
        setGameState('finished');
      }
    }, 1200);
  }, [feedback, shuffledList, currentIndex]);

  const handleChoice = (choice: string) => {
    if (feedback !== null) return;
    if (timerRef.current) clearInterval(timerRef.current);

    const currentWord = shuffledList[currentIndex];
    const isCorrect = choice === currentWord.correct;

    if (isCorrect) {
      setScore(s => s + 1);
      const newStreak = streak + 1;
      setStreak(newStreak);
      if (newStreak > maxStreak) setMaxStreak(newStreak);
      setFeedback('correct');
      playSound('correct');
    } else {
      setMissedWords(prev => [...prev, currentWord]);
      setStreak(0);
      setFeedback('incorrect');
      playSound('incorrect');
    }

    speakCharacter(currentWord.character);

    setTimeout(() => {
      if (currentIndex < shuffledList.length - 1) {
        setCurrentIndex(i => i + 1);
        setFeedback(null);
        setShowHint(false);
      } else {
        playSound('finish');
        setGameState('finished');
      }
    }, 1200);
  };

  const currentWord = shuffledList[currentIndex];

  const choices = useMemo(() => {
    if (!currentWord) return [];
    return [currentWord.correct, currentWord.incorrect].sort(() => Math.random() - 0.5);
  }, [currentWord]);

  const scorePercent = shuffledList.length > 0 ? Math.round((score / shuffledList.length) * 100) : 0;
  const gradeInfo = GRADE_MESSAGES.find(g => scorePercent >= g.min) || GRADE_MESSAGES[GRADE_MESSAGES.length - 1];

  const levels: (Level | 'all')[] = ['all', 'easy', 'medium', 'hard'];

  return (
    <div className="app-container">
      <div className="game-card glass-panel">
        
        <AnimatePresence mode="wait">
          {/* ===== START SCREEN ===== */}
          {gameState === 'start' && (
            <motion.div
              key="start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="screen-start"
            >
              <div className="start-icon">
                <BookOpen className="icon-lg" />
              </div>
              <div className="start-text">
                <h1 className="start-title">汉字易错音<span className="title-highlight">挑战赛</span></h1>
                <p className="start-description">
                  挑战 {WORDS_PER_ROUND} 个最容易读错的汉字，看看你能拿多少分！
                </p>
              </div>

              {/* Level selection */}
              <div className="level-grid">
                {levels.map(lv => (
                  <button
                    key={lv}
                    onClick={() => startGame(lv)}
                    className="level-btn"
                    style={{
                      '--level-color': lv === 'all' ? '#a78bfa' : LEVEL_COLORS[lv],
                    } as React.CSSProperties}
                  >
                    <span className="level-dot" />
                    <span className="level-label">
                      {lv === 'all' ? '全部' : LEVEL_LABELS[lv]}
                    </span>
                    <span className="level-desc">
                      {lv === 'all'
                        ? '随机混合所有难度'
                        : LEVEL_DESCRIPTIONS[lv]}
                    </span>
                    <Play className="level-play-icon" />
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* ===== PLAYING SCREEN ===== */}
          {gameState === 'playing' && currentWord && (
            <motion.div
              key="playing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="screen-playing"
            >
              {/* Header */}
              <header className="playing-header">
                <div className="header-title">
                  <Sparkles className="icon-sm" style={{ color: LEVEL_COLORS[currentWord.level] }} />
                  <span>易错音挑战</span>
                </div>
                <div className="header-stats">
                  <div className="stat">
                    <span className="stat-label">得分</span>
                    <span className="stat-value">{score * 10}</span>
                  </div>
                  <div className="stat">
                    <span className="stat-label">连击</span>
                    <span className="stat-value streak-value" data-streak={streak >= 3}>
                      {streak >= 3 && <Zap className="streak-icon" />}
                      {streak}
                    </span>
                  </div>
                  <div className="stat">
                    <span className="stat-label">进度</span>
                    <span className="stat-value">{currentIndex + 1}/{shuffledList.length}</span>
                  </div>
                </div>
              </header>

              {/* Timer bar */}
              <div className="timer-bar-container">
                <motion.div
                  className="timer-bar-fill"
                  initial={{ width: '100%' }}
                  animate={{ width: `${(timeLeft / TIMER_SECONDS) * 100}%` }}
                  transition={{ duration: 0.3 }}
                  style={{
                    backgroundColor: timeLeft <= 3 ? '#ef4444' : timeLeft <= 5 ? '#f59e0b' : '#4ade80',
                  }}
                />
                <span className="timer-text" data-urgent={timeLeft <= 3}>
                  <Timer className="icon-xs" />
                  {timeLeft}s
                </span>
              </div>

              {/* Character Display */}
              <div className="character-area">
                <motion.div
                  key={currentWord.character}
                  initial={{ scale: 0.8, opacity: 0, rotateY: 90 }}
                  animate={{ scale: 1, opacity: 1, rotateY: 0 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                  className="character-display"
                >
                  {/* Streak glow */}
                  {streak >= 3 && <div className="streak-glow" />}
                  
                  <div className="character-text character-text-gradient">
                    {currentWord.character}
                  </div>
                  
                  <AnimatePresence>
                    {feedback && (
                      <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        className="feedback-icon"
                      >
                        {feedback === 'correct' ? (
                          <CheckCircle2 className="icon-feedback correct" />
                        ) : (
                          <XCircle className="icon-feedback incorrect" />
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

                {/* Hint area */}
                <div className="hint-area">
                  {feedback === 'incorrect' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="hint-correction"
                    >
                      正确读音：<strong>{currentWord.correct}</strong>（{currentWord.hint}）
                    </motion.div>
                  )}
                  {feedback === 'correct' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="hint-correct"
                    >
                      ✓ 正确！（{currentWord.hint}）
                    </motion.div>
                  )}
                  {!feedback && (
                    <button className="hint-toggle" onClick={() => setShowHint(!showHint)}>
                      {showHint ? `提示：${currentWord.hint}` : '💡 点击查看组词提示'}
                    </button>
                  )}
                </div>

                {/* Level badge */}
                <div className="level-badge" style={{ color: LEVEL_COLORS[currentWord.level] }}>
                  {LEVEL_LABELS[currentWord.level]}
                </div>
              </div>

              {/* Choices */}
              <div className="choices-grid">
                {choices.map((choice, idx) => (
                  <button
                    key={choice}
                    disabled={feedback !== null}
                    onClick={() => handleChoice(choice)}
                    className={`choice-btn ${
                      feedback === null 
                        ? '' 
                        : choice === currentWord.correct 
                          ? 'choice-correct'
                          : feedback === 'incorrect' && choice !== currentWord.correct
                            ? 'choice-incorrect'
                            : 'choice-dim'
                    }`}
                  >
                    <span className="choice-letter">{idx === 0 ? 'A' : 'B'}</span>
                    <span className="choice-pinyin">{choice}</span>
                  </button>
                ))}
              </div>

              {/* Footer Progress */}
              <footer className="playing-footer">
                <div className="progress-track">
                  <motion.div 
                    className="progress-fill"
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentIndex + 1) / shuffledList.length) * 100}%` }}
                    transition={{ type: "spring", stiffness: 50, damping: 20 }}
                  />
                </div>
              </footer>
            </motion.div>
          )}

          {/* ===== FINISHED SCREEN ===== */}
          {gameState === 'finished' && (
            <motion.div
              key="finished"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="screen-finished"
            >
              <div className="finish-header">
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                  className="trophy-ring"
                >
                  <Trophy className="trophy-icon" />
                </motion.div>
                <h2 className="finish-title">挑战结束</h2>
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="score-display"
                >
                  <span className="score-number">{scorePercent}</span>
                  <span className="score-unit">分</span>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="grade-info"
                >
                  <span className="grade-label">{gradeInfo.label}</span>
                  <span className="grade-message">{gradeInfo.message}</span>
                </motion.div>

                <div className="finish-stats">
                  <div className="finish-stat">
                    <CheckCircle2 className="icon-sm" style={{ color: '#4ade80' }} />
                    <span>正确 {score}/{shuffledList.length}</span>
                  </div>
                  <div className="finish-stat">
                    <Zap className="icon-sm" style={{ color: '#fbbf24' }} />
                    <span>最高连击 {maxStreak}</span>
                  </div>
                </div>
              </div>

              {missedWords.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="review-section"
                >
                  <h3 className="review-title">
                    <Volume2 className="icon-sm" style={{ color: '#fbbf24' }} />
                    错题回顾
                  </h3>
                  <div className="review-list">
                    {missedWords.map((word, idx) => (
                      <div
                        key={idx}
                        className="review-item"
                        onClick={() => speakCharacter(word.character)}
                      >
                        <span className="review-char">{word.character}</span>
                        <span className="review-hint">{word.hint}</span>
                        <div className="review-pinyin">
                          <span className="pinyin-wrong">{word.incorrect}</span>
                          <ChevronRight className="icon-xs" style={{ opacity: 0.3 }} />
                          <span className="pinyin-right">{word.correct}</span>
                        </div>
                        <Volume2 className="review-speak-icon" />
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              <button
                onClick={() => setGameState('start')}
                className="replay-btn"
              >
                <RotateCcw className="icon-md" />
                再玩一次
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
