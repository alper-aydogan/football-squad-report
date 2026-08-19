import fs from "fs/promises";
import path from "path";
import * as ExcelJS from "exceljs";
import { SquadReport } from "../types/report.types";

const REPORTS_DIR = path.join(process.cwd(), "public", "reports");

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

export const createExcelReport = async (report: SquadReport) => {
  await fs.mkdir(REPORTS_DIR, {
    recursive: true,
  });

  const workbook = new ExcelJS.Workbook();

  workbook.creator = "football-squad-report";
  workbook.created = new Date();

  const summarySheet = workbook.addWorksheet("Özet");
  const playersSheet = workbook.addWorksheet("Oyuncular");
  const positionSheet = workbook.addWorksheet("Pozisyonlar");
  const nationalitySheet = workbook.addWorksheet("Uyruklar");

  summarySheet.columns = [
    { header: "Alan", key: "label", width: 28 },
    { header: "Değer", key: "value", width: 28 },
  ];

  summarySheet.addRows([
    { label: "Takım", value: report.teamName },
    { label: "Oluşturulma Zamanı", value: report.generatedAt },
    { label: "Toplam Oyuncu", value: report.totalPlayers },
    { label: "Yerli Oyuncu", value: report.localPlayers },
    { label: "Yabancı Oyuncu", value: report.foreignPlayers },
    { label: "Yaş Ortalaması", value: report.averageAge ?? "-" },
    { label: "Boy Ortalaması (cm)", value: report.averageHeightCm ?? "-" },
  ]);

  playersSheet.columns = [
    { header: "No", key: "number", width: 10 },
    { header: "Oyuncu", key: "name", width: 28 },
    { header: "Pozisyon", key: "position", width: 18 },
    { header: "Uyruk", key: "nationality", width: 24 },
    { header: "Doğum Tarihi", key: "birthDate", width: 18 },
    { header: "Yaş", key: "age", width: 10 },
    { header: "Boy (cm)", key: "heightCm", width: 12 },
  ];

  playersSheet.addRows(
    report.players.map((player) => ({
      number: player.number,
      name: player.name,
      position: player.position,
      nationality: player.nationality,
      birthDate: player.birthDate ?? "-",
      age: player.age ?? "-",
      heightCm: player.heightCm ?? "-",
    })),
  );

  positionSheet.columns = [
    { header: "Pozisyon", key: "position", width: 24 },
    { header: "Oyuncu Sayısı", key: "count", width: 18 },
  ];

  positionSheet.addRows(report.positionSummary);

  nationalitySheet.columns = [
    { header: "Uyruk", key: "nationality", width: 28 },
    { header: "Oyuncu Sayısı", key: "count", width: 18 },
  ];

  nationalitySheet.addRows(report.nationalitySummary);

  [summarySheet, playersSheet, positionSheet, nationalitySheet].forEach(
    (sheet) => {
      sheet.getRow(1).font = {
        bold: true,
        color: { argb: "FFFFFFFF" },
      };

      sheet.getRow(1).fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FF2563EB" },
      };

      sheet.getRow(1).alignment = {
        vertical: "middle",
        horizontal: "center",
      };
    },
  );

  const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
  const fileName = `${createSafeFileName(report.teamName)}-squad-report-${timestamp}.xlsx`;
  const filePath = path.join(REPORTS_DIR, fileName);

  await workbook.xlsx.writeFile(filePath);

  return {
    fileName,
    url: `/reports/${fileName}`,
  };
};