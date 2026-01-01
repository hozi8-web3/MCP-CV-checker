import fs from 'fs/promises';
// @ts-ignore
import pdf from 'pdf-parse';
import { ResumeData } from '../types.js';

export class ResumeParser {
    async parseFile(filePath: string): Promise<ResumeData> {
        const buffer = await fs.readFile(filePath);
        let text = '';

        if (filePath.toLowerCase().endsWith('.pdf')) {
            const data = await pdf(buffer);
            text = data.text;
        } else {
            text = buffer.toString('utf-8');
        }

        return this.extractInfo(text);
    }

    private extractInfo(text: string): ResumeData {
        // Basic regex-based extraction (can be improved with LLMs or more complex NLP later)
        const emailRegex = /([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9_-]+)/;
        const phoneRegex = /(\+?(\d{1,3})?[-. ]?)?(\(?\d{3}\)?[-. ]?)?\d{3}[-. ]?\d{4}/;

        const emailMatch = text.match(emailRegex);
        const phoneMatch = text.match(phoneRegex);

        // Simple heuristic for extraction
        const skills = this.extractSkills(text);
        const education = this.extractSection(text, ['Education', 'Academic Background']);
        const experience = this.extractSection(text, ['Experience', 'Work History', 'Employment']);

        return {
            text,
            email: emailMatch ? emailMatch[0] : undefined,
            phone: phoneMatch ? phoneMatch[0] : undefined,
            skills,
            education,
            experience
        };
    }

    private extractSkills(text: string): string[] {
        // In a real world scenario, we'd check against a massive DB of skills.
        // Here we'll look for a "Skills" section and split by commas/newlines, 
        // or just return a placeholder logic for common tech keywords found in the text.
        const commonTech = [
            'JavaScript', 'TypeScript', 'Python', 'Node.js', 'React', 'Java', 'C++', 'AWS', 'Docker',
            'Kubernetes', 'SQL', 'NoSQL', 'Git', 'CI/CD', 'Agile', 'HTML', 'CSS'
        ];

        return commonTech.filter(skill => new RegExp(`\\b${skill}\\b`, 'i').test(text));
    }

    private extractSection(text: string, headers: string[]): string[] {
        // Very naive section extractor
        const lines = text.split('\n');
        const extracted: string[] = [];
        let capturing = false;

        for (const line of lines) {
            if (headers.some(h => line.toLowerCase().includes(h.toLowerCase()) && line.length < 50)) {
                capturing = true;
                continue;
            }
            // Stop capturing if we hit another likely header (short line, empty lines around it - heuristic)
            if (capturing && line.trim().length > 0) {
                // Here we'd need more sophisticated logic to know when the section ends.
                // For now, let's just grab a chunk of lines or until a blank line sequence
                extracted.push(line.trim());
            }
            if (capturing && extracted.length > 10) {
                // Limit capture for this simple version
                capturing = false;
            }
        }
        return extracted;
    }
}
