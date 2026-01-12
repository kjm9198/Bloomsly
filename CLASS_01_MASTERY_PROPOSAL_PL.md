# PROPOZYCJA: Mistrzostwo Klasy 01 - Zmienne (Python Variables)
**Język:** Polski (PL)
**Grupa docelowa:** Młodzież (13-18 lat)

## Scena 1: Odkrycie (The Discovery)
*Cel: Zrozumienie, czym jest zmienna, poprzez metaforę "Inteligentnej Etykiety".*

**Nagłówek:** Nie zgub swoich danych!
**Podtytuł:** Jak komputery zapamiętują to, co ważne?

**Główna Treść (Story):**
"Wyobraź sobie, że masz tysiąc pudełek w wielkim magazynie. Jeśli wrzucisz do jednego z nich kluczyki do statku i nie podpiszesz pudełka... już nigdy ich nie znajdziesz.
W Pythonie nie używamy pudełek. Używamy **Inteligentnych Etykiet** (Smart Labels), które przyklejamy bezpośrednio do danych.

Gdy piszesz:
`imie_pilota = "Sprout-E"`

To tak, jakbyś wziął etykietę z napisem `imie_pilota` i przykleił ją do słowa `"Sprout-E"`. Teraz, kiedykolwiek zawołasz tę etykietę, komputer natychmiast znajdzie przypisaną do niej wartość."

**Kontekst Kariery (Career Intel):**
> 💡 **Kariera w Instagramie**
> Inżynierowie Oprogramowania używają zmiennych takich jak `user_name` (nazwa użytkownika) czy `follower_count` (liczba obserwujących), aby Twój profil wyglądał tak samo za każdym razem, gdy się logujesz. Bez zmiennych, aplikacja zapomniałaby, kim jesteś, w sekundę po zamknięciu!

---

## Scena 2: Laboratorium Logiczne (The Logic Lab)
*Cel: Sprawdzenie wiedzy poprzez interaktywny quiz klockowy.*

**Zadanie:** "Awaria Systemu Nawigacji!"
**Opis:** Pilot statku zapomniał, jak się nazywa. System odmawia startu.

**Wyzwanie:**
"Stwórz zmienną o nazwie `pilot_name` i przypisz jej wartość `'Sprout-E'`, aby zrestartować system."

**Interfejs (Klocki):**
Gracz widzi pusty edytor i zestaw klocków do przeciągnięcia:
1. `[ pilot_name ]` (Zmienna)
2. `[ = ]` (Operator przypisania)
3. `[ "Sprout-E" ]` (Wartość typu String)
4. `[ 42 ]` (Zmyłka - Wartość typu Integer)

**Walidacja:**
Jeśli gracz ułoży: `pilot_name = 42` → Błąd: "Hmm, imię pilota raczej nie jest liczbą. Spróbuj użyć tekstu (String)."

---

## Scena 3: Projekt (The Creation)
*Cel: Zastosowanie wiedzy w praktyce.*

**Projekt:** "Architekt Profilu Bohatera"
**Opis:** Zbudujmy Twój pierwszy cyfrowy dowód tożsamości.

**Instrukcja:**
"Użyj zmiennych, aby zdefiniować trzy cechy swojego bohatera:
1. `hero_name` (Imię)
2. `power_level` (Moc - liczba)
3. `is_active` (Czy aktywny - prawda/fałsz)"

**Rezultat (Live Preview):**
Po wpisaniu kodu, po prawej stronie ekranu generuje się dynamiczna "Karta Bohatera" z awatarem, paskiem mocy (zależnym od wpisanej liczby) i statusem.

**Kod startowy:**
```python
# Zdefiniuj swojego bohatera tutaj
hero_name = "..."
power_level = ...
print(hero_name, "jest gotowy do akcji!")
```
