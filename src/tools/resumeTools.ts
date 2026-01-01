import { z } from 'zod';
import { ResumeParser } from '../lib/parser.js';
import { ResumeScorer } from '../lib/scorer.js';
import { SuggestionsGenerator } from '../lib/suggester.js';
import { JobDescription } from '../types.js';
import path from 'path';

const parser = new ResumeParser();
const scorer = new ResumeScorer();
const suggester = new SuggestionsGenerator();

export const parseResumeTool = {
    name: 'parse_resume',
    description: 'Parses a resume file (PDF or text) and extracts structured data including skills, education, and experience.',
    inputSchema: z.object({
        filePath: z.string().describe('Absolute path to the resume file (PDF or txt)'),
    }),
    inputSchemaJson: {
        type: "object",
        properties: {
            filePath: { type: "string", description: "Absolute path to the resume file (PDF or txt)" }
        },
        required: ["filePath"]
    },
    handler: async (args: { filePath: string }) => {
        try {
            const data = await parser.parseFile(args.filePath);
            return {
                content: [{ type: 'text', text: JSON.stringify(data, null, 2) }]
            };
        } catch (error: any) {
            return {
                content: [{ type: 'text', text: `Error parsing resume: ${error.message}` }],
                isError: true
            };
        }
    }
};

export const scoreResumeTool = {
    name: 'score_resume',
    description: 'Scores a resume against a job description and provides detailed feedback.',
    inputSchema: z.object({
        resumeText: z.string().describe('The full text content of the resume'),
        resumeSkills: z.array(z.string()).describe('List of skills extracted from the resume'),
        jobTitle: z.string().describe('Job title for the position'),
        jobDescription: z.string().describe('Full job description text'),
        requiredSkills: z.array(z.string()).describe('List of required skills for the job'),
        keywords: z.array(z.string()).describe('Important keywords to look for'),
    }),
    inputSchemaJson: {
        type: "object",
        properties: {
            resumeText: { type: "string", description: "The full text content of the resume" },
            resumeSkills: { type: "array", items: { type: "string" }, description: "List of skills extracted from the resume" },
            jobTitle: { type: "string", description: "Job title for the position" },
            jobDescription: { type: "string", description: "Full job description text" },
            requiredSkills: { type: "array", items: { type: "string" }, description: "List of required skills for the job" },
            keywords: { type: "array", items: { type: "string" }, description: "Important keywords to look for" }
        },
        required: ["resumeText", "resumeSkills", "jobTitle", "jobDescription", "requiredSkills", "keywords"]
    },
    handler: async (args: any) => {
        const resumeData = {
            text: args.resumeText,
            skills: args.resumeSkills,
            education: [], // simplified for scoring tool input
            experience: []
        } as any;

        const jobData: JobDescription = {
            title: args.jobTitle,
            description: args.jobDescription,
            requiredSkills: args.requiredSkills,
            keywords: args.keywords
        };

        const result = scorer.score(resumeData, jobData);
        const suggestions = suggester.generate(result);

        return {
            content: [{ type: 'text', text: JSON.stringify({ score: result, suggestions }, null, 2) }]
        };
    }
};
