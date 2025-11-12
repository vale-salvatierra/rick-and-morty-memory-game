# Rick & Morty Memory Card Game

A **memory card game** built with **JavaScript**, **Bootstrap**, and the **Rick and Morty API**, using the native **Fetch API** for data.  
Goal: click each character **only once**. The game keeps score until you win/lose; cards **reshuffle only when you press Restart**.

---

## Live Demo

[👉 Play Here](https://your-live-link.com)

---

## Tech Stack

- **HTML5**
- **CSS3 / Bootstrap 5**
- **JavaScript (ES6+)**
- **Fetch API** for HTTP requests
- **Rick and Morty REST API**

---

## Features

- Loads real character data from the [Rick and Morty API](https://rickandmortyapi.com/)
- Score tracking until the round ends
- **Restart** button resets the board and reshuffles cards
- Responsive layout with Bootstrap
- Zero external JS frameworks

---

## How It Works

1. On load, the app fetches a set of characters via `fetch()` and displays them as cards.  
2. You gain a point each time you click a **new** (not previously clicked) character.  
3. If you click a repeated character, the round ends (score resets behavior depends on your implementation).  
4. Cards **do not reshuffle after each pick**.  
5. Press **Restart** to reset the score and **reshuffle** the cards.

---

## Run Locally

```bash
git clone https://github.com/yourusername/rick-and-morty-memory.git
cd rick-and-morty-memory
# Open index.html in your browser

