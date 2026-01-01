import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
    ListToolsRequestSchema,
    CallToolRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';
import { parseResumeTool, scoreResumeTool } from './tools/resumeTools.js';

// Create server instance
const server = new Server(
    {
        name: 'smart-resume-analyzer',
        version: '1.0.0',
    },
    {
        capabilities: {
            tools: {},
        },
    }
);

// Register Tool Listing
server.setRequestHandler(ListToolsRequestSchema, async () => {
    return {
        tools: [
            {
                name: parseResumeTool.name,
                description: parseResumeTool.description,
                inputSchema: parseResumeTool.inputSchemaJson as any,
            },
            {
                name: scoreResumeTool.name,
                description: scoreResumeTool.description,
                inputSchema: scoreResumeTool.inputSchemaJson as any,
            },
        ],
    };
});

// Register Tool Execution
server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name, arguments: args } = request.params;

    try {
        if (name === parseResumeTool.name) {
            const parsedArgs = parseResumeTool.inputSchema.parse(args);
            return await parseResumeTool.handler(parsedArgs);
        } else if (name === scoreResumeTool.name) {
            const parsedArgs = scoreResumeTool.inputSchema.parse(args);
            return await scoreResumeTool.handler(parsedArgs);
        }

        throw new Error(`Unknown tool: ${name}`);
    } catch (error: any) {
        const isZodError = error.issues && Array.isArray(error.issues);
        return {
            content: [{ type: 'text', text: isZodError ? `Invalid arguments: ${JSON.stringify(error.issues)}` : `Error: ${error.message}` }],
            isError: true,
        };
    }
});

// Connect transport
async function main() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error('Smart Resume Analyzer MCP Server running on stdio');
}

main().catch((error) => {
    console.error('Fatal error in main():', error);
    process.exit(1);
});
