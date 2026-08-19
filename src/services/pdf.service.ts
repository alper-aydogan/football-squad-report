import fs from "fs/promises";
import path from "path";
import Handlebars from "handlebars";
import puppeteer from "puppeteer";

import { SquadReport } from "../types/report.types";

const REPORTS_DIR = path.join(process.cwd(), "public", "reports");
const TEMPLATE_PATH = path.join(
  process.cwd(),
  "views",
  "templates",
  "squad-report.handlebars",
);

const createSafeFileName = (value: string) => {
  return value
    .toLowerCase()
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
};

export const createPdfReport = async (report: SquadReport) => {
  await fs.mkdir(REPORTS_DIR, {
    recursive: true,
  });

  const templateSource = await fs.readFile(TEMPLATE_PATH, "utf-8");
  const template = Handlebars.compile(templateSource);
  const html = template(report);

  const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
  const fileName = `${createSafeFileName(report.teamName)}-squad-report-${timestamp}.pdf`;
  const filePath = path.join(REPORTS_DIR, fileName);

  const browser = await puppeteer.launch({
    headless: true,
  });

  try {
    const page = await browser.newPage();

    await page.setContent(html);

    await page.pdf({
      path: filePath,
      format: "A4",
      printBackground: true,
      margin: {
        top: "16mm",
        right: "12mm",
        bottom: "16mm",
        left: "12mm",
      },
    });
  } finally {
    await browser.close();
  }

  return {
    fileName,
    url: `/reports/${fileName}`,
  };
};
