# Valentine's Proposal Website

This is a simple, interactive website to ask someone to be your Valentine! It includes animations, funny interactions if they try to say "No", and a celebration when they say "Yes".

## How to use

1.  **Open the website**: simply double-click the `index.html` file in this folder. It will open in your default web browser.

## Customization

You can easily customize the text and images by editing the files:

### Changing the Images
1.  Open `index.html` to change the main "asking" image. Look for:
    ```html
    <img id="main-gif" src="..." ...>
    ```
    Replace the `src` link with any GIF URL you like.

2.  Open `script.js` to change the "success" image (when they say "Yes"). Look for:
    ```javascript
    mainGif.src = "...";
    ```
    Replace that link with a happy/celebratory GIF.

### Changing the Text
-   **Question**: In `index.html`, change the text inside `<h1>Will you be my Valentine?</h1>`.
-   **"No" Button Messages**: In `script.js`, look for the `noTexts` list and add your own funny messages!

## Files
-   `index.html`: The main page structure.
-   `style.css`: The colors, fonts, and layout.
-   `script.js`: The logic for the buttons and confetti.

Enjoy! ❤️
