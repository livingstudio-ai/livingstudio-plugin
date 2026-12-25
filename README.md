# LivingStudio plugin

Make images, videos, game sprites and anime from Claude Code, Codex, ChatGPT or Cursor, using your own [LivingStudio](https://livingstudio.ai) account.

## What you can ask for

- "Draw a 64px pixel-art witch, animate her walk cycle and cut it into an 8-frame sprite sheet."
- "Make a square product photo of this sneaker on a travertine block."
- "Turn my newest LivingStudio picture into a 5-second video with a slow push-in."
- "Remove the background from my last upload and save the PNG in `public/`."

Your assistant tells you the price in credits before it starts. Everything you make is also saved in your LivingStudio library.

## Install

**Claude Code**

```
/plugin marketplace add livingstudio-ai/livingstudio-plugin
/plugin install livingstudio@livingstudio
```

Then run `/mcp`, choose **livingstudio** and sign in.

**Codex**

```
codex plugin marketplace add livingstudio-ai/livingstudio-plugin
codex plugin add livingstudio@livingstudio
```

Then start Codex, open `/mcp` and sign in to **livingstudio**.

**Cursor**

Copy this repository to `~/.cursor/plugins/local/livingstudio`, reload the window, then connect **livingstudio** in the MCP settings.

You need a LivingStudio account with credits.

## What's inside

- **A connection to LivingStudio's server** at `https://livingstudio.ai/api/mcp`. The plugin runs no code on your computer.
- **Two skills:** `create-media` for pictures and videos, and `game-sprites` for pixel art and sprite sheets.

## What it sends

You sign in on livingstudio.ai and choose whether the app may generate and upload. The plugin never sees your password. Your assistant sends LivingStudio the prompts, settings and files needed for what you ask. Files you make or upload stay in your LivingStudio account. The plugin can't buy credits or charge your card. You can disconnect an app at any time at [livingstudio.ai/connect](https://livingstudio.ai/connect).

See the [privacy policy](https://livingstudio.ai/privacy) and [terms](https://livingstudio.ai/terms).

## Help

Visit [livingstudio.ai/help](https://livingstudio.ai/help) or email support@livingstudio.ai.

## License

The files in this repository are under the [MIT license](LICENSE). LivingStudio itself is a separate service with its own terms.
