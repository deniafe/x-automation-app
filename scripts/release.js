#!/usr/bin/env node

const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

// Read current version
const packagePath = path.join(__dirname, "..", "package.json");
const packageJson = JSON.parse(fs.readFileSync(packagePath, "utf8"));
const currentVersion = packageJson.version;

console.log(`🚀 Current version: ${currentVersion}`);

// Ask for new version (you can automate this part)
const newVersion = process.argv[2];
if (!newVersion) {
  console.error("❌ Please provide a version: npm run release 1.2.0");
  process.exit(1);
}

try {
  // Update version
  packageJson.version = newVersion;
  fs.writeFileSync(packagePath, JSON.stringify(packageJson, null, 2));
  console.log(`📝 Updated version to ${newVersion}`);

  // Commit version change
  execSync("git add package.json", { stdio: "inherit" });
  execSync(`git commit -m "chore: bump version to ${newVersion}"`, {
    stdio: "inherit",
  });
  execSync(`git tag v${newVersion}`, { stdio: "inherit" });

  // Push changes
  execSync("git push && git push --tags", { stdio: "inherit" });

  // Build and publish
  console.log("🔨 Building and publishing...");
  execSync("npm run publish", { stdio: "inherit" });

  console.log(`✅ Successfully released version ${newVersion}!`);
  console.log(`🔗 Check: https://github.com/deniafe/x-automation-app/releases`);
} catch (error) {
  console.error("❌ Release failed:", error.message);
  process.exit(1);
}
