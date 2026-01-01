import { ScoreResult, Suggestion } from '../types.js';

export class SuggestionsGenerator {
    generate(scoreResult: ScoreResult): Suggestion[] {
        const suggestions: Suggestion[] = [];

        // 1. Missing Skills
        if (scoreResult.missing.length > 0) {
            const missingSkills = scoreResult.missing.filter(m => m.startsWith('Skill:'));
            if (missingSkills.length > 0) {
                suggestions.push({
                    category: 'content',
                    suggestion: `Consider adding the following missing skills if applicable: ${missingSkills.map(s => s.replace('Skill: ', '')).join(', ')}.`,
                    impact: 'high'
                });
            }

            const missingKeywords = scoreResult.missing.filter(m => m.startsWith('Keyword:'));
            if (missingKeywords.length > 0) {
                suggestions.push({
                    category: 'keywords',
                    suggestion: `Try to incorporate these keywords from the job description: ${missingKeywords.map(k => k.replace('Keyword: ', '')).join(', ')}.`,
                    impact: 'medium'
                });
            }
        }

        // 2. Formatting/Structure
        if (scoreResult.feedback.length > 0) {
            scoreResult.feedback.forEach(f => {
                suggestions.push({
                    category: 'formatting',
                    suggestion: f,
                    impact: 'high'
                });
            });
        }

        // 3. General Best Practices (Static for now)
        if (scoreResult.score < 70) {
            suggestions.push({
                category: 'formatting',
                suggestion: 'Ensure your resume is tailored specifically to the job description provided.',
                impact: 'medium'
            });
        }

        return suggestions;
    }
}
