/* ==========================================================
   PIXIE PONG - MAIN JAVASCRIPT
   ========================================================== */

/* ==========================================================
      1. DEFINE GAME SETTINGS
    ========================================================== */

/* A. Store the canvas width and height as constants. */
const GAME_WIDTH = 800;
const GAME_HEIGHT = 800;

/* B. Define the thickness of each border. */
const BORDER_THICKNESS = 30;

/* C. Define the radius of the moving circle. */
const CIRCLE_RADIUS = 35;

/* D. Define the initial border color. (lights off) */
const BORDER_OFF_COLOR = "#566877";

/* E. Define the color used after a border is hit. (lights on)*/
const BORDER_ON_COLOR = "#5EF8EB";

/* F. Define the color of the circle. */
const CIRCLE_COLOR = "#A8A9AD";

/* G. Set the circle's initial position. */
const CIRCLE_INITIAL_X = GAME_WIDTH / 2;
const CIRCLE_INITIAL_Y = GAME_HEIGHT / 2;

/* H. Set its horizontal and vertical velocities.
   I. Use different horizontal and vertical movement values
   to avoid a perfectly repetitive diagonal path. */
let CIRCLE_VELOCITY_X = 3;
let CIRCLE_VELOCITY_Y = 2;

/* ==========================================================
   2. INITIALIZE THE PIXIJS APPLICATION
   ========================================================== */

/* A. Create a new PixiJS Application instance.*/
const app = new PIXI.Application();

/* B. Initialize the application asynchronously.
   C. Set the canvas dimensions to 800 by 800 pixels,
      matching the example provided in the lesson.
   D. Set the blue background color. */
await app.init({
  backgroundColor: "#3398b9",
  width: GAME_WIDTH,
  height: GAME_HEIGHT,
});

/* E. Locate the HTML container designated for the game.
   F. Attach the application's canvas to that container.
   G. Ensure initialization completes before starting. */
document.getElementById("game").appendChild(app.canvas);

/* ==========================================================
   3. CREATE THE FOUR BORDER RECTANGLES
   ========================================================== */

/* A. Create the top border along the upper edge. */
const topBorder = new PIXI.Graphics();

topBorder.rect(0, 0, GAME_WIDTH, BORDER_THICKNESS).fill(BORDER_OFF_COLOR);

app.stage.addChild(topBorder);

/* B. Create the right border along the right edge. */
const rightBorder = new PIXI.Graphics();

rightBorder.rect(0, 0, BORDER_THICKNESS, GAME_HEIGHT).fill(BORDER_OFF_COLOR);

rightBorder.x = GAME_WIDTH - BORDER_THICKNESS;

app.stage.addChild(rightBorder);

/* C. Create the bottom border along the bottom edge. */
const bottomBorder = new PIXI.Graphics();

bottomBorder.rect(0, 0, GAME_WIDTH, BORDER_THICKNESS).fill(BORDER_OFF_COLOR);
bottomBorder.y = GAME_HEIGHT - BORDER_THICKNESS;

app.stage.addChild(bottomBorder);

/* D. Create the left border along the left edge. */
const leftBorder = new PIXI.Graphics();

leftBorder.rect(0, 0, BORDER_THICKNESS, GAME_HEIGHT).fill(BORDER_OFF_COLOR);

app.stage.addChild(leftBorder);

/* ==========================================================
   4. CREATE THE MOVING CIRCLE
   ========================================================== */

/* A. Create a new PixiJS Graphics object. */
const circle = new PIXI.Graphics();

/* B. Draw a circle using the configured radius and fill circle with color. */
circle.circle(0, 0, CIRCLE_RADIUS).fill(CIRCLE_COLOR);

/* C. Position the circle near the center of the canvas. */
circle.x = CIRCLE_INITIAL_X;
circle.y = CIRCLE_INITIAL_Y;

/* D. Add the circle to the PixiJS stage. */
app.stage.addChild(circle);

/* ==========================================================
   5. TRACK BORDER COLLISIONS
   ========================================================== */

/*
   Use a Set to track unique border collisions.
   A border is recorded only once, even if the ball
   touches it multiple times.
*/

const hitBorders = new Set();

/* ==========================================================
   6. CREATE THE GAME COMPLETION PROMISE
   ========================================================== */

/*
   Keep the Promise pending until all four unique borders
   have been touched. Save its resolve function so our
   collision logic can signal when the game is complete.
*/

let resolveGame;

const gameCompleted = new Promise((resolve) => {
  resolveGame = resolve;
});

