// Builds the ZIP for OpenAI's plugin portal from the last commit: node scripts/openai-zip.mjs
// The portal needs sign-in addresses in mcp.json. Codex ignores a server that has them, so they're only added here.
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync } from "node:fs";

const mcp = JSON.parse(readFileSync("mcp.json", "utf8"));
const server = mcp.mcpServers.livingstudio;
server.extensions = {
  "com.openai": {
    auth: {
      type: "oauth",
      authorizationUrl: `${server.url}/oauth/authorize`,
      tokenUrl: `${server.url}/oauth/token`,
      registrationUrl: `${server.url}/oauth/register`,
      client: { mode: "dcr" },
    },
  },
};
mkdirSync("dist", { recursive: true });
execFileSync("git", [
  "archive", "--format=zip", "-o", "dist/livingstudio-openai.zip", `--add-virtual-file=mcp.json:${JSON.stringify(mcp, null, 2)}`,
  "HEAD", "plugin.json", "skills", "assets", "README.md", "LICENSE",
]);
console.log("dist/livingstudio-openai.zip");
