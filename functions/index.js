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

// Secure MY CAREER skill assessments and certification.
const { onCall: onCallable, HttpsError: CallableError } = require("firebase-functions/https");
const adminSdk = require("firebase-admin");
if (!adminSdk.apps.length) adminSdk.initializeApp();
const assessmentDb = adminSdk.firestore();

const skillAssessments = {
  "python-beginner": {
    title: "Python Programming", level: "Beginner", passMark: 60, durationMinutes: 20,
    questions: [
      { id: "py1", prompt: "Which keyword defines a function in Python?", options: ["function", "def", "fun", "define"], answer: 1 },
      { id: "py2", prompt: "Which data type stores True or False?", options: ["int", "str", "bool", "list"], answer: 2 },
      { id: "py3", prompt: "What does len([1, 2, 3]) return?", options: ["2", "3", "4", "6"], answer: 1 },
      { id: "py4", prompt: "Which symbol starts a comment in Python?", options: ["//", "<!--", "#", "/*"], answer: 2 },
      { id: "py5", prompt: "Which collection is ordered and changeable?", options: ["tuple", "list", "set", "frozenset"], answer: 1 },
    ],
  },
  "web-development-beginner": {
    title: "Web Development", level: "Beginner", passMark: 60, durationMinutes: 20,
    questions: [
      { id: "web1", prompt: "What does HTML stand for?", options: ["HyperText Markup Language", "HighText Machine Language", "HyperTool Multi Language", "HomeText Markup Language"], answer: 0 },
      { id: "web2", prompt: "Which tag creates the largest standard heading?", options: ["<head>", "<h6>", "<h1>", "<header>"], answer: 2 },
      { id: "web3", prompt: "Which CSS property changes text color?", options: ["font-style", "color", "background", "text-size"], answer: 1 },
      { id: "web4", prompt: "Which language adds interactivity to web pages?", options: ["SQL", "HTML", "CSS", "JavaScript"], answer: 3 },
      { id: "web5", prompt: "Which HTML element creates a hyperlink?", options: ["<link>", "<a>", "<href>", "<url>"], answer: 1 },
    ],
  },
};

function verifiedStudent(request) {
  if (!request.auth) throw new CallableError("unauthenticated", "Please sign in.");
  if (request.auth.token.email_verified !== true) {
    throw new CallableError("permission-denied", "Verify your email before taking assessments.");
  }
  return request.auth.uid;
}

function verifiedAdmin(request) {
  const uid = verifiedStudent(request);
  if (request.auth.token.admin !== true) {
    throw new CallableError("permission-denied", "Admin access is required.");
  }
  return uid;
}

exports.startSkillAssessment = onCallable(async (request) => {
  const uid = verifiedStudent(request);
  const assessmentId = String(request.data?.assessmentId || "");
  const assessment = skillAssessments[assessmentId];
  if (!assessment) throw new CallableError("not-found", "Assessment not found.");

  const shuffled = [...assessment.questions].sort(() => Math.random() - 0.5);
  const questions = shuffled.map(({ id, prompt, options }) => ({ id, prompt, options }));
  const now = adminSdk.firestore.Timestamp.now();
  const expiresAt = adminSdk.firestore.Timestamp.fromMillis(now.toMillis() + assessment.durationMinutes * 60 * 1000);
  const attemptRef = assessmentDb.collection("assessmentAttempts").doc();
  await attemptRef.create({
    uid, assessmentId, questionIds: questions.map((q) => q.id),
    startedAt: now, expiresAt, status: "in_progress",
  });
  return {
    attemptId: attemptRef.id, title: assessment.title, level: assessment.level,
    passMark: assessment.passMark, durationMinutes: assessment.durationMinutes, questions,
  };
});

exports.submitSkillAssessment = onCallable(async (request) => {
  const uid = verifiedStudent(request);
  const attemptId = String(request.data?.attemptId || "");
  const answers = request.data?.answers;
  if (!attemptId || !answers || typeof answers !== "object" || Array.isArray(answers)) {
    throw new CallableError("invalid-argument", "A valid attempt and answers are required.");
  }

  const attemptRef = assessmentDb.collection("assessmentAttempts").doc(attemptId);
  const result = await assessmentDb.runTransaction(async (tx) => {
    const snap = await tx.get(attemptRef);
    if (!snap.exists) throw new CallableError("not-found", "Assessment attempt not found.");
    const attempt = snap.data();
    if (attempt.uid !== uid) throw new CallableError("permission-denied", "This attempt belongs to another student.");
    if (attempt.status !== "in_progress") throw new CallableError("failed-precondition", "This attempt has already been submitted.");
    const assessment = skillAssessments[attempt.assessmentId];
    if (!assessment) throw new CallableError("not-found", "Assessment is no longer available.");
    if (adminSdk.firestore.Timestamp.now().toMillis() > attempt.expiresAt.toMillis()) {
      throw new CallableError("deadline-exceeded", "The assessment time has expired.");
    }
    const allowed = new Set(attempt.questionIds);
    if (Object.keys(answers).some((id) => !allowed.has(id))) {
      throw new CallableError("invalid-argument", "Unexpected answer supplied.");
    }
    const questionMap = new Map(assessment.questions.map((q) => [q.id, q]));
    let correct = 0;
    for (const id of attempt.questionIds) {
      if (Number.isInteger(answers[id]) && answers[id] === questionMap.get(id)?.answer) correct += 1;
    }
    const score = Math.round((correct / attempt.questionIds.length) * 100);
    const outcome = {
      uid, assessmentId: attempt.assessmentId, title: assessment.title,
      level: assessment.level, score, correct, total: attempt.questionIds.length,
      passMark: assessment.passMark, status: score >= assessment.passMark ? "passed" : "failed",
      completedAt: adminSdk.firestore.FieldValue.serverTimestamp(),
    };
    tx.update(attemptRef, { status: "submitted", outcome });
    const resultRef = assessmentDb.collection("assessmentResults").doc();
    tx.create(resultRef, outcome);
    return { ...outcome, resultId: resultRef.id };
  });

  let certificateId = null;
  if (result.status === "passed") {
    const profile = await assessmentDb.collection("users").doc(uid).get();
    const studentName = profile.exists ? (profile.data().name || "Student") : "Student";
    const certificateRef = assessmentDb.collection("certificates").doc();
    await certificateRef.create({
      uid, studentName, assessmentId: result.assessmentId, courseName: result.title,
      level: result.level, score: result.score,
      issuedAt: adminSdk.firestore.FieldValue.serverTimestamp(), status: "valid",
    });
    certificateId = certificateRef.id;
  }
  return { ...result, certificateId };
});