/* ==========================================================
   7. IMPLEMENT BORDER COLOR CHANGES
   ========================================================== */

/*
   Record each border's first collision and change its
   color to simulate a fluorescent tube turning on.
*/

function lightUpBorder(borderName, borderGraphic) {
  if (!hitBorders.has(borderName)) {
    hitBorders.add(borderName);

    // Horizontal borders use width; vertical borders use height.
    if (borderName === "top" || borderName === "bottom") {
      borderGraphic
        .clear()
        .rect(0, 0, GAME_WIDTH, BORDER_THICKNESS)
        .fill(BORDER_ON_COLOR);
    } else {
      borderGraphic
        .clear()
        .rect(0, 0, BORDER_THICKNESS, GAME_HEIGHT)
        .fill(BORDER_ON_COLOR);
    }
  }
}

/* ==========================================================
   8. DETECT COLLISIONS AND REVERSE DIRECTION
   ========================================================== */

/*
   Detect when the circle reaches a border, accounting for
   its radius and the border thickness.

   Reverse the appropriate velocity to make the circle
   bounce, and record which border was touched.

   Resolve the game Promise once all four unique borders
   have been hit.
*/

function checkCollisions() {
  // Calculate the boundaries inside the four borders.
  const minX = BORDER_THICKNESS + CIRCLE_RADIUS;
  const maxX = GAME_WIDTH - BORDER_THICKNESS - CIRCLE_RADIUS;
  const minY = BORDER_THICKNESS + CIRCLE_RADIUS;
  const maxY = GAME_HEIGHT - BORDER_THICKNESS - CIRCLE_RADIUS;

  // RIGHT BORDER
  if (circle.x >= maxX) {
    circle.x = maxX;
    CIRCLE_VELOCITY_X = -Math.abs(CIRCLE_VELOCITY_X);
    lightUpBorder("right", rightBorder);
  }

  // LEFT BORDER
  else if (circle.x <= minX) {
    circle.x = minX;
    CIRCLE_VELOCITY_X = Math.abs(CIRCLE_VELOCITY_X);
    lightUpBorder("left", leftBorder);
  }

  // BOTTOM BORDER
  if (circle.y >= maxY) {
    circle.y = maxY;
    CIRCLE_VELOCITY_Y = -Math.abs(CIRCLE_VELOCITY_Y);
    lightUpBorder("bottom", bottomBorder);
  }

  // TOP BORDER
  else if (circle.y <= minY) {
    circle.y = minY;
    CIRCLE_VELOCITY_Y = Math.abs(CIRCLE_VELOCITY_Y);
    lightUpBorder("top", topBorder);
  }

  // All four unique borders must be hit before completion.
  if (hitBorders.size === 4) {
    resolveGame();
  }
}

/* ==========================================================
   9. CREATE THE ANIMATION TICKER
   ========================================================== */

/*
   Update the circle's position each frame, then check
   whether it has reached any of the four borders.
*/

app.ticker.add(() => {
  circle.x += CIRCLE_VELOCITY_X;
  circle.y += CIRCLE_VELOCITY_Y;

  checkCollisions();
});

/* ==========================================================
   10. HANDLE PROMISE RESOLUTION
   ========================================================== */

/*
   Once all four unique borders have been hit, the Promise
   resolves. The .then() handler stops the animation and
   displays the completion alert.
*/

gameCompleted.then(() => {
  // Stop the ticker so the circle no longer moves.
  app.ticker.stop();

  // Update the status message in our HTML.
  document.getElementById("status").textContent =
    "Game complete! All four borders have been hit!";

  // Allow the final illuminated border to render before the alert.
  setTimeout(() => {
    alert("Congratulations! You hit all four borders!");
  }, 200);
});

/* ==========================================================
   11. TESTING AND DEBUGGING
   ========================================================== */

/*
   A. Confirm the blue canvas initializes correctly.

   B. Confirm all four rectangles appear along the edges.

   C. Confirm the moving circle appears and animates.

   D. Confirm the circle bounces off each border.

   E. Confirm the circle remains inside the borders.

   F. Confirm each border changes color after being hit.

   G. Confirm previously hit borders keep their color.

   H. Confirm the Promise does not resolve early.

   I. Confirm the Promise resolves after all four borders
      have been touched.

   J. Confirm the ticker stops after Promise resolution.

   K. Confirm the completion alert appears exactly once.

   L. Use Chrome DevTools and breakpoints to inspect
      collision states if unexpected behavior occurs.

   M. Check the browser console for JavaScript errors.
*/
