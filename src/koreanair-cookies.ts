import { errors, type Page } from 'playwright';

export async function acceptEssentialCookies(page: Page): Promise<void> {
  const consent = page.getByRole('button', {
    name: /^(필수 쿠키만 허용|Allow essential cookies only|Accept (only )?(essential|necessary) cookies( only)?)$/iu,
  });
  try {
    await consent.waitFor({ state: 'visible', timeout: 8_000 });
  } catch (error) {
    if (error instanceof errors.TimeoutError) return;
    throw error;
  }
  await consent.click();
  await consent.waitFor({ state: 'hidden' });
}
