import type { Gap, Word } from '../../vocabulary.ts';
import { other, verb } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  verb(
    'być w siódmym niebie',
    'быть на седьмом небе от счастья',
    'to be on cloud nine',
    'Dostałam pracę w teatrze. *Jestem w siódmym niebie*!',
    { also: ['być wniebowziętym', 'być wniebowziętą'], like: ['skakać z radości', 'cieszyć się'] }
  ),
  other(
    'nie mogę się doczekać',
    'жду не дождусь',
    'I can’t wait',
    'Do wakacji jeszcze trzy miesiące, a ja już *nie mogę się doczekać*.',
    {
      also: ['już nie mogę się doczekać', 'nie mogę się już doczekać', 'czekam z niecierpliwością'],
      like: ['doczekać się'],
    }
  ),
  verb(
    'mieć banana na twarzy',
    'улыбаться во весь рот',
    'to have a big grin on your face',
    'Kiedy czyta twoje wiadomości, zawsze *ma banana na twarzy*.',
    {
      also: [
        'mieć na twarzy banana',
        'uśmiechać się od ucha do ucha',
        'szczerzyć się od ucha do ucha',
      ],
      like: ['uśmiechnąć się', 'pękać ze śmiechu'],
    }
  ),
  verb(
    'pękać ze śmiechu',
    'лопаться от смеха',
    'to be in stitches',
    'Na nagraniu z wesela widać, jak babcia *pęka ze śmiechu* podczas mojego przemówienia.',
    {
      also: ['zaśmiewać się do łez', 'śmiać się do rozpuku', 'płakać ze śmiechu'],
      like: ['śmiać się'],
    }
  ),
  verb(
    'martwić się na zapas',
    'переживать заранее',
    'to worry about things in advance',
    'Jeszcze nawet nie mamy daty ślubu, a mama już *martwi się na zapas* o pogodę.',
    {
      also: ['przejmować się na zapas', 'martwić się zawczasu'],
      like: ['martwić się', 'przejmować się', 'na zapas'],
    }
  ),
  other(
    'kamień spadł mi z serca',
    'у меня камень с души упал',
    'that’s a weight off my mind',
    '– Portfel czeka na pana w recepcji. – Uff, *kamień spadł mi z serca*!',
    {
      also: [
        'kamień mi spadł z serca',
        'spadł mi kamień z serca',
        'kamień z serca',
        'kamień z serca mi spadł',
      ],
      like: ['odetchnąć z ulgą', 'ulga'],
    }
  ),
  verb(
    'mieć tremę',
    'волноваться перед выступлением или экзаменом',
    'to get nervous before performing or taking an exam',
    'Przed pierwszą lekcją *miałam tremę*, a przecież to ja byłam nauczycielką.',
    {
      also: ['odczuwać tremę', 'czuć tremę', 'denerwować się przed występem'],
      like: ['denerwować się', 'bać się', 'z duszą na ramieniu'],
    }
  ),
  verb(
    'mieć ciarki',
    'покрываться мурашками',
    'to get goosebumps',
    'Za każdym razem, gdy słyszę ten głos, *mam ciarki*.',
    { also: ['dostawać gęsiej skórki', 'mieć gęsią skórkę', 'mieć ciarki na plecach'] }
  ),
  other(
    'szczęka mi opadła',
    'у меня челюсть отвисла',
    'my jaw dropped',
    'Za dwa bilety do kina zapłaciliśmy ponad sto złotych. *Szczęka mi opadła*.',
    {
      also: ['opadła mi szczęka', 'aż mi szczęka opadła', 'aż szczęka mi opadła'],
      like: ['nie do wiary', 'kto by pomyślał'],
    }
  ),
  other(
    'ręce mi opadają',
    'у меня руки опускаются',
    'I’m at my wits’ end',
    '– Znowu trzeba wypełnić ten sam formularz. – *Ręce mi opadają*.',
    {
      also: [
        'opadają mi ręce',
        'ręce opadają',
        'aż mi ręce opadają',
        'już mi ręce opadają',
        'aż ręce opadają',
      ],
      like: ['krew mnie zalewa', 'mieć dość'],
    }
  ),
  verb(
    'skakać z radości',
    'прыгать от радости',
    'to jump for joy',
    'Na wiadomość o wolnym piątku *skakaliśmy z radości*. Pies też.',
    { also: ['podskakiwać z radości'], like: ['cieszyć się'] }
  ),
  verb(
    'odetchnąć z ulgą',
    'вздохнуть с облегчением',
    'to breathe a sigh of relief',
    'Wszyscy *odetchnęli z ulgą*, gdy pociąg wreszcie ruszył.',
    { also: ['westchnąć z ulgą', 'odetchnąć z wielką ulgą'], like: ['ulga'] }
  ),
  other(
    'aż miło',
    'прямо приятно, любо-дорого',
    'it’s a real pleasure',
    'Po remoncie *aż miło* wejść na naszą klatkę schodową.',
    { also: ['aż przyjemnie'], like: ['miło', 'przyjemnie'] }
  ),
  other(
    'z duszą na ramieniu',
    'со страхом, с замиранием сердца',
    'with your heart in your mouth',
    '*Z duszą na ramieniu* otwieram kopertę z urzędu. A tam zwrot podatku!',
    { also: ['z sercem w gardle', 'z lękiem'], like: ['bać się', 'strach'] }
  ),
  other(
    'zrobiło mi się głupio',
    'мне стало неловко',
    'I felt embarrassed',
    'Pomyliłam imię sąsiada po raz trzeci. *Zrobiło mi się głupio*.',
    {
      also: [
        'głupio mi się zrobiło',
        'zrobiło mi się niezręcznie',
        'zrobiło mi się wstyd',
        'było mi głupio',
      ],
      like: ['głupio', 'wstydzić się'],
    }
  ),
  other(
    'krew mnie zalewa',
    'я просто закипаю от злости',
    'it makes my blood boil',
    '*Krew mnie zalewa*, kiedy ktoś parkuje tak, że blokuje cały chodnik.',
    {
      also: [
        'aż mnie krew zalewa',
        'aż krew mnie zalewa',
        'po prostu krew mnie zalewa',
        'krew mnie zalewa ze złości',
        'gotuję się ze złości',
      ],
      like: ['puściły mi nerwy', 'wpaść w złość', 'wyjść z siebie'],
    }
  ),
  other(
    'puściły mi nerwy',
    'у меня сдали нервы',
    'I lost my temper',
    'Przepraszam, że krzyknąłem. *Puściły mi nerwy*.',
    {
      also: ['nerwy mi puściły', 'straciłem panowanie nad sobą', 'straciłam panowanie nad sobą'],
      like: ['stracić cierpliwość', 'wyjść z siebie'],
    }
  ),
  verb(
    'mieć po dziurki w nosie',
    'быть сытым по горло, устать до чёртиков',
    'to be fed up to the back teeth',
    'Od dwóch miesięcy sąsiad wierci. *Mam po dziurki w nosie* tego remontu.',
    {
      also: ['mieć po uszy', 'mieć powyżej uszu', 'mieć dość', 'mieć serdecznie dość'],
      like: ['mieć dość', 'krew mnie zalewa', 'ręce mi opadają'],
    }
  ),
  verb(
    'mieć doła',
    'быть в унынии, хандрить',
    'to feel down',
    '– *Mam doła*. – To może wpadnę z ciastem?',
    {
      also: ['mieć chandrę', 'być przybitym', 'być przybitą'],
      like: ['mieć muchy w nosie', 'smutny'],
    }
  ),
  other(
    'głowa do góry',
    'выше нос, не унывай!',
    'chin up!',
    '– Znów nie dostałem pracy. – *Głowa do góry*! Jutro masz jeszcze jedną rozmowę.',
    {
      also: ['uszy do góry', 'nie załamuj się', 'nie trać ducha'],
      like: ['spokojna głowa', 'trzymać kciuki'],
    }
  ),
];

