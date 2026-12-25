import fs from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { validate } from "./src/schema.js";

const filename = path.resolve("src/portfolio.json");
export const readContent = () => JSON.parse(fs.readFileSync(filename, "utf8"));
const media = {
  "image/jpeg": ["jpg", "ffd8ff"],
  "image/png": ["png", "89504e470d0a1a0a"],
  "image/webp": ["webp", "52494646"],
  "application/pdf": ["pdf", "255044462d"],
};
function storeUpload(value) {
  if (!value.startsWith("data:")) return value;
  const comma = value.indexOf(",");
  const [ext, magic] = media[value.slice(5, comma).split(";")[0]];
  const bytes = Buffer.from(value.slice(comma + 1), "base64");
  if (
    bytes.length > 5 * 1024 * 1024 ||
    !bytes.subarray(0, 8).toString("hex").startsWith(magic) ||
    (ext === "webp" && bytes.toString("ascii", 8, 12) !== "WEBP")
  )
    throw Error("Invalid file or file larger than 5 MB.");
  const name = "uploads/" + randomUUID().replaceAll("-", "") + "." + ext;
  fs.mkdirSync("uploads", { recursive: true });
  fs.writeFileSync(name, bytes, { flag: "wx" });
  return name;
}
export function localEditor() {
  return {
    name: "portfolio-local-editor",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use("/__portfolio", async (req, res) => {
        res.setHeader("Content-Type", "application/json");
        res.setHeader("Cache-Control", "no-store");
        function reply(status, body) {
          res.statusCode = status;
          res.end(JSON.stringify(body));
        }
        const host = req.headers.host;
        if (
          !/^(localhost|127\.0\.0\.1):\d+$/.test(host) ||
          !["127.0.0.1", "::1", "::ffff:127.0.0.1"].includes(req.socket.remoteAddress) ||
          req.headers.origin !== "http://" + host ||
          req.method !== "POST" ||
          req.headers["content-type"] !== "application/json" ||
          req.headers["x-portfolio"] !== "save"
        ) {
          return reply(403, { error: "Save is only available from the local portfolio editor." });
        }
        try {
          let size = 0;
          const parts = [];
          for await (const part of req) {
            size += part.length;
            if (size > 32 * 1024 * 1024)
              return reply(413, { error: "Save fewer uploads at once (32 MB per request)." });
            parts.push(part);
          }
          const { data, previous } = JSON.parse(Buffer.concat(parts).toString("utf8"));
          const current = readContent();
          if (JSON.stringify(current) !== JSON.stringify(previous))
            return reply(409, {
              error: "The project has changed in another window. Refresh before editing again.",
            });
          const problem = validate(data, current);
          if (problem) return reply(400, { error: problem.message });
          data.profile.photo = storeUpload(data.profile.photo);
          data.profile.resume = storeUpload(data.profile.resume);
          for (const project of data.projects.items) project.image = storeUpload(project.image);
          fs.writeFileSync(filename + ".tmp", JSON.stringify(data, null, 2) + "\n");
          fs.renameSync(filename + ".tmp", filename);
          reply(200, data);
        } catch (err) {
          console.error(err.message);
          reply(400, { error: "Save failed. Check upload formats and project folder permissions." });
        }
      });
    },
  };
}

// Only copy media referenced by the saved portfolio into the public build.
export function portfolioUploads() {
  return {
    name: "portfolio-uploads",
    apply: "build",
    buildStart() {
      const { profile, projects } = readContent();
      const paths = new Set([profile.photo, profile.resume, ...projects.items.map((p) => p.image)]);
      for (const fileName of paths) {
        if (/^uploads\/[a-f0-9]{32}\.(jpg|png|webp|pdf)$/.test(fileName)) {
          this.emitFile({ type: "asset", fileName, source: fs.readFileSync(fileName) });
        }
      }
    },
  };
}
