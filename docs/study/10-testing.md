# 10 — Testing Strategy

## Overview

QR Studio uses **Vitest** for unit/component tests and **Playwright** for e2e tests.

**Key files**:
- `vitest.config.mts` — Vitest configuration
- `lib/**/*.test.ts` — unit tests
- `components/**/*.test.tsx` — component tests
- `tests/e2e/` — e2e tests (planned)

---

## Testing Pyramid

```
        /\
       /  \
      / E2E\        ← Few (main flows)
     /------\
    /        \
   / Component\    ← Some (interactive components)
  /------------\
 /              \
/    Unit Tests   \ ← Many (pure functions)
/------------------\
```

**Why**:
- **Unit tests**: Fast, isolated, easy to write
- **Component tests**: Test behavior, not implementation
- **E2E tests**: Test main flows (slow, brittle)

---

## Vitest Setup

### Configuration

```ts
// vitest.config.mts
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: ["./tests/setup.ts"],
    globals: true,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "."),
    },
  },
});
```

**Key features**:
- **jsdom**: Browser environment for component tests
- **setupFiles**: Load testing utilities before each test
- **globals**: `describe`, `it`, `expect` available globally
- **alias**: `@/` maps to project root

### Setup File

```ts
// tests/setup.ts
import "@testing-library/jest-dom";
```

**Why**: Adds custom matchers (`toBeInTheDocument()`, `toHaveTextContent()`).

---

## Unit Tests

### Pure Functions

```ts
// lib/qr/payloads/index.test.ts
import { describe, expect, it } from "vitest";
import { buildPayload } from "./index";

describe("buildPayload", () => {
  it("builds URL payload", () => {
    const result = buildPayload("url", { url: "https://example.com" }, "M");
    expect(result).toEqual({ ok: true, data: "https://example.com" });
  });

  it("builds email payload", () => {
    const result = buildPayload("email", {
      to: "user@example.com",
      subject: "Hi",
      body: "Hello",
    }, "M");
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.data).toBe("mailto:user@example.com?subject=Hi&body=Hello");
    }
  });

  it("builds WiFi payload", () => {
    const result = buildPayload("wifi", {
      ssid: "MyNetwork",
      password: "MyPassword",
      encryption: "WPA",
      hidden: false,
    }, "M");
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.data).toBe("WIFI:T:WPA;S:MyNetwork;P:MyPassword;;");
    }
  });

  it("returns error for invalid URL", () => {
    const result = buildPayload("url", { url: "" }, "M");
    expect(result).toEqual({ ok: false, error: "url.required" });
  });

  it("returns error for invalid email", () => {
    const result = buildPayload("email", { to: "invalid" }, "M");
    expect(result).toEqual({ ok: false, error: "email.invalid" });
  });
});
```

**Key features**:
- **Happy path**: Valid input → expected output
- **Error cases**: Invalid input → error message
- **Type narrowing**: `if (result.ok)` narrows type

### URL Validation

```ts
// lib/qr/url.test.ts
import { describe, expect, it } from "vitest";
import { validateUrl } from "./url";

describe("validateUrl", () => {
  it("allows http URLs", () => {
    const result = validateUrl("http://example.com");
    expect(result.ok).toBe(true);
  });

  it("allows https URLs", () => {
    const result = validateUrl("https://example.com");
    expect(result.ok).toBe(true);
  });

  it("blocks javascript: URLs", () => {
    const result = validateUrl("javascript:alert(1)");
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error).toBe("url.scheme");
    }
  });

  it("blocks data: URLs", () => {
    const result = validateUrl("data:text/html,<script>alert(1)</script>");
    expect(result.ok).toBe(false);
  });

  it("blocks file: URLs", () => {
    const result = validateUrl("file:///etc/passwd");
    expect(result.ok).toBe(false);
  });

  it("returns error for invalid URLs", () => {
    const result = validateUrl("not-a-url");
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error).toBe("url.invalid");
    }
  });
});
```

---

## Component Tests

### Testing Library

