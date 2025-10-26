# User Management System - Test Plan

## Application Overview

This is a Flask-based user management system that provides functionality for user registration, authentication, and profile management. The application features:

- **Authentication**: User registration and login functionality
- **User Profile Management**: Add, edit, view, and delete user profiles
- **Search & Pagination**: List users with search and pagination capabilities
- **Data Persistence**: SQLite database storage for user data
- **Form Validation**: Input validation for user data
- **Session Management**: User session handling for authentication

## Test Scenarios

### 1. User Authentication

#### 1.1 User Registration - Happy Path
**Steps:**
1. Navigate to the registration page
2. Enter valid email address
3. Enter matching password and confirmation
4. Submit the form

**Expected Results:**
- User is successfully registered
- Success message is displayed
- User is redirected to login page
- Database contains the new user record

#### 1.2 User Registration - Validation Checks
**Steps:**
1. Test with existing email
2. Test with mismatched passwords
3. Test with invalid email format
4. Test with empty fields

**Expected Results:**
- Appropriate error messages for each case
- Form retains valid input values
- No database record created for invalid attempts

#### 1.3 User Login - Happy Path
**Steps:**
1. Navigate to login page
2. Enter valid credentials
3. Submit login form

**Expected Results:**
- Successful login
- Redirect to user page
- Session created
- Success message displayed

#### 1.4 User Login - Invalid Cases
**Steps:**
1. Test with incorrect password
2. Test with non-existent email
3. Test with empty fields

**Expected Results:**
- Appropriate error messages
- No session created
- User remains on login page

### 2. User Profile Management

#### 2.1 Add New User Profile
**Steps:**
1. Login with valid credentials
2. Navigate to Add User page
3. Fill all profile fields:
   - First and Last name
   - Gender
   - Company
   - Address (all fields)
   - Contact information
4. Submit the form

**Expected Results:**
- Profile created successfully
- Unique code generated
- Success message with code displayed
- Redirect to users list
- Database updated with new profile

#### 2.2 Edit User Profile
**Steps:**
1. Navigate to users list
2. Click edit for an existing user
3. Modify multiple fields
4. Submit changes

**Expected Results:**
- Changes saved successfully
- Success message displayed
- Updated data visible in users list
- Database updated correctly

#### 2.3 Delete User Profile
**Steps:**
1. Navigate to users list
2. Click delete for an existing user
2. Confirm deletion (if applicable)

**Expected Results:**
- Profile deleted successfully
- Success message displayed
- Profile removed from users list
- Database updated correctly

### 3. User Listing and Search

#### 3.1 Users List Pagination
**Steps:**
1. Navigate to users list
2. Add more than 5 users
3. Navigate through pages
4. Change page size (if applicable)

**Expected Results:**
- 5 users per page displayed
- Pagination controls visible
- Correct users shown on each page
- Page navigation works correctly

#### 3.2 User Search
**Steps:**
1. Navigate to users list
2. Search by first name
3. Search by last name
4. Search with partial matches
5. Search with no matches

**Expected Results:**
- Matching users displayed
- Results properly paginated
- "No results" message for empty searches
- Search persists across pagination

### 4. Security and Access Control

#### 4.1 Authentication Protection
**Steps:**
1. Try to access protected pages without login:
   - User page
   - Add user
   - Edit user
   - Users list
   - Delete user

**Expected Results:**
- Redirect to login page
- No access to protected content
- Session check working correctly

#### 4.2 Session Management
**Steps:**
1. Login successfully
2. Perform logout
3. Try to access protected pages
4. Use browser back button after logout

**Expected Results:**
- Session terminated on logout
- Protected pages inaccessible
- Proper redirect to login page
- No cache issues with sensitive data

### 5. Form Validation and Error Handling

#### 5.1 Input Validation
**Steps:**
1. Test all forms with:
   - Empty required fields
   - Invalid email formats
   - Invalid phone numbers
   - Special characters in names
   - Very long input strings

**Expected Results:**
- Appropriate error messages
- Form data preserved on error
- No SQL injection possibilities
- Proper field validation

#### 5.2 Error Handling
**Steps:**
1. Test application behavior with:
   - Invalid user codes
   - Deleted user access
   - Invalid URLs
   - Server errors (if possible)

**Expected Results:**
- Appropriate error messages
- Graceful error handling
- User-friendly error pages
- No exposed system errors

## Test Environment Requirements

1. **Browser Support:**
   - Chrome (primary)
   - Firefox (secondary)
   - Edge (if required)

2. **Test Data:**
   - Clean database for each test run
   - Sample user data for list testing
   - Various test email addresses
   - Different profile data sets

3. **Tools:**
   - Playwright for E2E testing
   - SQLite browser for database verification
   - Network tools for request monitoring

## Test Execution Notes

1. **Test Prerequisites:**
   - Fresh database state
   - Application running on port 5050
   - All required packages installed
   - Network access available

2. **Test Order:**
   - Run authentication tests first
   - Then user management tests
   - Finally, search and list tests
   - Security tests can be run in parallel

3. **Success Criteria:**
   - All critical paths working
   - No security vulnerabilities
   - Proper error handling
   - Consistent user experience