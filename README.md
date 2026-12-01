# Promptfoo prompt evaluation

## Quick start

1. Set your API key (if using a cloud provider):

```bash
export GROQ_API_KEY=gsk_...
# Or for other providers:
# export ANTHROPIC_API_KEY=sk-ant-...
# export GOOGLE_API_KEY=...
```

Copy `.env.example` to `.env` and set the key for your provider:

```bash
cp .env.example .env
```

2. Install dependencies and edit `promptfooconfig.yaml` to customize prompts, providers, and test cases.

```bash
npm install
npm run validate
```

3. Run the evaluation:

```bash
npm run eval
```

4. View results in your browser:

```bash
npm run view
```

## Learn more

- Configuration guide: https://promptfoo.dev/docs/configuration/guide
- All providers: https://promptfoo.dev/docs/providers
- Assertions & metrics: https://promptfoo.dev/docs/configuration/expected-outputs
- Examples: https://github.com/promptfoo/promptfoo/tree/main/examples
