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
const BORDER_THICKNESS = 20;

/* C. Define the radius of the moving circle. */
const CIRCLE_RADIUS = 15;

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
const CIRCLE_VELOCITY_X = 3;
const CIRCLE_VELOCITY_Y = 2;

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

/*
   A. Create a graphics object for the top border.

      - Position it along the top edge of the canvas.
      - Give it the desired thickness.
      - Extend it across the canvas width.

   B. Create a graphics object for the right border.

      - Position it along the right edge.
      - Extend it vertically along the canvas height.

   C. Create a graphics object for the bottom border.

      - Position it along the bottom edge.
      - Extend it across the canvas width.

   D. Create a graphics object for the left border.

      - Position it along the left edge.
      - Extend it vertically along the canvas height.

   E. Give all four borders their initial color.

   F. Add the four graphics objects to the PixiJS stage.

   G. Keep references to the individual border objects
      so their colors can be updated independently.
*/

/* ==========================================================
   4. CREATE THE MOVING CIRCLE
   ========================================================== */

/*
   A. Create a new PixiJS Graphics object.

   B. Draw a circle using the configured radius.

   C. Fill the circle with the selected color.

   D. Position the circle near the center of the canvas.

   E. Add the circle to the PixiJS stage.

   F. Store its horizontal velocity.

   G. Store its vertical velocity.

   H. Keep the circle's position separate from the
      velocity values that determine its movement.
*/

/* ==========================================================
   5. TRACK BORDER COLLISIONS
   ========================================================== */

/*
   A. Create a data structure to remember which borders
      the circle has touched.

   B. Track four independent collision states:

      - Top border: not yet hit.
      - Right border: not yet hit.
      - Bottom border: not yet hit.
      - Left border: not yet hit.

   C. Change a border's collision state when the
      moving circle touches that border.

   D. Preserve previous collision states so the game
      remembers every unique border already hit.

   E. Prevent repeated collisions with the same border
      from counting as additional completed borders.

   F. Create a way to check whether all four collision
      states have become true.
*/

/* ==========================================================
   6. CREATE THE GAME COMPLETION PROMISE
   ========================================================== */

/*
   A. Create a new Promise that represents the completion
      of the Pixie Pong game.

   B. Keep the Promise pending while the circle continues
      moving around the canvas.

   C. Make the Promise's resolve function available to the
      collision-checking logic.

   D. Do not resolve the Promise when only one, two, or
      three unique borders have been touched.

   E. Check the recorded collision states whenever a
      border is hit.

   F. Resolve the Promise once all four collision states
      are true.

   G. Ensure the completion condition is triggered only
      once, even if more collision checks occur.

   H. Use the Promise to communicate that the game has
      reached its required completion condition.
*/

/* ==========================================================
   7. IMPLEMENT BORDER COLOR CHANGES
   ========================================================== */

/*
   EXTRA CREDIT FEATURE: BORDER COLOR CHANGE

   A. Identify which border was touched.

   B. Check whether that border has already been recorded.

   C. When the border is hit for the first time, update
      its stored collision state.

   D. Change the border from its original color to the
      selected completed-border color.

   E. Leave previously hit borders in their completed color.

   F. Visually distinguish completed borders from borders
      that have not yet been touched.

   G. Use these color changes to help demonstrate the
      collision-tracking functionality.
*/

/* ==========================================================
   8. DETECT COLLISIONS AND REVERSE DIRECTION
   ========================================================== */

/*
   A. Determine the inside boundaries of the four borders.

   B. Account for the circle's radius so its outer edge
      contacts the border before reversing direction.

   C. Check whether the circle has reached the right border.

      - Record the collision.
      - Change the border color if necessary.
      - Reverse horizontal velocity.
      - Keep the circle inside the playing area.

   D. Check whether the circle has reached the left border.

      - Record the collision.
      - Change the border color if necessary.
      - Reverse horizontal velocity.
      - Keep the circle inside the playing area.

   E. Check whether the circle has reached the bottom border.

      - Record the collision.
      - Change the border color if necessary.
      - Reverse vertical velocity.
      - Keep the circle inside the playing area.

   F. Check whether the circle has reached the top border.

      - Record the collision.
      - Change the border color if necessary.
      - Reverse vertical velocity.
      - Keep the circle inside the playing area.

   G. After a collision, check whether all four borders
      have been recorded as hit.

   H. Allow the game to continue if any border remains
      unvisited.
*/

/* ==========================================================
   9. CREATE THE ANIMATION TICKER
   ========================================================== */

/*
   A. Use PixiJS's built-in ticker to update the game.

   B. Run the animation callback on each frame.

   C. Update the circle's horizontal position using
      its horizontal velocity.

   D. Update the circle's vertical position using
      its vertical velocity.

   E. Check for collisions after updating its position.

   F. Reverse the appropriate velocity when a collision
      occurs.

   G. Continue moving the circle while the Promise
      remains pending.

   H. Avoid using an infinite while loop because it
      would block the browser's normal execution.
*/

/* ==========================================================
   10. HANDLE PROMISE RESOLUTION
   ========================================================== */

/*
   A. Attach a .then() handler to the game Promise.

   B. Execute this handler only after the Promise resolves.

   C. Stop the PixiJS ticker to freeze the animation.

   D. Keep the completed border colors visible.

   E. Display a browser alert informing the player that
      the circle has successfully hit all four borders.

   F. Avoid displaying multiple completion alerts.

   G. Leave the final game state visible after the user
      dismisses the alert.
*/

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
