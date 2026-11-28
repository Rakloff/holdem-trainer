import { useEffect, useMemo, useState } from 'react';
import type { Language, Mode, Scenario, Topic } from './types';
import { advancedRangeProfiles, scenarios } from './data/scenarios';
import { theorySections } from './data/theory';
import { shortcuts } from './data/shortcuts';
import type { EquityResult } from './lib/poker';
import type { EquityWorkerRequest, EquityWorkerResponse } from './lib/equity.worker';

type View = 'home' | 'training' | 'theory' | 'summary';
type SessionKind = 'quick' | 'free' | 'topic';
type Session = { kind: SessionKind; topic?: Topic; deadline?: number };
type Result = { id: string; topic: Topic; outcome: 'correct' | 'incorrect' | 'skipped' };

const topics: Topic[] = ['decision', 'outs', 'potOdds', 'equity', 'ranges'];

const words = {
  ru: {
    brand: 'РИВЕР', kicker: 'ПОКЕРНЫЙ ТРЕНАЖЁР', home: 'Главная', practice: 'Практика', theory: 'Теория',
    heroEyebrow: 'УЧИСЬ ПРИНИМАТЬ РЕШЕНИЯ', heroTitle: 'За столом нет кнопки «подсказка». Здесь есть.',
    heroBody: 'Тренируй сброс, считай шансы и разбирай каждое решение на реальных игровых ситуациях. Без зубрёжки и без давления.',
    quick: 'Начать 10 минут', free: 'Тренироваться без таймера', focus: 'Отработать тему',
    how: 'Как это работает', howA: 'Увидь раздачу', howB: 'Выбери ответ', howC: 'Разбери расчёт',
    howAText: 'Карты, позиция, банк, ставка и соперники — всё на столе.',
    howBText: 'Сброс, колл, рейз или вероятность в процентах.',
    howCText: 'Проверка и решение с формулой и подстановкой чисел.',
    basic: 'Простой', advanced: 'Продвинутый', mode: 'Уровень', modeBasic: 'Случайные карты соперников и базовая математика.',
    modeAdvanced: 'Диапазоны рук и более сложные решения.',
    topics: { decision: 'Решения', outs: 'Ауты', potOdds: 'Шансы банка', equity: 'Вероятность победы', ranges: 'Диапазоны' },
    streets: { preflop: 'Префлоп', flop: 'Флоп', turn: 'Тёрн', river: 'Ривер' },
    question: 'Твой ход', table: 'Стол', board: 'Общие карты', heroCards: 'Твои карты',
    players: 'В раздаче', seats: 'За столом', position: 'Позиция', pot: 'Банк', call: 'К оплате', stack: 'Стек',
    action: 'Ход раздачи', range: 'Диапазон соперника', unknown: 'Не знаю — показать решение',
    next: 'Следующее задание', details: 'Разбор по шагам', hideDetails: 'Свернуть разбор',
    correct: 'Верно', incorrect: 'Пока нет', skipped: 'Разберём вместе', answer: 'Верный ответ',
    formula: 'Формула', note: 'Что важно помнить',
    quickBadge: '10 МИНУТ', freeBadge: 'СВОБОДНЫЙ РЕЖИМ', topicBadge: 'ОДНА ТЕМА',
    completed: 'Время вышло', summaryTitle: 'Тренировка завершена', summaryBody: 'Каждая разобранная раздача делает решение за столом яснее.',
    answered: 'Решено', accurate: 'Верно', missed: 'Ошибки', skippedCount: 'Разобрано с подсказкой',
    again: 'Ещё 10 минут', toHome: 'На главную', continueFree: 'Продолжить без таймера',
    theoryLead: 'Понятная теория, которую можно сразу применить за столом.', glossary: 'Термины',
    backToTask: 'Вернуться к заданию', noCards: 'Карты ещё не открыты',
    minutes: 'мин', seconds: 'сек', of: 'из', filterAll: 'Все темы',
    desktopHint: 'Тренировка подстроится под твой экран — от телефона до большого стола.',
    explorer: 'Проверить против другого числа игроков', opponents: 'Соперников', calculating: 'Считаем...',
    equityLabel: 'Доля банка', outrightWin: 'Победа без делёжки', explorerNote: 'Оценка против случайных карт соперников. Их реальные диапазоны могут заметно изменить результат.',
    rangeModel: 'Модель соперников', randomModel: 'Случайные карты', sameRange: 'Один и тот же учебный диапазон задан каждому сопернику.', calcError: 'Не удалось рассчитать эту модель.',
    fullMethod: 'Подробный расчёт', shortMethod: 'Быстрый способ', shortcutCaveat: 'Когда способ не подходит',
  },
  en: {
    brand: 'RIVER', kicker: 'POKER TRAINER', home: 'Home', practice: 'Practice', theory: 'Theory',
    heroEyebrow: 'TRAIN BETTER DECISIONS', heroTitle: 'There is no hint button at the table. There is one here.',
    heroBody: 'Practice folds, calculate odds, and break down every decision in realistic hands. No cramming, no pressure.',
    quick: 'Start 10 minutes', free: 'Practice without a timer', focus: 'Practice a topic',
    how: 'How it works', howA: 'Read the hand', howB: 'Choose an answer', howC: 'See the math',
    howAText: 'Cards, position, pot, bet, and opponents are all on the table.',
    howBText: 'Fold, call, raise, or choose a percentage.',
    howCText: 'Get feedback and a calculation with actual numbers.',
    basic: 'Basic', advanced: 'Advanced', mode: 'Level', modeBasic: 'Random opponents and core poker math.',
    modeAdvanced: 'Hand ranges and more nuanced decisions.',
    topics: { decision: 'Decisions', outs: 'Outs', potOdds: 'Pot odds', equity: 'Win probability', ranges: 'Ranges' },
    streets: { preflop: 'Preflop', flop: 'Flop', turn: 'Turn', river: 'River' },
    question: 'Your move', table: 'Table', board: 'Community cards', heroCards: 'Your cards',
    players: 'In the hand', seats: 'Table size', position: 'Position', pot: 'Pot', call: 'To call', stack: 'Stack',
    action: 'Action so far', range: 'Opponent range', unknown: "I'm not sure — show solution",
    next: 'Next hand', details: 'Step-by-step solution', hideDetails: 'Hide solution',
    correct: 'Correct', incorrect: 'Not quite', skipped: "Let's work it out", answer: 'Correct answer',
    formula: 'Formula', note: 'Keep in mind',
    quickBadge: '10 MINUTES', freeBadge: 'OPEN PRACTICE', topicBadge: 'ONE TOPIC',
    completed: 'Time is up', summaryTitle: 'Session complete', summaryBody: 'Every reviewed hand makes the next decision clearer.',
    answered: 'Answered', accurate: 'Correct', missed: 'Mistakes', skippedCount: 'Reviewed with help',
    again: 'Another 10 minutes', toHome: 'Back home', continueFree: 'Keep practicing',
    theoryLead: 'Clear concepts you can use at the table right away.', glossary: 'Terms',
    backToTask: 'Back to the hand', noCards: 'Cards not yet dealt',
    minutes: 'min', seconds: 'sec', of: 'of', filterAll: 'All topics',
    desktopHint: 'The trainer fits your screen, from a phone to a full-size table.',
    explorer: 'Try a different number of opponents', opponents: 'Opponents', calculating: 'Calculating...',
    equityLabel: 'Pot share', outrightWin: 'Outright win', explorerNote: 'Estimate against random opponent cards. Real hand ranges may change the result substantially.',
    rangeModel: 'Opponent model', randomModel: 'Random cards', sameRange: 'The same teaching range is assigned to each opponent.', calcError: 'Could not calculate this model.',
    fullMethod: 'Full calculation', shortMethod: 'Quick method', shortcutCaveat: 'When it may fail',
  },
} as const;

