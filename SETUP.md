# ZIO-Coder Setup Guide

This guide will help you set up and start using ZIO-Coder with your fine-tuned Scala/ZIO model.

## Step 1: Deploy Your Fine-Tuned Model

### Using vLLM (Recommended)

1. **Install vLLM**:
   ```bash
   pip install vllm
   ```

2. **Start the model server**:
   ```bash
   python -m vllm.entrypoints.openai.api_server \
     --model /path/to/your/qwen3-scala-zio-finetuned \
     --host 0.0.0.0 \
     --port 8000 \
     --served-model-name qwen3-scala-zio \
     --max-model-len 8192 \
     --gpu-memory-utilization 0.9 \
     --tensor-parallel-size 2
   ```

3. **Test the endpoint**:
   ```bash
   curl http://localhost:8000/v1/models
   ```

   You should see output like:
   ```json
   {
     "object": "list",
     "data": [
       {
         "id": "qwen3-scala-zio",
         "object": "model",
         ...
       }
     ]
   }
   ```

## Step 2: Install ZIO-Coder

### From Source

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/zio-coder.git
cd zio-coder

# Install dependencies
npm install

# Build the project
npm run build

# Link globally
npm link
```

### Verify Installation

```bash
zio-coder --version
# Should output: zio-coder v0.1.0
```

## Step 3: Configure ZIO-Coder

### Method 1: Environment Variables (Quick Start)

Add to your `~/.bashrc` or `~/.zshrc`:

```bash
export ZIO_CODER_API_KEY="dummy-key"
export ZIO_CODER_BASE_URL="http://localhost:8000/v1"
export ZIO_CODER_MODEL="qwen3-scala-zio"
```

Then reload:
```bash
source ~/.bashrc  # or source ~/.zshrc
```

ZIO-Coder detects `OPENAI_API_KEY` automatically and selects the API-key auth mode, so you can start issuing prompts without running a separate login command.

### Method 2: Configuration File (Recommended)

Create `~/.zio-coder/settings.json`:

```bash
mkdir -p ~/.zio-coder
cat > ~/.zio-coder/settings.json << 'EOF'
{
  "apiKey": "dummy-key",
  "baseURL": "http://localhost:8000/v1",
  "model": "qwen3-scala-zio",
  "temperature": 0.7,
  "maxTokens": 4096
}
EOF
```

### Method 3: Project-Specific Configuration

Create `.env` in your project directory:

```bash
ZIO_CODER_API_KEY=dummy-key
ZIO_CODER_BASE_URL=http://localhost:8000/v1
ZIO_CODER_MODEL=qwen3-scala-zio
```

### Google OAuth Credentials (Required for Login with Google)

If you plan to use the built-in Google authentication flow, supply your OAuth client values via environment variables:

```bash
export ZIO_CODER_GOOGLE_OAUTH_CLIENT_ID="your-client-id.apps.googleusercontent.com"
export ZIO_CODER_GOOGLE_OAUTH_CLIENT_SECRET="your-client-secret"
```

Aliases `GOOGLE_OAUTH_CLIENT_ID` and `GOOGLE_OAUTH_CLIENT_SECRET` are also supported. Without these values the CLI will abort Google login attempts immediately to keep secrets out of the repository.

## Step 4: Test ZIO-Coder

1. **Start ZIO-Coder**:
   ```bash
   zio-coder
   ```

2. **Try a simple query**:
   ```
   > Write a simple ZIO application that prints "Hello, ZIO!"
   ```

3. **Test Scala-specific features**:
   ```
   > Create a ZIO service trait for user management
   ```

## Step 5: Configure Your Scala Project

### Install sbt

**macOS (Homebrew)**:
```bash
brew install sbt
```

**Linux (Debian/Ubuntu)**:
```bash
echo "deb https://repo.scala-sbt.org/scalasbt/debian all main" | sudo tee /etc/apt/sources.list.d/sbt.list
curl -sL "https://keyserver.ubuntu.com/pks/lookup?op=get&search=0x2EE0EA64E40A89B84B2DF73499E82A75642AC823" | sudo apt-key add
sudo apt-get update
sudo apt-get install sbt
```

### Install scalafmt (Optional)

Add to `project/plugins.sbt`:
```scala
addSbtPlugin("org.scalameta" % "sbt-scalafmt" % "2.5.2")
```

Create `.scalafmt.conf` in project root:
```conf
version = "3.8.3"
runner.dialect = scala3
```

## Step 6: Start Using ZIO-Coder

### In Your Scala Project

```bash
cd your-scala-project/
zio-coder
```

### Example Workflows

**1. Create a new ZIO service**:
```
> Create a UserService with CRUD operations
```

**2. Build and test**:
```
> Compile the project with sbt
> Run all tests
```

**3. Format code**:
```
> Format all Scala files
```

**4. Generate tests**:
```
> Write ZIO tests for the UserService
```

## Advanced Configuration

### Custom System Prompt

Create `~/.zio-coder/system.md`:

```markdown
# My Custom ZIO-Coder Instructions

