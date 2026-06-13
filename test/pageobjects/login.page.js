// const { $ } = require('@wdio/globals')
const Page = require('./page');

/**
 * sub page containing specific selectors and methods for a specific page
 */
class LoginPage extends Page {
    /**
     * define selectors using getter methods
     */
    get inputUsername () {
        return $('#username');
    }

    get inputPassword () {
        return $('#password');
    }

    get btnSubmit () {
        return $('button[type="submit"]');
    }

    get term_privacy_agree_btn () {
        return $('//android.view.ViewGroup/android.view.View/android.view.View/android.view.View/android.view.View/android.view.View[3]');
    }

    /**
     * a method to encapsule automation code to interact with the page
     * e.g. to login using username and password
     */
    async login (username, password) {
        await this.inputUsername.setValue(username);
        await this.inputPassword.setValue(password);
        await this.btnSubmit.click();
    }

    /**
     * overwrite specific options to adapt it to page object
     */
    async openApp (packageName) {
        const element =  $("//android.widget.TextView[@text='Legal Terms and Privacy'] | //android.widget.ImageView[@content-desc='Bleacher Report Logo']");
        // const homeTab = $("//android.view.View[@content-desc='Home']")
        // const logo =  $("//android.widget.ImageView[@content-desc='Bleacher Report Logo']")
        console.log("-----------------------------------------------------------------------------------------")
        this.setStartTime()
        this.open(packageName);
        global.metrics.appLaunchTime = await super.calculateDuration(element)
        // await this.term_privacy_agree_btn.click();
        // await driver.pause(2000);
    }

}

module.exports = new LoginPage();
