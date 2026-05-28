  const { execSync } = require('child_process');
  const fs = require('fs');

  function getTimestamp() {
    return new Date().toISOString().replace(/[:.]/g, '-');
  }

  // Step 1: run tests
  execSync('npx playwright test', { stdio: 'inherit' });

  // Step 2: check results exist
  if (!fs.existsSync('allure-results')) {
    console.error('❌ allure-results not found');
    process.exit(1);
  }

  // Step 3: create timestamp folder inside allure-report
  const timestamp = getTimestamp();
  const reportDir = `allure-report/run-${timestamp}`;

  // Step 4: generate report into subfolder
  execSync(`npx allure generate allure-results -o ${reportDir} --clean`, {
    stdio: 'inherit'
  });

  console.log(`✅ Report generated at: ${reportDir}`);

  // Step 5: open latest report
  execSync(`npx allure open ${reportDir}`, { stdio: 'inherit' });