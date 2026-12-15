// Semua angka berasal dari output notebook UAS_ACV_InaTRC.ipynb (protokol blok = utama, resmi = pembanding).
window.D = {
  models: {
    "DeiT3-S":    {c:"#A15C00", params:21.7, px:224, lat:1.03, menit:12.1},
    "ConvNeXt-T": {c:"#234E8C", params:27.8, px:224, lat:1.57, menit:17.0},
    "SwinV2-T":   {c:"#1F7A6C", params:27.6, px:256, lat:3.65, menit:38.6}
  },
  proto: {
    blok: { nama:"Split blok (utama)", rows:[
      {m:"DeiT3-S",    f1:.806, lo:.747, hi:.847, cls:[.980,.871,.709,.655,.814], acc:.923, sd:.007},
      {m:"ConvNeXt-T", f1:.801, lo:.741, hi:.842, cls:[.979,.884,.716,.606,.818], acc:.927, sd:.017},
      {m:"SwinV2-T",   f1:.783, lo:.722, hi:.830, cls:[.980,.875,.696,.594,.767], acc:.922, sd:.007},
      {m:"ConvNeXt-T (berbobot)", base:"ConvNeXt-T", f1:.770, lo:.716, hi:.807, cls:[.977,.856,.684,.579,.756], acc:.912, sd:.025},
      {m:"Random Forest (ukuran box)", rf:1, f1:.291, lo:.270, hi:.314, cls:[.785,.421,.187,.000,.063]}
    ], diff:[
      {a:"ConvNeXt-T", b:"DeiT3-S",   d:-.005, lo:-.032, hi:.026},
      {a:"ConvNeXt-T", b:"SwinV2-T",  d:.018,  lo:-.004, hi:.043},
      {a:"DeiT3-S",    b:"SwinV2-T",  d:.023,  lo:-.004, hi:.056}
    ], nTest:{G1:2072,G2:865,G3:277,G4:37,G5:65}, clusters:32, bestVsBase:{d:.512, lo:.449, hi:.564} },
    resmi:{ nama:"Split resmi (pembanding)", rows:[
      {m:"DeiT3-S",    f1:.801, lo:.759, hi:.838, cls:[.979,.912,.749,.618,.746], acc:.935, sd:.009},
      {m:"SwinV2-T",   f1:.782, lo:.741, hi:.818, cls:[.979,.909,.729,.572,.720], acc:.931, sd:.004},
      {m:"ConvNeXt-T", f1:.776, lo:.735, hi:.811, cls:[.977,.906,.725,.510,.760], acc:.930, sd:.005},
      {m:"Random Forest (ukuran box)", rf:1, f1:.296, lo:.276, hi:.321, cls:[.770,.474,.138,.000,.099]}
    ], diff:[
      {a:"ConvNeXt-T", b:"DeiT3-S",   d:-.025, lo:-.054, hi:.004},
      {a:"ConvNeXt-T", b:"SwinV2-T",  d:-.006, lo:-.029, hi:.017},
      {a:"DeiT3-S",    b:"SwinV2-T",  d:.019,  lo:-.013, hi:.050}
    ], nTest:{G1:2131,G2:1167,G3:236,G4:42,G5:66}, clusters:204, bestVsBase:{d:.503, lo:.457, hi:.544} }
  },
  // Matriks konfusi ConvNeXt-T, protokol blok, test, jumlah seluruh seed (baris = sebenarnya)
  cm: {
    biasa:    [[6115,93,8,0,0],[143,2339,106,5,2],[10,260,552,8,1],[2,3,24,62,20],[1,3,21,19,151]],
    berbobot: [[6098,97,20,0,1],[157,2173,246,10,9],[15,205,587,17,7],[2,3,19,70,17],[1,7,11,35,141]]
  },
  // Recall per ukuran crop (protokol blok, loss biasa, rata-rata seed); null = n < 10
  bins:["<16 px","16–31 px","32–63 px","≥64 px"],
  recall:{
    G2:{n:[16,400,240,209], "ConvNeXt-T":[.625,.898,.915,.914], "DeiT3-S":[.521,.873,.876,.888], "SwinV2-T":[.688,.874,.885,.920]},
    G3:{n:[0,54,90,133],    "ConvNeXt-T":[null,.370,.641,.799], "DeiT3-S":[null,.377,.633,.865], "SwinV2-T":[null,.395,.593,.817]},
    G4:{n:[0,4,6,27],       "ConvNeXt-T":[null,null,null,.642], "DeiT3-S":[null,null,null,.654], "SwinV2-T":[null,null,null,.642]},
    G5:{n:[0,3,10,52],      "ConvNeXt-T":[null,null,.667,.840], "DeiT3-S":[null,null,.667,.853], "SwinV2-T":[null,null,.433,.795]}
  },
  kelas:{ label:["G1","G2","G3","G4","G5"], n:[20734,9953,2652,412,657], pct:[60.26,28.93,7.71,1.20,1.91],
          ket:["Non-truk","Truk 2 gandar","Truk 3 gandar","Truk 4 gandar","Truk ≥5 gandar"],
          median:[23,36,48,56.5,63], bobot:[.337,.668,2.619,16.453,10.335] },
  leak:{ urut:5.1, acak:32.8, jarakMedian:1, jarakMaks:3, blok:82, frameBlok:40, buffer:10, dibuang:290, dibuangPct:8.9,
         bandingan:[ {m:"ConvNeXt-T", r:.776, rl:.735, rh:.811, b:.801, bl:.741, bh:.842},
                     {m:"DeiT3-S",    r:.801, rl:.759, rh:.838, b:.806, bl:.747, bh:.847},
                     {m:"SwinV2-T",   r:.782, rl:.741, rh:.818, b:.783, bl:.722, bh:.830} ] }
};
