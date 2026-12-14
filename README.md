# Správa súhlasov – implementovaný prototyp

Webová aplikácia na správu súhlasov so spracovaním údajov (poloha, reklama, analytika). Používateľ môže súhlas udeliť, pozrieť si, na čo sa používa, odvolať ho jednotlivo alebo všetky naraz a znova ho udeliť. Prototyp obsahuje aj problémový scenár – chybu pripojenia pri odvolaní súhlasu.

Prototyp je vytvorený v Reacte (HTML, CSS, TypeScript, Vite). Používa simulované lokálne dáta, backend ani databáza nie sú potrebné.

**Autorka:** Diana Verna

## Inštalácia a spustenie

Požiadavky: [Node.js](https://nodejs.org/) vo verzii LTS (obsahuje aj `npm`).

```bash
git clone https://github.com/<pouzivatel>/spravca-suhlasov.git
cd spravca-suhlasov
npm install
npm run dev
```

Aplikácia sa spustí na adrese, ktorú vypíše terminál (zvyčajne http://localhost:5173).

> Na Windowse v PowerShelli môže byť spúšťanie skriptov zakázané (chyba *running scripts is disabled*). V takom prípade použite `npm.cmd install` a `npm.cmd run dev` alebo terminál Command Prompt.

Produkčný build: `npm run build` (výstup v priečinku `dist/`).

### Ako vyskúšať scenáre

- **Hlavný scenár:** Súhlasím → Moje súhlasy → Poloha → Odvolať súhlas → Odvolať súhlas. V zozname sa stav zmení na „Odvolané“.
- **Problémový scenár:** v pätičke zapnite „Simulovať chybu pripojenia“ a zopakujte odvolanie. Zobrazí sa obrazovka „Nepodarilo sa odvolať“, súhlas zostane platný a akciu možno zopakovať tlačidlom „Skúsiť znova“.
- **Responzivita:** zmeňte šírku okna alebo použite režim zariadení v nástrojoch prehliadača (F12).

## Videoprezentácia

[Videoprezentácia na YouTube](https://youtu.be/DOPLNIT) (do 3 minút) – hlavný scenár, problémový scenár a responzivita.

## Reflexia

### Výsledok a najdôležitejšie zmeny oproti digitálnemu prototypu

Základ aplikácie bol vygenerovaný vo Figma Make z finálnej verzie prototypu a ďalej upravovaný priamo v kóde (pozri históriu commitov). Najdôležitejšie zmeny oproti digitálnemu prototypu:

- **Responzivita.** Digitálny prototyp mal iba mobilné obrazovky s pevnou veľkosťou 393 × 852 px. V implementácii sa rozloženie prispôsobuje výške aj šírke displeja – na malých telefónoch sa zmenšujú odstupy, na tablete a počítači je aplikácia v strede obrazovky.
- **Simulácia chyby a stav načítania.** Akcia trvá približne 1 sekundu a tlačidlo počas nej ukazuje stav načítania. Chybu pripojenia možno vyvolať prepínačom, takže problémový scenár sa dá spoľahlivo predviesť.
- **Prístupnosť.** Po zmene obrazovky sa fokus presunie na jej nadpis (čítačka obrazovky ohlási novú obrazovku), chybové hlásenie je ohlásené okamžite (`role="alert"`), zmeny stavu súhlasu sú ohlasované cez `aria-live` a celú aplikáciu možno ovládať klávesnicou.
- **Opravená logika prvej obrazovky.** Tlačidlo „Odmietnuť“ po exporte robilo to isté ako „Súhlasím“ – súhlas s polohou zostal zapnutý. Teraz odmietnutie nastaví súhlas na „Odvolané“.

### Ktoré pôvodné rozhodnutie sa ukázalo ako nesprávne

Navrhovať obrazovky iba ako pevné mobilné rámce. V prehliadači sa na nižších obrazovkách (napr. notebook s otvoreným terminálom) tlačidlá na spodku obrazovky orezávali a bolo potrebné rolovať. Pevné rozmery a odstupy z Figmy bolo treba nahradiť pružnými hodnotami, ktoré sa prispôsobujú veľkosti okna.

<!-- DOPLNIŤ: ak sa nejaké rozhodnutie ukázalo ako nesprávne aj pri testovaní s používateľmi, doplňte ho sem. -->

### Ktorý problém zostal nevyriešený

- Potvrdzovacie obrazovky odvolania reklamy a analytiky preberajú z prototypu text „Vymaže sa: tvoja uložená poloha.“, ktorý nezodpovedá týmto súhlasom. Správny text by mal vysvetliť, aké údaje sa pri danom súhlase vymažú.
- Chyba pripojenia je simulovaná iba pri odvolávaní súhlasu, nie pri jeho opätovnom udelení.
- Stav súhlasov sa po obnovení stránky vráti na začiatočné hodnoty (dáta sú iba v pamäti).

### Čo by som testovala alebo zmenila v ďalšej iterácii

- Druhé používateľské testovanie na reálnych telefónoch – najmä či používatelia rozumejú rozdielu medzi „Odvolať súhlas“ a „Odvolať všetky súhlasy“ a či je zrozumiteľná obrazovka chyby.
- Test s čítačkou obrazovky (NVDA / VoiceOver).
- Doplniť správne texty „Vymaže sa“ pre každý súhlas a ukladanie stavu súhlasov (napr. `localStorage`).

## Deklarácia použitia generatívnej AI

<!-- DOPLNIŤ/UPRAVIŤ podľa pravidiel predmetu. -->

| Nástroj | Na čo bol použitý |
|---|---|
| Figma Make | Vygenerovanie základnej štruktúry React aplikácie, komponentov a obrazoviek z prototypu vo Figme (prvý commit). |
| Claude (Anthropic) | Úpravy zdrojového kódu (responzivita, prístupnosť, oprava tlačidla „Odmietnuť“), pomoc so zápisom commitov a návrh textu tohto README. |

Výstupy generatívnej AI som skontrolovala, otestovala v prehliadači a upravila. Návrh, scenáre a dizajn prototypu sú moje vlastné.

## Nepovinné podklady

### Prehľad zmien oproti digitálnemu prototypu

| Problém alebo zistenie | Vykonaná zmena | Zdroj rozhodnutia | Stav overenia |
|---|---|---|---|
| Na nízkych obrazovkách sa orezávali tlačidlá | Pružné odstupy a výšky podľa veľkosti okna | Testovanie v prehliadači | Overené na 320 × 568, 393 × 852, 1000 × 620 a 1440 × 900 px |
| Prototyp mal iba mobilné rozloženie | Na tablete a počítači stĺpec / karta v strede obrazovky | Požiadavka na responzivitu | Overené v prehliadači |
| Po zmene obrazovky nebolo jasné, kde je fokus | Fokus sa presúva na nadpis novej obrazovky | Požiadavka na prístupnosť | Overené ovládaním klávesnicou |
| Chyba sa čítačke neohlásila | `role="alert"` na chybovom hlásení | Požiadavka na prístupnosť | Overené v strome prístupnosti |
| „Odmietnuť“ nastavilo súhlas ako zapnutý | Odmietnutie nastaví súhlas s polohou na „Odvolané“ | Testovanie hlavného scenára | Overené v prehliadači |

<!-- DOPLNIŤ: odkaz na FigJam / Figma Design, ak ho chcete uviesť. -->
