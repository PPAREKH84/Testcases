# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Alluretestreport-1.spec.ts >> Report practice-2
- Location: tests\Alluretestreport-1.spec.ts:8:5

# Error details

```
Error: expect(page).toHaveTitle(expected) failed

Expected: "Google1"
Received: "Google"
Timeout:  5000ms

Call log:
  - Expect "toHaveTitle" with timeout 5000ms
    9 × unexpected value "Google"

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e2]:
    - navigation [ref=e3]:
      - link "About" [ref=e4] [cursor=pointer]:
        - /url: https://about.google/?fg=1&utm_source=google-US&utm_medium=referral&utm_campaign=hp-header
      - link "Store" [ref=e5] [cursor=pointer]:
        - /url: https://store.google.com/US?utm_source=hp_header&utm_medium=google_ooo&utm_campaign=GS100042&hl=en-US
      - generic [ref=e7]:
        - generic [ref=e8]:
          - link "Gmail" [ref=e10] [cursor=pointer]:
            - /url: https://mail.google.com/mail/&ogbl
          - link "Search for Images" [ref=e12] [cursor=pointer]:
            - /url: https://www.google.com/imghp?hl=en&ogbl
            - text: Images
        - button "Google apps" [ref=e15] [cursor=pointer]:
          - img [ref=e16]
        - link "Sign in" [ref=e20] [cursor=pointer]:
          - /url: https://accounts.google.com/ServiceLogin?hl=en&passive=true&continue=https://www.google.com/&ec=futura_exp_og_so_72776762_e
    - img "Google" [ref=e23]
    - search [ref=e31]:
      - generic [ref=e33]:
        - generic [ref=e35]:
          - button "Upload files or images" [ref=e37] [cursor=pointer]:
            - img [ref=e39]
          - combobox "Search" [active] [ref=e42]
          - generic [ref=e43]:
            - generic [ref=e44]:
              - button "Search by voice" [ref=e45] [cursor=pointer]:
                - img [ref=e46]
              - button "Search by image" [ref=e48] [cursor=pointer]:
                - img [ref=e49]
            - link "AI Mode" [ref=e51] [cursor=pointer]:
              - generic [ref=e53]:
                - img [ref=e55]
                - generic [ref=e62]: AI Mode
        - generic [ref=e64]:
          - button "Google Search" [ref=e65] [cursor=pointer]
          - button "I'm Feeling Lucky" [ref=e66] [cursor=pointer]
    - generic [ref=e75]:
      - img [ref=e78]
      - generic [ref=e79]: New!
      - link "Google Fitbit Air offers a deeper look at your health in a lighter, smarter way" [ref=e80] [cursor=pointer]
    - contentinfo [ref=e82]:
      - generic [ref=e83]:
        - generic [ref=e84]:
          - link "Advertising" [ref=e85] [cursor=pointer]:
            - /url: https://www.google.com/intl/en_us/ads/?subid=ww-ww-et-g-awa-a-g_hpafoot1_1!o2&utm_source=google.com&utm_medium=referral&utm_campaign=google_hpafooter&fg=1
          - link "Business" [ref=e86] [cursor=pointer]:
            - /url: https://www.google.com/services/?subid=ww-ww-et-g-awa-a-g_hpbfoot1_1!o2&utm_source=google.com&utm_medium=referral&utm_campaign=google_hpbfooter&fg=1
          - link "How Search works" [ref=e87] [cursor=pointer]:
            - /url: https://google.com/search/howsearchworks/?fg=1
        - link "Applying AI towards science and the environment" [ref=e89] [cursor=pointer]:
          - /url: https://ai.google/societal-impact/?utm_source=googlehpfooter&utm_medium=housepromos&utm_campaign=bottom-footer
        - generic [ref=e90]:
          - link "Privacy" [ref=e91] [cursor=pointer]:
            - /url: https://policies.google.com/privacy?hl=en&fg=1
          - link "Terms" [ref=e92] [cursor=pointer]:
            - /url: https://policies.google.com/terms?hl=en&fg=1
          - button "Settings" [ref=e96] [cursor=pointer]:
            - generic [ref=e97]: Settings
  - generic:
    - dialog "Choose Chrome, the browser built by Google":
      - generic [ref=e106]:
        - generic [ref=e107]: Choose Chrome, the browser built by Google
        - generic [ref=e108]: Try a fast, secure browser with automatic updates
        - generic [ref=e109]:
          - button "Don't use Chrome" [ref=e111] [cursor=pointer]:
            - generic [ref=e113]: Don't use Chrome
          - button "Get Chrome" [ref=e115] [cursor=pointer]:
            - generic [ref=e117]: Get Chrome
```

# Test source

```ts
  1  | import {test,expect}     from '@playwright/test';
  2  | 
  3  | test('Report practice-1', async ({ page }) => {
  4  |     await page.goto("https:///www.google.com");
  5  |     await expect(page).toHaveTitle("Google");
  6  | })
  7  | 
  8  | test('Report practice-2', async ({ page }) => {
  9  |     await page.goto("https:///www.google.com");
> 10 |     await expect(page).toHaveTitle("Google1");
     |                        ^ Error: expect(page).toHaveTitle(expected) failed
  11 | })
  12 | 
  13 | test('Report practice-3', async ({ page }) => {
  14 |     await page.goto("https:///www.google.com");
  15 |     await expect(page).toHaveTitle("Google");
  16 | })
```