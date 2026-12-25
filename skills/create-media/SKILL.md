---
name: create-media
description: Make, edit or animate images and videos with LivingStudio, including product photos, headshots, ads, thumbnails, interiors and anime. Use when the user asks LivingStudio for a picture or video, or wants to change one in their LivingStudio library. For pixel-art game assets, use game-sprites.
---

# Make media with LivingStudio

The LivingStudio tools do the work. Their descriptions and results are the source of truth for models, settings and prices, so don't guess any of them.

## Steps

1. **Choose how to make it.** LivingStudio has ready-made workflows for common jobs: product photography, headshots, business ads, food, fashion, interiors, real estate, book covers, video thumbnails, photo restoration, anime, upscaling and background removal. If one fits, use it. Depending on the app, each workflow is its own tool, or `list_workflows` shows them and `run_workflow` runs them. Otherwise use `generate`, with `list_models` and `get_model` if the user cares which model is used.
2. **Find the input files.** For "my photo" or "the last one", look with `list_assets`: `uploads` for files the user added, `creations` for things they made. If the file is on their computer and you can send web requests, use `create_upload` and `complete_upload`. Otherwise ask them to add it on livingstudio.ai.
3. **Check the price** with `estimate_cost`, using the same settings you'll run. Tell the user the credits. If they've already said to go ahead, carry on. If not, wait for a yes.
4. **Start it** with a new `idempotency_key`. If the call fails or times out, retry with the same key, so nothing is charged twice.
5. **Wait** with `get_job` and `wait_seconds: 25` until `finished` is true. A picture usually takes under a minute and a video several minutes.
6. **Share the result.** Call `get_asset` for each output and give the user the download link. Links last 24 hours. When working in a project, save the file where the project keeps its media.

## When something stops you

- **`approval_required`**: the work uses a real person's likeness. Give the user the approval link and wait. You can't approve it for them.
- **`insufficient_credits`**: say how many credits it needs and how many the account has. A cheaper model, a shorter clip or a lower resolution may fit.
- **Listed substitutions**: the request would run with different settings. Say what would change, and pass `accept_substitution` only if the user agrees.
- **A failed job**: its credits go back automatically. Read the error and change something before trying again.

## Writing prompts

Keep every detail the user gave. Add the subject, setting, light and framing if they're missing, and for video, one clear movement and what the camera does. Put words that should appear in the picture in quotes. `improve-prompt` can expand a rough idea for free.
