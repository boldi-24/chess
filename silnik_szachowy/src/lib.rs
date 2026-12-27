pub fn add(left: u64, right: u64) -> u64 {
    left + right
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn it_works() {
        let result = add(2, 2);
        assert_eq!(result, 4);
    }
}
use wasm_bindgen::prelude::*;

#[wasm_bindgen]
pub fn ocen_pozycje(plansza: &[i32]) -> f64 {
    let mut white_score: f64 = 0.0;

    for i in 0..plansza.len() {
        white_score += plansza[i] as f64;
    }

    white_score
}
