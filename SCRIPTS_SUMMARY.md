# Added Scripts to package.json

Two new scripts have been added to help diagnose and monitor the application:

## 1. `check:db` - MongoDB Connection Tester
Run: `npm run check:db`

This script:
- Connects to MongoDB using the existing `connectToDatabase()` function
- Verifies the connection is successful
- Displays MongoDB statistics (collections, data size, storage size, index size)
- Checks DailyRate collection record count
- Outputs success/failure status with detailed error messages if connection fails

## 2. `api:test` - API Endpoint Tester
Run: `npm run api:test`

This script:
- Spins up the Next.js development server
- Waits 5 seconds for it to start
- Tests the `/api/admin/rates?status=All` endpoint using curl
- Displays the first 500 characters of the response
- Indicates if the API is responding correctly or returning errors
- Cleans up by stopping the server process

## Usage

```bash
# Check MongoDB connectivity
npm run check:db

# Test the API endpoint
npm run api:test
```

## Files Created
- `lib/checkDb.ts` - MongoDB connection and stats script
- `scripts/apiTest.js` - API endpoint testing script

## Previous Fix Reminder
Don't forget the earlier fix applied to `app/api/admin/rates/route.ts`:
- Changed `DailyRate.countDocuments({ where: filter })` → `DailyRate.countDocuments(filter)`
- This fixed the Mongoose syntax error that was causing 500 Internal Server Errors