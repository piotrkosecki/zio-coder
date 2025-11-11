/**
 * @license
 * Copyright 2025 ZIO-Coder Contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import type { FunctionDeclaration, FunctionDeclarationSchema } from '@google/genai';
import { ToolNames } from './tool-names.js';
import type { ToolContext } from './tool-context.js';
import { ShellTool } from './shell.js';

export const SbtToolSchema: FunctionDeclarationSchema = {
  name: ToolNames.SBT,
  description:
    'Execute sbt (Scala Build Tool) commands in the project. Common commands: compile, test, run, clean, console, assembly. Use this for Scala/ZIO project builds and tests.',
  parameters: {
    type: 'object',
    properties: {
      command: {
        type: 'string',
        description:
          'The sbt command to execute (e.g., "compile", "test", "run", "clean compile", "testOnly com.example.MySpec")',
      },
      working_directory: {
        type: 'string',
        description:
          'Optional working directory path. If not provided, uses the current project root.',
      },
    },
    required: ['command'],
  },
};

export const SbtToolDeclaration: FunctionDeclaration = {
  name: SbtToolSchema.name,
  description: SbtToolSchema.description,
  parameters: SbtToolSchema.parameters,
};

export class SbtTool {
  constructor(private context: ToolContext) {}

  async execute(args: {
    command: string;
    working_directory?: string;
  }): Promise<string> {
    const { command, working_directory } = args;

    // Validate command
    if (!command || command.trim().length === 0) {
      return 'Error: sbt command cannot be empty';
    }

    // Build the full sbt command
    const sbtCommand = `sbt "${command.trim()}"`;

    // Use ShellTool to execute
    const shellTool = new ShellTool(this.context);
    
    try {
      const result = await shellTool.execute({
        command: sbtCommand,
        working_directory: working_directory || this.context.workingDirectory,
      });

      return result;
    } catch (error) {
      return `Error executing sbt command: ${error instanceof Error ? error.message : String(error)}`;
    }
  }
}
