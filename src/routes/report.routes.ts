import { Router } from "express";

import {
  showHomePage,
  generateReport,
} from "../controllers/report.controller";

const router = Router();

router.get("/", showHomePage);
router.post("/generate-report", generateReport);

export default router;