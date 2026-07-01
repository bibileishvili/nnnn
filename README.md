# გიყვარვარ თუ შოკოლადი 💖🍫

A tiny web page: starry galaxy background, one question, two buttons.

## How to run it
1. Open the `love-project` folder in VS Code.
2. Install the **Live Server** extension (if you don't have it).
3. Right-click `index.html` → **Open with Live Server**.

That's it — no build tools needed, it's plain HTML/CSS/JS.

## Add your own images and sound
Put these files inside the `assets` folder, using these **exact names**:

| File | What it's for |
|---|---|
| `assets/GOOD.mp3` | sound that plays when "გიყვარვარ" is pressed |
| `assets/AH.mp3` | sound that plays when "თუ" is pressed |
| `assets/SIDE EYE.mp3` | sound that plays when "შოკოლადი" is pressed (note: the file name has a space in it, exactly as you use it) |
| `assets/cute.jpg` | the cute picture — shows when "გიყვარვარ" is pressed |
| `assets/sideeye.jpg` | your doggie side-eye picture — shows when "შოკოლადი" is pressed |

If a picture file is missing, that spot just stays empty (no broken layout). If a sound file is missing, check the browser console (F12) — it'll tell you if the file name/path doesn't match.

## Behavior
- Pressing any button hides the question and pops up a **big picture frame in the middle** with the result.
- **გიყვარვარ** → "GOOOD GIRL 💕 love u too!" + your cute pic + `GOOD.mp3`.
- **თუ** → "თუ?! 😱 AHHHHH" + `AH.mp3`.
- **შოკოლადი** → the doggie side-eye pic + `SIDE EYE.mp3`, every single time you press it.

## Customizing
- Change the question text or button labels directly in `index.html`.
- Colors, glow, and star density are all in `style.css` and `script.js` if you want to tweak the look.
