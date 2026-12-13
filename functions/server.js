const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.json({
    message: "My Career Jobs API is running!",
  });
});

app.get("/api/jobs", async (req, res) => {
  try {
    const appId = process.env.ADZUNA_APP_ID;
    const appKey = process.env.ADZUNA_APP_KEY;

    if (!appId || !appKey) {
      return res.status(500).json({
        error: "Adzuna credentials are missing.",
      });
    }

    const keyword = String(
      req.query.what || "software developer"
    ).slice(0, 100);

    const location = String(
      req.query.where || "India"
    ).slice(0, 100);

    const page = Math.max(
      1,
      Math.min(Number(req.query.page) || 1, 10)
    );

    const url = new URL(
      `https://api.adzuna.com/v1/api/jobs/in/search/${page}`
    );

    url.searchParams.set("app_id", appId);
    url.searchParams.set("app_key", appKey);
    url.searchParams.set("what", keyword);
    url.searchParams.set("where", location);
    url.searchParams.set("results_per_page", "20");
    url.searchParams.set("content-type", "application/json");

    const response = await fetch(url);

    if (!response.ok) {
      return res.status(502).json({
        error: "Adzuna could not provide job listings.",
      });
    }

    const data = await response.json();

    const jobs = (data.results || []).map((job) => ({
      id: String(job.id),
      title: job.title || "Untitled job",
      company: job.company?.display_name || "Unknown company",
      location: job.location?.display_name || "Location not specified",
      description: job.description || "",
      salaryMin: job.salary_min ?? null,
      salaryMax: job.salary_max ?? null,
      created: job.created || null,
      redirectUrl: job.redirect_url || "",
      contractType: job.contract_type || "",
      category: job.category?.label || "",
    }));

    res.json({
      total: data.count || 0,
      jobs,
    });

  } catch (error) {
    console.error("Job search error:", error);

    res.status(500).json({
      error: "Unable to search jobs right now.",
    });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`My Career API running on port ${PORT}`);
});