const { spawn } = require("child_process");
const { exec } = require("child_process");

console.log("🔍 Checking if Next.js development server is running...\n");

// Start next dev server in background
const nextProc = spawn("nextdev", [], {
  shell: true,
  stdio: "ignore",
});

// Wait for server to start
setTimeout(() => {
  // Test the API endpoint
  exec(
    "curl -s http://localhost:3000/api/admin/rates?status=All",
    (error, stdout, stderr) => {
      if (error) {
        console.error("❌ API test failed:");
        console.error(`   Error: ${error.message}`);
        if (stderr) console.error(`   Stderr: ${stderr}`);
        nextProc.kill();
        return;
      }

      console.log("✅ API Response (first 500 chars):");
      console.log(stdout.substring(0, 500));

      if (stdout.includes("500") || stdout.includes("Internal")) {
        console.error("\n⚠️  API returned an error (possibly 500 Internal Server Error)");
      } else if (stdout.includes("✅") || stdout.includes("data")) {
        console.log("\n✅ API is responding correctly");
      }

      nextProc.kill();
    }
  );
}, 5000);