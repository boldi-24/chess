use std::ops::Neg;
fn main() {
    let plansza: [f64; 64] = [
        -4.0, -2.0, -3.0, -9.0, -6.0, -3.0, -2.0, -4.0, -1.0, -1.0, -1.0, -1.0, -1.0, -1.0, -1.0,
        -1.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0,
        0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 1.0, 1.0, 1.0,
        1.0, 1.0, 1.0, 1.0, 1.0, 4.0, 2.0, 3.0, 9.0, 6.0, 3.0, 2.0, 4.0,
    ];
    let wagi_pozycji: [f64; 64] = [
        1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.1, 1.1, 1.1, 1.1, 1.1, 1.1, 1.0, 1.0, 1.1,
        1.2, 1.2, 1.2, 1.2, 1.1, 1.0, 1.0, 1.1, 1.2, 1.5, 1.5, 1.2, 1.1, 1.0, 1.0, 1.1, 1.2, 1.5,
        1.5, 1.2, 1.1, 1.0, 1.0, 1.1, 1.2, 1.2, 1.2, 1.2, 1.1, 1.0, 1.0, 1.1, 1.1, 1.1, 1.1, 1.1,
        1.1, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0,
    ];

    let wagi_krola_start: [f64; 64] = [
        1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.1, 1.1, 1.1, 1.1, 1.1, 1.1, 1.1, 1.1, 0.8, 0.8,
        0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5,
        0.5, 0.5, 0.5, 0.5, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 1.1, 1.1, 1.1, 1.1, 1.1, 1.1,
        1.1, 1.1, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3,
    ];

    let wagi_krola_srodek: [f64; 64] = [
        1.4, 1.5, 1.6, 1.0, 1.0, 1.2, 1.6, 1.4, 1.1, 1.2, 1.2, 0.9, 0.9, 1.2, 1.2, 1.1, 0.8, 0.8,
        0.7, 0.6, 0.6, 0.7, 0.8, 0.8, 0.6, 0.5, 0.4, 0.3, 0.3, 0.4, 0.5, 0.6, 0.6, 0.5, 0.4, 0.3,
        0.3, 0.4, 0.5, 0.6, 0.8, 0.8, 0.7, 0.6, 0.6, 0.7, 0.8, 0.8, 1.1, 1.2, 1.2, 0.9, 0.9, 1.2,
        1.2, 1.1, 1.4, 1.5, 1.6, 1.0, 1.0, 1.2, 1.6, 1.4,
    ];
    let wagi_krola_koniec: [f64; 64] = [
        0.5, 0.6, 0.7, 0.8, 0.8, 0.7, 0.6, 0.5, 0.6, 0.8, 0.9, 1.0, 1.0, 0.9, 0.8, 0.6, 0.7, 0.9,
        1.2, 1.3, 1.3, 1.2, 0.9, 0.7, 0.8, 1.0, 1.3, 1.5, 1.5, 1.3, 1.0, 0.8, 0.8, 1.0, 1.3, 1.5,
        1.5, 1.3, 1.0, 0.8, 0.7, 0.9, 1.2, 1.3, 1.3, 1.2, 0.9, 0.7, 0.6, 0.8, 0.9, 1.0, 1.0, 0.9,
        0.8, 0.6, 0.5, 0.6, 0.7, 0.8, 0.8, 0.7, 0.6, 0.5,
    ];

    let mut liczba_figur = 0;
    for i in 0..64 {
        if plansza[i] != 0.0 {
            liczba_figur += 1;
        }
    }
    let poczatek_gry = liczba_figur >= 29;
    let srodek_gry = liczba_figur >= 13 && liczba_figur < 29;
    let mut score = 0.0;

    for i in 0..64 {
        if plansza[i] != 6.0 && plansza[i] != -6.0 {
            score += plansza[i] * wagi_pozycji[i];
        } else {
            if poczatek_gry {
                score += plansza[i] * wagi_krola_start[i];
            } else if srodek_gry {
                score += plansza[i] * wagi_krola_srodek[i];
            } else {
                score += plansza[i] * wagi_krola_koniec[i];
            }
        }
    }

    println!("{score}");

    //mamy plansze, for tworzy jej kopie dla każdego indexa czyli będę miał tyle kopii planszy ile
    // jest figur danego koloru na szachownicy żeby mi sprawdzała możliwe ruchy i dla każdej kopii
    //wyszukuje najmniejszej wartości jeśli white a największej jeśli black i tak w kolko tyle razy ile powtorzen
    //i za każdym razem będzie mi porownywać wartość max black bo chce znaleźć najlepszą możliwą ścieżkę
    // więc będę szukał i zapisywał które plansze zwracają mi najmniejsze straty

    // =================================
    // funkcja sprawdzająca ruchy
    // =================================
    let mut wszystkie_kopie: Vec<[f64; 64]> = Vec::new();
    let mut tablica_wynikow_kopii: Vec<f64> = Vec::new();
    let mut kolor = true;
    for i in 0..64 {
        //tutaj czy pod danym id jest coś
        if plansza[i] >= 0.0 {
            continue;
        }
        //sprawdzamy czy figura może wykonać ruch
        for j in 0..64 {
            if sprawdz_ruch(&plansza, i, j) == false {
                continue;
            }
            //tworzymy kopie planszy która będzie przechodzić przez sprawdzanie wyników
            let mut kopia_planszy = plansza;
            kopia_planszy[j] = kopia_planszy[i];
            kopia_planszy[i] = 0.0;
            //jednocześnie zrobiliśmy tablice dla wszystkich możliwych ruchów

            let mut score_kopii = ocen_pozycje();
            //tutaj sprawdzamy jaki wynik dostajemy po przejsciu przez wszystkie możliwe legalne ustawienia planszy

            wszystkie_kopie.push(kopia_planszy);
            tablica_wynikow_kopii.push(score_kopii);
            let mut najlepsza_wynik_bialych = f64::NEG_INFINITY;
            for k in 0..tablica_wynikow_kopii.len() {
                if tablica_wynikow_kopii[k] > najlepsza_wynik_bialych {
                    najlepsza_wynik_bialych = tablica_wynikow_kopii[k];
                }
            }
        }
    }
    let mut najlepszy_index = 0;

    for k in 0..tablica_wynikow_kopii.len() {
        if tablica_wynikow_kopii[k] > tablica_wynikow_kopii[najlepszy_index] {
            najlepszy_index = k;
        }
    }

    if !wszystkie_kopie.is_empty() {
        let najlepsza_tablica = wszystkie_kopie[najlepszy_index];

        println!(
            "Najlepszy wynik: {}",
            tablica_wynikow_kopii[najlepszy_index]
        );
        println!("Indeks: {}", najlepszy_index);

        for wiersz in najlepsza_tablica.chunks(8) {
            for figura in wiersz {
                print!("{:6.1}", figura);
            }
            println!();
        }
    }
}
fn ocen_pozycje(
    kopia_planszy, 
    wagi_pozycji, 
    poczatek_gry, 
    srodek_gry, 
    wagi_krola_start, 
    wagi_krola_srodek, 
    wagi_krola_koniec) -> f64 {
    let mut score_kopii = 0.0;

    for h in 0..64 {
        if kopia_planszy[h] != 6.0 && kopia_planszy[h] != -6.0 {
            score_kopii += kopia_planszy[h].neg() * wagi_pozycji[h];
        } else {
            if poczatek_gry {
                score_kopii += kopia_planszy[h].neg() * wagi_krola_start[h];
            } else if srodek_gry {
                score_kopii += kopia_planszy[h].neg() * wagi_krola_srodek[h];
            } else {
                score_kopii += kopia_planszy[h].neg() * wagi_krola_koniec[h];
            }
        }
    }
    return score_kopii;
}

