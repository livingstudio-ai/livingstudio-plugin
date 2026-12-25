---
name: game-sprites
description: Make pixel-art game assets with LivingStudio - characters, props, effects, backgrounds, 8-direction sheets and animated sprite sheets with transparent backgrounds. Use when the user wants a sprite, a sprite sheet, a walk cycle or other 2D game art.
---

# Make game sprites with LivingStudio

Each step below is a LivingStudio workflow. Depending on the app, it's a tool with that name, or you run it with `run_workflow` after reading its input with `get_workflow`. Every result includes a `nextStep` with the exact values to pass on, so follow that.

Steps marked with credits cost something. Check them with `estimate_cost` and tell the user before starting. The rest are free.

## An animated character

1. `sprite-create` (credits): draws the character. Set the size, style, perspective and facing the game uses.
2. `sprite-prepare`: snaps the drawing to clean pixels and lays out the frame for animation. Choose the `action` here, such as `walk`.
3. `sprite-animate` (credits): renders the motion from `forAnimation.frameAssetId`. Takes a few minutes.
4. `sprite-extract`: cuts the video into a transparent sprite sheet. Use the same `chroma`, `size` and `action`, plus `gridSize` from step 2.

## A character facing 8 directions

1. `sprite-create` with `directions: "8dir"` (credits), or `sprite-turnaround` (credits) to turn a character the user already has.
2. `sprite-slice`: cuts the drawing into a sheet and 8 separate sprites.

## Props, effects and backgrounds

- **Props and effects:** `sprite-create` with that `subject`, then `sprite-prepare`.
- **Backgrounds:** `sprite-create` with `subject: "environment"`, then `sprite-background`.

## Adding it to the user's game

Look at the project first. Match the sprite size, perspective and style of the art it already has. Save the PNG from `get_asset` in the project's art folder, then wire it up with the `frameWidth`, `frameHeight`, `frames` and `fps` from the result. Turn off texture smoothing so the pixels stay sharp: nearest filtering in Godot and Unity, `image-rendering: pixelated` on the web.

Finished sprites are saved in the user's sprite library. Find them again with `list_assets` and `source: "sprites"`.
