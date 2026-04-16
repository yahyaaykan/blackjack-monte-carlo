# Blackjack Monte Carlo Simulator

Bu proje, Blackjack oyununda kazanma ihtimalini artırmak için **Monte Carlo simülasyonu** kullanan, React tabanlı bir web uygulamasıdır. Binlerce hayali oyunu saniyeler içinde oynatarak, oyuncuya matematiksel ve istatistiksel sonuçlara dayalı en mantıklı hamleyi (Vur, Dur vb.) önerir.

## 🚀 Özellikler

- **Monte Carlo Simülasyonu:** Rastgele oyunlar oynatarak "Kumarbaz içgüdüsü" yerine matematiksel analiz ile hareket etmenizi sağlar.
- **Dinamik Kart Çekimi:** Kalan kart destesi durumuna göre anlık olasılık analizi yapar.
- **Kurpiyer Takibi:** Kurpiyerin açık kartına göre ihtimalleri (özellikle Kurpiyerin "Bust" (Batma) ihtimalini) hesaplar ve oyuncuya bazen eli düşük olsa da "Dur" (Stand) demesinin daha iyi olacağını gösterebilir.
- **React & Vite:** Modern ve hızlı bir arayüz.

## 🛠️ Kurulum ve Çalıştırma

Projeyi bilgisayarınızda yerel olarak çalıştırmak için aşağıdaki adımları izleyebilirsiniz:

1. Bağımlılıkları yükleyin:
   ```bash
   npm install
   ```

2. Geliştirme sunucusunu başlatın:
   ```bash
   npm run dev
   ```

3. Browser'ınızda `http://localhost:5173` adresine giderek uygulamayı inceleyebilirsiniz.

## 🧠 Nasıl Çalışır?

Algoritma, destede kalan kartları ve kurpiyerin elindeki kartı analiz edip oyunun o andaki koşullarına göre binlerce rastgele senaryo oluşturur. Bu senaryolar neticesinde oyuncu için en çok galibiyetin elde edildiği aksiyon, "Tavsiye Edilen Hamle" olarak oyuncuya sunulur.

## 📝 Gelecek Geliştirmeler
- Split (Bölme) ve Double Down (İkiye Katlama) stratejilerinin simülasyona eklenmesi.

---
*Geliştiriciler için Vite ve React kullanılarak tasarlanmıştır.*
