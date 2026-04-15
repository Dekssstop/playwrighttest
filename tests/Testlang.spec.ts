// import {hello, hello2} from './demo/hello'

 import {test,  expect } from "@playwright/test";

 // console.log(hello())
 // console.log(hello2())

 test('My First Test', async ({page}) => {
    
  await page.goto('https://app.doconchain.com/');
  await page.getByRole('button', { name: 'LOGIN' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('docontesttwo@gmail.com');
  await page.getByRole('textbox', { name: 'Password' }).fill('1q2w3e$R');
  await page.getByRole('button', { name: 'LOG IN' }).click();
  await page.getByRole('button', { name: 'Skip and don’t remind me' }).click();
  await page.getByRole('link', { name: 'Sign', exact: true }).click();
  await page.getByRole('button', { name: 'TD' }).click();
  await page.getByRole('button', { name: 'Log out' }).click();

 })