```tsx
// components/landing/Hero.test.tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Hero } from "./Hero";

describe("Hero", () => {
  it("renders headline", () => {
    render(<Hero dict={mockDict.hero} qr={<div>QR</div>} />);
    expect(screen.getByText("Your")).toBeInTheDocument();
    expect(screen.getByText("QR")).toBeInTheDocument();
    expect(screen.getByText("starts")).toBeInTheDocument();
    expect(screen.getByText("here")).toBeInTheDocument();
  });

  it("renders subtitle", () => {
    render(<Hero dict={mockDict.hero} qr={<div>QR</div>} />);
    expect(screen.getByText("Free, fast and ad-free.")).toBeInTheDocument();
  });

  it("renders explore button", () => {
    render(<Hero dict={mockDict.hero} qr={<div>QR</div>} />);
    expect(screen.getByText("Explore Now")).toBeInTheDocument();
  });
});
```

**Key features**:
- **Behavior-driven**: Test what user sees, not implementation
- **Accessibility queries**: `getByText`, `getByRole`, `getByLabelText`
- **Mock dictionary**: Pass mock translations

### User Interactions

```tsx
// components/generator/Generator.test.tsx
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Generator } from "./Generator";

describe("Generator", () => {
  it("switches type on tab click", () => {
    render(<Generator dict={mockDict.generator} />);
    
    // Click "Text" tab
    fireEvent.click(screen.getByText("Text"));
    
    // Check textarea is visible
    expect(screen.getByPlaceholderText("Enter your text")).toBeInTheDocument();
  });

  it("updates QR preview on input change", () => {
    render(<Generator dict={mockDict.generator} />);
    
    // Type URL
    const input = screen.getByPlaceholderText("https://example.com");
    fireEvent.change(input, { target: { value: "https://google.com" } });
    
    // Check QR preview updated (mock QRCodeStyling)
    // ...
  });
});
```

**Key features**:
- **fireEvent**: Simulate user interactions
- **Async updates**: Use `waitFor` for async operations
- **Mock hooks**: Mock `useQrCodeStyling` to avoid QR rendering

### Mocking Hooks

```tsx
// components/generator/Generator.test.tsx
import { vi } from "vitest";

vi.mock("./useQrCodeStyling", () => ({
  useQrCodeStyling: () => ({
    qrRef: { current: document.createElement("div") },
    download: vi.fn(),
  }),
}));
```

**Why**: Avoid rendering QR code in tests (slow, unnecessary).

---

## E2E Tests (Playwright)

### Setup

```bash
# Install Playwright
pnpm add -D @playwright/test

# Install browsers
pnpm playwright install
```

### Configuration

```ts
// playwright.config.ts
import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: "html",
  use: {
    baseURL: "http://localhost:3000",
    trace: "on-first-retry",
  },
  webServer: {
    command: "pnpm dev",
    url: "http://localhost:3000",
    reuseExistingServer: !process.env.CI,
  },
});
```

**Key features**:
- **webServer**: Start dev server automatically
- **baseURL**: Base URL for all tests
- **trace**: Record trace on retry (for debugging)

### Test Example

```ts
// tests/e2e/generator.spec.ts
import { test, expect } from "@playwright/test";

test("creates QR code from URL", async ({ page }) => {
  // Go to home page
  await page.goto("/en");
  
  // Type URL
  await page.fill('input[placeholder="https://example.com"]', "https://google.com");
  
  // Check QR preview is visible
  await expect(page.locator("svg")).toBeVisible();
  
  // Download PNG
  const downloadPromise = page.waitForEvent("download");
  await page.click('button:has-text("PNG")');
  const download = await downloadPromise;
  
  // Check download started
  expect(download.suggestedFilename()).toBe("qr-code.png");
});

test("switches language", async ({ page }) => {
  await page.goto("/en");
  
  // Click language switch
  await page.click('button:has-text("العربية")');
  
  // Check URL changed
  await expect(page).toHaveURL("/ar");
  
  // Check Arabic text is visible
  await expect(page.getByText("رمز")).toBeVisible();
});

test("generates WiFi QR code", async ({ page }) => {
  await page.goto("/en");
  
  // Click WiFi tab
  await page.click('button:has-text("WiFi")');
  
  // Fill form
  await page.fill('input[placeholder="Network name"]', "MyNetwork");
  await page.fill('input[type="password"]', "MyPassword");
  
  // Check QR preview is visible
  await expect(page.locator("svg")).toBeVisible();
});
```

