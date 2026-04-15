import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://app.doconchain.com/');
  await page.getByRole('button', { name: 'LOGIN' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('docontesttwo@gmail.com');
  await page.getByRole('textbox', { name: 'Password' }).fill('1q2w3e$R');
  await page.getByRole('button', { name: 'LOG IN' }).click();
  await page.getByRole('button', { name: 'Skip and don’t remind me' }).click();
  await page.getByRole('button', { name: 'DOC Sign Sign documents with' }).getByRole('button').click();
  await expect(page.getByTestId('modal-wrapper-inner').getByRole('heading', { name: 'DOC Sign' })).toBeVisible();
  await page.getByRole('button', { name: 'Drag and drop or Click to' }).click();
  //await page.getByText('August 31, 2025 - 8:58 PMTDTD0HomeSignTemplatesVerifyProtectComing').setInputFiles('A4Q_SeleniumTesterFoundation_Syllabus V1.0.pdf');
  //page.locator('xpath=//*[@id="modal-wrapper"]/div[1]/div/div/div/div/div[2]/div[2]/div[1]').click()
  const [fileChooser] = await Promise.all([
  page.waitForEvent('filechooser'),
  page.click('xpath=//*[@id="modal-wrapper"]/div[1]/div/div/div/div/div[2]/div[2]/div[1]') // button that triggers file input
]);

await fileChooser.setFiles('A4Q_SeleniumTesterFoundation_Syllabus V1.0.pdf');
 //await page.locator('//*[@id="modal-wrapper"]/div[1]/div/div/div/div/div[2]/div[2]/div[1]').setInputFiles('A4Q_SeleniumTesterFoundation_Syllabus V1.0.pdf');
  await expect(page.getByTestId('modal-wrapper-inner')).toContainText('CREATE PROJECT');

  await page.getByRole('button', { name: 'CREATE PROJECT', exact: true }).click();
//  await page.goto('https://app.doconchain.com/0o2WW9It2sIpYNp');
  await page.locator('div').filter({ hasText: "docontestthree@maildrop.cc" }).getByRole('button').click();
  await page.getByRole('button', { name: 'SELECT ROLE' }).click();
  await page.locator('#menu-panel').getByText('Signer').click();
  await page.getByRole('button', { name: 'Done' }).click();
  await page.getByRole('button', { name: 'My Signature My Signature' }).click();
  await page.getByRole('button', { name: 'Close' }).click();
  await page.getByRole('application').filter({ hasText: /^Sign$/ }).locator('div').nth(1).click();
  await page.locator('.flex.flex-col.grow.min-h-24.overflow-y-auto').click();
  await page.getByText('TTTest Account Doc').click();
  await page.getByText('tethree etstdocontestthree@').click();
  await page.locator('.flex.flex-col.grow.min-h-24.overflow-y-auto').click();
  await page.getByRole('application').filter({ hasText: /^Sign$/ }).locator('div').first().click();
  await page.locator('div').filter({ hasText: /^A4Q_SeleniumTesterFoundation_Syllabus V1\.0\(1\)$/ }).getByRole('button').click();
  await page.getByRole('heading', { name: 'A4Q_SeleniumTesterFoundation_Syllabus V1.0(1)' }).click();
  await page.getByRole('heading', { name: 'A4Q_SeleniumTesterFoundation_Syllabus V1.0(1)' }).press('ControlOrMeta+a');
  await page.getByRole('heading', { name: 'A4Q_SeleniumTesterFoundation_Syllabus V1.0(1)' }).fill('Autotest');
  await page.locator('div').filter({ hasText: /^Autotest$/ }).getByRole('button').click();
  await page.getByRole('button', { name: 'Send Now' }).click();
  await page.getByRole('button', { name: 'YES' }).click();
});