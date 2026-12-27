import init, { ocen_pozycje } from "./pkg/silnik_szachowy.js";

await init();

console.log("Rust został uruchomiony!");

// Początkowa konfiguracja planszy
const plansza = [
    "black_rook", "black_knight", "black_bishop", "black_queen",
    "black_king", "black_bishop", "black_knight", "black_rook",

    "black_pawn", "black_pawn", "black_pawn", "black_pawn",
    "black_pawn", "black_pawn", "black_pawn", "black_pawn",

    null, null, null, null, null, null, null, null,
    null, null, null, null, null, null, null, null,
    null, null, null, null, null, null, null, null,
    null, null, null, null, null, null, null, null,

    "white_pawn", "white_pawn", "white_pawn", "white_pawn",
    "white_pawn", "white_pawn", "white_pawn", "white_pawn",

    "white_rook", "white_knight", "white_bishop", "white_queen",
    "white_king", "white_bishop", "white_knight", "white_rook"
];
// ==========================================
// pasek w html
// ==========================================
function aktualizuj_pasek(score) {

    const procent_bialych =
        100 / (1 + Math.exp(-score / 3));

    const procent_czarnych =
        100 - procent_bialych;

    document.getElementById("przewaga_bialych")
        .style.height = procent_bialych + "%";

    document.getElementById("przewaga_czarnych")
        .style.height = procent_czarnych + "%";

    const tekst = document.getElementById("wynik_oceny");

    tekst.textContent = Math.abs(score).toFixed(2);

    if (score >= 0) {
        tekst.style.bottom = "8px";
        tekst.style.top = "auto";
        tekst.style.color = "#222";
    } else {
        tekst.style.top = "8px";
        tekst.style.bottom = "auto";
        tekst.style.color = "#fff";
    }
}

// ==========================================
// Funkcje komunikujące się z rust
// ==========================================
//wypisanie wartości figur
const wartosci_figur = {
    white_rook: 4,
    white_knight: 2,
    white_bishop: 3,
    white_queen: 9,
    white_king: 6,
    white_pawn: 1,

    black_rook: -4,
    black_knight: -2,
    black_bishop: -3,
    black_queen: -9,
    black_king: -6,
    black_pawn: -1
};
//tutaj zamieniamy plansze na szachownice którą rozumie rust
function konwertuj_plansze() {
    const plansza_rust = new Int32Array(64);

    for (let i = 0; i < 64; i++) {
        if (plansza[i] === null) {
            plansza_rust[i] = 0;
        } else {
            plansza_rust[i] = wartosci_figur[plansza[i]];
        }
    }

    return plansza_rust;
}
//aktualizacja szachownicy w ruscie
function aktualizuj_ocene() {

    const plansza_rust = konwertuj_plansze();

    const wynik = ocen_pozycje(plansza_rust);

    aktualizuj_pasek(wynik);

    console.log("Ocena silnika Rust:", wynik);

    return wynik;
}

const tabela = document.getElementById('plansza');
const pola = tabela.querySelectorAll('td img');

const kolumny = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];


// ==========================================
// ZMIENNE GLOBALNE
// ==========================================

let pierwszeKlikniecie = true;
let wybrany_pionek = null;
let wybrana_pozycja = null;
let wybrany_indeks = null;
let tura = 'w';


// ==========================================
// WYŚWIETLANIE PLANSZY
// ==========================================

function startgry() {

    for (let indeks = 0; indeks < plansza.length; indeks++) {

        const figura = plansza[indeks];

        if (figura !== null) {

            pola[indeks].src = `./figury/${figura}.png`;
            pola[indeks].alt = figura;

        } else {

            pola[indeks].removeAttribute('src');
            pola[indeks].alt = '';
        }
    }
}

startgry();


// ==========================================
// ZAMIANA INDEKSU NA POZYCJĘ SZACHOWĄ
// ==========================================

function pobierzPozycje(indeks) {

    const kolumna = indeks % 8;
    const wiersz = 8 - Math.floor(indeks / 8);

    return kolumny[kolumna] + wiersz;
}


// ==========================================
// RESET WYBRANEJ FIGURY
// ==========================================

function resetWyboru() {

    pierwszeKlikniecie = true;
    wybrany_pionek = null;
    wybrana_pozycja = null;
    wybrany_indeks = null;
}


// ==========================================
// SPRAWDZANIE PRZESZKÓD
// ==========================================

