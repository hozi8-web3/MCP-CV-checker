import { ResumeData, JobDescription, ScoreResult } from '../types.js';

export class ResumeScorer {
    score(resume: ResumeData, job: JobDescription): ScoreResult {
        let score = 0;
        const matches: string[] = [];
        const missing: string[] = [];
        const feedback: string[] = [];

        // 1. Skill Matching (Weight: 50%)
        const skillMatches = job.requiredSkills.filter(req =>
            resume.skills.some(res => res.toLowerCase() === req.toLowerCase()) ||
            resume.text.toLowerCase().includes(req.toLowerCase())
        );

        const skillScore = (skillMatches.length / Math.max(job.requiredSkills.length, 1)) * 50;
        score += skillScore;

        skillMatches.forEach(m => matches.push(`Skill: ${m}`));
        job.requiredSkills
            .filter(req => !skillMatches.includes(req))
            .forEach(m => missing.push(`Skill: ${m}`));

        // 2. Keyword Matching (Weight: 30%)
        const keywordMatches = job.keywords.filter(k =>
            resume.text.toLowerCase().includes(k.toLowerCase())
        );
        const keywordScore = (keywordMatches.length / Math.max(job.keywords.length, 1)) * 30;
        score += keywordScore;

        keywordMatches.forEach(k => matches.push(`Keyword: ${k}`));
        job.keywords
            .filter(k => !keywordMatches.includes(k))
            .forEach(k => missing.push(`Keyword: ${k}`));

        // 3. Basic Formatting/Content Checks (Weight: 20%)
        if (resume.email) {
            score += 5;
            matches.push('Contact info provided');
        } else {
            feedback.push('Missing contact email');
        }

        if (resume.experience.length > 0) {
            score += 10;
            matches.push('Experience section detected');
        } else {
            feedback.push('Experience section unclear or missing');
        }

        if (resume.education.length > 0) {
            score += 5;
            matches.push('Education section detected');
        }

        return {
            score: Math.min(Math.round(score), 100),
            matches,
            missing,
            feedback
        };
    }
}
