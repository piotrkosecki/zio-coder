# ZIO-Coder

**ZIO-Coder** is an AI-powered coding assistant specialized in **Scala 3** and **ZIO 2**, running directly in your terminal. Built on the foundation of Qwen Code and powered by your custom fine-tuned model, ZIO-Coder provides expert assistance for building functional, type-safe applications with the ZIO ecosystem.

## Features

- 🎯 **Scala 3 & ZIO 2 Expert**: Deep knowledge of modern Scala syntax, ZIO effects, and the entire ZIO ecosystem
- 🚀 **Terminal-Native**: Seamlessly integrates into your development workflow
- 🔧 **sbt Integration**: Execute sbt commands directly from the assistant
- 📝 **Code Generation**: Generate ZIO services, HTTP servers, streams, and more with idiomatic patterns
- 🎨 **Auto-formatting**: Integrates with scalafmt for consistent code style
- 🧪 **Testing Support**: Generate ZIO Test suites with property-based testing
- 🔌 **Custom Model**: Uses your fine-tuned Qwen3-Coder model specialized for Scala/ZIO
- 🛠️ **Extensible**: Built on a robust agent framework with tool support

## Prerequisites

- **Node.js** 20.0.0 or higher
- **npm** (comes with Node.js)
- **sbt** (Scala Build Tool) - for Scala project operations
- **scalafmt** (optional) - for code formatting
- **Your fine-tuned model** deployed via vLLM or compatible API

## Installation

### From Source

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/zio-coder.git
cd zio-coder

# Install dependencies
npm install

# Build the project
npm run build

# Link globally (optional)
npm link

# Or run directly
npm start
```

### From NPM (when published)

```bash
npm install -g zio-coder
```

## Configuration

### Option 1: Environment Variables

```bash
export ZIO_CODER_API_KEY="your-api-key"
export ZIO_CODER_BASE_URL="http://localhost:8000/v1"
export ZIO_CODER_MODEL="qwen3-scala-zio"
```

### Option 2: Configuration File

Create `~/.zio-coder/settings.json`:

```json
{
  "apiKey": "your-api-key",
  "baseURL": "http://localhost:8000/v1",
  "model": "qwen3-scala-zio",
  "temperature": 0.7
}
```

### Option 3: Custom System Prompt

Create `~/.zio-coder/system.md` to customize the assistant's behavior:

```markdown
# My Custom ZIO-Coder Instructions

You are an expert in Scala 3 and ZIO 2...

[Your custom instructions here]
```

Enable with:

```bash
export ZIO_CODER_SYSTEM_MD=true
# Or specify custom path:
export ZIO_CODER_SYSTEM_MD=~/my-custom-prompt.md
```

When `OPENAI_API_KEY` (and optionally `OPENAI_BASE_URL`) are present in your environment, ZIO-Coder automatically switches to the API-key auth mode—no interactive login required.

### Google OAuth Credentials

Interactive Google login requires your own OAuth client pair. Set the following before running `zio-coder login` flows:

```bash
export ZIO_CODER_GOOGLE_OAUTH_CLIENT_ID="your-client-id.apps.googleusercontent.com"
export ZIO_CODER_GOOGLE_OAUTH_CLIENT_SECRET="your-client-secret"
```

Standard `GOOGLE_OAUTH_CLIENT_ID` / `GOOGLE_OAUTH_CLIENT_SECRET` variables are also accepted. Without these values the CLI will stop early with a clear error instead of attempting an incomplete OAuth exchange.

## Deploying Your Fine-Tuned Model

### Using vLLM (Recommended)

```bash
# Install vLLM
pip install vllm

# Start server with your fine-tuned model
python -m vllm.entrypoints.openai.api_server \
  --model /path/to/your/qwen3-scala-zio-finetuned \
  --host 0.0.0.0 \
  --port 8000 \
  --served-model-name qwen3-scala-zio \
  --max-model-len 8192 \
  --gpu-memory-utilization 0.9 \
  --tensor-parallel-size 2
```

### Test the Endpoint

```bash
curl http://localhost:8000/v1/models

curl http://localhost:8000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "qwen3-scala-zio",
    "messages": [{"role": "user", "content": "Write a simple ZIO application"}],
    "max_tokens": 500
  }'