function localized(ru: string, en: string, language: Language) {
  return language === 'ru' ? ru : en;
}

function shuffled<T,>(values: T[]) {
  const copy = [...values];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swap]] = [copy[swap], copy[index]];
  }
  return copy;
}

function pickScenario(mode: Mode, history: Result[], topic?: Topic): Scenario {
  let pool = scenarios.filter((item) => (mode === 'advanced' || item.mode === 'basic') && (!topic || item.topic === topic));
  if (!pool.length) pool = scenarios.filter((item) => !topic || item.topic === topic);
  if (!pool.length) pool = scenarios;
  const recentIds = new Set(history.slice(-Math.min(pool.length - 1, 7)).map((item) => item.id));
  const fresh = pool.filter((item) => !recentIds.has(item.id));
  if (fresh.length) pool = fresh;
  if (!topic) {
    const lastTopics = history.slice(-3).map((item) => item.topic);
    const topicCounts = topics.map((candidate) => ({ candidate, count: history.filter((item) => item.topic === candidate).length }));
    const minCount = Math.min(...topicCounts.filter(({ candidate }) => pool.some((item) => item.topic === candidate)).map(({ count }) => count));
    const underused = topicCounts.filter(({ count, candidate }) => count === minCount && pool.some((item) => item.topic === candidate)).map(({ candidate }) => candidate);
    const preferred = shuffled(underused).find((candidate) => candidate !== lastTopics[lastTopics.length - 1]) ?? underused[0];
    if (preferred) pool = pool.filter((item) => item.topic === preferred);
  }
  const seatPreference = Math.random() < 0.7 ? 6 : 9;
  const preferredSeats = pool.filter((item) => item.seats === seatPreference);
  if (preferredSeats.length) pool = preferredSeats;
  return pool[Math.floor(Math.random() * pool.length)];
}