// za każdym razem jak figura znajdzie możliwy ruch tworzy kopię szachownicy z tym ruchem wykonanym a
// teraz chce żeby ona dla każdej planszy robiła osoby score a na sam koniec porownywała je ze sobą i
// wyświetlała jaki jest najlepszy ruch

// fn minmax(plansza_do_sprawdzenia, kolor, ile_przejsc){
//     if ile_przejsc == 0{return;}
//     if kolor == false{
//         //przeszukanie wszystkich pól
//     for i in 0..64{
//         //czy są białe
//         if plansza_do_sprawdzenia[i] <= 0.0 {
//                 continue
//             }
//         for j in 0..64{
//             if plansza[j] == 0.0 || sprawdz_ruch(&plansza, i, j) == false{
//                 continue
//             }
//             //tworzymy kopie planszy która będzie przechodzić przez sprawdzanie wyników
//             let mut kopia_planszy = plansza;
//             kopia_planszy[j] = kopia_planszy[i];
//             kopia_planszy[i] = 0.0;
//             //jednocześnie zrobiliśmy tablice dla wszystkich możliwych ruchów

//             let mut score_kopii = 0.0;
//             //tutaj sprawdzamy jaki wynik dostajemy po przejsciu przez wszystkie możliwe legalne ustawienia planszy
//              for h in 0..64 {
//                 if kopia_planszy[h] != 6.0 && kopia_planszy[h] != -6.0{
//                     score_kopii += kopia_planszy[h].neg() * wagi_pozycji[h];
//                 }else{
//                     if poczatek_gry{
//                         score_kopii += kopia_planszy[h].neg() * wagi_krola_start[h];
//                     }else if srodek_gry {
//                         score_kopii += kopia_planszy[h].neg() * wagi_krola_srodek[h];
//                     }else{
//                         score_kopii += kopia_planszy[h].neg() * wagi_krola_koniec[h];
//                         }}}
//         wszystkie_kopie.push(kopia_planszy);
//             tablica_wynikow_kopii.push(score_kopii);
//             let mut najlepsza_wynik_bialych = f64::NEG_INFINITY;
//             for k in 0..tablica_wynikow_kopii.len() {
//                 if tablica_wynikow_kopii[k] > najlepsza_wynik_bialych {
//                     najlepsza_wynik_bialych = tablica_wynikow_kopii[k];
//                 }}}}
// let mut najlepszy_index = 0;

