<div align="center">
<img src="repositoryAssets/icon128.svg" width="400" alt="WebEdit Logo">


<img src="repositoryAssets/demo.gif" width="450" alt="WebEdit Demonstration (Firefox)">

# WebEdit — The Best Local Web Editor (unbiased opinion)

## **Edit. Save. Restore.**
</div>

<div align="center">

**Originally Developed as a Firefox Extension, now coming to Chromium Based Browsers!**

</div>

<div align="center">

[![Buy me and my club coffee](https://img.shields.io/badge/Buy%20me%20and%20my%20club%20coffee-00060f?style=for-the-badge&logo=ko-fi&logoColor=white)](https://ko-fi.com/v4jas) [![GitHub Stars](https://img.shields.io/github/stars/v4jas2020/webedit?style=for-the-badge&logo=github&label=Star%20this%20repo&color=gold)](https://github.com/v4jas2020/webedit)

[![Firefox](https://img.shields.io/badge/Firefox-Download_ZIP-FF7139?style=for-the-badge&logo=firefoxbrowser&logoColor=white)](https://github.com/v4jas2020/webedit/releases/download/Version.1.F/webedit-0.1.0.zip)
[![Chromium](https://img.shields.io/badge/Chromium-Download_ZIP-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://github.com/v4jas2020/webedit/releases/download/Version.1C/webedit-chromium-0.1.0.zip)

[![Firefox Branch](https://img.shields.io/badge/Branch-Firefox-FF7139?style=for-the-badge&logo=git&logoColor=white)](https://github.com/v4jas2020/webedit/tree/main)
[![Chromium Branch](https://img.shields.io/badge/Branch-Chromium-4285F4?style=for-the-badge&logo=git&logoColor=white)](https://github.com/v4jas2020/webedit/tree/chrome)

[![Chrome Web Store](https://img.shields.io/badge/Chrome_Web_Store-Coming_Soon-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](#chrome-web-store)
[![Version](https://img.shields.io/badge/Version-0.1.C-8957E5?style=for-the-badge)](https://github.com/v4jas2020/webedit/releases/tag/Version.1C)
[![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![Manifest V3](https://img.shields.io/badge/Manifest-V3-orange?style=flat-square)
![Fedora](https://img.shields.io/badge/Developed_on-Fedora-51A2DA?style=flat-square&logo=fedora&logoColor=white)
</div>

> [!IMPORTANT]
> This branch contains the Chromium port of the original Firefox extension WebEdit.
>
> Currently available through GitHub Releases, and git. Chrome Web Store publication is planned once I have enough funds. (You can support me above!)

## About WebEdit
WebEdit is a lightweight Chromium extension designed to save, or preserve local webpage modifications, even if you refresh the page.

Normally, any changes you make through The Developer Tools disappear after a refresh or a reload of a page. WebEdit solves this by allowing users to capture, and store a modified HTML page locally. Don't worry since you can always revert the changes in the plugin popup, or even switch between versions!

There is also no need for an account, external servers or dependencies, everything is stored locally on your device. ***So this means:***

### * NO ACCOUNTS, NO EXTERNAL SERVERS*

## Features:

| Feature: | Description: |
| :--- | :--- |
| Save Page | Capture and preserve modified HTML webpage. |
| Revert Changes | Allows you to revert any saved changes<br/>or unsaved changes from  Chromium Developer<br/>Tools.|
| Export HTML | Download the modified webpage as an HTML file.<br/>Heck yeah, download any webpage too! |
| Version History | Browse and restore previously saved versions,<br/>or older website versions that were saved.|
| Local Storage | Keep modifications inside your browser.<br/>Nothing gets sent to  any external servers,<br/>your data stays with you. |
| Liquid Glass UI | Custom designed interface with smooth transitions.<br/>All made using Inkscape! |

## Browser Compatibility

| Browser | Status |
| :--- | :--- |
| Firefox (Original) | Available on Firefox Add-Ons and Source on Github. <br/> (The main branch)|
| Google Chrome| Released, Works as expected.|
| Chromium| Released, Works as expected.|
| Ungoogled Chromium | Released, Works as expected.|
| Microsoft Edge | Testing.|
| Brave | Testing.|
| Opera | Testing.|

## Installation

### Chrome Web Store:

Install WebEdit directly from the official Chrome Web Store. (Unavailable)

**NOT SUBMITTED TO REVIEW SINCE I DO NOT HAVE FUNDING TO PAY, IF YOU WANT TO HELP SUPPORT ME IN KO-FI!**

### Installation via GitHub Releases.

[![Download Chromium](https://img.shields.io/badge/Chromium-Download_ZIP-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://github.com/v4jas2020/webedit/releases/download/Version.1C/webedit-chromium-0.1.0.zip)

1. Download the ZIP Archive from the button above.
2. Extract the ZIP Archive.
3. Open Chrome or other Chromium based browsers and navigate to:

```text
chrome://extensions/
```

4. Enable **Developer mode**. (Right top corner.)
5. Click **Load unpacked**.
6. Select the extracted folder containing `manifest.json`, or select the `src`folder.

And if you want, star the repository too!

> [!NOTE]
> Chromium keeps unpacked extensions installed after restarting the browser.
> Do not delete the extracted folder after installing WebEdit, if you do the extension will be gone.

### Manual Installation:


1. Clone the repository
```bash
git clone -b chrome https://github.com/v4jas2020/webedit.git
cd webedit
```

2. Open Chrome or Chromium based browsers and navigate to:
``` text
chrome://extensions/
```
It can also be ```brave://extensions/ ; opera://extensions/ ; edge://extensions/``` for other browsers.

3. Enable **Developer mode**.
4. Click **Load Unpacked**.
5. Select the 'src' directory.

>[!NOTE]
> If something is broken please inform the developer, either via contacts or GitHub here.

## Usage

1. Open any website. (Except the default page or settings pages.)
2. Open Developer Tools using `F12` or `CTRL + SHIFT + I`.
3. Modify the webpage's HTML.
4. Open WebEdit. (From the extensions-dropdown, click webedit)
5. Press **Save Page**.
6. Refresh the website.

Your saved HTML modifications will be restored automatically, if you refresh or reload the page.

To access earlier versions or modifications, open **Version History** and
select the version you want to restore.

## Development

The Chromium Version is maintained on this `chrome` branch. <br/>
The original Firefox version is available on the [main branch](https://github.com/v4jas2020/webedit/tree/main), with downloadable builds in releases.

### Requirements:

A recent Chromium-based browser with Manifest V3 support.

### Chrome Developers Links I used to help in rewriting the code

- [Chrome Extensions Documentation](https://developer.chrome.com/docs/extensions/)
- [Manifest V3](https://developer.chrome.com/docs/extensions/develop/migrate/what-is-mv3)
- [Content Scripts](https://developer.chrome.com/docs/extensions/develop/concepts/content-scripts)
- [Storage API](https://developer.chrome.com/docs/extensions/reference/api/storage)

These are the main documents I used to learn, so thanks to all the people who wrote them.


## Support the Project

If you enjoy using WebEdit, consider supporting me, so I could publish the extension and contribute to my clubs coffee fund!

[![Buy me and my club coffee](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/v4jas)
