import { test, expect } from '@playwright/test';

test.describe('User Listing and Search', () => {
  test.beforeEach(async ({ page }) => {
    // Login before each test
    await page.goto('http://localhost:5050/login');
    await page.fill('input[name="email"]', 'test@example.com');
    await page.fill('input[name="password"]', 'Test@123');
    await page.click('button[type="submit"]');
  });

  test('Users List Pagination', async ({ page }) => {
    // Navigate to users list
    await page.goto('http://localhost:5050/list_users');
    
    // Verify pagination elements
    await expect(page.locator('.pagination')).toBeVisible();
    
    // Verify users per page
    const usersPerPage = await page.locator('table tbody tr').count();
    expect(usersPerPage).toBeLessThanOrEqual(5);
    
    // Test pagination navigation
    if (await page.locator('.pagination li').count() > 3) {
      await page.click('text=2');
      await expect(page).toHaveURL(/.*page=2/);
    }
  });

  test('User Search', async ({ page }) => {
    await page.goto('http://localhost:5050/list_users');
    
    // Search by first name
    await page.fill('input[name="search"]', 'John');
    await page.press('input[name="search"]', 'Enter');
    await expect(page.locator('table')).toContainText('John');
    
    // Search by last name
    await page.fill('input[name="search"]', 'Smith');
    await page.press('input[name="search"]', 'Enter');
    await expect(page.locator('table')).toContainText('Smith');
    
    // Search with no matches
    await page.fill('input[name="search"]', 'NonexistentUser');
    await page.press('input[name="search"]', 'Enter');
    await expect(page.locator('table tbody')).toBeEmpty();
    
    // Verify search persists across pagination
    await page.fill('input[name="search"]', 'John');
    await page.press('input[name="search"]', 'Enter');
    await expect(page).toHaveURL(/.*search=John/);
  });
});