// for k in 0..tablica_wynikow_kopii.len() {
//     if tablica_wynikow_kopii[k] > tablica_wynikow_kopii[najlepszy_index] {
//         najlepszy_index = k;
//     }
// }

//     }
//     }
//     for

// }

fn czy_droga_wolna(plansza: &[f64; 64], poczatek: usize, koniec: usize) -> bool {
    let start_wiersz = (poczatek / 8) as i32;
    let start_kolumna = (poczatek % 8) as i32;

    let koniec_wiersz = (koniec / 8) as i32;
    let koniec_kolumna = (koniec % 8) as i32;

    let dw = koniec_wiersz - start_wiersz;
    let dk = koniec_kolumna - start_kolumna;

    // Sprawdzenie kierunku ruchu
    if dw != 0 && dk != 0 && dw.abs() != dk.abs() {
        return false;
    }

    let krok_wiersza = dw.signum();
    let krok_kolumny = dk.signum();

    let mut wiersz = start_wiersz + krok_wiersza;
    let mut kolumna = start_kolumna + krok_kolumny;

    while wiersz != koniec_wiersz || kolumna != koniec_kolumna {
        let indeks = (wiersz * 8 + kolumna) as usize;

        // Sprawdzanie, czy pole jest zajęte
        if plansza[indeks] != 0.0 {
            return false;
        }

        wiersz += krok_wiersza;
        kolumna += krok_kolumny;
    }

    true
}
fn sprawdz_ruch(plansza: &[f64; 64], poczatek: usize, koniec: usize) -> bool {
    // Sprawdzenie zakresu planszy
    if poczatek >= 64 || koniec >= 64 {
        return false;
    }

    if poczatek == koniec {
        return false;
    }

    let figura = plansza[poczatek];
    let cel = plansza[koniec];

    // Puste pole
    if figura == 0.0 {
        return false;
    }

    // Rozpoznanie koloru figury
    let kolor = figura.signum();

    // Zamiana identyfikatora figury na i32
    let rodzaj = figura.abs() as i32;

    // Zakaz bicia własnych figur
    if cel != 0.0 && cel.signum() == kolor {
        return false;
    }

    // Zakaz bezpośredniego bicia króla
    if cel.abs() == 6.0 {
        return false;
    }

    // Współrzędne początkowe
    let start_wiersz = (poczatek / 8) as i32;
    let start_kolumna = (poczatek % 8) as i32;

    // Współrzędne docelowe
    let koniec_wiersz = (koniec / 8) as i32;
    let koniec_kolumna = (koniec % 8) as i32;

    // Różnice współrzędnych
    let dw = koniec_wiersz - start_wiersz;
    let dk = koniec_kolumna - start_kolumna;

    match rodzaj {
        // ==============================
        // PION
        // ==============================
        1 => {
            let kierunek = if kolor == 1.0 { -1 } else { 1 };
            let start_piona = if kolor == 1.0 { 6 } else { 1 };

            // Ruch o jedno pole
            if dw == kierunek && dk == 0 && cel == 0.0 {
                return true;
            }

            // Ruch o dwa pola
            if start_wiersz == start_piona && dw == kierunek * 2 && dk == 0 && cel == 0.0 {
                return czy_droga_wolna(plansza, poczatek, koniec);
            }

            // Bicie po przekątnej
            if dw == kierunek && dk.abs() == 1 && cel != 0.0 {
                return true;
            }

            false
        }

        // ==============================
        // SKOCZEK
        // ==============================
        2 => (dw.abs() == 2 && dk.abs() == 1) || (dw.abs() == 1 && dk.abs() == 2),

        // ==============================
        // GONIEC
        // ==============================
        3 => {
            if dw.abs() == dk.abs() {
                return czy_droga_wolna(plansza, poczatek, koniec);
            }

            false
        }

        // ==============================
        // WIEŻA
        // ==============================
        4 => {
            if dw == 0 || dk == 0 {
                return czy_droga_wolna(plansza, poczatek, koniec);
            }

            false
        }

        // ==============================
        // KRÓL
        // ==============================
        6 => dw.abs() <= 1 && dk.abs() <= 1,

        // ==============================
        // HETMAN
        // ==============================
        9 => {
            if dw.abs() == dk.abs() || dw == 0 || dk == 0 {
                return czy_droga_wolna(plansza, poczatek, koniec);
            }

            false
        }

        _ => false,
    }
}
