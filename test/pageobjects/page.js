// const { browser } = require('@wdio/globals')
const { execSync } = require('child_process');
global.metrics = {};
/**
* main page object containing all methods, selectors and functionality
* that is shared across all page objects
*/
module.exports = class Page {
    /**
    * Opens a sub page of the page
    * @param path path of the sub page (e.g. /path/to/page.html)
    */
    async open(packageName) {
        // execSync('adb shell am start -n com.bleacherreport.android.teamstream/com.bleacherreport.phoenix.ui.feature.main.MainActivity'); // if driver doesnot work then use adb commands
        // await driver.startActivity(
        //     'com.bleacherreport.android.teamstream',
        //     'com.bleacherreport.phoenix.ui.feature.main.MainActivity'
        // );
        // Launch the app
        await driver.activateApp(packageName);
    }

    setStartTime() {
        process.env.STARTTIME = Date.now();
    }

    setEndTime() {
        process.env.ENDTIME = Date.now();
    }

    /**
     * This Methods just accepts 2 elemnts for validating if we are on the right /expected page to set end time and return the page Load time
     * @param {*} element1 first Locator to validate if we are on the right page
     * @param {*} element2 second Locator to validate if we are on the right page
     * @returns {*} 
     */
    async calculateDuration(element1, element2) {
        await browser.waitUntil(async () => {
            return await element1.isDisplayed();
        }, {
            timeout: 30 * 1000,
            timeoutMsg: 'Element not visible within timeout'
        });
        if (element2 !== undefined) {
            await element2.waitForDisplayed({ timeout: 30 * 1000 });
        }
        this.setEndTime()
        return ((process.env.ENDTIME - process.env.STARTTIME) / 1000).toFixed(2); // keep 2 decimal places
    }

    /**
     * This Method closes the app and clears the cache so next time when you launch it starts free
     */
    closeAppWithReset() {
        console.log('🛑 Closing App from test & clear the cash');
        execSync('adb shell pm clear com.bleacherreport.android.teamstream');
        execSync('adb shell am force-stop com.bleacherreport.android.teamstream');
    }

    closeAppInBackground = async () => {
        const closeAllBtn = $('//android.widget.Button[@resource-id="com.sec.android.app.launcher:id/clear_all"] | //android.widget.Button[@index="0"] | //*[contains(@text, "Close all")]');
        await driver.pause(2000);
        await driver.pressKeyCode(187); // KEYCODE_APP_SWITCH
        await driver.pause(2000);
        await closeAllBtn.waitForDisplayed({ timeout: 10000 });
        await closeAllBtn.click();
        await driver.pause(3000);
    };

    installAppFreshly = async (packageName,apkPath) => {
        console.log('uninstall the application and freshly installs the application from assigned path');
        // execSync('adb uninstall com.bleacherreport.android.teamstream && adb install /Users/avishekdhar/downloads/Bleacher-Report-Android-Phoenix-Release-10.6.0.102.apk')
        // Uninstall the app
        await driver.removeApp(packageName);

        // Install the app
        await driver.installApp(apkPath);
    }

    installAppWithCache = async () => {
        console.log('reinstall Applicaton (replace existing app, keeping cache data)');
        execSync('adb install -r /Users/avishekdhar/downloads/Bleacher-Report-Android-Phoenix-Release-10.6.0.102.apk')
    }
}
