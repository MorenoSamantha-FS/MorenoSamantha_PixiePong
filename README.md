# Pixie Pong

## Project Overview

Pixie Pong is a simple browser-based game created using JavaScript and PixiJS. A ball moves around a blue playing field, bouncing off four borders.

The objective is for the ball to touch all four unique borders. Once every border has been touched, the game stops and displays a completion message.

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)
- PixiJS 8
- JavaScript Promises

## Features

- Animated ball that begins in the center of the canvas.
- Four rectangular borders that detect collisions.
- Automatic bouncing when the ball touches a border.
- A JavaScript `Set` that tracks unique border collisions.
- Fluorescent-style borders that illuminate when touched.
- A Promise that resolves after all four borders have been hit.
- A completion message when the game ends.
- Responsive styling with a neon arcade theme.

## How to Run

1. Download or clone this GitHub repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` using the Live Server extension or another local web server.
4. Watch the ball bounce around the playing field until all four borders have been illuminated.

An internet connection is required to load PixiJS from the CDN.

## How It Works

PixiJS creates the game canvas and uses its built-in ticker to update the ball's position.

When the ball reaches a border, the application reverses the appropriate direction and records the collision in a JavaScript `Set`. Using a `Set` ensures repeated collisions with the same border do not count as additional unique borders.

The game uses a Promise to track completion. Once all four borders have been recorded, the Promise resolves. Its `.then()` handler stops the animation and displays the completion message.

## Additional Feature: Border Color Changes

For the assignment's additional feature, each border changes from a dim, unlit appearance to a bright fluorescent color when the ball touches it for the first time.

Previously touched borders remain illuminated, allowing the player to see which borders have been completed.

## Project Structure

```text
MorenoSamantha_PixiePong/
├── assets/
│   └── glass-marble.png
├── css/
│   └── style.css
├── js/
│   └── script.js
├── index.html
├── README.md
└── .gitignore
```

## Author

Samantha Moreno  
Full Sail University  
WDV3322-O 01
