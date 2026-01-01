# Smart Resume Analyzer MCP Server

An MCP server that provides tools for analyzing and scoring resumes against job descriptions.

## Features
- **Parse Resume**: Extract text, skills, education, and experience from PDF or text files.
- **Score Resume**: Score a resume against a job description based on skills, keywords, and sections.
- **Get Suggestions**: Receive actionable feedback to improve the resume.

## Installation

```bash
npm install
npm run build
```

## Configuration
Configure the server in your MCP client (e.g., Claude Desktop, Cursor):

```json
{
  "mcpServers": {
    "resume-analyzer": {
      "command": "node",
      "args": ["/path/to/mcp-resume/dist/index.js"]
    }
  }
}
```

## Tools

### `parse_resume`
- **Arguments**: `filePath` (string)
- **Description**: Parses a resume file and extracts structured data.

### `score_resume`
- **Arguments**: 
    - `resumeText` (string)
    - `resumeSkills` (string[])
    - `jobTitle` (string)
    - `jobDescription` (string)
    - `requiredSkills` (string[])
    - `keywords` (string[])
- **Description**: Scores requirements and provides feedback.

## Development
Run in dev mode:
```bash
npm run dev
```
