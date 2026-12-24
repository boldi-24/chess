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
 const kolumny = ['1', '2', '3', '4', '5', '6', '7', '8'];
 const wiersze = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const tabela = document.getElementById('plansza');
//główna funkcja sprawdzania kliknięcia
tabela.addEventListener('click', (event) => {
    const kolumna = event.target.closest('img');
    let kliknieta_figura = kolumna.getAttribute('src');
    kliknieta_figura = kliknieta_figura.replace('./figury/', '').replace('.png', '');
});
// function pawn_move() {
//     if (kolumna.getAttribute('src') === './figury/white_pawn.png') {
        
//     }else if (kolumna.getAttribute('src') === './figury/black_pawn.png') {\

//     }
// }
