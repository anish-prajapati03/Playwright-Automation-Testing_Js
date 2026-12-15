# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: MultiplePages.spec.js >> Multiple Pages Demo
- Location: tests\MultiplePages.spec.js:3:1

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected: "selenium"
Received: "https://www.selenium.dev/"
Timeout:  5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    13 × locator resolved to <html lang="en" itemscope="" class="no-js" itemtype="http://schema.org/WebPage">…</html>
       - unexpected value "https://www.selenium.dev/"

```

```yaml
- banner:
  - navigation:
    - link "Selenium logo green":
      - /url: /
      - img "Selenium logo green"
    - list:
      - listitem:
        - button "About"
      - listitem:
        - link "Downloads":
          - /url: /downloads
      - listitem:
        - link "Documentation":
          - /url: /documentation
      - listitem:
        - link "Projects":
          - /url: /projects
      - listitem:
        - link "Support":
          - /url: /support
      - listitem:
        - link "Blog":
          - /url: /blog
      - listitem:
        - 'button "Code example language: Java"': Java
      - listitem:
        - button "English"
    - button "Search (Ctrl+K)":
      - text: Search
      - img
      - text: K
- main:
  - heading "Automate any browser, from any language." [level=1]
  - paragraph:
    - text: Selenium is a browser automation tool that gives you full control over Chrome, Firefox, Edge and Safari. Write your scripts in Java, Python, C#, Ruby, JavaScript or Kotlin using the official
    - link "W3C WebDriver standard":
      - /url: https://w3c.github.io/webdriver-bidi/
    - text: .
  - link "Get started":
    - /url: /documentation/webdriver/getting_started/
  - link "Using AI agents":
    - /url: /documentation/ai_agents/
  - paragraph: "Works out of the box: Selenium downloads what it needs to talk to your browser, so there is nothing to install by hand."
  - heading "Install Selenium and run your first script" [level=2]
  - paragraph: Add the Selenium package for your language, then run the script below. It opens Chrome, loads a page and closes the browser again.
  - tablist "Code example language":
    - tab "Java" [selected]
    - tab "Python"
    - tab "C#"
    - tab "Ruby"
    - tab "JavaScript"
    - tab "Kotlin"
  - tabpanel "Java":
    - paragraph:
      - text: "Java: add"
      - code: org.seleniumhq.selenium:selenium-java
      - text: "to your build, then run:"
    - code: "package dev.selenium.hello; import org.openqa.selenium.WebDriver; import org.openqa.selenium.chrome.ChromeDriver; public class HelloSelenium { public static void main(String[] args) { WebDriver driver = new ChromeDriver(); driver.get(\"https://selenium.dev\"); driver.quit(); } }"
    - link "View on GitHub":
      - /url: https://github.com/SeleniumHQ/seleniumhq.github.io/blob/trunk//examples/java/src/test/java/dev/selenium/hello/HelloSelenium.java
      - strong: View on GitHub
  - paragraph:
    - text: Need more detail? Follow the
    - link "Getting Started guide":
      - /url: /documentation/webdriver/getting_started/
    - text: .
  - heading "Pick your tool" [level=2]
  - img "Selenium WebDriver"
  - heading "Selenium WebDriver" [level=4]
  - paragraph
  - paragraph:
    - strong: Use this when
    - text: you want to drive a browser from code in your own language. WebDriver is a collection of language-specific bindings that control a real browser the way a user would, and it is the foundation for everything else Selenium does.
  - paragraph
  - link "Read more":
    - /url: /documentation/webdriver/
  - img "Selenium Grid"
  - heading "Selenium Grid" [level=4]
  - paragraph
  - paragraph:
    - strong: Use this when
    - text: you need to run your WebDriver tests on several machines, browsers and operating systems at once. Grid distributes sessions from a central point so you can run against a vast combination of environments in parallel.
  - paragraph
  - link "Read more":
    - /url: /documentation/grid/
  - heading "Used by projects and teams including" [level=2]
  - paragraph:
    - link "34,660 GitHub stars":
      - /url: https://github.com/SeleniumHQ/selenium/stargazers
  - list:
    - listitem:
      - link "Wikimedia Foundation":
        - /url: https://www.wikimedia.org/
        - img "Wikimedia Foundation"
    - listitem:
      - link "OpenStack":
        - /url: https://www.openstack.org/
        - img "OpenStack"
    - listitem:
      - link "Jenkins":
        - /url: https://www.jenkins.io/
        - img "Jenkins"
    - listitem:
      - link "Drupal":
        - /url: https://www.drupal.org/
        - img "Drupal"
    - listitem:
      - link "Moodle":
        - /url: https://moodle.org/
    - listitem:
      - link "Mozilla":
        - /url: https://www.mozilla.org/
    - listitem:
      - link "Progress":
        - /url: https://www.progress.com/
    - listitem:
      - link "trivago":
        - /url: https://www.trivago.com/
  - paragraph:
    - text: Does your organisation use Selenium?
    - link "Add your logo":
      - /url: https://github.com/SeleniumHQ/seleniumhq.github.io/issues/new?template=used_by_logo.yml
  - paragraph:
    - text: Logos are trademarks of their respective owners. Showing them does not mean these organisations endorse Selenium. The Wikimedia Foundation logo is a trademark of the Wikimedia Foundation and is used with the permission of the Wikimedia Foundation. We are not endorsed by or affiliated with the Wikimedia Foundation. Jenkins logo by the
    - link "Jenkins project":
      - /url: https://jenkins.io/
    - text: ","
    - link "CC BY-SA 3.0":
      - /url: https://creativecommons.org/licenses/by-sa/3.0/
    - text: .
  - heading "Development Partners" [level=2]
  - link "BrowserStack":
    - /url: https://www.browserstack.com/automate?utm_campaign=open-source-sponsor&utm_campaigncode=701OW000009sQwVYAU&utm_medium=partnered&utm_source=seleniumorg
    - img "BrowserStack"
  - link "TestMu AI (formerly LambdaTest)":
    - /url: https://www.testmuai.com
    - img "TestMu AI (formerly LambdaTest)"
  - heading "Selenium Level Sponsors" [level=2]
  - link "Bright Data":
    - /url: https://brightdata.com/?utm_source=brand&utm_campaign=brnd-mkt_partners_selenium
    - img "Bright Data"
  - link "Applitools":
    - /url: https://applitools.com/
    - img "Applitools"
  - link "Thordata":
    - /url: https://www.thordata.com/?ls=waOicIkB&lk=selenium
    - img "Thordata"
  - heading "News" [level=2]
  - heading "Selenium 4.54 Released!" [level=4]
  - paragraph: Monday, November 23, 2026
  - paragraph:
    - text: By Diego Molina
    - link "@diemol":
      - /url: https://www.diemol.com
  - paragraph: Today we’re happy to announce that Selenium 4.54 has been released!
  - link "Read More":
    - /url: https://www.selenium.dev/blog/2026/selenium-4-54-released/
  - heading "Selenium 4.53 Released!" [level=4]
  - paragraph: Tuesday, November 17, 2026
  - paragraph:
    - text: By Diego Molina
    - link "@diemol":
      - /url: https://www.diemol.com
  - paragraph: Today we’re happy to announce that Selenium 4.53 has been released!
  - link "Read More":
    - /url: https://www.selenium.dev/blog/2026/selenium-4-53-released/
  - heading "Selenium 4.52 Released!" [level=4]
  - paragraph: Thursday, October 29, 2026
  - paragraph:
    - text: By Diego Molina
    - link "@diemol":
      - /url: https://www.diemol.com
  - paragraph: Today we’re happy to announce that Selenium 4.52 has been released!
  - link "Read More":
    - /url: https://www.selenium.dev/blog/2026/selenium-4-52-released/
  - link "More news":
    - /url: /blog
  - heading "Support the Selenium Project" [level=2]
  - paragraph: Learn more or view the full list of sponsors.
  - link "Learn more":
    - /url: /sponsors
  - heading "Donate to Selenium" [level=2]
  - heading "through Open Collective" [level=3]:
    - text: through
    - link "Open Collective":
      - /url: https://opencollective.com/selenium
