export type Player = {
  number: string;
  name: string;
  position: string;
  nationality: string;
  birthDate?: string | null;
  age?: number | null;
  heightCm?: number | null;
};

export type PositionSummary = {
  position: string;
  count: number;
};

export type NationalitySummary = {
  nationality: string;
  count: number;
};

export type SquadReport = {
  teamName: string;
  generatedAt: string;
  totalPlayers: number;
  localPlayers: number;
  foreignPlayers: number;
  averageAge: number | null;
  youngestPlayer: Player | null;
  oldestPlayer: Player | null;
  averageHeightCm: number | null;
  tallestPlayer: Player | null;
  shortestPlayer: Player | null;
  positionSummary: PositionSummary[];
  nationalitySummary: NationalitySummary[];
  players: Player[];
};

export type GeneratedReportFiles = {
  pdfFileName: string;
  excelFileName: string;
  pdfUrl: string;
  excelUrl: string;
};