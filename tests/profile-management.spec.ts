import { test, expect } from '@playwright/test';

test.describe('User Profile Management', () => {
  test.beforeEach(async ({ page }) => {
    // Login before each test
    await page.goto('http://localhost:5050/login');
    await page.fill('input[name="email"]', 'test@example.com');
    await page.fill('input[name="password"]', 'Test@123');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL(/.*user_page/);
  });

  test('Add New User Profile', async ({ page }) => {
    // Navigate to Add User page
    await page.click('text=Add User');
    
    // Fill profile form
    await page.fill('input[name="first_name"]', 'John');
    await page.fill('input[name="last_name"]', 'Doe');
    await page.selectOption('select[name="gender"]', 'Male');
    await page.fill('input[name="company"]', 'Test Company');
    await page.fill('input[name="street_address1"]', '123 Test St');
    await page.fill('input[name="city"]', 'Test City');
    await page.fill('input[name="state"]', 'Test State');
    await page.fill('input[name="zip_code"]', '12345');
    await page.fill('input[name="country"]', 'Test Country');
    await page.fill('input[name="phone_number"]', '1234567890');
    
    // Submit form
    await page.click('button[type="submit"]');
    
    // Verify success
    await expect(page.locator('.alert-success')).toContainText('User added successfully');
    await expect(page).toHaveURL(/.*list_users/);
  });

  test('Edit User Profile', async ({ page }) => {
    // Navigate to users list
    await page.goto('http://localhost:5050/list_users');
    
    // Click edit on first user
    await page.click('text=Edit >> nth=0');
    
    // Modify fields
    await page.fill('input[name="first_name"]', 'Jane');
    await page.fill('input[name="last_name"]', 'Smith');
    await page.fill('input[name="company"]', 'Updated Company');
    
    // Submit changes
    await page.click('button[type="submit"]');
    
    // Verify success
    await expect(page.locator('.alert-success')).toContainText('User updated successfully');
    await expect(page.locator('table')).toContainText('Jane');
    await expect(page.locator('table')).toContainText('Smith');
  });

  test('Delete User Profile', async ({ page }) => {
    // Navigate to users list
    await page.goto('http://localhost:5050/list_users');
    
    // Store initial user count
    const initialRows = await page.locator('table tr').count();
    
    // Click delete on first user
    await page.click('text=Delete >> nth=0');
    
    // Verify success
    await expect(page.locator('.alert-success')).toContainText('User deleted successfully');
    
    // Verify user count decreased
    const finalRows = await page.locator('table tr').count();
    expect(finalRows).toBeLessThan(initialRows);
  });
});