function czyDrogaWolna(poczatek, koniec) {

    const startWiersz = Math.floor(poczatek / 8);
    const startKolumna = poczatek % 8;

    const koniecWiersz = Math.floor(koniec / 8);
    const koniecKolumna = koniec % 8;

    const roznicaWierszy = koniecWiersz - startWiersz;
    const roznicaKolumn = koniecKolumna - startKolumna;

    // Zabezpieczenie przed ruchem na to samo pole
    if (poczatek === koniec) return false;

    // Sprawdzenie, czy droga jest prosta lub ukośna
    if (
        roznicaWierszy !== 0 &&
        roznicaKolumn !== 0 &&
        Math.abs(roznicaWierszy) !== Math.abs(roznicaKolumn)
    ) {
        return false;
    }

    // Kierunek poruszania się o jedno pole
    const krokWiersz = Math.sign(roznicaWierszy);
    const krokKolumna = Math.sign(roznicaKolumn);

    // Rozpoczęcie sprawdzania od następnego pola
    let wiersz = startWiersz + krokWiersz;
    let kolumna = startKolumna + krokKolumna;

    // Sprawdzanie wszystkich pól pomiędzy początkiem a celem
    while (
        wiersz !== koniecWiersz ||
        kolumna !== koniecKolumna
    ) {

        const indeks = wiersz * 8 + kolumna;

        if (plansza[indeks] !== null) {

            console.log(
                'Przeszkoda na polu:',
                pobierzPozycje(indeks)
            );

            return false;
        }

        wiersz += krokWiersz;
        kolumna += krokKolumna;
    }

    return true;
}


// ==========================================
// SPRAWDZANIE POLA DOCELOWEGO
// ==========================================

function czyPoleDostepne(poczatek, koniec) {

    const figura = plansza[poczatek];
    const cel = plansza[koniec];

    if (figura === null) return false;

    // Puste pole
    if (cel === null) return true;

    const kolorFigury = figura.split('_')[0];
    const kolorCelu = cel.split('_')[0];

    // Króla nie można bezpośrednio zbić
    if (cel.split('_')[1] === 'king') {
        return false;
    }

    // Można zbić tylko figurę przeciwnika
    return kolorFigury !== kolorCelu;
}


// ==========================================
// GŁÓWNA LOGIKA RUCHU FIGUR
// ==========================================

function sprawdzRuch(poczatek, koniec) {

    // Sprawdzenie zakresu planszy
    if (
        !Number.isInteger(poczatek) ||
        !Number.isInteger(koniec) ||
        poczatek < 0 || poczatek > 63 ||
        koniec < 0 || koniec > 63
    ) {
        return false;
    }

    // Figura musi zmienić pozycję
    if (poczatek === koniec) return false;

    const figura = plansza[poczatek];
    const cel = plansza[koniec];

    if (figura === null) return false;

    const [kolor, rodzaj] = figura.split('_');

    // Sprawdzenie pola docelowego
    if (!czyPoleDostepne(poczatek, koniec)) {
        return false;
    }

    // Obliczenie współrzędnych początkowych
    const startWiersz = Math.floor(poczatek / 8);
    const startKolumna = poczatek % 8;

    // Obliczenie współrzędnych docelowych
    const koniecWiersz = Math.floor(koniec / 8);
    const koniecKolumna = koniec % 8;

    // Obliczenie różnicy współrzędnych
    const roznicaWierszy = koniecWiersz - startWiersz;
    const roznicaKolumn = koniecKolumna - startKolumna;


    switch (rodzaj) {

        // ==================================
        // PION
        // ==================================

        case 'pawn': {

            // Białe idą w górę, czarne w dół
            const kierunek = kolor === 'white' ? -1 : 1;

            // Początkowy wiersz pionów
            const startPiona = kolor === 'white' ? 6 : 1;


            // Ruch o jedno pole do przodu
            if (
                roznicaWierszy === kierunek &&
                roznicaKolumn === 0 &&
                cel === null
            ) {
                return true;
            }


            // Ruch o dwa pola z pozycji początkowej
            if (
                startWiersz === startPiona &&
                roznicaWierszy === kierunek * 2 &&
                roznicaKolumn === 0 &&
                cel === null
            ) {
                return czyDrogaWolna(poczatek, koniec);
            }


            // Bicie po przekątnej
            if (
                roznicaWierszy === kierunek &&
                Math.abs(roznicaKolumn) === 1 &&
                cel !== null
            ) {
                return true;
            }

            return false;
        }


        // ==================================
        // WIEŻA
        // ==================================

        case 'rook': {

            if (
                roznicaWierszy === 0 ||
                roznicaKolumn === 0
            ) {
                return czyDrogaWolna(poczatek, koniec);
            }

            return false;
        }


        // ==================================
        // GONIEC
        // ==================================

        case 'bishop': {

            if (
                Math.abs(roznicaWierszy) ===
                Math.abs(roznicaKolumn)
            ) {
                return czyDrogaWolna(poczatek, koniec);
            }

            return false;
        }


        // ==================================
        // SKOCZEK 
        // ==================================

        case 'knight': {

            
    if (
        (Math.abs(roznicaWierszy) === 2 &&
         Math.abs(roznicaKolumn) === 1)
        ||
        (Math.abs(roznicaWierszy) === 1 &&
         Math.abs(roznicaKolumn) === 2)
    ) {
        return true;
    }

    return false;
        }

        // ==================================
        // HETMAN 
        // ==================================

        case 'queen': {

            if(
                Math.abs(roznicaWierszy)=== 
                Math.abs(roznicaKolumn) ||  
                    roznicaKolumn === 0 || 
                    roznicaWierszy === 0
            ){
               return czyDrogaWolna(poczatek, koniec); 
            }


            return false;
        }


        // ==================================
        // KRÓL
        // ==================================

        case 'king': {

            if(
                roznicaKolumn === 1 || roznicaKolumn === -1 ||
                roznicaWierszy === 1 || roznicaWierszy === -1
            ){
                return czyPoleDostepne(poczatek,koniec);
            }


            return false;
        }


        default:
            return false;
    }
}


