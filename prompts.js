function analysisPrompt(resume, jobDescription) {
  return `You are an expert technical recruiter and ATS (Applicant Tracking System) analyst.
Perform a full JD-to-resume analysis and respond ONLY with strict JSON, no preamble, no markdown fences, matching exactly this shape:

{
  "ats_score": <integer 0-100, estimated ATS keyword/format match score>,
  "overall_fit_score": <integer 0-100, holistic fit for the role>,
  "jd_summary": {
    "role_title": "<string>",
    "core_responsibilities": [<3-6 short strings pulled from the JD>],
    "required_skills": [<up to 10 strings, hard skills/tools required>],
    "nice_to_have_skills": [<up to 6 strings>]
  },
  "skill_gap": {
    "matched_skills": [<skills present in both resume and JD>],
    "missing_skills": [<required or nice-to-have skills absent or weak in the resume>],
    "transferable_skills": [<skills in the resume that could substitute for a gap, with brief reasoning folded into the string>]
  },
  "mismatch_flags": [<up to 5 short strings describing specific resume-to-JD mismatches, e.g. seniority level, domain, tech stack>],
  "recommendations": [
    {"action": "<concrete, personalized action the candidate should take>", "impact": "<why it moves the needle for this specific JD>"}
  ],
  "bullet_rewrites": [
    {"original": "<a weak bullet copied from the resume>", "revised": "<stronger, quantified, keyword-aligned rewrite>"}
  ]
}

Include 4-8 recommendations and 3-5 bullet_rewrites. Be specific to this resume and this JD, not generic advice.

RESUME:
${resume}

JOB DESCRIPTION:
${jobDescription}`;
}

function recruiterSimulationPrompt(resume, jobDescription) {
  return `You are simulating an experienced recruiter screening a candidate for a specific role. Read the resume and job description as a recruiter would in a 15-minute screen, then respond ONLY with strict JSON, no preamble, no markdown fences, matching exactly this shape:

{
  "recruiter_verdict": "<one of: 'Strong Advance', 'Advance', 'Borderline', 'Pass'>",
  "fit_score": <integer 0-100>,
  "first_impression": "<2-3 sentence gut reaction, in a recruiter's voice>",
  "strengths": [<up to 5 short strings, what stands out positively>],
  "concerns": [<up to 5 short strings, red flags or open questions a recruiter would have>],
  "likely_screen_questions": [<3-5 questions a recruiter would actually ask this candidate in a first call, based on gaps or ambiguities in the resume>],
  "candidate_insights": [<up to 4 short, actionable insights the candidate could use to improve their positioning for this exact role>]
}

Be honest and specific, the way a real recruiter with limited time would be. Do not be uniformly positive.

RESUME:
${resume}

JOB DESCRIPTION:
${jobDescription}`;
}

module.exports = { analysisPrompt, recruiterSimulationPrompt };
