Setup and Execution Guide for Appium + WebdriverIO + Mocha Framework on Real Android Device (Mac/Windows)

⸻

Prerequisites

Ensure the following are installed and configured:

Common Tools (for Mac and Windows)
	•	Node.js & NPM (Recommended: LTS Version , post installation check NPM/ Node version saying node -v,npm -v)
    •	Visual Studio Code (Download for MAC/windows and install)
	•	Appium (npm install -g appium)
	•	Appium Doctor (npm install -g appium-doctor)
	•	Appium Inspector (Download from Appium website - https://github.com/appium/appium-inspector/releases)
	•	Java JDK (8 or higher)
	•	Android Studio SDK with AVD and platform tools

⸻

Environment Variables

Mac (Add to ~/.zshrc)

export JAVA_HOME=$(/usr/libexec/java_home)
export PATH=$JAVA_HOME/bin:$PATH
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/tools/bin
export PATH=$PATH:$ANDROID_HOME/platform-tools

Then run:

source ~/.zshrc

Windows

Add the following to System Environment Variables:
	•	JAVA_HOME: Path to your JDK
	•	ANDROID_HOME: Path to SDK (e.g., C:\Users\<User>\AppData\Local\Android\Sdk)
	•	Add to PATH:
	•	%ANDROID_HOME%\platform-tools
	•	%ANDROID_HOME%\emulator

⸻

Project Initialization

Npm Install

Follow the CLI prompts to select:
	•	Mocha as test framework
	•	Local Android execution using Appium

⸻

Capabilities in wdio.conf.js

capabilities: [
  {
    platformName: 'Android',
    'appium:deviceName': 'your_device_id', // device name get by running "adb devices" command
    'appium:platformVersion': 'your_android_version', // Replace with your app actual version run "adb shell getprop ro.build.version.release"
    'appium:automationName': 'UiAutomator2',
    'appium:appPackage': 'com.bleacherreport.android.teamstream',
    'appium:appActivity': 'com.bleacherreport.phoenix.ui.feature.main.MainActivity',
    'appium:app': '/Users/avishekdhar/downloads/Bleacher-Report-Android-Phoenix-Release-10.6.0.102.apk', // installs APK give absolute build path in Terminal run command "echo ~/downloads/BR.apk" you will absolute path
    'appium:noReset': true,  // ensures fresh install set as false , set true ✅ Do not reset app state ( set false for "When false, clears the app data between sessions. When true, preserves app data and state install app for first session")
    'appium:fullReset': false, // uninstall app when set True, set false ✅ Do not uninstall/reinstall ( set True for "Uninstalls the app before the session and then reinstalls it. Ensures a completely fresh install for the first iteration then its just launch app")
    'appium:newCommandTimeout': 240,
    'appium:autoLaunch': false, // Default is true, just to emphasize . Its not working so lauching app using adb command
    'appium:dontStopAppOnReset': true, //This tells Appium not to kill the app between commands or restarts when set as true , false for opposite
    'appium:autoGrantPermissions': true,
  }
],
 
Execute in VS terminal

Run command after opening app in mobile to check apppackage and appactivity "adb shell dumpsys window | grep -E 'mCurrentFocus|mFocusedApp'"
We should see in terminal : mCurrentFocus=Window{4ff71f5 u0 com.bleacherreport.android.teamstream/com.bleacherreport.phoenix.ui.feature.main.MainActivity}

"adb shell pm list packages" commands shows all installed packages in the mobile

We can run command "adb shell am start -n appPackage/appActivity" in terminal to see the proper app is launching or not

⸻

Verifying Setup

Run:

Run "appium-doctor" in vs terminal to check if all dependencies is majorly installed and environment variable set

Ensure all checks are ✅.

Start Appium Server manually: run "appium" in one terminal 
Now we can open Appium Inspector , Host, port,path in inspector looking at appium server details in terminal. Under JSOn provide the capabilities and start Session to inspect the Mobile application elemnets. 
Capabilities like:
  {
      "platformName": "Android",
      "deviceName": "device name",
      "automationName": "UiAutomator2",
      "platformVersion": "10",
      "appPackage": "appPackage",
      "appActivity": "appActivity",
      "noReset": true
    }

Normally Appium server will start automatically as Integrate in script

Just Run "npm run wdio" (this should start server , connect with devicce, start appium session and execute our script if capabilities is proper.)

The Number of time we want to iterate can be controlled from this command here under package.json "    "wdio": "npm run start && wdio run wdio.conf.js --count 3"  change count to any number to execute BR script that many Time

Results folder has both json and CSV in which CSv is customized see the data the way we want