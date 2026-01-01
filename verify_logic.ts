import { ResumeParser } from './src/lib/parser.js';
import { ResumeScorer } from './src/lib/scorer.js';
import { SuggestionsGenerator } from './src/lib/suggester.js';
import path from 'path';

// Mock execution
async function run() {
    console.log('--- Starting Verification ---');

    // 1. Mock Resume
    const dummyResumePath = path.resolve('dummy_resume.txt');
    // We will assume this file exists or write it momentarily

    // 2. Parser
    const parser = new ResumeParser();
    // Using a mock string instead of file for this quick test if file missing
    const text = `
    HOZI
    hozi@example.com
    123-456-7890
    
    Skills: JavaScript, TypeScript, Node.js, React
    
    Experience:
    Senior Developer at Tech Corp
    Built amazing things.
  `;

    // We'll bypass file reading for this specific test script to test logic pure
    const resumeData = {
        text,
        email: 'hozi@example.com',
        phone: '123-456-7890',
        skills: ['JavaScript', 'TypeScript', 'Node.js', 'React'],
        education: [],
        experience: ['Senior Developer at Tech Corp']
    };

    console.log('Parsed Data:', resumeData);

    // 3. Scorer
    const scorer = new ResumeScorer();
    const job = {
        title: 'Senior Frontend Engineer',
        description: 'Looking for a React expert.',
        requiredSkills: ['React', 'TypeScript', 'CSS'],
        keywords: ['Frontend', 'UI', 'Performance']
    };

    const scoreResult = scorer.score(resumeData, job);
    console.log('Score Result:', scoreResult);

    // 4. Suggester
    const suggester = new SuggestionsGenerator();
    const suggestions = suggester.generate(scoreResult);
    console.log('Suggestions:', suggestions);

    console.log('--- Verification Complete ---');
}

run().catch(console.error);