function Card({ code, hidden = false }: { code?: string; hidden?: boolean }) {
  if (!code || hidden) return <span className="card card-empty" aria-label="Hidden card"><span>✦</span></span>;
  const suit = code.slice(-1).toLowerCase();
  const rank = code.slice(0, -1).toUpperCase().replace('T', '10');
  const symbol = ({ h: '♥', d: '♦', c: '♣', s: '♠' } as Record<string, string>)[suit] ?? '♠';
  const suitName = ({ h: 'hearts', d: 'diamonds', c: 'clubs', s: 'spades' } as Record<string, string>)[suit] ?? 'spades';
  return <span className={`card ${suit === 'h' || suit === 'd' ? 'card-red' : ''}`} aria-label={`${rank} of ${suitName}`}><span className="card-rank">{rank}</span><span className="card-suit">{symbol}</span></span>;
}

function App() {
  const [language, setLanguage] = useState<Language>('ru');
  const [mode, setMode] = useState<Mode>('basic');
  const [view, setView] = useState<View>('home');
  const [previousView, setPreviousView] = useState<View>('home');
  const [session, setSession] = useState<Session>({ kind: 'quick' });
  const [scenario, setScenario] = useState<Scenario>(() => pickScenario('basic', []));
  const [history, setHistory] = useState<Result[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [remaining, setRemaining] = useState(600);
  const [theoryId, setTheoryId] = useState(theorySections[0]?.id ?? '');
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [opponentCount, setOpponentCount] = useState(Math.max(1, scenario.activePlayers - 1));
  const [equityResult, setEquityResult] = useState<EquityResult | null>(null);
  const [equityBusy, setEquityBusy] = useState(false);
  const [equityError, setEquityError] = useState(false);
  const [rangeProfileId, setRangeProfileId] = useState('random');
  const t = words[language];
  const shortcut = shortcuts[scenario.id];
  const selectedRange = mode === 'advanced' ? advancedRangeProfiles.find((profile) => profile.id === rangeProfileId && profile.id !== 'river-value') : undefined;

  useEffect(() => {
    if (view !== 'training' || session.kind !== 'quick' || !session.deadline) return;
    const tick = () => setRemaining(Math.max(0, Math.ceil((session.deadline! - Date.now()) / 1000)));
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [view, session]);

  useEffect(() => {
    if (!revealed || view !== 'training') return;
    setEquityBusy(true);
    setEquityError(false);
    setEquityResult(null);
    const worker = new Worker(new URL('./lib/equity.worker.ts', import.meta.url), { type: 'module' });
    worker.onmessage = (event: MessageEvent<EquityWorkerResponse>) => {
      if (event.data.error) {
        setEquityError(true);
        setEquityResult(null);
      } else {
        setEquityResult(event.data.result ?? null);
      }
      setEquityBusy(false);
      worker.terminate();
    };
    worker.onerror = () => {
      setEquityError(true);
      setEquityBusy(false);
      worker.terminate();
    };
    const request: EquityWorkerRequest = {
      id: 1,
      hero: scenario.hero,
      board: scenario.board,
      opponents: opponentCount,
      trials: selectedRange ? (opponentCount > 4 ? 900 : 3000) : (opponentCount > 4 ? 3000 : 6000),
      seed: scenario.id.split('').reduce((value, char) => value * 31 + char.charCodeAt(0), opponentCount) >>> 0,
      handGroups: selectedRange?.handGroups,
    };
    worker.postMessage(request);
    return () => worker.terminate();
  }, [revealed, view, scenario, opponentCount, selectedRange]);

  const counts = useMemo(() => ({
    total: history.filter((result) => result.outcome !== 'skipped').length,
    correct: history.filter((result) => result.outcome === 'correct').length,
    incorrect: history.filter((result) => result.outcome === 'incorrect').length,
    skipped: history.filter((result) => result.outcome === 'skipped').length,
  }), [history]);

  function start(kind: SessionKind, topic?: Topic) {
    const next: Session = { kind, topic, deadline: kind === 'quick' ? Date.now() + 10 * 60 * 1000 : undefined };
    setSession(next);
    setHistory([]);
    const firstScenario = pickScenario(mode, [], topic);
    setScenario(firstScenario);
    setOpponentCount(Math.max(1, firstScenario.activePlayers - 1));
    setEquityResult(null);
    setSelected(null);
    setRevealed(false);
    setShowDetails(false);
    setRemaining(600);
    setView('training');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function answer(id: string | null) {
    if (revealed) return;
    const outcome: Result['outcome'] = id === null ? 'skipped' : scenario.correctIds.includes(id) ? 'correct' : 'incorrect';
    setSelected(id);
    setRevealed(true);
    setShowDetails(id === null);
    setHistory((items) => [...items, { id: scenario.id, topic: scenario.topic, outcome }]);
  }

  function next() {
    if (session.kind === 'quick' && remaining <= 0) {
      setView('summary');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const nextScenario = pickScenario(mode, history, session.topic);
    setScenario(nextScenario);
    setOpponentCount(Math.max(1, nextScenario.activePlayers - 1));
    setEquityResult(null);
    setSelected(null);
    setRevealed(false);
    setShowDetails(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openTheory(id?: string) {
    setPreviousView(view === 'training' ? 'training' : 'home');
    if (id) setTheoryId(id);
    setView('theory');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const currentTheory = theorySections.find((item) => item.id === theoryId) ?? theorySections[0];
  const currentOutcome = revealed ? history[history.length - 1]?.outcome : undefined;
  const timeLabel = `${Math.floor(remaining / 60).toString().padStart(2, '0')}:${(remaining % 60).toString().padStart(2, '0')}`;

  return <div className="app-shell">
    <header className="site-header">
      <button className="brand" onClick={() => setView('home')} aria-label={t.home}>
        <span className="brand-mark">♠</span><span className="brand-text"><strong>{t.brand}</strong><small>{t.kicker}</small></span>
      </button>
      <nav className="main-nav" aria-label="Main navigation">
        <button className={view === 'home' ? 'nav-active' : ''} onClick={() => setView('home')}>{t.home}</button>
        <button className={view === 'training' ? 'nav-active' : ''} onClick={() => view === 'training' ? undefined : start('free')}>{t.practice}</button>
        <button className={view === 'theory' ? 'nav-active' : ''} onClick={() => openTheory()}>{t.theory}</button>
      </nav>
      <div className="header-controls">
        <div className="language-switch" role="group" aria-label="Language">
          <button className={language === 'ru' ? 'active' : ''} onClick={() => setLanguage('ru')}>RU</button>
          <button className={language === 'en' ? 'active' : ''} onClick={() => setLanguage('en')}>EN</button>
        </div>
      </div>
    </header>

    {view === 'home' && <main className="home-main">
      <section className="hero-panel">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" />{t.heroEyebrow}</p>
          <h1>{t.heroTitle}</h1>
          <p className="hero-description">{t.heroBody}</p>
          <div className="hero-actions">
            <button className="button button-primary" onClick={() => start('quick')}>{t.quick}<span className="button-symbol">♠</span></button>
            <button className="button button-secondary" onClick={() => start('free')}>{t.free}</button>
          </div>
          <p className="hero-hint">{t.desktopHint}</p>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
          <div className="visual-label visual-label-top">POT ODDS <strong>25%</strong></div>
          <div className="visual-card visual-card-one"><span>A</span><span>♠</span></div>
          <div className="visual-card visual-card-two"><span>K</span><span>♠</span></div>
          <div className="visual-label visual-label-bottom">EQUITY <strong>67.4%</strong></div>
          <span className="visual-spark visual-spark-one">✦</span><span className="visual-spark visual-spark-two">✦</span>
        </div>
      </section>

      <section className="start-grid">
        <div className="start-intro"><p className="eyebrow">{t.focus}</p><h2>{language === 'ru' ? 'Выбери свой следующий ход' : 'Choose your next move'}</h2></div>
        <div className="mode-box"><div><span className="mode-label">{t.mode}</span><p>{mode === 'basic' ? t.modeBasic : t.modeAdvanced}</p></div><div className="mode-switch" role="group" aria-label={t.mode}><button className={mode === 'basic' ? 'active' : ''} onClick={() => setMode('basic')}>{t.basic}</button><button className={mode === 'advanced' ? 'active' : ''} onClick={() => setMode('advanced')}>{t.advanced}</button></div></div>
        <div className="topic-grid">{topics.map((topic, index) => <button className="topic-card" key={topic} onClick={() => { setSelectedTopic(topic); start('topic', topic); }}><span className="topic-icon">{['♠','♣','◆','%','◎'][index]}</span><strong>{t.topics[topic]}</strong><span className="topic-card-prompt">{language === 'ru' ? 'Тренировать тему' : 'Practice topic'}</span></button>)}</div>
      </section>

      <section className="how-section"><div className="section-heading"><p className="eyebrow">{t.how}</p><h2>{language === 'ru' ? 'От раздачи до понимания' : 'From hand to understanding'}</h2></div><div className="how-grid"><div><span className="step-num">01</span><h3>{t.howA}</h3><p>{t.howAText}</p></div><div><span className="step-num">02</span><h3>{t.howB}</h3><p>{t.howBText}</p></div><div><span className="step-num">03</span><h3>{t.howC}</h3><p>{t.howCText}</p></div></div></section>
    </main>}

    {view === 'training' && <main className="training-main">
      <div className="training-topline"><div><span className="session-pill">{session.kind === 'quick' ? t.quickBadge : session.kind === 'free' ? t.freeBadge : t.topicBadge}</span><span className="session-topic">{session.topic ? t.topics[session.topic] : t.topics[scenario.topic]}</span></div><div className="training-progress"><span>{t.answered}: {counts.total}</span>{session.kind === 'quick' && <strong className={remaining < 60 ? 'time-low' : ''}>{timeLabel}</strong>}</div></div>
      <div className="training-layout">
        <div className="table-column">
          <div className="table-meta"><div><span className="eyebrow">{t.table}</span><h1>{t.streets[scenario.street]}</h1></div><span className="table-players">{scenario.seats} MAX <span className="separator-dot">•</span> {scenario.activePlayers} {t.players.toLowerCase()}</span></div>
          <div className="poker-table"><div className="felt-ring"><span className="dealer-chip">D</span><div className="opponent-chips">{Array.from({ length: Math.max(0, scenario.activePlayers - 1) }, (_, index) => <span className="opponent-avatar" key={index}>{['♠', '♣', '♥', '♦'][index % 4]}</span>)}</div><div className="board-group"><span className="table-caption">{t.board}</span><div className="cards-row">{Array.from({ length: 5 }, (_, index) => <Card key={index} code={scenario.board[index]} />)}</div></div><div className="pot-chip">{t.pot} <strong>{scenario.pot} BB</strong></div></div></div>
          <div className="hero-hand"><div><span className="hand-caption">{t.heroCards}</span><div className="hero-card-row"><Card code={scenario.hero[0]} /><Card code={scenario.hero[1]} /></div></div><div className="hand-data"><div><span>{t.position}</span><strong>{scenario.position}</strong></div><div><span>{t.stack}</span><strong>{scenario.stack} BB</strong></div><div><span>{t.call}</span><strong>{scenario.toCall} BB</strong></div></div></div>
          <div className="action-box"><span className="action-label">{t.action}</span><p>{localized(scenario.actionRu, scenario.actionEn, language)}</p>{(scenario.opponentRangeRu || scenario.opponentRangeEn) && <div className="range-note"><strong>{t.range}</strong><span>{localized(scenario.opponentRangeRu ?? '', scenario.opponentRangeEn ?? '', language)}</span></div>}</div>
        </div>
        <div className="question-column"><div className="question-card"><div className="question-header"><span className="question-icon">?</span><span>{t.question}</span><span className="question-street">{t.streets[scenario.street]}</span></div><h2>{localized(scenario.questionRu, scenario.questionEn, language)}</h2><div className="choice-list">{scenario.choices.map((choice) => { const correct = scenario.correctIds.includes(choice.id); const chosen = selected === choice.id; return <button key={choice.id} className={`choice ${revealed && correct ? 'choice-correct' : ''} ${revealed && chosen && !correct ? 'choice-incorrect' : ''}`} disabled={revealed} onClick={() => answer(choice.id)}><span className="choice-radio">{revealed && correct ? '✓' : revealed && chosen ? '×' : ''}</span><span>{localized(choice.ru, choice.en, language)}</span></button>; })}</div>{!revealed && <button className="unknown-button" onClick={() => answer(null)}>{t.unknown}</button>}</div>
          {revealed && <div className={`feedback-panel feedback-${currentOutcome}`} role="status">
            <div className="feedback-heading"><span className="feedback-symbol">{currentOutcome === 'correct' ? '✓' : currentOutcome === 'incorrect' ? '×' : '✦'}</span><strong>{currentOutcome === 'correct' ? t.correct : currentOutcome === 'incorrect' ? t.incorrect : t.skipped}</strong></div>
            <p>{localized(scenario.summaryRu, scenario.summaryEn, language)}</p>
            <div className="answer-line"><span>{t.answer}</span><strong>{scenario.choices.filter((choice) => scenario.correctIds.includes(choice.id)).map((choice) => localized(choice.ru, choice.en, language)).join(' / ')}</strong></div>
            <button className="details-toggle" onClick={() => setShowDetails((value) => !value)}>{showDetails ? t.hideDetails : t.details}<span>{showDetails ? '−' : '+'}</span></button>
            {showDetails && <div className={`solution-grid ${shortcut ? 'has-shortcut' : ''}`}>
              <div className="explanation"><h3>{t.fullMethod}</h3><ol>{(language === 'ru' ? scenario.stepsRu : scenario.stepsEn).map((step, index) => <li key={index}>{step}</li>)}</ol>{scenario.formula && <div className="formula-box"><span>{t.formula}</span><code>{scenario.formula}</code></div>}{(scenario.noteRu || scenario.noteEn) && <div className="explanation-note"><strong>{t.note}</strong><p>{localized(scenario.noteRu ?? '', scenario.noteEn ?? '', language)}</p></div>}</div>
              {shortcut && <aside className="shortcut-panel"><span className="shortcut-kicker">✦ {t.shortMethod}</span><p>{localized(shortcut.methodRu, shortcut.methodEn, language)}</p>{shortcut.formula && <div className="shortcut-formula"><span>{t.formula}</span><code>{shortcut.formula}</code></div>}<div className="shortcut-caveat"><strong>{t.shortcutCaveat}</strong><p>{localized(shortcut.caveatRu, shortcut.caveatEn, language)}</p></div></aside>}
            </div>}
            <div className="feedback-actions"><button className="button button-primary" onClick={next}>{session.kind === 'quick' && remaining <= 0 ? t.summaryTitle : t.next}</button><button className="text-button" onClick={() => openTheory()}>{t.theory}</button></div>
          </div>}
          {revealed && <div className="equity-explorer">
            <div className="explorer-heading"><span className="question-icon">%</span><strong>{t.explorer}</strong></div>
            {mode === 'advanced' && <label className="range-selector">
              <span>{t.rangeModel}</span>
              <select value={rangeProfileId} onChange={(event) => setRangeProfileId(event.target.value)}>
                <option value="random">{t.randomModel}</option>
                {advancedRangeProfiles.filter((profile) => profile.id !== 'river-value').map((profile) => <option key={profile.id} value={profile.id}>{localized(profile.titleRu, profile.titleEn, language)}</option>)}
              </select>
            </label>}
            {selectedRange && <div className="range-assumption"><strong>{localized(selectedRange.titleRu, selectedRange.titleEn, language)}</strong><span>{selectedRange.handGroups.join(', ')}</span><p>{localized(selectedRange.contextRu, selectedRange.contextEn, language)} {t.sameRange}</p></div>}
            <div className="explorer-controls"><span>{t.opponents}</span><div className="stepper"><button disabled={opponentCount <= 1} onClick={() => setOpponentCount((count) => count - 1)} aria-label="Remove opponent">−</button><strong>{opponentCount}</strong><button disabled={opponentCount >= Math.min(8, scenario.seats - 1)} onClick={() => setOpponentCount((count) => count + 1)} aria-label="Add opponent">+</button></div></div>
            <div className="explorer-result">{equityBusy ? <span>{t.calculating}</span> : equityError ? <span>{t.calcError}</span> : equityResult ? <><div><span>{t.equityLabel}</span><strong>{equityResult.equityPercent.toFixed(1)}%</strong></div><div><span>{t.outrightWin}</span><strong>{equityResult.winPercent.toFixed(1)}%</strong></div></> : <span>—</span>}</div>
            {!equityBusy && equityResult && <div className="explorer-formula">{language === 'ru' ? 'Сумма долей банка' : 'Sum of pot shares'}: {equityResult.potShare.toFixed(1)} / {equityResult.trials} × 100 = {equityResult.equityPercent.toFixed(1)}%</div>}
            <p>{selectedRange ? t.sameRange : t.explorerNote}</p>
          </div>}
        </div>
      </div>
      <div className="training-footer"><span>{language === 'ru' ? 'Каждая задача проверяется сразу после ответа.' : 'Every answer is checked immediately.'}</span><button onClick={() => setView('home')}>{t.toHome}</button></div>
    </main>}

    {view === 'theory' && <main className="theory-main"><div className="theory-hero"><p className="eyebrow">{t.theory}</p><h1>{language === 'ru' ? 'Понимай игру глубже' : 'Understand the game more deeply'}</h1><p>{t.theoryLead}</p>{previousView === 'training' && <button className="text-button" onClick={() => setView('training')}>{t.backToTask}</button>}</div><div className="theory-layout"><aside className="theory-nav" aria-label={t.theory}>{theorySections.map((section, index) => <button key={section.id} className={section.id === currentTheory?.id ? 'active' : ''} onClick={() => setTheoryId(section.id)}><span>{(index + 1).toString().padStart(2, '0')}</span>{localized(section.titleRu, section.titleEn, language)}</button>)}</aside>{currentTheory && <article className="theory-content"><span className="theory-count">{t.theory} / {theorySections.findIndex((item) => item.id === currentTheory.id) + 1} {t.of} {theorySections.length}</span><h2>{localized(currentTheory.titleRu, currentTheory.titleEn, language)}</h2><p className="theory-body">{localized(currentTheory.bodyRu, currentTheory.bodyEn, language)}</p><h3>{t.glossary}</h3><div className="terms-list">{currentTheory.terms.map((term) => <div className="term" key={term.en}><div><strong>{localized(term.ru, term.en, language)}</strong><span>{localized(term.en, term.ru, language)}</span></div><p>{localized(term.definitionRu, term.definitionEn, language)}</p></div>)}</div><button className="button button-primary" onClick={() => { const topic = topics.find((item) => currentTheory.id.toLowerCase().includes(item.toLowerCase())) ?? selectedTopic ?? 'decision'; start('topic', topic); }}>{t.focus}</button></article>}</div></main>}

    {view === 'summary' && <main className="summary-main"><div className="summary-card"><span className="summary-medal">♠</span><p className="eyebrow">{t.completed}</p><h1>{t.summaryTitle}</h1><p>{t.summaryBody}</p><div className="summary-stats"><div><strong>{counts.total}</strong><span>{t.answered}</span></div><div><strong>{counts.correct}</strong><span>{t.accurate}</span></div><div><strong>{counts.incorrect}</strong><span>{t.missed}</span></div><div><strong>{counts.skipped}</strong><span>{t.skippedCount}</span></div></div><div className="summary-actions"><button className="button button-primary" onClick={() => start('quick')}>{t.again}</button><button className="button button-secondary" onClick={() => start('free')}>{t.continueFree}</button></div><button className="text-button" onClick={() => setView('home')}>{t.toHome}</button></div></main>}
    <footer className="site-footer"><span>♠ {t.brand}</span><span>{language === 'ru' ? 'Тренируй решение, а не удачу.' : 'Train the decision, not the luck.'}</span></footer>
  </div>;
}

export default App;
