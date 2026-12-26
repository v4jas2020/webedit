<div align="center">
 ## FOR THE CHROMIUM SHIP LOOK AT THE CHROMIUM BRANCH
</div>

I know this will make the readme look bad but fucking read it atleast before saying your readme looks AI generated. I spent a long time putting in the pictures finding fucking ways to make the button logos, I made a slogan, I used satire and called it the best browser extensions and yall fucking wont go to read the entire readme, I spent so much trying to make it beautiful because its ofc on mozillas store, on chrome store (soon). What part of it is fucking AI, look at the time spent on the readme, I write markdown all the time when using social medias, if your looking for boring readmes I wont do them. I spoke about this in slack, maybe because you cant make such readmes doesnt mean I cant. if you though the slogan was AI generated fuck no since I though of that myself using a thing named "Human Intelegence" and my brain. Atleast say what part is AI.

<div align="center">
<img src="repositoryAssets/readmelogo.svg" width="400" alt="WebEdit Logo">


<img src="repositoryAssets/demo.gif" width="450" alt="WebEdit Demonstration">

# WebEdit — ~~The Best Local Web Editor~~ I made up this part

</div>

<div align="center">

**A local Firefox extension that makes temporary webpage modifications persistent. (Firefox Development Tool Edits in any HTML page can be saved!)**

</div>

<div align="center">

[![Buy me and my club coffee](https://img.shields.io/badge/Buy%20me%20and%20my%20club%20coffee-00060f?style=for-the-badge&logo=ko-fi&logoColor=white)](https://ko-fi.com/v4jas) [![GitHub Stars](https://img.shields.io/github/stars/v4jas2020/webedit?style=for-the-badge&logo=github&label=Star%20this%20repo&color=gold)](https://github.com/v4jas2020/webedit)

[![Firefox](https://img.shields.io/badge/Firefox-Download_ZIP-FF7139?style=for-the-badge&logo=firefoxbrowser&logoColor=white)](https://github.com/v4jas2020/webedit/releases/download/Version.1.F/webedit-0.1.0.zip)
[![Chromium](https://img.shields.io/badge/Chromium-Download_ZIP-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://github.com/v4jas2020/webedit/releases/download/Version.1C/webedit-chromium-0.1.0.zip)

[![Firefox Branch](https://img.shields.io/badge/Branch-Firefox-FF7139?style=for-the-badge&logo=git&logoColor=white)](https://github.com/v4jas2020/webedit/tree/main)
[![Chromium Branch](https://img.shields.io/badge/Branch-Chromium-4285F4?style=for-the-badge&logo=git&logoColor=white)](https://github.com/v4jas2020/webedit/tree/chrome)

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

### * NO ACCOUNTS, NO EXTERNAL SERVERS NEEDED*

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

### Firefox Add-ons |

Install WebEdit directly from the official Firefox Add-ons store. 

<a href="https://addons.mozilla.org/en-US/firefox/addon/webeditv1/">
    <img src="https://img.shields.io/badge/Add_to_Firefox-FF7139?style=for-the-badge&logo=firefoxbrowser&logoColor=white" alt="Add to Firefox">
</a>

### Installation via GitHub Releases. (If you wanna test)

[![Download Firefox](https://img.shields.io/badge/Firefox-Download_ZIP-FF7139?style=for-the-badge&logo=firefoxbrowser&logoColor=white)](https://github.com/v4jas2020/webedit/releases/download/Version.1.F/webedit-0.1.0.zip)

1. Download the ZIP Archive from button above.
2. Extract the ZIP Archive into a folder.
3. Open Firefox and navigate to:

```text
about:debugging#/runtime/this-firefox
```
4. Click **Load Temporary Add-on**.
5. Select the `manifest.json` file inside the extracted folder.

And if you want start the repository too!

> [!NOTE]
> Firefox removes temporary installed extensions when browser restarts. For permanent use please download the extension from the official Firefox Add-ons store once it releases there!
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

> [!NOTE]
> Firefox removes temporary installed extensions when browser restarts. For permanent use please download the extension from the official Firefox Add-ons store once it releases there!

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

The original Firefox Version is maintained on this `main` branch. </br>
The Chromium version is available on [chrome branch](https://github.com/v4jas2020/webedit/tree/chrome), with downloadable builds in releases.

### Requirements:

Firefox version 140 or above. 


### Huge thanks to all the Mozilla people who wrote the documentations!

## Support the Project



If you enjoy using WebEdit, consider supporting me, and my clubs coffee fund!

[![Buy me and my club coffee](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/v4jas)
