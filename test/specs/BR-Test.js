import yargs from 'yargs';
const args = yargs.parse(process.argv);
// const platform = args?.platform ?? 'android'; // default to android
const executeFresh = args?.executeFresh ?? 'false';
const count = args?.count ?? '1';
const capabilities = require('../../capabilities.json');
const LoginPage = require('../pageobjects/login.page')

describe('App cold launch for BR', () => {

  for (var i = 1; i <= count; i++) {
    try {
      it(`BR App Test Iteration:${i}`, async () => {
        console.log(process.env.PLATFORM)
        if(executeFresh == 'true'){
        await LoginPage.installAppFreshly(capabilities[process.env.PLATFORM][0]['appium:appPackage'],capabilities[process.env.PLATFORM][0]['appium:app'])
        }
        await LoginPage.openApp(capabilities[process.env.PLATFORM][0]['appium:appPackage'])
      })
    } catch (e) {
      console.error('Error:', e.message);
    };
  }

  afterEach(async () => {
    console.log('🛑 Closing App & remove from backgroud');
    // await driver.closeApp();// this method is depricated in the recent appium version so check the otehr webdriverio way below
    await driver.terminateApp(capabilities[process.env.PLATFORM][0]['appium:appPackage']); //Just closes the app but runs in backgroud
    await LoginPage.closeAppInBackground(); //Removes the app from running in background- Comment this code so that app can execute in background
  });
});
