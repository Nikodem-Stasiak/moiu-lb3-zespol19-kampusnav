# KampusNav – Przewodnik po budynkach kampusu uczelni

Projekt realizowany w ramach przedmiotu **Metody Opracowywania Interfejsów Użytkownika (MOIU)**  
**Kierunek:** Informatyka · Grupa laboratoryjna: **LB3** · **Zespół 19**  
**Prowadząca:** mgr inż. Aleksandra Olszyńska

---

## 👥 Skład zespołu

* **Nikodem Stasiak** (nr albumu: `177944`)
* **Mateusz Sosiński** (nr albumu: `180055`)
* **Mateusz Ratyński** (nr albumu: `177919`)

---

## 📌 Cel i opis projektu

**KampusNav** to lekka, responsywna aplikacja internetowa (Single Page Application w czystym stosie HTML5/CSS3/Vanilla JS) zaprojektowana z myślą o studentach pierwszego roku, gościach oraz pracownikach uczelni. Aplikacja rozwiązuje problem sprawnego odnajdywania sal dydaktycznych, sprawdzania kondygnacji i dostępności wind oraz zgłaszania usterek infrastrukturalnych w sytuacjach presji czasu (przed kolokwium, egzaminem czy zajęciami).

---

## 🚀 Stan realizacji: Drugi punkt kontrolny K2 (Stan na 02.12.2026)

* [x] **Model nawigacji Oś i szprychy (*Hub and Spoke*):** 4 połączone ekrany (Ekran Startowy, Katalog Sal, Szczegóły Pomieszczenia, Formularz Zgłoszeń) z gwarantowanym wyjściem ewakuacyjnym powrotu na start.
* [x] **Ramy Graficzne:** Spójny nagłówek, stopka, typografia oraz system kolorystyczny zdefiniowane globalnie w zmiennych `:root` w `style.css`.
* [x] **Własne adresy ekranów i router URL (`hashchange`):** Obsługa unikalnych adresów (np. `#lista`, `#szczegoly?id=6`, `#formularz`), pełna obsługa historii przeglądarki (przycisk *Wstecz*) oraz zachowanie stanu po odświeżeniu strony (`F5`).
* [x] **Dynamiczna baza danych (`miejsca.json`):** 13 realistycznych obiektów wczytywanych asynchronicznie przez Fetch API z obsługą 3 wymaganych przypadków brzegowych:
  * Bardzo długi tytuł/nazwa sali (ID: 6) z zabezpieczeniem w CSS (`word-break: break-word`),
  * Rekord bez fotografii (ID: 8) z estetycznym placeholderem i komunikatem,
  * Wartość równa 0 (ID: 1, 4, 9 – bezpłatny wstęp/opłata: 0 zł).
* [x] **Ekran startowy ukierunkowany na cel:** Zaczyna się od głównego celu użytkownika z poleceniem wyszukiwania oraz 4 Wskazanymi Punktami Startowymi.
* [x] **Formularz z hierarchią akcji:** Wyraźnie wyróżniony przycisk główny (*"Wyślij zgłoszenie usterki"*), przyciski drugorzędne oraz etykiety powiązane z polami.

---

## 🛠️ Struktura plików

* `index.html` – Semantyczny szkielet 4 widoków, nawigacja i formularz zgłoszeniowy.
* `style.css` – Ramy graficzne, hierarchia wizualna, reguły WCAG 2.1 AA oraz responsywność (Pionowy Stos na telefonach).
* `app.js` – Logika biznesowa, router URL, asynchroniczny pobór danych z JSON, dynamiczne filtrowanie i renderowanie widoków.
* `miejsca.json` – Ustrukturyzowana baza sal, pięter, opisów tras i dostępności architektonicznej.

---

## 💻 Instrukcja uruchomienia lokalnego

Ze względu na asynchroniczne wczytywanie pliku `miejsca.json` przez `fetch()`, aplikację należy uruchomić w środowisku serwera lokalnego:

1. Otwórz folder projektu w programie **Visual Studio Code**.
2. Zainstaluj wtyczkę **Live Server** (Ritwick Dey).
3. Kliknij prawym przyciskiem myszy na plik `index.html` i wybierz opcję **„Open with Live Server”** (lub kliknij przycisk *Go Live* w prawym dolnym rogu).
4. Aplikacja uruchomi się pod adresem `http://127.0.0.1:5500`.
---

## 🚀 Jak uruchomić projekt lokalnie?

Aplikacja została zbudowana w oparciu o czysty stos webowy (**HTML5, CSS3, JavaScript**), co oznacza brak konieczności instalowania ciężkich środowisk czy zewnętrznych bibliotek.

1. Sklonuj repozytorium na dysk:
```bash
git clone https://github.com/Nikodem-Stasiak/moiu-lb3-zespol19-kampusnav
```
