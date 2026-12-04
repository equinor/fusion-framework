import { createMockAuth } from '@equinor/fusion-openapi-mock-server';
import { expect, test } from '@playwright/test';

const MOCK_SERVER_URL = 'http://127.0.0.1:4010';
const APP_PATH = '/apps/fusion-framework-cookbook-app-react-mock-playwright';
const PEOPLE_PATH = `${APP_PATH}/people`;

const mockAuth = createMockAuth(MOCK_SERVER_URL);

// `context.request` shares the browser context's cookie jar, so `?scope=session` binds overrides to
// this context's mock-auth session and parallel workers never see each other's responses. Selecting a
// mock user first makes the app's bearer tokens carry the same session, which direct-only services
// such as `my-api.localhost` need because the session cookie is not sent to their host.
const sessionScoped = (path: string): string =>
  `${MOCK_SERVER_URL}/@fusion-mock/${path}?scope=session`;

test('overrides mocked responses directly from Playwright, then resets them', async ({
  context,
  page,
}) => {
  await mockAuth.setUser(context.request, { userId: 'override-user' });
  // Two independent overrides, on two different services — not just the one endpoint.
  await context.request.post(sessionScoped('my-api/getGreeting'), {
    data: { mock: { message: 'Overridden from a Playwright test!' } },
  });
  await context.request.post(sessionScoped('people/getPerson'), {
    data: { mock: { name: 'Overridden Person' } },
  });

  try {
    await page.goto(APP_PATH);
    await expect(page.getByTestId('greeting')).toHaveText(
      'Response: Overridden from a Playwright test!',
    );

    await page.goto(PEOPLE_PATH);
    await expect(page.getByTestId('person-name')).toHaveText('Response: Overridden Person');
  } finally {
    await context.request.post(sessionScoped('reset'));
  }
});

test('keeps session-scoped overrides inside their own browser context', async ({ browser }) => {
  const [overridden, untouched] = await Promise.all([browser.newContext(), browser.newContext()]);
  try {
    await Promise.all([
      mockAuth.setUser(overridden.request, { userId: 'overridden-user' }),
      mockAuth.setUser(untouched.request, { userId: 'untouched-user' }),
    ]);
    await overridden.request.post(sessionScoped('my-api/getGreeting'), {
      data: { mock: { message: 'Only this context' } },
    });
    const [overriddenPage, untouchedPage] = await Promise.all([
      overridden.newPage(),
      untouched.newPage(),
    ]);
    await Promise.all([overriddenPage.goto(APP_PATH), untouchedPage.goto(APP_PATH)]);

    await expect(overriddenPage.getByTestId('greeting')).toHaveText('Response: Only this context');
    await expect(untouchedPage.getByTestId('greeting')).toHaveText(
      'Response: Hello from the mock server!',
    );
  } finally {
    await overridden.request.post(sessionScoped('reset'));
    await Promise.all([overridden.close(), untouched.close()]);
  }
});
