/**
 * @license
 * Copyright 2025 ZIO-Coder Contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import type { FunctionDeclaration, FunctionDeclarationSchema } from '@google/genai';
import { ToolNames } from './tool-names.js';
import type { ToolContext } from './tool-context.js';
import { ShellTool } from './shell.js';
import path from 'node:path';

export const ScalafmtToolSchema: FunctionDeclarationSchema = {
  name: ToolNames.SCALAFMT,
  description:
    'Format Scala source files using scalafmt. Can format a single file, multiple files, or all Scala files in the project.',
  parameters: {
    type: 'object',
    properties: {
      file_paths: {
        type: 'array',
        items: {
          type: 'string',
        },
        description:
          'Array of absolute file paths to format. If empty or not provided, formats all Scala files in the project.',
      },
      working_directory: {
        type: 'string',
        description:
          'Optional working directory path. If not provided, uses the current project root.',
      },
    },
  },
};

export const ScalafmtToolDeclaration: FunctionDeclaration = {
  name: ScalafmtToolSchema.name,
  description: ScalafmtToolSchema.description,
  parameters: ScalafmtToolSchema.parameters,
};

export class ScalafmtTool {
  constructor(private context: ToolContext) {}

  async execute(args: {
    file_paths?: string[];
    working_directory?: string;
  }): Promise<string> {
    const { file_paths, working_directory } = args;
    const workDir = working_directory || this.context.workingDirectory;

    // Build scalafmt command
    let command: string;
    
    if (file_paths && file_paths.length > 0) {
      // Format specific files
      const files = file_paths.map(f => `"${f}"`).join(' ');
      command = `scalafmt ${files}`;
    } else {
      // Format all files in project
      command = 'scalafmt';
    }

    // Use ShellTool to execute
    const shellTool = new ShellTool(this.context);
    
    try {
      const result = await shellTool.execute({
        command,
        working_directory: workDir,
      });

      // Provide user-friendly output
      if (file_paths && file_paths.length > 0) {
        return `Formatted ${file_paths.length} file(s):\n${file_paths.map(f => `  - ${path.basename(f)}`).join('\n')}\n\n${result}`;
      } else {
        return `Formatted all Scala files in project.\n\n${result}`;
      }
    } catch (error) {
      return `Error running scalafmt: ${error instanceof Error ? error.message : String(error)}\n\nMake sure scalafmt is installed and configured in the project.`;
    }
  }
}
