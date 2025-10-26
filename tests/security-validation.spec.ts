import { test, expect } from '@playwright/test';

test.describe('Security and Validation', () => {
  test('Authentication Protection', async ({ page }) => {
    // Test protected pages without login
    const protectedPages = [
      '/user_page',
      '/add_user',
      '/list_users',
      '/edit_user/123456'
    ];

    for (const path of protectedPages) {
      await page.goto(`http://localhost:5050${path}`);
      await expect(page).toHaveURL(/.*login/);
    }
  });

  test('Session Management', async ({ page }) => {
    // Login
    await page.goto('http://localhost:5050/login');
    await page.fill('input[name="email"]', 'test@example.com');
    await page.fill('input[name="password"]', 'Test@123');
    await page.click('button[type="submit"]');
    
    // Verify successful login
    await expect(page).toHaveURL(/.*user_page/);
    
    // Logout
    await page.click('text=Logout');
    await expect(page.locator('.alert-info')).toContainText('Logged out successfully');
    
    // Try accessing protected page after logout
    await page.goto('http://localhost:5050/user_page');
    await expect(page).toHaveURL(/.*login/);
  });

  test('Form Validation', async ({ page }) => {
    // Test registration form validation
    await page.goto('http://localhost:5050/register');
    
    // Test invalid email format
    await page.fill('input[name="email"]', 'invalid-email');
    await page.fill('input[name="password"]', 'Test@123');
    await page.fill('input[name="confirm_password"]', 'Test@123');
    await page.click('button[type="submit"]');
    await expect(page.locator('input[name="email"]:invalid')).toBeVisible();
    
    // Login and test profile form validation
    await page.goto('http://localhost:5050/login');
    await page.fill('input[name="email"]', 'test@example.com');
    await page.fill('input[name="password"]', 'Test@123');
    await page.click('button[type="submit"]');
    
    // Navigate to add user
    await page.click('text=Add User');
    
    // Test required fields
    await page.click('button[type="submit"]');
    await expect(page.locator('input[name="first_name"]:invalid')).toBeVisible();
    
    // Test phone number format
    await page.fill('input[name="phone_number"]', 'invalid-phone');
    await page.click('button[type="submit"]');
    await expect(page.locator('input[name="phone_number"]:invalid')).toBeVisible();
  });

  test('Error Handling', async ({ page }) => {
    // Login first
    await page.goto('http://localhost:5050/login');
    await page.fill('input[name="email"]', 'test@example.com');
    await page.fill('input[name="password"]', 'Test@123');
    await page.click('button[type="submit"]');
    
    // Test invalid user code
    await page.goto('http://localhost:5050/edit_user/invalid123');
    await expect(page.locator('.alert-danger')).toContainText('User not found');
    
    // Test invalid URL
    await page.goto('http://localhost:5050/nonexistent');
    await expect(page).toHaveURL(/.*nonexistent/);
    await expect(page.locator('body')).toContainText(/404|not found/i);
  });
});