You are an expert in Scala 3 and ZIO 2.

## Additional Guidelines

- Always use ZIO 2.x syntax
- Prefer ZLayer for dependency injection
- Use ZIO Streams for data processing
- Follow functional programming principles

## Project-Specific Conventions

- Use camelCase for method names
- Add Scaladoc for all public APIs
- Write property-based tests with ZIO Test
```

Enable with:
```bash
export ZIO_CODER_SYSTEM_MD=true
```

### Remote Model Server

If your model is running on a remote server:

```bash
export ZIO_CODER_BASE_URL="http://your-server:8000/v1"
export ZIO_CODER_API_KEY="your-api-key"
```

### Multiple Models

Switch between models:

```bash
# Use larger model for complex tasks
export ZIO_CODER_MODEL="qwen3-coder-30b"

# Use smaller model for simple tasks
export ZIO_CODER_MODEL="qwen3-coder-7b"
```

## Troubleshooting

### Model Server Not Responding

```bash
# Check if server is running
curl http://localhost:8000/v1/models

# Check server logs
# (in the terminal where you started vLLM)

# Restart server if needed
pkill -f vllm
python -m vllm.entrypoints.openai.api_server ...
```

### ZIO-Coder Can't Connect

```bash
# Verify configuration
cat ~/.zio-coder/settings.json

# Test endpoint manually
curl http://localhost:8000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "qwen3-scala-zio",
    "messages": [{"role": "user", "content": "Hello"}],
    "max_tokens": 50
  }'
```

### Build Errors

```bash
# Clean and rebuild
cd zio-coder
npm run clean
npm install
npm run build
npm link
```

### sbt Not Found

```bash
# Check if sbt is installed
which sbt

# Install if missing (see Step 5 above)
```

## Tips for Best Results

1. **Be Specific**: Provide clear, detailed requirements
   - ❌ "Create a service"
   - ✅ "Create a UserService with methods to get, create, update, and delete users using ZIO SQL"

2. **Provide Context**: Let ZIO-Coder read your existing code
   - "Read the existing DatabaseService and create a similar UserService"

3. **Iterate**: Start simple, then refine
   - First: "Create a basic ZIO HTTP server"
   - Then: "Add authentication middleware"
   - Finally: "Add rate limiting"

4. **Use Tools**: Leverage built-in tools
   - "Compile the project" (uses sbt)
   - "Format all files" (uses scalafmt)
   - "Run tests" (uses sbt test)

5. **Ask for Explanations**: Learn as you go
   - "Explain how this ZLayer composition works"
   - "What are the benefits of using ZIO Streams here?"

## Next Steps

- Read the [README.md](./README.md) for more examples
- Check the [ZIO documentation](https://zio.dev/)
- Explore the [Scala 3 documentation](https://docs.scala-lang.org/scala3/)
- Join the ZIO community on [Discord](https://discord.gg/2ccFBr4)

## Getting Help

- **Issues**: [GitHub Issues](https://github.com/YOUR_USERNAME/zio-coder/issues)
- **Discussions**: [GitHub Discussions](https://github.com/YOUR_USERNAME/zio-coder/discussions)

---

Happy coding with ZIO! 🚀
