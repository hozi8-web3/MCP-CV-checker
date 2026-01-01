export interface ResumeData {
    text: string;
    email?: string;
    phone?: string;
    skills: string[];
    education: string[];
    experience: string[]; // Raw text blocks or extracted roles
}

export interface JobDescription {
    title: string;
    description: string;
    requiredSkills: string[];
    keywords: string[];
}

export interface ScoreResult {
    score: number; // 0-100
    matches: string[];
    missing: string[];
    feedback: string[];
}

export interface Suggestion {
    category: 'content' | 'formatting' | 'keywords';
    suggestion: string;
    impact: 'high' | 'medium' | 'low';
}
