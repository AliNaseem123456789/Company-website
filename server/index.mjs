import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import multer from "multer";
import nodemailer from "nodemailer";
import { z } from "zod";

const PORT = Number.parseInt(process.env.PORT ?? "8081", 10);

const CORS_ORIGIN = process.env.CORS_ORIGIN ?? "http://localhost:8080";
const MAIL_TO = process.env.MAIL_TO ?? "cs@3spros.com";

const MAX_RESUME_BYTES = Number.parseInt(process.env.MAX_RESUME_BYTES ?? "5242880", 10); // 5MB

const app = express();
app.disable("x-powered-by");

app.use(
  helmet({
    contentSecurityPolicy: false,
  })
);

app.use(
  cors({
    origin: CORS_ORIGIN === "*" ? true : CORS_ORIGIN,
    credentials: true,
  })
);

app.get("/health", (_req, res) => res.json({ ok: true }));

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
});

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_RESUME_BYTES },
  fileFilter: (_req, file, cb) => {
    const allowedMimeTypes = new Set([
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ]);
    const name = (file.originalname ?? "").toLowerCase();
    const hasAllowedExtension =
      name.endsWith(".pdf") || name.endsWith(".doc") || name.endsWith(".docx");

    if (!allowedMimeTypes.has(file.mimetype) && !hasAllowedExtension) {
      cb(new Error("INVALID_FILE_TYPE"));
      return;
    }
    cb(null, true);
  },
});

const ApplicationSchema = z.object({
  fullName: z.string().trim().min(2, "Full Name is required."),
  email: z.string().trim().email("Valid Email is required."),
  phone: z.string().trim().min(7, "Valid Phone is required."),
  position: z
    .enum([
      "intern-developer",
      "junior-developer",
      "senior-developer",
      "network-it-professional",
    ])
    .default("junior-developer"),
  yearsExperience: z.string().trim().optional().default(""),
  linkedin: z.string().trim().optional().default(""),
  portfolio: z.string().trim().optional().default(""),
  coverLetter: z.string().trim().min(10, "Cover Letter is required."),
  website: z.string().trim().optional().default(""),
});

function requireEnv(name) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required env var: ${name}`);
  return value;
}

function createTransporter() {
  const host = requireEnv("SMTP_HOST");
  const port = Number.parseInt(requireEnv("SMTP_PORT"), 10);
  const user = requireEnv("SMTP_USER");
  const pass = requireEnv("SMTP_PASS");
  const secure = (process.env.SMTP_SECURE ?? "").toLowerCase() === "true" || port === 465;

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });
}

app.post(
  "/api/careers/apply",
  limiter,
  upload.single("resume"),
  async (req, res) => {
    try {
      const parsed = ApplicationSchema.safeParse(req.body ?? {});
      if (!parsed.success) {
        return res.status(400).json({
          ok: false,
          error: parsed.error.issues[0]?.message ?? "Invalid request.",
        });
      }

      const { website, ...data } = parsed.data;

      if (website && website.length > 0) {
        return res.status(400).json({ ok: false, error: "Invalid request." });
      }

      const resume = req.file;
      if (!resume) {
        return res.status(400).json({ ok: false, error: "Resume is required." });
      }

      const timestamp = new Date().toISOString();
      const from = process.env.MAIL_FROM ?? process.env.SMTP_USER ?? "no-reply@3spros.com";

      const subject = `Career Application - ${data.position} - ${data.fullName} - ${timestamp}`;

      const lines = [
        `Timestamp: ${timestamp}`,
        `Full Name: ${data.fullName}`,
        `Email: ${data.email}`,
        `Phone: ${data.phone}`,
        `Position: ${data.position}`,
        `Years of Experience: ${data.yearsExperience || "-"}`,
        `LinkedIn: ${data.linkedin || "-"}`,
        `Portfolio: ${data.portfolio || "-"}`,
        "",
        "Cover Letter:",
        data.coverLetter,
        "",
      ];

      const transporter = createTransporter();
      await transporter.sendMail({
        from,
        to: MAIL_TO,
        replyTo: data.email,
        subject,
        text: lines.join("\n"),
        attachments: [
          {
            filename: resume.originalname || "resume",
            content: resume.buffer,
            contentType: resume.mimetype,
          },
        ],
      });

      return res.json({ ok: true, message: "Application submitted successfully." });
    } catch (err) {
      if (err instanceof multer.MulterError) {
        if (err.code === "LIMIT_FILE_SIZE") {
          return res
            .status(400)
            .json({ ok: false, error: "Resume file is too large." });
        }
      }

      if (err instanceof Error && err.message === "INVALID_FILE_TYPE") {
        return res
          .status(400)
          .json({ ok: false, error: "Resume must be a PDF, DOC, or DOCX file." });
      }

      return res.status(500).json({
        ok: false,
        error: "Unable to submit application at this time.",
      });
    }
  }
);

app.listen(PORT, () => {
  console.log(`Careers API listening on http://localhost:${PORT}`);
});

