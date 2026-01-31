import { test, expect } from "@playwright/test";

test("Convert a simple weather observation", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/");

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("adha hari rasneyi");
  const outputText = page.getByText("අද හරි රස්නෙයි");

  await expect(outputText).toBeVisible();
});

test("Convert an interrogative food question", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/");

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("kanna monavaadha thiyennee?");
  const outputText = page.getByText("කන්න මොනවාද තියෙන්නේ?");

  await expect(outputText).toBeVisible();
});

test("Convert a location inquiry with English word", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/");

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("hospital eka kohedha?");
  const outputText = page.getByText("hospital එක කොහෙද?");

  await expect(outputText).toBeVisible();
});

test("Convert a time inquiry", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/");

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("veelaava kiiyadha?");
  const outputText = page.getByText("වේලාව කීයද?");

  await expect(outputText).toBeVisible();
});

test("Convert a future tense suggestion", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/");

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("api cinema ekata yamu");
  const outputText = page.getByText("අපි cinema එකට යමු");

  await expect(outputText).toBeVisible();
});

test("Convert a descriptive simple sentence", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/");

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("mee paadam godak lassanayi");
  const outputText = page.getByText("මේ පාඩම් ගොඩක් ලස්සනයි");

  await expect(outputText).toBeVisible();
});

test("Convert an ability statement", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/");

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("mata sinhalayen kathaa karanna puLuvan");
  const outputText = page.getByText("මට සින්හලයෙන් කතා කරන්න පුළුවන්");

  await expect(outputText).toBeVisible();
});

test("Convert a past tense possessive sentence", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/");

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("magee phone eka table ekee thibba");
  const outputText = page.getByText("මගේ phone එක table එකේ තිබ්බ");

  await expect(outputText).toBeVisible();
});

test("Convert a need/want statement", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/");

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("mata vathura oonii");
  const outputText = page.getByText("මට වතුර ඕනී");

  await expect(outputText).toBeVisible();
});

test("Convert a present continuous action with place", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/");

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("ohu dhaen pusthakaalayee study karanavaa");
  const outputText = page.getByText("ඔහු දැන් පුස්තකාලයේ study කරනවා");

  await expect(outputText).toBeVisible();
});

test("Convert a preference comparison", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/");

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("mama tea ekata vadaa coffee ekata kaemathiyi");
  const outputText = page.getByText("මම tea එකට වඩා coffee එකට කැමතියි");

  await expect(outputText).toBeVisible();
});

test("Convert a compound sentence with sequential actions", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/");

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("mama supermarket ekata gihilla vegetables tika genalla aavaa");
  const outputText = page.getByText("මම supermarket එකට ගිහිල්ල vegetables ටික ගෙනල්ල ආවා");

  await expect(outputText).toBeVisible();
});

test("Convert a polite helping offer", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/");

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("mata oyaata udhav karanna puLuvandha?");
  const outputText = page.getByText("මට ඔයාට උදව් කරන්න පුළුවන්ද?");

  await expect(outputText).toBeVisible();
});

test("Convert a sentence with numeric count", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/");

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("evun 5 dhenaku innavaa");
  const outputText = page.getByText("එවුන් 5 දෙනකු ඉන්නවා");

  await expect(outputText).toBeVisible();
});

test("Convert a permission request question", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/");

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("mata enna puLuvandha?");
  const outputText = page.getByText("මට එන්න පුළුවන්ද?");

  await expect(outputText).toBeVisible();
});

test("Convert a complex sentence with reason", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/");

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("Mama aave naeththe traffic eka nisayi");
  const outputText = page.getByText("මම ආවෙ නැත්තෙ traffic එක නිසයි");

  await expect(outputText).toBeVisible();
});

test("Convert a recommendation sentence", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/");

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("mee book eka kiyavanna oona");
  const outputText = page.getByText("මේ book එක කියවන්න ඕන");

  await expect(outputText).toBeVisible();
});

test("Convert a comparison with pronoun variation", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/");

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("oyaa mama vagee lokuyi");
  const outputText = page.getByText("ඔයා මම වගේ ලොකුයි");

  await expect(outputText).toBeVisible();
});

test("Convert a negation statement", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/");

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("mata adha office yanna bae");
  const outputText = page.getByText("මට අද office යන්න බැ");

  await expect(outputText).toBeVisible();
});

test("Convert a long paragraph-style input with technical terms", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/");

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("mama adha morning ekee office ekata giyaa. manager ekka thamayi magee team ekee members la ekka meeting ekak thibunee. api project ekee requirements tika discuss kalaa saha timeline eka finalize kalaa. lunch time ekata kalin api presentation eka prepare karanna gaththa. passee client la ekka Zoom meeting ekak thibba. meeting ekee aya project eka hari lassanayi kiyalaa kivva. apita hari sathutuyi. raeta final deliverables tika next week issarahata submit karanna oona. mama evening ekata office eken aava saha gedhara aava. adha hari successful day ekak.");
  const outputText = page.getByText("මම අද morning එකේ office එකට ගියා. manager එක්ක තමයි මගේ team එකේ members ල එක්ක meeting එකක් තිබුනේ. අපි project එකේ requirements ටික discuss කලා සහ timeline එක finalize කලා. lunch time එකට කලින් අපි presentation එක prepare කරන්න ගත්ත. පස්සේ client ල එක්ක Zoom meeting එකක් තිබ්බ. meeting එකේ අය project එක හරි ලස්සනයි කියලා කිව්ව. අපිට හරි සතුටුයි. රැට final deliverables ටික next week ඉස්සරහට submit කරන්න ඕන. මම evening එකට office එකෙන් ආව සහ ගෙදර ආව. අද හරි successful day එකක්.");

  await expect(outputText).toBeVisible();
});

test("Convert a sentence with time format", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/");

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("meeting eka 2.30 PM ta patan gannavaa");
  const outputText = page.getByText("meeting එක 2.30 PM ට පටන් ගන්නවා");

  await expect(outputText).toBeVisible();
});

test("Convert a sentence with repeated emphasis", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/");

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("eka hari lassanayi");
  const outputText = page.getByText("එක හරි ලස්සනයි");

  await expect(outputText).toBeVisible();
});

test("Convert a multi-line input with line breaks", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/");

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("mama gedhara innee, oyaa enavadha?");
  const outputText = page.getByText("මම ගෙදර ඉන්නේ, ඔයා එනවද?");

  await expect(outputText).toBeVisible();
});

test("Convert an informal imperative command", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/");

  const inputBox = page.getByRole("textbox", {
    name: "Input Your Singlish Text Here.",
  });
  await inputBox.fill("issarahata yanna");
  const outputText = page.getByText("ඉස්සරහට යන්න");

  await expect(outputText).toBeVisible();
});
