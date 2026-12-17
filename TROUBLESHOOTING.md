# Troubleshooting: API 500 Error and Sign-in Redirect

## Issue 1: API /api/admin/rates returning 500 Internal Server Error

### Root Cause
Mongoose `countDocuments()` was called with invalid `{ where: filter }` syntax on line 28 of `app/api/admin/rates/route.ts`.

### Fix Applied
Changed `DailyRate.countDocuments({ where: filter })` → `DailyRate.countDocuments(filter)`

This fix is confirmed applied at `app/api/admin/rates/route.ts:28`.

### If 500 Error Persists
1. **Restart the Next.js development server** - Run `Ctrl+C` to stop `next dev`, then `next dev` again to pick up the code change
2. **Verify MongoDB is accessible** - Run `npm run check:db` to confirm connection
3. **Check for other errors** - The try/catch block catches any error and returns 500. If MongoDB connection fails or there's another issue, it will still return 500

### Testing the API
After restarting the dev server:
```bash
npm run check:db     # Verify MongoDB connection
# Then test the API:
curl "http://localhost:3000/api/admin/rates?status=All"
```

---

## Issue 2: Sign-in redirects to http://localhost:3000/api/auth/error

### Possible Causes

#### A. Dev Server Not Restarted
If you recently fixed code but haven't restarted `next dev`, old code may still be running, causing errors that trigger auth redirects.

**Solution:** Stop and restart `next dev`

#### B. MongoDB Connection Issues
If MongoDB is not accessible, the auth flow will fail because:
- `connectToDatabase()` is called during sign-in
- Admin user lookup requires MongoDB
- Password comparison requires MongoDB

**Solution:** Run `npm run check:db` to verify MongoDB connectivity

#### C. NextAuth Configuration
Ensure these environment variables are set in `.env.local`:
- `NEXTAUTH_SECRET=jeweller-secret-key-2026` (already set)
- `NEXTAUTH_URL=http://localhost:3000` (already set)
- `ADMIN_EMAIL=root@dsquarejewellers.com` (already set)
- `ADMIN_PASSWORD=your-admin123` (already set)

#### D. Email Case Sensitivity
The login form normalizes email with `.toLowerCase().trim()`, and the database stores `root@dsquarejewellers.com`. This should work correctly.

#### E. Form Submission
The AdminLoginPage uses `signIn("credentials", { redirect: false, ... })`. If `redirect: false` is not working as expected, users may be redirected to the error page.

### Debugging Steps

1. **Restart the dev server** first - this resolves most issues

2. **Check the error details** - Open browser DevTools (F12) and look for:
   - Console errors during sign-in
   - Network request failures
   - NextAuth error messages

3. **Test API connectivity**:
   ```bash
   npm run check:db    # Should output ✅ MongoDB connected successfully
   ```

4. **Verify credentials**:
   - Email: `root@dsquarejewellers.com`
   - Password: `your-admin123`
   - These match the .env.local values and the database record

### Scripts Available

- `npm run check:db` - Test MongoDB connection
- `npm run api:test` - Test the API endpoint

### Quick Test Checklist

- [ ] Dev server restarted after code changes
- [ ] `npm run check:db` outputs "✅ MongoDB connected successfully"
- [ ] API returns data (not 500 error)
- [ ] Credentials: email `root@dsquarejewellers.com`, password `your-admin123`
- [ ] No console errors in browser DevTools