import * as cheerio from "cheerio";

import { Player } from "../types/report.types";

const WIKIPEDIA_BASE_URL = "https://en.wikipedia.org/wiki";

const cleanText = (value: string) => {
  return value.replace(/\s+/g, " ").trim();
};

const buildWikipediaUrl = (pageTitle: string) => {
  return `${WIKIPEDIA_BASE_URL}/${encodeURIComponent(pageTitle)}`;
};

export const fetchSquadPlayers = async (pageTitle: string): Promise<Player[]> => {
  const url = buildWikipediaUrl(pageTitle);

  const response = await fetch(url, {
    headers: {
      "User-Agent":
        "football-squad-report/1.0 (learning project; contact: example@example.com)",
    },
  });

  if (!response.ok) {
    throw new Error(`Wikipedia isteği başarısız oldu: ${response.status}`);
  }

  const html = await response.text();
  const $ = cheerio.load(html);

  const players: Player[] = [];

  $("table.wikitable").each((_tableIndex, table) => {
    const headers = $(table)
      .find("tr")
      .first()
      .find("th")
      .map((_index, element) => cleanText($(element).text()).toLowerCase())
      .get();

    const hasSquadColumns =
      headers.some((header) => header.includes("no")) &&
      headers.some((header) => header.includes("pos")) &&
      headers.some((header) => header.includes("player"));

    if (!hasSquadColumns) {
      return;
    }

    $(table)
      .find("tr")
      .slice(1)
      .each((_rowIndex, row) => {
        const cells = $(row).find("td");

        if (cells.length < 3) {
          return;
        }

        const number = cleanText($(cells[0]).text());
        const position = cleanText($(cells[1]).text());
        const nationality =
          cleanText($(cells[2]).find("a").attr("title") || $(cells[2]).text()) ||
          "Unknown";
        const name = cleanText($(cells[3]).text());

        if (!name || !position) {
          return;
        }

        players.push({
          number,
          name,
          position,
          nationality,
          birthDate: null,
          age: null,
          heightCm: null,
        });
      });
  });

  return players;
};