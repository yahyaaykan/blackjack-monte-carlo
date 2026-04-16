import { calculateScore, createDeck, shuffle, getCardValue } from './engine';

/**
 * Blackjack için Monte Carlo Simülasyonu
 * @param {Array} playerHand - Oyuncunun mevcut kartları
 * @param {Object} dealerUpCard - Kurpiyerin (dealer) açık olan kartı
 * @param {Array} deck - Destede kalan kartlar (daha doğru ihtimal hesabı için)
 * @param {number} iterations - Her bir aksiyon için kaç simülasyon yapılacağı
 */
export const runMonteCarlo = (playerHand, dealerUpCard, deck, iterations = 5000) => {
  // Olası hamleler: KART ÇEK (HIT) veya DUR (STAND)
  const actions = ['HIT', 'STAND'];
  
  // Sonuçları tutacak nesne
  const results = {
    HIT: { wins: 0, losses: 0, pushes: 0 },
    STAND: { wins: 0, losses: 0, pushes: 0 }
  };

  // Her iki hamle için de belirlenen sayı kadar simülasyon başlat
  for (const action of actions) {
    for (let i = 0; i < iterations; i++) {
      const outcome = simulateGame(playerHand, dealerUpCard, deck, action);
      
      // Simülasyon sonucuna göre istatistikleri güncelle
      if (outcome > 0) results[action].wins++;      // Galibiyet
      else if (outcome < 0) results[action].losses++; // Mağlubiyet
      else results[action].pushes++;                 // Beraberlik
    }
  }

  // Kazanma olasılıklarını hesapla (Beklenen Değer - EV)
  const hitEV = results.HIT.wins / iterations;
  const standEV = results.STAND.wins / iterations;

  // En iyi hamleyi ve olasılıkları döndür
  return {
    bestAction: hitEV > standEV ? 'HIT' : 'STAND', // Hangi hamlenin kazanma şansı daha yüksekse onu öner
    hitWinProb: hitEV * 100,                      // HIT kazanma yüzdesi
    standWinProb: standEV * 100,                  // STAND kazanma yüzdesi
    details: results                              // Detaylı veri (galibiyet/mağlubiyet sayıları)
  };
};

/**
 * Tek bir oyun senaryosunu baştan sona simüle eder
 */
const simulateGame = (playerHand, dealerUpCard, currentDeck, initialAction) => {
  // Simülasyon için destenin bir kopyasını al ve karıştır (gerçek desteyi bozmamak için)
  let simDeck = shuffle([...currentDeck]);
  let simPlayerHand = [...playerHand];
  let simDealerHand = [dealerUpCard];

  // Başlangıç hamlesine göre oyunu ilerlet
  if (initialAction === 'HIT') {
    // Eğer oyuncu 'HIT' dediyse bir kart çek
    simPlayerHand.push(simDeck.pop());
    
    // Temel strateji: Oyuncu skoru 17'den düşük olduğu sürece kart çekmeye devam etsin
    while (calculateScore(simPlayerHand) < 17) {
      simPlayerHand.push(simDeck.pop());
    }
  } else {
    // 'STAND' (DUR) dediyse oyuncu hamle yapmaz, bekler.
  }

  // Oyuncunun skorunu kontrol et
  const playerScore = calculateScore(simPlayerHand);
  if (playerScore > 21) return -1; // Oyuncu 21'i geçti (Bust), kaybetti.

  // Kurpiyerin (Dealer) sırası: 17 skora ulaşana kadar kart çekmek zorundadır
  while (calculateScore(simDealerHand) < 17) {
    simDealerHand.push(simDeck.pop());
  }

  const dealerScore = calculateScore(simDealerHand);

  // Kazanma/Kaybetme durumlarını karşılaştır
  if (dealerScore > 21 || playerScore > dealerScore) return 1; // Kurpiyer battı veya oyuncu daha yüksek skor yaptı (Win)
  if (playerScore < dealerScore) return -1;                   // Kurpiyer daha yüksek skor yaptı (Loss)
  return 0;                                                   // Skorlar eşit (Push/Draw)
};
