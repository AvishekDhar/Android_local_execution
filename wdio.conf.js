const yargs = require('yargs');
const args = yargs.parse(process.argv);
const platform = args?.platform ?? 'android'; // default to android
const executeFresh = args?.executeFresh ?? 'false';
const capabilitiesJson = require('./capabilities.json');
const fs = require('fs');
const path = require('path');
const XLSX = require('xlsx');
let commonCaps = capabilitiesJson[platform];
let capabilities = [];

const resultFile = path.join(__dirname, 'results', 'results.json');
const excelFile = path.join(__dirname, 'results', 'results.xlsx');

/**
 * This method depending on flag passed add the 
 */
if (executeFresh == 'false') {
  const apiCaps = capabilitiesJson['reset'];

      Object.assign(commonCaps[0], apiCaps);
}
console.log(commonCaps)
capabilities.push(commonCaps);
process.env.PLATFORM = platform;

exports.config = {
  runner: 'local',

  specs: ['./test/specs/*.js'],

  maxInstances: 1, //could be used for web multiple instance

  capabilities: capabilities[0],

  logLevel: 'info',
  // logLevel: 'debug', // Activate this to see detailed execution logs in terminal

  bail: 0,

  // baseUrl: 'http://localhost',
    baseUrl: 'https://prd.api.bleacherreport.com/',

  waitforTimeout: 10000,

  connectionRetryTimeout: 120000,
  connectionRetryCount: 3,

  services: ['appium'], // automatically starts Appium

  framework: 'mocha',

  reporters: ['spec'],

  mochaOpts: {
    ui: 'bdd',
    timeout: 60000
  },

  port: 4723,
  path: '/',

  // other config...
  reporters: [
    'spec',
  ],

  // optionally, configure reporters (optional for spec-reporter)
  reporterOptions: {
    spec: {
      // Set display options if needed
      symbols: { passed: '[✓]', failed: '[x]' }
    }
  },

  onPrepare: function (config, capabilities) {

    // Clear previous results
    if (fs.existsSync(resultFile)) {
      fs.unlinkSync(resultFile);
      console.log('✅ Cleared old results.json');
    }
  },

  // beforeTest: function () { // handled in test.js file as after loop
  //   try {
  //     execSync('adb shell am force-stop com.bleacherreport.android.teamstream');
  //     console.log('✅ APK closed');
  //   } catch (err) {
  //     console.error('❌ APK install failed:', err);
  //   }
  // },

  afterTest: async function (test, context, { error, result, duration, passed, retries }) {
    const status = passed ? 'Passed' : 'Failed'; // <-- convert to string

    const finalresult = {
      TestName: test.title,
      Status: status,
      Metrics: global.metrics || {}
    };

    // Ensure directory exists
    fs.mkdirSync(path.dirname(resultFile), { recursive: true });

    // Append to results.json
    let data = [];

    if (fs.existsSync(resultFile)) {
      const content = fs.readFileSync(resultFile, 'utf-8').trim();
      if (content) {
        try {
          data = JSON.parse(content);
        } catch (err) {
          console.warn('⚠️ Failed to parse existing JSON. Starting fresh.', err);
          data = [];
        }
      }
    }

    data.push(finalresult);
    fs.writeFileSync(resultFile, JSON.stringify(data, null, 2));
    console.log(`✅ Json data written to: ${resultFile}`)
  },

  onComplete: async function(exitCode, config, capabilities, results){

    if (!fs.existsSync(resultFile)) {
      console.warn('❌ No results.json found.');
      return;
    }

    const rawData = fs.readFileSync(resultFile, 'utf-8');
    let jsonResults;
    try {
      jsonResults = JSON.parse(rawData);
    } catch (err) {
      console.error('❌ Failed to parse results.json:', err);
      return;
    }

    // Flatten Metrics into main row
    const excelData = jsonResults.map(item => ({
      TestName: item.TestName,
      Status: item.Status,
      App_Cold_Launch: item.Metrics?.appLaunchTime || '',
    }));

    const worksheet = XLSX.utils.json_to_sheet(excelData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Test Summary');
    XLSX.writeFile(workbook, excelFile);

    console.log('✅ Excel file generated at:', excelFile);
  }
};