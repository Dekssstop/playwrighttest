import { test, expect, Page, Locator } from '@playwright/test';

test('login test', async ({ page }) =>{
    await page.goto("https://practicetestautomation.com/practice-test-login")
    const Email:Locator = await page.locator('#username')
    const Password:Locator = await page.locator('#password')
    const LoginBtn:Locator = await page.locator('#submit')

    await Email.fill("student") 
    await Password.fill("Password123")
    await LoginBtn.click()

    const title = await page.title()
    console.log("The title is:", title)

    await page.screenshot({path: 'login.png'})
    expect(title).toEqual('Logged In Successfully | Practice Test Automation')
})