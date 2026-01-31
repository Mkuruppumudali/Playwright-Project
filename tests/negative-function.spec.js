import { test, expect } from "@playwright/test";

test("Handle input with no spaces (joined words)", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/");

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("mamagedarayanavaa");
  
  const outputText = page.getByText("මම ගෙදර යනවා");

  await expect(outputText).toBeVisible();
});

test("Handle sentence with heavy spelling mistakes", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/");

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("mam gedr enwa");
  
  const outputText = page.getByText("මම ගෙදර යනවා");

  await expect(outputText).toBeVisible();
});

test("Handle mixed slang with spelling errors", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/");

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("adoo mam offce ynne na bn");
  
  const outputText = page.getByText("අඩෝ මම office යන්නේ නෑ බන්");

  await expect(outputText).toBeVisible();
});

test("Handle sentence with incorrect word order", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/");

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("yanava class mama");
  
  const outputText = page.getByText("මම class යනවා");

  await expect(outputText).toBeVisible();
});

test("Handle incorrect tense construction", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/");

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("mama iiyee yanne na");
  
  const outputText = page.getByText("මම ඊයේ ගියේ නෑ");

  await expect(outputText).toBeVisible();
});

test("Handle repeated unnecessary characters", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/");

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("mamaaaa class yanavaaa");
  
  const outputText = page.getByText("මම class යනවා");

  await expect(outputText).toBeVisible();
});

test("Handle excessive English content in sentence", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/");

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("mat class yanna late because traffic very heavy today morning");
  
  const outputText = page.getByText("මට class යන්න late because traffic very heavy today morning");

  await expect(outputText).toBeVisible();
});

test("Handle multi-line broken sentence structure", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/");

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("adha class/nyanavaa/nnadha");
  
  const outputText = page.getByText("Output formatting and meaning incorrect");

  await expect(outputText).toBeVisible();
});

test("Handle numeric noise disrupting sentence", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/");

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("mama 123 office yanavaa 456");
  
  const outputText = page.getByText("මම office යනවා");

  await expect(outputText).toBeVisible();
});

test("Handle sentence with only special characters", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/");

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("!!! ??? ... ,,, ;;;");
  
  const outputText = page.getByText("Error or no output");

  await expect(outputText).toBeVisible();
});

