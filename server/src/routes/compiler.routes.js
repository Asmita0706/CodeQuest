
import express from "express";

const router = express.Router();

const LANGUAGE_IDS = {
  java: 62,
  python: 71,
  cpp: 54
};

router.post("/run", async (req, res) => {
  try {
    const { sourceCode, language, stdin = "" } = req.body;

    if (!sourceCode || !language) {
      return res.status(400).json({
        success: false,
        message: "Source code and language are required"
      });
    }

    const languageId = LANGUAGE_IDS[language];

    if (!languageId) {
      return res.status(400).json({
        success: false,
        message: "Unsupported programming language"
      });
    }

    const baseUrl = (
      process.env.JUDGE0_URL || "https://ce.judge0.com"
    ).replace(/\/$/, "");

    const submissionResponse = await fetch(
      `${baseUrl}/submissions?base64_encoded=false&wait=false`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source_code: sourceCode,
          language_id: languageId,
          stdin,
          cpu_time_limit: 2,
          wall_time_limit: 5,
          memory_limit: 128000
        })
      }
    );

    const submission = await submissionResponse.json();

    if (!submissionResponse.ok || !submission.token) {
      return res.status(502).json({
        success: false,
        message: submission.error || "Compiler submission failed"
      });
    }

    let result;

    for (let attempt = 0; attempt < 15; attempt++) {
      await new Promise(resolve => setTimeout(resolve, 1000));

      const resultResponse = await fetch(
        `${baseUrl}/submissions/${submission.token}?base64_encoded=false`,
      );

      result = await resultResponse.json();

      if (!resultResponse.ok) {
        throw new Error("Could not retrieve execution result");
      }

      if (result.status?.id > 2) break;
    }

    if (!result || result.status?.id <= 2) {
      return res.status(202).json({
        success: true,
        pending: true,
        message: "Code is still processing. Please try again."
      });
    }

    res.json({
      success: true,
      output: result.stdout || "",
      error: result.stderr || result.compile_output || "",
      status: result.status?.description || "Unknown",
      executionTime: result.time,
      memory: result.memory
    });

  } catch (error) {
    console.error("Compiler error:", error);

    res.status(500).json({
      success: false,
      message: "Compiler service unavailable"
    });
  }
});

export default router;