- contentinfo:
  - list:
    - listitem "Selenium Linkedin":
      - link "Selenium Linkedin":
        - /url: https://www.linkedin.com/company/4826427/
    - listitem "Selenium X":
      - link "Selenium X":
        - /url: https://x.com/SeleniumHQ
    - listitem "Selenium Community YouTube Channel":
      - link "Selenium Community YouTube Channel":
        - /url: https://www.youtube.com/@SeleniumHQProject/
    - listitem "Selenium Mastodon":
      - link "Selenium Mastodon":
        - /url: https://mastodon.social/@seleniumHQ@fosstodon.org
    - listitem "Selenium BlueSky":
      - link "Selenium BlueSky":
        - /url: https://bsky.app/profile/seleniumconf.bsky.social
    - listitem "User mailing list":
      - link "User mailing list":
        - /url: https://groups.google.com/group/selenium-users
    - listitem "SeleniumConf YouTube Channel":
      - link "SeleniumConf YouTube Channel":
        - /url: https://www.youtube.com/channel/UCbDlgX_613xNMrDqCe3QNEw
  - list:
    - listitem "Software Freedom Conservancy":
      - link "Software Freedom Conservancy":
        - /url: mailto:selenium@sfconservancy.org
    - listitem "GitHub":
      - link "GitHub":
        - /url: https://github.com/seleniumhq/selenium
    - listitem "Slack":
      - link "Slack":
        - /url: https://inviter.co/seleniumhq
    - listitem "IRC":
      - link "IRC":
        - /url: https://web.libera.chat/#selenium
    - listitem "Developer mailing list":
      - link "Developer mailing list":
        - /url: https://groups.google.com/g/selenium-developers
  - link "Deploys by Netlify":
    - /url: https://www.netlify.com
    - img "Deploys by Netlify"
  - text: © 2026 Software Freedom Conservancy All Rights Reserved
  - paragraph:
    - link "About Selenium":
      - /url: /about/
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test'
  2  | 
  3  | test('Multiple Pages Demo', async ({ context }) => {
  4  |     const page1 = await context.newPage();
  5  |     await page1.goto('https://www.selenium.dev/');
  6  |     await page1.waitForTimeout(3000);
  7  | 
  8  |     const page2 = await context.newPage();
  9  |     await page2.goto('https://playwright.dev/')
  10 |     await page2.waitForTimeout(3000)
  11 | 
> 12 |     await expect(page1).toHaveURL('selenium');
     |                         ^ Error: expect(page).toHaveURL(expected) failed
  13 |     await expect(page2).toHaveURL('playwright');
  14 | 
  15 |     await context.close();
  16 | })
```