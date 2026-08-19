import { Request, Response } from "express";

import { createExcelReport } from "../services/excel.service";
import { createPdfReport } from "../services/pdf.service";
import { runSquadAnalysis } from "../services/isolate.service";
import { fetchSquadPlayers } from "../services/squad.service";
export const showHomePage = (_req: Request, res: Response) => {
  res.render("home", {
    pageTitle: "Football Squad Report",
  });
};

export const generateReport = async (req: Request, res: Response) => {
  try {
    const { teamName, wikiPageTitle } = req.body;

    console.log("1 - Form verisi geldi", { teamName, wikiPageTitle });

    const players = await fetchSquadPlayers(wikiPageTitle);
    console.log("2 - Oyuncular çekildi", players.length);

    const report = await runSquadAnalysis(players, teamName);
    console.log("3 - Analiz tamamlandı", report.totalPlayers);

    const pdf = await createPdfReport(report);
    console.log("4 - PDF oluşturuldu", pdf.url);

    const excel = await createExcelReport(report);
    console.log("5 - Excel oluşturuldu", excel.url);

    res.render("result", {
      pageTitle: "Rapor Sonucu",
      teamName,
      pdfUrl: pdf.url,
      excelUrl: excel.url,
      playerCount: report.totalPlayers,
    });
  } catch (error) {
    console.error("Rapor oluşturma hatası:", error);

    res.render("result", {
      pageTitle: "Hata",
      teamName: "Bilinmiyor",
      pdfUrl: null,
      excelUrl: null,
      playerCount: 0,
      errorMessage: error instanceof Error ? error.message : "Bilinmeyen hata",
    });
  }
};