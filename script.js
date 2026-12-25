//początkowa konfiguracja planszy
const plansza = [
    "black_rook", "black_knight", "black_bishop", "black_queen", "black_king", "black_bishop", "black_knight", "black_rook"
    ,"black_pawn", "black_pawn", "black_pawn", "black_pawn", "black_pawn", "black_pawn", "black_pawn", "black_pawn"
    ,null, null, null, null, null, null, null, null,
    null, null, null, null, null, null, null, null,
    null, null, null, null, null, null, null, null,
    null, null, null, null, null, null, null, null,
    "white_pawn", "white_pawn", "white_pawn", "white_pawn", "white_pawn", "white_pawn", "white_pawn", "white_pawn",
    "white_rook", "white_knight", "white_bishop", "white_queen", "white_king", "white_bishop", "white_knight", "white_rook"
];
//ustawienie figur na planszy
function startgry() {
    const pola = document.querySelectorAll('img');

    for (let indeks = 0; indeks < plansza.length; indeks++) {
        const figura = plansza[indeks];

        if (figura !== null) {
            pola[indeks].src = `./figury/${figura}.png`;
            pola[indeks].alt = figura;
        }else {
            pola[indeks].src = '';
            pola[indeks].alt = '';
        }
    }
}
startgry();
//listy które będą używane do określenia kolumn i wierszy na planszy
 const wiersze = [ '0' ,'1', '2', '3', '4', '5', '6', '7', '8'];
 const kolumny = ['0' ,'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const tabela = document.getElementById('plansza');
//główna funkcja sprawdzania kliknięcia
let pierwszeKlikniecie = null;
tabela.addEventListener('click', (event) => {
    //wczytanie komórki w której kliknięto, oraz określenie jej indeksu wiersza i kolumny
    let komorka = event.target.closest('td');
    const cellIndex = komorka.cellIndex;
    const rowIndex = komorka.parentNode.rowIndex;

    const wierszoddolu = tabela.rows.length - 1 - rowIndex;//odwrócenie indeksu wiersza, ponieważ wiersze w tabeli są odwrócone względem planszy
    
    const kolumna = event.target.closest('img');
    let kliknieta_figura = kolumna.getAttribute('src');
        kliknieta_figura = kliknieta_figura.replace('./figury/', '').replace('.png', '');//usunięcie ścieżki i rozszerzenia pliku z nazwy figury
            
                    pozycjakol = kolumny[cellIndex];
                    pozycjarow = wiersze[wierszoddolu];
                        var pozycja = pozycjakol + pozycjarow; //pozycja w formacie np. "a1", "b2" itd.
   
    
        if (pierwszeKlikniecie === true ) {
        
            pierwszeKlikniecie = false;
            wybrany_pionek = kliknieta_figura;
            wybrana_pozycja = pozycja;
        }else{

            pierwszeKlikniecie = true;
            wybrany_pionek = null;
            wybrana_pozycja = null;
        }
                 
        



        poczatkowa_figura = document.querySelectorAll('img');
        koncowa_figura = document.querySelectorAll('img');
    function white_pawn_move() {
        if (pierwszeKlikniecie === false && kliknieta_figura === null) {
        poczatkowa_figura.src = `./figury/${kliknieta_figura}.png`;
        koncowa_figura.src = './figury/white_pawn.png';
    }
    }

    if (wybrany_pionek === 'white_pawn') {
        console.log('kliknieto białego piona na pozycji: ' + pozycja);
        
        white_pawn_move();
    
    }else if (wybrany_pionek === 'black_pawn') {
        console.log('kliknieto czarnego piona na pozycji: ' + pozycja);
        
        //pawn_move();
    
    }else if (wybrany_pionek === 'white_rook') {
        
        console.log('kliknieto białą wieżę na pozycji: ' + pozycja);
    
    }else if (wybrany_pionek === 'black_rook') {
        
        console.log('kliknieto czarną wieżę na pozycji: ' + pozycja);
    
    }else if (wybrany_pionek === 'white_knight') {
        
        console.log('kliknieto białego skoczka na pozycji: ' + pozycja);
    
    }else if (wybrany_pionek === 'black_knight') {
        
        console.log('kliknieto czarnego skoczka na pozycji: ' + pozycja);
    
    }else if (wybrany_pionek === 'white_bishop') {
        
        console.log('kliknieto białego gońca na pozycji: ' + pozycja);
    
    }else if (wybrany_pionek === 'black_bishop') {
        
        console.log('kliknieto czarnego gońca na pozycji: ' + pozycja);
    
    }else if (wybrany_pionek === 'white_queen') {
        
        console.log('kliknieto białą królową na pozycji: ' + pozycja);
    
    }else if (wybrany_pionek === 'black_queen') {
        
        console.log('kliknieto czarną królową na pozycji: ' + pozycja);
    
    }else if (wybrany_pionek === 'white_king') {
        
        console.log('kliknieto białego króla na pozycji: ' + pozycja);
    
    }else if (wybrany_pionek === 'black_king') {
        
        console.log('kliknieto czarnego króla na pozycji: ' + pozycja);
    
    }else {
        
        console.log('kliknieto puste pole na pozycji: ' + pozycja);
    }
});

