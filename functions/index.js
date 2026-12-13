const { setGlobalOptions } = require("firebase-functions");
const { onRequest } = require("firebase-functions/https");
const logger = require("firebase-functions/logger");

const cors = require("cors")({ origin: true });

setGlobalOptions({ maxInstances: 5 });

exports.getAdzunaJobs = onRequest(
  {
    secrets: ["ADZUNA_APP_ID", "ADZUNA_APP_KEY"],
    timeoutSeconds: 30,
  },
  (req, res) => {
    cors(req, res, async () => {
      if (req.method !== "GET") {
        return res.status(405).json({
          error: "Method not allowed",
        });
      }

      try {
        const appId = process.env.ADZUNA_APP_ID;
        const appKey = process.env.ADZUNA_APP_KEY;

        if (!appId || !appKey) {
          return res.status(500).json({
            error: "Adzuna API credentials are not configured.",
          });
        }

        const keyword = String(req.query.what || "software developer")
          .trim()
          .slice(0, 100);

        const location = String(req.query.where || "India")
          .trim()
          .slice(0, 100);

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
          logger.error("Adzuna API error", {
            status: response.status,
          });

          return res.status(502).json({
            error: "Unable to retrieve jobs right now.",
          });
        }

        const data = await response.json();

        const jobs = (data.results || []).map((job) => ({
          id: String(job.id),
          title: job.title || "Untitled job",
          company: job.company?.display_name || "Company not specified",
          location: job.location?.display_name || "Location not specified",
          description: job.description || "",
          salaryMin: job.salary_min ?? null,
          salaryMax: job.salary_max ?? null,
          created: job.created || null,
          redirectUrl: job.redirect_url || "",
          contractType: job.contract_type || "",
          category: job.category?.label || "",
        }));

        return res.status(200).json({
          total: data.count || 0,
          jobs,
        });
      } catch (error) {
        logger.error("Job search failed", error);

        return res.status(500).json({
          error: "Something went wrong while searching for jobs.",
        });
      }
    });
  }
);