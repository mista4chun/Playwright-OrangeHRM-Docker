# Running this Playwright framework with Docker (Approach A)

This project uses the official Playwright image matching the locked project version: `1.65.1`. The container uses **only `env-files/.env.demo`**. The unused `env-files/.env.dev` is excluded from the Docker build context.

## 1. Provide the encryption key securely

The encrypted demo username and password are decrypted by `CommonUtils.ts` using `SECRET_KEY`. The key is not stored in the Dockerfile or image. In your terminal, enter it without echoing it or adding it to shell history:

```bash
read -s "SECRET_KEY?Enter SECRET_KEY: "
echo
export SECRET_KEY
```

Keep this terminal open for the build/run steps. Do not commit the key or put it in the Dockerfile.

## 2. Build the image

Run these commands from the project root (the directory containing this Dockerfile):

```bash
docker build -t orangehrm-playwright:1.0 .
```

## 3. Run the complete test suite

```bash
mkdir -p playwright-report test-results
docker run --rm --ipc=host \
  -e ENV_FILE=demo \
  -e SECRET_KEY \
  -v "$PWD/playwright-report:/app/playwright-report" \
  -v "$PWD/test-results:/app/test-results" \
  orangehrm-playwright:1.0
```

The Setup project creates `playwright/.auth/auth.json` inside the container for the dependent Chromium tests. That generated authentication state is deliberately not copied into the image or mounted back to the host. HTML reports and test failure artifacts are written to the two host folders above and remain available after the container exits.

## 4. Open the HTML report

After the test run, from the project root run:

```bash
npx playwright show-report playwright-report
```

This opens the report using your host browser.

## Notes

- The image tag `v1.65.1-noble` matches the version resolved in `package-lock.json`; keep these versions aligned.
- `npm ci` installs the locked dependencies inside the image. Do not copy your host `node_modules` into the image.
- `SECRET_KEY` is a runtime environment variable. Never pass it through a Dockerfile `ARG` or `ENV`.
- `.env.demo` contains encrypted credentials and is included because the framework needs it. `.env.dev` is excluded.
- The API project's previously hardcoded Basic Authorization header was removed. The included Restful Booker API tests use the configured API base URL and their request payloads; add authentication only if a future target API actually requires it, and supply it as a runtime secret.
