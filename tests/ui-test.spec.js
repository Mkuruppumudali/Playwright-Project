import { test, expect } from "@playwright/test";

test("Sinhala output updates automatically in real-time", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/");

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("mama adha office yanavaa eth traffic eka nisaa late venna puluvan");
  
  const outputText = page.getByText("මම අද office යනවා එත් traffic එක නිසා late වෙන්න පුලුවන්");

  await expect(outputText).toBeVisible();
});