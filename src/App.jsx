import React, { useState, useEffect, useCallback } from 'react';
import './index.css';
import { createDeck, calculateScore, isBust, dealerPlay } from './logic/engine';
import { runMonteCarlo } from './logic/monteCarlo';

const Card = ({ card, hidden }) => {
  if (hidden) {
    return (
      <div className="card" style={{ background: 'linear-gradient(45deg, #1e293b, #334155)', border: '2px solid rgba(255,255,255,0.1)' }}>
        <div style={{ margin: 'auto', fontSize: '2rem', opacity: 0.3 }}>?</div>
      </div>
    );
  }
  return (
    <div className={`card ${card.color}`}>
      <div className="card-value">{card.value}</div>
      <div className="card-suit">{card.suit}</div>
      <div className="card-value" style={{ transform: 'rotate(180deg)', marginTop: 'auto' }}>{card.value}</div>
    </div>
  );
};

const Advisor = ({ advice, loading }) => {
  if (!advice) return null;

  return (
    <div className="advisor-panel">
      <div className="advisor-title">
        <span style={{ width: 8, height: 8, background: '#fbbf24', borderRadius: '50%' }}></span>
        Monte Carlo Danışmanı
      </div>
      
      <div className="advisor-stat">
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', marginBottom: 4 }}>
          <span>HIT Kazanma Şansı</span>
          <span style={{ fontWeight: 700 }}>{advice.hitWinProb.toFixed(1)}%</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${advice.hitWinProb}%` }}></div>
        </div>
      </div>

      <div className="advisor-stat">
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', marginBottom: 4 }}>
          <span>STAND Kazanma Şansı</span>
          <span style={{ fontWeight: 700 }}>{advice.standWinProb.toFixed(1)}%</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${advice.standWinProb}%`, background: '#60a5fa' }}></div>
        </div>
      </div>

      <div style={{ 
        marginTop: 20, 
        padding: '12px', 
        background: 'rgba(251, 191, 36, 0.1)', 
        borderRadius: '12px',
        border: '1px solid rgba(251, 191, 36, 0.2)',
        textAlign: 'center'
      }}>
        <div style={{ fontSize: '0.75rem', opacity: 0.7, marginBottom: 4 }}>ÖNERİLEN HAMLE</div>
        <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#fbbf24' }}>
          {advice.bestAction === 'HIT' ? 'KART ÇEK (HIT)' : 'DUR (STAND)'}
        </div>
      </div>
    </div>
  );
};

function App() {
  const [deck, setDeck] = useState([]);
  const [playerHand, setPlayerHand] = useState([]);
  const [dealerHand, setDealerHand] = useState([]);
  const [gameState, setGameState] = useState('IDLE'); // IDLE, PLAYING, DEALER_TURN, ENDED
  const [message, setMessage] = useState('Hoşgeldiniz! Oyuna başlamak için Dağıt deyin.');
  const [advice, setAdvice] = useState(null);

  const startNewGame = () => {
    const newDeck = createDeck();
    const p1 = newDeck.pop();
    const d1 = newDeck.pop();
    const p2 = newDeck.pop();
    const d2 = newDeck.pop();

    setDeck(newDeck);
    setPlayerHand([p1, p2]);
    setDealerHand([d1, d2]);
    setGameState('PLAYING');
    setMessage('Sıra sizde. Kart çekmek mi istersiniz, durmak mı?');
  };

  const hit = () => {
    if (gameState !== 'PLAYING') return;
    const newDeck = [...deck];
    const newCard = newDeck.pop();
    const newHand = [...playerHand, newCard];
    
    setPlayerHand(newHand);
    setDeck(newDeck);

    if (calculateScore(newHand) > 21) {
      setGameState('ENDED');
      setMessage('Bust! Kaybettiniz.');
    }
  };

  const stand = () => {
    if (gameState !== 'PLAYING') return;
    setGameState('DEALER_TURN');
    
    const { hand: finalDealerHand, deck: finalDeck } = dealerPlay(deck, dealerHand);
    setDealerHand(finalDealerHand);
    setDeck(finalDeck);
    
    const pScore = calculateScore(playerHand);
    const dScore = calculateScore(finalDealerHand);

    setGameState('ENDED');
    if (dScore > 21 || pScore > dScore) {
      setMessage('Tebrikler! Kazandınız.');
    } else if (pScore < dScore) {
      setMessage('Kurpiyer kazandı.');
    } else {
      setMessage('Berabere (Push).');
    }
  };

  // Run Monte Carlo when player cards or dealer card changes
  useEffect(() => {
    if (gameState === 'PLAYING' && playerHand.length >= 2) {
      // Simulate 5000 games for advice
      const result = runMonteCarlo(playerHand, dealerHand[0], deck, 5000);
      setAdvice(result);
    } else {
      setAdvice(null);
    }
  }, [playerHand, dealerHand, gameState, deck]);

  return (
    <div className="game-table">
      <h1 style={{ position: 'absolute', top: 20, left: 40, opacity: 0.2, fontSize: '4rem' }}>BLACKJACK</h1>
      
      <Advisor advice={advice} />

      {/* Dealer Area */}
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '0.875rem', opacity: 0.6, marginBottom: 10 }}>KURPİYER</div>
        <div className="card-container">
          {dealerHand.map((card, i) => (
            <Card key={i} card={card} hidden={gameState === 'PLAYING' && i === 1} />
          ))}
        </div>
        <div style={{ marginTop: 10, fontWeight: 700 }}>
          {gameState !== 'PLAYING' ? calculateScore(dealerHand) : '?'}
        </div>
      </div>

      {/* Message Area */}
      <div style={{ textAlign: 'center', maxWidth: '500px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: 20, color: message.includes('Kazandınız') ? '#4ade80' : '#fff' }}>
          {message}
        </h2>
        
        <div style={{ display: 'flex', gap: 15, justifyContent: 'center' }}>
          {gameState === 'IDLE' || gameState === 'ENDED' ? (
            <button onClick={startNewGame} style={{ background: 'var(--accent-gold)', color: '#000', padding: '12px 32px', fontSize: '1.2rem' }}>
              YENİ OYUN
            </button>
          ) : (
            <>
              <button onClick={hit} style={{ padding: '12px 32px' }}>KART ÇEK (HIT)</button>
              <button onClick={stand} style={{ padding: '12px 32px', background: '#334155' }}>DUR (STAND)</button>
            </>
          )}
        </div>
      </div>

      {/* Player Area */}
      <div style={{ textAlign: 'center' }}>
        <div style={{ marginTop: 10, fontWeight: 700, marginBottom: 10 }}>
          Sizin Skorunuz: {calculateScore(playerHand)}
        </div>
        <div className="card-container">
          {playerHand.map((card, i) => (
            <Card key={i} card={card} />
          ))}
        </div>
        <div style={{ fontSize: '0.875rem', opacity: 0.6, marginTop: 10 }}>OYUNCU</div>
      </div>
    </div>
  );
}

export default App;
