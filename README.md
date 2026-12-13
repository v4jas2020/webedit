<div align="center">
<img src="repositoryAssets/readmelogo.svg" width="400" alt="WebEdit Logo">


<img src="repositoryAssets/demo.gif" width="450" alt="WebEdit Demonstration">

# WebEdit — The Best Local Web Editor

## **Edit. Save. Restore.**
</div>

<div align="center">

**A local Firefox extension that makes temporary webpage modifications persistent. (Firefox Development Tool Edits in any HTML page can be saved!)**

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

## About WebEdit
WebEdit is a lightweight Firefox extension designed to save, or preserve local webpage modifications, even if you refresh the page.

Normally, any changes you make through Firefox Developer Tools disappear after a refresh or a reload of a page. WebEdit solves this by allowing users to capture, and store a modified HTML page locally. Don't worry since you can always revert the changes in the plugin popup, or even switch between versions!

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
| Liquid Glass UI | Custom-designed interface with smooth transitions.<br/>All made using Inkscape! |

## Installation

### Firefox Add-ons | (Under review check the local install instead!)

Install WebEdit directly from the official Firefox Add-ons store. 

<a href="https://addons.mozilla.org/en-US/firefox/addon/webeditv1/">
    <img src="https://img.shields.io/badge/Add_to_Firefox-FF7139?style=for-the-badge&logo=firefoxbrowser&logoColor=white" alt="Add to Firefox">
</a>

### Manual Installation:


1. Clone the repository
```bash
git clone https://github.com/v4jas2020/webedit.git
cd webedit
```

2. Open Firefox and navigate to:
``` text
about:debugging#/runtime/this-firefox
```

3. Select **Load Temporary Add-on**.
4. Open `src/manifest.json`.

The extension will remain install until Firefox is restarted.

## Usage

1. Open any website. (Except the default page or settings pages.)
2. Open Firefox Developer Tools using `F12` or `CTRL + SHIFT + I`.
3. Modify the webpage's HTML.
4. Open WebEdit.
5. Press **Save Page**.
6. Refresh the website.

Your saved HTML modifications will be restored automatically, if you refresh or reload the page.

To access earlier versions or modifications, open **Version History** and
select the version you want to restore.

## Development

The plugin will stay like this, other than for graphical changes.

A Branch of the repo containing a port or a repo called WebEdit Chrome will be made, if I can get the funding to put it to chrome store.

### Requirements:

Firefox version 140 or above.


### Huge thanks to all the Mozilla people who wrote the documentations!

## Support the Project



If you enjoy using WebEdit, consider supporting me, and my clubs coffee fund!

[![Buy me and my club coffee](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/v4jas)
