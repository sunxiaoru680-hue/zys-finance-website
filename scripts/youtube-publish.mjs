import { createServer } from "node:http";
import { randomBytes, createHash } from "node:crypto";
import { mkdir, readFile, writeFile, open } from "node:fs/promises";
import { resolve } from "node:path";
import { spawn } from "node:child_process";

const stateDir = resolve("data/youtube");
const tokenPath = resolve(stateDir, "token.json");
const clientPath = process.env.YOUTUBE_OAUTH_CLIENT_FILE;
const scope = "https://www.googleapis.com/auth/youtube.upload https://www.googleapis.com/auth/youtube.readonly";
const videos = {
  en: { title: "Registering a Company in China? Three Questions to Ask First", description: "Review business activity, ownership and your first transaction before launch.", language: "en" },
  es: { title: "Constituir una empresa en China: tres preguntas antes de empezar", description: "Revisa la actividad, los socios y las primeras operaciones antes de empezar.", language: "es" }
};

async function json(response, action) {
  const value = await response.json();
  if (!response.ok || value.error) {
    // Never include OAuth credentials, resumable session URLs or response bodies.
    throw new Error(`${action}: HTTP ${response.status} (${value.error?.errors?.[0]?.reason || value.error?.status || "request_failed"})`);
  }
  return value;
}
async function token(client, params) {
  return json(await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    body: new URLSearchParams({ client_id: client.client_id, client_secret: client.client_secret, ...params })
  }), "OAuth token exchange");
}
async function channel(accessToken) {
  const value = await json(await fetch("https://www.googleapis.com/youtube/v3/channels?part=snippet,contentDetails&mine=true", {
    headers: { Authorization: `Bearer ${accessToken}` }
  }), "Channel verification");
  if (value.items?.length !== 1) throw new Error("Select exactly one channel during OAuth authorization.");
  return value.items[0];
}
async function authorize(client) {
  const state = randomBytes(32).toString("base64url");
  const verifier = randomBytes(64).toString("base64url");
  const challenge = createHash("sha256").update(verifier).digest("base64url");
  const server = createServer();
  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });
  const redirectUri = `http://127.0.0.1:${server.address().port}`;
  const auth = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  auth.search = new URLSearchParams({
    client_id: client.client_id, redirect_uri: redirectUri, response_type: "code",
    scope, access_type: "offline", prompt: "consent select_account", state,
    code_challenge: challenge, code_challenge_method: "S256"
  }).toString();
  try {
    const code = await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error("Authorization timed out.")), 300000);
      server.on("request", (req, res) => {
        const url = new URL(req.url, redirectUri);
        if (url.pathname !== "/" || url.searchParams.get("state") !== state) {
          res.writeHead(400).end("Invalid authorization request.");
          return;
        }
        clearTimeout(timer);
        if (!url.searchParams.get("code")) {
          res.writeHead(400).end("Authorization declined.");
          reject(new Error("Authorization declined."));
          return;
        }
        res.end("Authorization received. Return to Codex.");
        resolve(url.searchParams.get("code"));
      });
      console.log("Authorize the official ZYS YouTube channel in your browser.");
      const child = spawn("/usr/bin/open", [auth.href], { stdio: "ignore" });
      child.on("error", () => { clearTimeout(timer); reject(new Error("Could not open browser.")); });
    });
    const result = await token(client, { grant_type: "authorization_code", code, redirect_uri: redirectUri, code_verifier: verifier });
    if (!result.refresh_token) throw new Error("No offline refresh token returned.");
    const selected = await channel(result.access_token);
    await writeFile(tokenPath, JSON.stringify({ refreshToken: result.refresh_token, channelId: selected.id }), { mode: 0o600 });
    console.log(JSON.stringify({ authorizedChannel: selected.snippet.title, channelId: selected.id }));
  } finally {
    server.closeAllConnections();
    server.close();
  }
}
async function publish(client, expectedId) {
  if (!expectedId) throw new Error("Supply the confirmed official channel ID.");
  const saved = JSON.parse(await readFile(tokenPath, "utf8"));
  if (saved.channelId !== expectedId) throw new Error("Stored channel does not match the confirmed channel.");
  const access = (await token(client, { grant_type: "refresh_token", refresh_token: saved.refreshToken })).access_token;
  const selected = await channel(access);
  if (selected.id !== expectedId) throw new Error("Authorized channel identity does not match.");
  const headers = { Authorization: `Bearer ${access}` };
  for (const [lang, video] of Object.entries(videos)) {
    const recordPath = resolve(stateDir, `${expectedId}-china-registration-${lang}.json`);
    const file = await readFile(resolve("public/videos", `zys-china-registration-${lang}.mp4`));
    let claim;
    try { claim = await open(recordPath, "wx", 0o600); }
    catch (error) {
      if (error.code !== "EEXIST") throw error;
      const prior = JSON.parse(await readFile(recordPath, "utf8"));
      console.log(JSON.stringify({ language: lang, ...prior }));
      if (prior.status !== "uploaded") throw new Error("A prior attempt requires reconciliation; refusing to upload again.");
      continue;
    }
    // A crash or ambiguous API result leaves the claim pending, never automatically retried.
    await claim.writeFile(JSON.stringify({ status: "pending", createdAt: new Date().toISOString() }));
    await claim.close();
    const start = await fetch("https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status", {
      method: "POST",
      headers: { ...headers, "Content-Type": "application/json", "X-Upload-Content-Type": "video/mp4", "X-Upload-Content-Length": String(file.length) },
      body: JSON.stringify({
        snippet: { title: video.title, description: `${video.description}\nhttps://www.zysadvisory.com/services/company-registration-in-china\nWhatsApp: +86 18055161721\n#ChinaBusiness #CompanyRegistration #ZYSAdvisory`, defaultLanguage: video.language, defaultAudioLanguage: video.language, categoryId: "27" },
        status: { privacyStatus: "public", selfDeclaredMadeForKids: false }
      })
    });
    if (!start.ok) await json(start, "Upload initialization");
    const location = start.headers.get("location");
    if (!location || new URL(location).protocol !== "https:" || !["www.googleapis.com","youtube.googleapis.com"].includes(new URL(location).hostname)) throw new Error("Unexpected upload session URL.");
    const result = await json(await fetch(location, { method: "PUT", headers: { ...headers, "Content-Type": "video/mp4", "Content-Length": String(file.length) }, body: file }), "Video upload");
    if (!result.id) throw new Error("Upload did not return a video ID.");
    const record = { status: "uploaded", videoId: result.id, url: `https://www.youtube.com/shorts/${result.id}`, privacy: result.status?.privacyStatus || "unverified" };
    await writeFile(recordPath, JSON.stringify(record), { mode: 0o600 });
    console.log(JSON.stringify({ language: lang, ...record }));
  }
}

try {
  if (!clientPath) throw new Error("Set YOUTUBE_OAUTH_CLIENT_FILE to the downloaded Google Desktop OAuth client JSON.");
  const client = JSON.parse(await readFile(clientPath, "utf8")).installed;
  if (!client?.client_id || !client.client_secret) throw new Error("A Desktop application OAuth client JSON is required.");
  await mkdir(stateDir, { recursive: true, mode: 0o700 });
  if (process.argv[2] === "authorize") await authorize(client);
  else if (process.argv[2] === "publish") await publish(client, process.argv[3]);
  else throw new Error("Use authorize or publish <confirmed official channel ID>.");
} catch (error) {
  console.error(error instanceof Error ? error.message : "Unknown failure.");
  process.exitCode = 1;
}
