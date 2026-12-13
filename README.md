<div align="center">
<img src="repositoryAssets/icon128.svg" width="400" alt="WebEdit Logo">


<img src="repositoryAssets/demo.gif" width="450" alt="WebEdit Demonstration (Firefox)">

# WebEdit — The Best Local Web Editor

## **Edit. Save. Restore.**
</div>

<div align="center">

**Originally Developed as a Firefox Extension, now coming to Chromium Based Browsers!**

</div>

<div align="center">

[![Buy me and my club coffee](https://img.shields.io/badge/Buy%20me%20and%20my%20club%20coffee-00060f?style=for-the-badge&logo=ko-fi&logoColor=white)](https://ko-fi.com/v4jas) [![GitHub Stars](https://img.shields.io/github/stars/v4jas2020/webedit?style=for-the-badge&logo=github&label=Star%20this%20repo&color=gold)](https://github.com/v4jas2020/webedit)

[![Firefox](https://img.shields.io/badge/Firefox-Download-FF7139?style=for-the-badge&logo=firefoxbrowser&logoColor=white)](https://addons.mozilla.org/en-US/firefox/addon/webeditv1/)
[![Version](https://img.shields.io/badge/Version-0.1.1-8957E5?style=for-the-badge)](https://addons.mozilla.org/en-US/firefox/addon/webeditv1/)
[![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![Manifest V3](https://img.shields.io/badge/Manifest-V3-orange?style=flat-square)
![Fedora](https://img.shields.io/badge/Developed_on-Fedora-51A2DA?style=flat-square&logo=fedora&logoColor=white)
</div>

> [!IMPORTANT]
> This is a branch of the original Firefox Project "WebEdit", it contains the port of WebEdit to Chromium. </br>
> This is currently under development and not ready to use yet.
></br> This is not available on the Chrome Web Store yet. (Lack of funds)

## About WebEdit
WebEdit is a lightweight Firefox extension designed to save, or preserve local webpage modifications, even if you refresh the page.

Normally, any changes you make through The Developer Tools disappear after a refresh or a reload of a page. WebEdit solves this by allowing users to capture, and store a modified HTML page locally. Don't worry since you can always revert the changes in the plugin popup, or even switch between versions!

There is also no need for an account, external servers or dependencies, everything is stored locally on your device. ***So this means:***

### * NO ACCOUNTS, NO EXTERNAL SERVERS*

## Features:

| Feature: | Description: |
| :--- | :--- |
| Save Page | Capture and preserve modified HTML webpage. |
| Revert Changes | Allows you to revert any saved changes<br/>or unsaved changes from Firefox Development<br/>Tools. |
| Export HTML | Download the modified webpage as an HTML file.<br/>Heck yeah, download any webpage too! |
| Version History | Browse and restore previously saved versions,<br/>or older website versions that were saved.|
| Local Storage | Keep modifications inside your browser.<br/>Nothing gets sent to  any external servers,<br/>your data stays with you. |
| Liquid Glass UI | Custom designed interface with smooth transitions.<br/>All made using Inkscape! |

## Browser Compatibility

| Browser | Status |
| :--- | :--- |
| Firefox (Original) | Available on Firefox Add-Ons and Source on Github. <br/> (The main branch)|
| Google Chrome| In development|
| Chromium| Beta Testing|
| Ungoogled Chromium | Beta Testing|
| Microsoft Edge | Planned |
| Brave | Planned |
| Opera | Planned |

## Installation

### Chrome Web Store:

Install WebEdit directly from the official Chrome Web Store. (Unavailable)

**NOT SUBMITTED TO REVIEW SINCE I DO NOT HAVE FUNDING TO PAY, IF YOU WANT TO HELP SUPPORT ME IN KO-FI!**


### Manual Installation:


1. Clone the repository
```bash
git clone -b chrome https://github.com/v4jas2020/webedit.git
cd webedit
```

2. Open Firefox and navigate to:
``` text
chrome://extensions/
```

3. Enable **Developer mode**.
4. Click **Load Unpacked**.
5. Select the 'src' directory.

> [!Note]
> Some features may not work correctly while the Chromium port is undergoing development.

## Usage

1. Open any website. (Except the default page or settings pages.)
2. Open Developer Tools using `F12` or `CTRL + SHIFT + I`.
3. Modify the webpage's HTML.
4. Open WebEdit.
5. Press **Save Page**.
6. Refresh the website.

Your saved HTML modifications will be restored automatically, if you refresh or reload the page.

To access earlier versions or modifications, open **Version History** and
select the version you want to restore.

## Development

The chromium port is being developed on this branch, to avoid it interfering with the stable Firefox Version.


| Branch| Purpose|
| :--- | :--- |
| main | The Finished Firefox version|
| Chrome/Chromed| Chromium based browser port/versions|

### Chrome Developers Links I used to help in rewriting the code

- [Chrome Extensions Documentation](https://developer.chrome.com/docs/extensions/)
- [Manifest V3](https://developer.chrome.com/docs/extensions/develop/migrate/what-is-mv3)
- [Content Scripts](https://developer.chrome.com/docs/extensions/develop/concepts/content-scripts)
- [Storage API](https://developer.chrome.com/docs/extensions/reference/api/storage)

These are the main documents I used to learn, so thanks to all the people who wrote them.


## Support the Project

If you enjoy using WebEdit, consider supporting me, so I could publish the extension and contribute to my clubs coffee fund!

[![Buy me and my club coffee](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/v4jas)
