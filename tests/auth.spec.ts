import { test, expect } from '@playwright/test';

test.describe('User Authentication', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:5050');
  });

  test('User Registration - Happy Path', async ({ page }) => {
    // Navigate to registration page
    await page.click('text=Create an Account');
    
    // Wait for registration form to be visible
    await page.waitForSelector('form');
    
    // Fill registration form
    const testEmail = `test${Date.now()}@example.com`;
    await page.fill('input[name="email"]', testEmail);
    await page.fill('input[name="password"]', 'Test@123');
    await page.fill('input[name="confirm_password"]', 'Test@123');
    
    // Submit form
    await page.click('button[type="submit"]');
    
    // Verify success - allow for different alert classes
    await expect(page.locator('text=Registration successful')).toBeVisible();
    await expect(page).toHaveURL(/.*login/);
  });

  test('User Registration - Validation Checks', async ({ page }) => {
    await page.goto('http://localhost:5050/register');
    await page.waitForSelector('form');

    // Test existing email
    await page.fill('input[name="email"]', 'test@example.com');
    await page.fill('input[name="password"]', 'Test@123');
    await page.fill('input[name="confirm_password"]', 'Test@123');
    await page.click('button[type="submit"]');
    await expect(page.locator('text=Email already registered')).toBeVisible();

    // Test mismatched passwords
    await page.fill('input[name="email"]', 'new@example.com');
    await page.fill('input[name="password"]', 'Test@123');
    await page.fill('input[name="confirm_password"]', 'Test@124');
    await page.click('button[type="submit"]');
    await expect(page.locator('text=Passwords do not match')).toBeVisible();

    // Test empty fields
    await page.fill('input[name="email"]', '');
    await page.fill('input[name="password"]', '');
    await page.fill('input[name="confirm_password"]', '');
    await page.click('button[type="submit"]');
    await expect(page.locator('input[name="email"]:invalid')).toBeVisible();
  });

  test('User Login - Happy Path', async ({ page }) => {
    // Navigate to login page
    await page.goto('http://localhost:5050/login');
    await page.waitForSelector('form');
    
    // Fill login form
    await page.fill('input[name="email"]', 'test@example.com');
    await page.fill('input[name="password"]', 'Test@123');
    
    // Submit form
    await page.click('button[type="submit"]');
    
    // Verify success
    await expect(page.locator('text=Login successful')).toBeVisible();
    await expect(page).toHaveURL(/.*user_page/);
  });

  test('User Login - Invalid Cases', async ({ page }) => {
    await page.goto('http://localhost:5050/login');
    await page.waitForSelector('form');

    // Test incorrect password
    await page.fill('input[name="email"]', 'test@example.com');
    await page.fill('input[name="password"]', 'WrongPassword');
    await page.click('button[type="submit"]');
    await expect(page.locator('text=Invalid credentials')).toBeVisible();

    // Test non-existent email
    await page.fill('input[name="email"]', 'nonexistent@example.com');
    await page.fill('input[name="password"]', 'Test@123');
    await page.click('button[type="submit"]');
    await expect(page.locator('text=Invalid credentials')).toBeVisible();

    // Test empty fields
    await page.fill('input[name="email"]', '');
    await page.fill('input[name="password"]', '');
    await page.click('button[type="submit"]');
    await expect(page.locator('input[name="email"]:invalid')).toBeVisible();
  });
});