exports.submitSkillProject = onCallable(async (request) => {
  const uid = verifiedStudent(request);
  const projectId = String(request.data?.projectId || "").trim();
  const title = String(request.data?.title || "").trim().slice(0, 120);
  const description = String(request.data?.description || "").trim().slice(0, 2000);
  const repositoryUrl = String(request.data?.repositoryUrl || "").trim().slice(0, 500);
  if (!projectId || !title || (!description && !repositoryUrl)) {
    throw new CallableError("invalid-argument", "Project title and a description or repository link are required.");
  }
  if (repositoryUrl && !/^https:\/\/(github\.com|gitlab\.com)\/[\w.-]+\/[\w.-]+/.test(repositoryUrl)) {
    throw new CallableError("invalid-argument", "Use a valid GitHub or GitLab repository URL.");
  }
  const ref = await assessmentDb.collection("projectSubmissions").add({
    uid, projectId, title, description, repositoryUrl, status: "under_review",
    submittedAt: adminSdk.firestore.FieldValue.serverTimestamp(),
  });
  return { submissionId: ref.id, status: "under_review" };
});

exports.reviewSkillProject = onCallable(async (request) => {
  const reviewerUid = verifiedAdmin(request);
  const submissionId = String(request.data?.submissionId || "");
  const decision = String(request.data?.decision || "");
  const feedback = String(request.data?.feedback || "").trim().slice(0, 2000);
  if (!submissionId || !["passed", "needs_revision"].includes(decision)) {
    throw new CallableError("invalid-argument", "A valid submission and review decision are required.");
  }
  const ref = assessmentDb.collection("projectSubmissions").doc(submissionId);
  const submissionSnap = await ref.get();
  if (!submissionSnap.exists) throw new CallableError("not-found", "Project submission not found.");
  if (submissionSnap.data().status !== "under_review") {
    throw new CallableError("failed-precondition", "This submission has already been reviewed.");
  }
  await ref.update({
    status: decision, feedback, reviewedBy: reviewerUid,
    reviewedAt: adminSdk.firestore.FieldValue.serverTimestamp(),
  });

  let certificateId = null;
  if (decision === "passed") {
    const submission = submissionSnap.data();
    const profile = await assessmentDb.collection("users").doc(submission.uid).get();
    const certificateRef = assessmentDb.collection("certificates").doc();
    await certificateRef.create({
      uid: submission.uid,
      studentName: profile.exists ? (profile.data().name || "Student") : "Student",
      assessmentId: submission.projectId,
      courseName: submission.title,
      level: "Project",
      score: null,
      issuedAt: adminSdk.firestore.FieldValue.serverTimestamp(),
      status: "valid",
    });
    certificateId = certificateRef.id;
  }
  return { submissionId, status: decision, certificateId };
});

exports.verifySkillCertificate = onRequest(async (req, res) => {
  cors(req, res, async () => {
    if (req.method !== "GET") return res.status(405).json({ error: "Method not allowed" });
    const certificateId = String(req.query.id || "").trim();
    if (!certificateId || !/^[A-Za-z0-9_-]{10,40}$/.test(certificateId)) {
      return res.status(400).json({ valid: false, error: "Invalid certificate ID." });
    }
    try {
      const snap = await assessmentDb.collection("certificates").doc(certificateId).get();
      if (!snap.exists || snap.data().status !== "valid") {
        return res.status(404).json({ valid: false, error: "Certificate not found or revoked." });
      }
      const data = snap.data();
      return res.status(200).json({
        valid: true, certificateId, studentName: data.studentName,
        courseName: data.courseName, level: data.level, score: data.score,
        issuedAt: data.issuedAt?.toDate?.().toISOString() || null,
        issuer: "MY CAREER STUDENT • ATSADALT",
      });
    } catch (error) {
      logger.error("Certificate verification failed", error);
      return res.status(500).json({ valid: false, error: "Verification is temporarily unavailable." });
    }
  });
});