// ==========================================
// GŁÓWNA OBSŁUGA KLIKNIĘĆ
// ==========================================
let poprzednia_komorka = null;
tabela.addEventListener('click', (event) => {

    const komorka = event.target.closest('td');
    
    if (!komorka) return;

    const obraz = komorka.querySelector('img');

    if (!obraz) return;

    const indeks = Array.from(pola).indexOf(obraz);

    if (indeks === -1) return;

    const kliknieta_figura = plansza[indeks];
    const pozycja = pobierzPozycje(indeks);
    
    // ================================
    // Podświetlenie figury klikniętej
    // ================================
    
    // Usuń podświetlenie poprzedniego pola
    if (poprzednia_komorka !== null) {
        poprzednia_komorka.style.backgroundColor = '';
    }
    //zamiana koloru na zielony
    komorka.style.backgroundColor = 'lightgreen';
    // zapamiętanie poprzednioego pola
    poprzednia_komorka = komorka;
    

    // ======================================
    // PIERWSZE KLIKNIĘCIE
    // ======================================

    if (pierwszeKlikniecie === true) {
        // Nie można wybrać pustego pola
        if (kliknieta_figura === null) return;
        const [kolor] = kliknieta_figura.split('_')[0];
        if(kolor !== tura){
            console.log('nie wychylaj się nie twoja tura', tura, kolor);
            return;
        }

        wybrany_pionek = kliknieta_figura;
        wybrana_pozycja = pozycja;
        wybrany_indeks = indeks;

        pierwszeKlikniecie = false;

        console.log('Wybrana figura:', wybrany_pionek);
        console.log('Wybrana pozycja:', wybrana_pozycja);

        return;
    }


    // ======================================
    // DRUGIE KLIKNIĘCIE
    // ======================================

    // Ponowne kliknięcie wybranej figury
    if (indeks === wybrany_indeks) {
    
        resetWyboru();

        console.log('Anulowano wybór');

        return;
    }


    // Sprawdzenie poprawności ruchu
    if (sprawdzRuch(wybrany_indeks, indeks)) {
    
        // Sprawdzenie bicia
        if (plansza[indeks] !== null) {

            console.log('Zbito:', plansza[indeks]);
        }

        // Przesunięcie figury
        plansza[indeks] = plansza[wybrany_indeks];

        // Usunięcie figury z poprzedniego pola
        plansza[wybrany_indeks] = null;

        // Aktualizacja wyglądu planszy
        startgry();

      

    // Zmiana tury
    tura = tura === 'w' ? 'b' : 'w';

    console.log('Aktualna tura:', tura);

        console.log(
            'Poprawny ruch:',
            wybrana_pozycja,
            '->',
            pozycja
        );

    } else {

        console.log('Niedozwolony ruch');
    }
      try {
    aktualizuj_ocene();
} catch (error) {
    console.error('Błąd aktualizacji oceny:', error);
}
    resetWyboru();
});