**Key features**:
- **page.goto**: Navigate to URL
- **page.fill**: Fill input fields
- **page.click**: Click buttons
- **expect**: Assertions
- **waitForEvent**: Wait for async events (downloads)

---

## Test Coverage

### What to Test

| Category | Examples | Priority |
|----------|----------|----------|
| Pure functions | Payload builders, validators, contrast checks | High |
| API routes | Input validation, error handling | High |
| Interactive components | Generator, language switcher | Medium |
| Static components | Hero, Ribbon | Low |
| E2E flows | Create QR, download, redirect | Medium |

### What NOT to Test

- Implementation details (state, hooks)
- Third-party libraries (React, Next.js)
- Visual appearance (use visual regression tests instead)
- Edge cases that can't happen (TypeScript prevents them)

---

## Running Tests

### Unit + Component Tests

```bash
# Run once
pnpm test

# Watch mode
pnpm test:watch

# Coverage
pnpm test --coverage
```

### E2E Tests

```bash
# Run once
pnpm test:e2e

# UI mode (interactive)
pnpm playwright test --ui

# Specific browser
pnpm playwright test --project=chromium
```

---

## Best Practices

### 1. Test Behavior, Not Implementation

**Bad**:
```tsx
expect(component.state.count).toBe(5);
```

**Good**:
```tsx
expect(screen.getByText("Count: 5")).toBeInTheDocument();
```

### 2. Use Accessibility Queries

**Bad**:
```tsx
const button = container.querySelector("button.btn-primary");
```

**Good**:
```tsx
const button = screen.getByRole("button", { name: /submit/i });
```

### 3. Avoid Snapshot Tests

**Bad**:
```tsx
expect(component).toMatchSnapshot();
```

**Why**: Brittle, hard to maintain, doesn't test behavior.

**Good**: Test specific elements and text.

### 4. Mock External Dependencies

**Bad**:
```tsx
// Makes real API call
const data = await fetch("https://api.example.com/data");
```

**Good**:
```tsx
global.fetch = vi.fn().mockResolvedValue({ json: () => ({ data: "mock" }) });
```

### 5. Write Tests First (TDD)

**Workflow**:
1. Write failing test
2. Write code to pass test
3. Refactor
4. Repeat

**Why**: Ensures code is testable, catches edge cases early.

---

## Continuous Integration

### GitHub Actions

```yaml
# .github/workflows/test.yml
name: Test

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v2
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: pnpm
      - run: pnpm install
      - run: pnpm test
      - run: pnpm test:e2e
```

**Why**: Runs tests on every push/PR (catches regressions).

---

## Future Enhancements

### 1. Visual Regression Tests

```ts
// tests/visual/home.spec.ts
test("home page looks correct", async ({ page }) => {
  await page.goto("/en");
  await expect(page).toHaveScreenshot("home.png");
});
```

**Why**: Catches visual regressions (CSS changes).

### 2. Accessibility Tests

```tsx
// components/landing/Hero.test.tsx
import { axe } from "@axe-core/playwright";

it("has no accessibility violations", async () => {
  const { container } = render(<Hero dict={mockDict.hero} qr={<div>QR</div>} />);
  const results = await axe(container);
  expect(results.violations).toHaveLength(0);
});
```

**Why**: Ensures accessibility (WCAG compliance).

### 3. Performance Tests

```ts
// tests/performance/generator.spec.ts
test("generator loads in under 2 seconds", async ({ page }) => {
  const start = Date.now();
  await page.goto("/en");
  await expect(page.locator("#generator")).toBeVisible();
  const duration = Date.now() - start;
  expect(duration).toBeLessThan(2000);
});
```

**Why**: Catches performance regressions.

---

## Resources

- [Vitest Documentation](https://vitest.dev/)
- [Testing Library Documentation](https://testing-library.com/docs/react-testing-library/intro/)
- [Playwright Documentation](https://playwright.dev/docs/intro)
- [Testing Playground](https://testing-playground.com/) — find best queries

---

**Next**: [11-performance.md](./11-performance.md) — performance optimization