export const gaps: Record<string, Gap> = {
  'być w siódmym niebie': [
    '– Jak się córce podoba w nowej szkole? – Jest w ___ niebie! Ma już trzy koleżanki.',
    'siódmym | trzecim | piątym',
  ],
  'nie mogę się doczekać': [
    '– Cieszysz się na nasz wyjazd? – Już nie mogę się ___! Walizka spakowana od tygodnia.',
    'doczekać | zdecydować | przyzwyczaić',
  ],
  'mieć banana na twarzy': [
    '– Kuba chyba się cieszy z wygranej? – I to jak! Od rana ma ___.',
    'banana na twarzy | muchy w nosie | kwaśną minę',
  ],
  'pękać ze śmiechu': [
    'Dziadek opowiadał takie dowcipy, że wszyscy ___ ze śmiechu.',
    'pękali | milkli | bledli',
  ],
  'martwić się na zapas': [
    'Wycieczka dopiero za miesiąc. Po co już dziś bać się deszczu? Nie martw się na ___.',
    'zapas | zmianę | pokaz',
  ],
  'kamień spadł mi z serca': [
    '– Pies się znalazł, nic mu nie jest! – Ale ulga! Kamień spadł mi z ___.',
    'serca | oka | ucha',
  ],
  'mieć tremę': [
    'Na próbie śpiewam swobodnie. Przed publicznością mam taką ___, że drży mi głos.',
    'tremę | wprawę | cierpliwość',
  ],
  'mieć ciarki': [
    'Gdy słyszę ten refren, mam ___ na całym ciele. Popatrz na tę gęsią skórkę!',
    'ciarki | siniaki | piegi',
  ],
  'szczęka mi opadła': [
    'Sąsiad wygrał milion? ___ ze zdziwienia!',
    'Szczęka mi opadła | Kamień spadł mi z serca | Puściły mi nerwy',
  ],
  'ręce mi opadają': [
    'Piąty raz odsyłają mnie do tego samego okienka. Już nie wiem, co robić. ___.',
    'Ręce mi opadają | Kamień spadł mi z serca | Jestem w siódmym niebie',
  ],
  'skakać z radości': [
    'Gdy dzieci usłyszały, że jedziemy nad morze, zaczęły skakać z ___ i klaskać w dłonie.',
    'radości | zazdrości | tęsknoty',
  ],
  'odetchnąć z ulgą': [
    'Klucze jednak były w kieszeni. Przestałam się denerwować i odetchnęłam z ___.',
    'ulgą | niechęcią | obawą',
  ],
  'aż miło': [
    '– Jak teraz śpiewa wasz chór? – Pięknie, ___ słuchać!',
    'aż miło | aż strach | aż wstyd',
  ],
  'z duszą na ramieniu': [
    'Strasznie bałem się tej rozmowy. Do gabinetu szefa wszedłem z duszą na ___.',
    'ramieniu | dłoni | języku',
  ],
  'zrobiło mi się głupio': [
    '– Czemu ci tak wstyd? – Zajęłam w pociągu cudze miejsce. Zrobiło mi się ___.',
    'głupio | raźniej | wesoło',
  ],
  'krew mnie zalewa': [
    'Ktoś znowu wyrzucił śmieci do lasu. Aż się gotuję ze złości, po prostu ___!',
    'krew mnie zalewa | kamień spadł mi z serca | skaczę z radości',
  ],
  'puściły mi nerwy': [
    'Zwykle nie krzyczę, ale wtedy straciłam panowanie nad sobą. ___.',
    'Puściły mi nerwy | Odetchnęłam z ulgą | Pękałam ze śmiechu',
  ],
  'mieć po dziurki w nosie': [
    'Mam już po ___ w nosie tych kłótni. Czy możemy wreszcie spokojnie porozmawiać?',
    'dziurki | pięty | łokcie',
  ],
  'mieć doła': [
    '– Wychodzisz dziś z nami? – Nie, ___. Od rozstania jest mi smutno, nic mnie nie cieszy.',
    'mam doła | skaczę z radości | pękam ze śmiechu',
  ],
  'głowa do góry': [
    '– Nie zdałem egzaminu. – ___! Następnym razem dasz radę, poćwiczymy razem.',
    'Głowa do góry | Szkoda zachodu | Nie ma szans',
  ],
};

export const signs: Record<string, Sign> = {};