```

## Quick Start

1. **Start your model server** (see above)

2. **Configure ZIO-Coder**:
   ```bash
   export ZIO_CODER_BASE_URL="http://localhost:8000/v1"
   export ZIO_CODER_MODEL="qwen3-scala-zio"
   export ZIO_CODER_API_KEY="dummy-key"
   ```

3. **Run ZIO-Coder**:
   ```bash
   zio-coder
   ```

4. **Start coding**:
   ```
   > Create a ZIO HTTP server with a /users endpoint
   
   > Add a UserService with CRUD operations using ZIO SQL
   
   > Write ZIO tests for the UserService
   
   > Format all Scala files with scalafmt
   ```

## Example Usage

### Creating a ZIO Service

```
> Create a UserService with methods to get, create, update, and delete users
```

ZIO-Coder will generate:
- Service trait definition
- Companion object with accessor methods
- Live implementation
- ZLayer for dependency injection
- Proper error types

### Building a ZIO HTTP Server

```
> Create a ZIO HTTP server on port 8080 with REST endpoints for user management
```

ZIO-Coder will:
- Set up the HTTP server with zio-http
- Create routes with proper HTTP methods
- Integrate with your UserService
- Handle errors appropriately
- Provide the complete runnable application

### Running sbt Commands

```
> Compile the project and run tests
```

ZIO-Coder will:
- Execute `sbt compile`
- Run `sbt test`
- Report any compilation errors or test failures
- Suggest fixes if needed

### Formatting Code

```
> Format all Scala files in the project
```

ZIO-Coder will run scalafmt across your codebase.

## Available Tools

ZIO-Coder has access to these tools:

- **File Operations**: `read_file`, `write_file`, `edit`, `read_many_files`
- **Search**: `grep_search`, `glob`
- **Shell**: `run_shell_command`
- **Scala-Specific**: `sbt`, `scalafmt`
- **Task Management**: `todo_write`
- **Memory**: `save_memory` (for user preferences)
- **Subagents**: `task` (for delegating complex searches)

## Project Structure

```
zio-coder/
├── packages/
│   ├── cli/           # CLI application
│   ├── core/          # Core agent runtime
│   └── test-utils/    # Testing utilities
├── docs/              # Documentation
├── scripts/           # Build and utility scripts
├── package.json       # Root package configuration
└── README.md          # This file
```

## Development

### Building

```bash
npm run build
```

### Running Tests

```bash
npm test
```

### Linting

```bash
npm run lint
npm run lint:fix
```

### Formatting

```bash
npm run format
```

### Debugging

```bash
npm run debug
```

## Configuration Options

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `ZIO_CODER_API_KEY` | API key for model endpoint | (required) |
| `ZIO_CODER_BASE_URL` | Base URL for OpenAI-compatible API | `http://localhost:8000/v1` |
| `ZIO_CODER_MODEL` | Model name to use | `qwen3-scala-zio` |
| `ZIO_CODER_SYSTEM_MD` | Path to custom system prompt | `~/.zio-coder/system.md` |
| `ZIO_CODER_CONFIG_DIR` | Configuration directory | `~/.zio-coder` |

### Settings File (`~/.zio-coder/settings.json`)

```json
{
  "apiKey": "your-api-key",
  "baseURL": "http://localhost:8000/v1",
  "model": "qwen3-scala-zio",
  "temperature": 0.7,
  "maxTokens": 4096,
  "timeout": 120000
}
```

## Troubleshooting

### Model Not Responding

```bash
# Check if vLLM server is running
curl http://localhost:8000/v1/models

# Check ZIO-Coder logs
zio-coder --verbose

# Test with simple prompt
echo "Hello" | zio-coder
```

### Configuration Issues

```bash
# Check config file
cat ~/.zio-coder/settings.json

# Reset configuration
rm -rf ~/.zio-coder
```

### Build Errors

```bash
# Clean and rebuild
npm run clean
npm install
npm run build
```

### sbt Command Not Found

Make sure sbt is installed and in your PATH:

```bash
# macOS (Homebrew)
brew install sbt

# Linux (Debian/Ubuntu)
echo "deb https://repo.scala-sbt.org/scalasbt/debian all main" | sudo tee /etc/apt/sources.list.d/sbt.list
curl -sL "https://keyserver.ubuntu.com/pks/lookup?op=get&search=0x2EE0EA64E40A89B84B2DF73499E82A75642AC823" | sudo apt-key add
sudo apt-get update
sudo apt-get install sbt
```

## Roadmap

- [ ] **v0.2.0**: IDE integration (VS Code extension)
- [ ] **v0.3.0**: Enhanced ZIO ecosystem support (zio-prelude, zio-schema)
- [ ] **v0.4.0**: Interactive refactoring capabilities
- [ ] **v0.5.0**: Project scaffolding templates
- [ ] **v1.0.0**: Production-ready release

## Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

Apache-2.0 (inherited from Qwen Code)

## Acknowledgments

- Built on [Qwen Code](https://github.com/QwenLM/qwen-code) by Alibaba Group
- Powered by [Qwen3-Coder](https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct)
- Inspired by the [ZIO](https://zio.dev/) community

## Support

- **Issues**: [GitHub Issues](https://github.com/YOUR_USERNAME/zio-coder/issues)
- **Discussions**: [GitHub Discussions](https://github.com/YOUR_USERNAME/zio-coder/discussions)
- **Documentation**: [docs/](./docs/)

## Related Projects

- [ZIO](https://zio.dev/) - Type-safe, composable asynchronous and concurrent programming for Scala
- [Qwen Code](https://github.com/QwenLM/qwen-code) - Original CLI agent framework
- [vLLM](https://github.com/vllm-project/vllm) - Fast LLM inference engine

---

**Happy Coding with ZIO!** 🚀
