# MİÇO Studio

Tarayıcıda çalışan, mobil uyumlu 2D/2.5D karakter animasyon stüdyosu.

**Canlı uygulama:** https://eypyk7.github.io/mico-studio/

## Başlangıç

1. Uygulamayı aç.
2. **Karakter iskeleti hazırlığı** bölümüne in.
3. **14 katman ZIP paketini içe aktar** düğmesine dokun ve MİÇO katman ZIP dosyasını seç.
4. 14/14 doğrulama tamamlanınca katmanlar bu cihazın IndexedDB alanına kaydedilir.
5. **Rig animasyonunu başlat** ile hareketleri dene; eklem noktalarını sürükleyerek kalibre et.
6. **Rig videosunu kaydet** ile rig önizlemesini video olarak dışa aktar.
7. **Rig + projeyi yedekle (ZIP)** ile katmanları ve proje sahnelerini birlikte yedekle.

## Rig katman biçimi

Her PNG tam olarak **540 × 960 px**, RGBA ve şeffaf arka planlı olmalı. Bütün parçalar aynı tuval koordinatlarında hizalanmalıdır.

- `head_normal.png`, `torso.png`
- `arm_upper_left.png`, `arm_lower_left.png`, `hand_left.png`
- `arm_upper_right.png`, `arm_lower_right.png`, `hand_right.png`
- `leg_upper_left.png`, `leg_lower_left.png`, `shoe_left.png`
- `leg_upper_right.png`, `leg_lower_right.png`, `shoe_right.png`

ZIP içe aktarıcı yalnızca bilinen dosya adlarını kabul eder; ZIP CRC32 bütünlüğünü ve dosya boyutlarını denetler. PNG katmanlarının gerçek görsel hizası yine uygulamadaki önizlemede kontrol edilmelidir.

## Veri ve gizlilik

Karakter görselleri ve proje verileri uygulama içinde işlenir. Rig katmanları bu cihazın tarayıcı depolamasında tutulur; başka cihaza geçerken ZIP yedeği indirip diğer cihazda geri yükle.

## Durum

Uygulamada sahne zaman çizelgesi, hareket önizlemesi, eklem kalibrasyonu, proje içe/dışa aktarma ve ZIP yedekleme bulunur. Tarayıcı ve cihaz kombinasyonlarına göre video dışa aktarma desteği değişebilir. Yayın öncesi hedef cihazda gerçek kullanım testi yapılmalıdır.
