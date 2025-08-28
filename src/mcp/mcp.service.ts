import { Injectable, OnModuleInit } from '@nestjs/common';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';

@Injectable()
export class McpService implements OnModuleInit {
  private server: McpServer;

  async onModuleInit() {
    this.server = new McpServer({
      name: 'NestJS-MCP-Server',
      version: '1.0.0',
    });

    // // ตัวอย่าง Tool
    this.server.tool(
      'get-hello',
      'Return hello message',
      {
        name: z.string().describe('Name to greet'),
      },
      async ({ name }) => {
        return {
          content: [
            { type: 'text', text: `Hello, ${name} from NestJS MCP Server!` },
          ],
        };
      },
    );

    // this.server.tool(
    //   'get_forecast',
    //   'Get weather forecast for a location',
    //   {
    //     latitude: z
    //       .number()
    //       .min(-90)
    //       .max(90)
    //       .describe('Latitude of the location'),
    //     longitude: z
    //       .number()
    //       .min(-180)
    //       .max(180)
    //       .describe('Longitude of the location'),
    //   },
    //   async ({ latitude, longitude }) => {
    //     // Get grid point data
    //     return {
    //       content: [
    //         {
    //           type: 'text',
    //           text: `The weather at (${latitude}, ${longitude}) is sunny with a high of 25°C and a low of 15°C.`,
    //         },
    //       ],
    //     };
    //   },
    // );

    const transport = new StdioServerTransport();
    this.server.connect(transport);

    console.log('🚀 MCP Server is running (NestJS)');
  }
}
