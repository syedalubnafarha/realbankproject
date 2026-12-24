/*import {test , expect} from '@playwright/test'
import { Homepage } from '../pageobject/Homepage'
import { RegistrationPage } from '../pageobject/RegistrationPage'

test('Registration ',async ({page})=>{

    const homepage = new Homepage(page)
    await homepage.goTo()
    await homepage.clickOnRegisterLink()


    const registerpage = new RegistrationPage(page)
    await registerpage.registerUser(
        'G', 'QA', 'Hyd', 'TG', '12345678', '0123456789', '312313', 'GQA', 'gqa1234', 'gqa1234', '2312312'
    )
    await registerpage.ClickOnRegisterButton()

    await expect(page).toHaveURL('https://parabank.parasoft.com/parabank/register.htm')


})*/

import { test, expect } from '@playwright/test'
//import { Homepage } from '../pageobject/Homepage'
//import { RegistrationPage } from '../pageobject/RegistrationPage'
import { POManager } from '../pageobject/POManager'

test('Registration ', async ({ page }) => {

    // const homepage = new Homepage(page)
    const pomanager = new POManager(page)
    const homepage = pomanager.getHomePage()
    await homepage.goTo()
    await homepage.clickOnRegisterLink()


    const registerpage = pomanager.getRegistrationPage()
    await registerpage.registerUser(
        'G1', 'QA1', 'Hyd', 'TG', '12345678', '0123456789', '312313', 'GQA1', 'gqa12345', 'gqa12345', '2312312'
    )
    await registerpage.ClickOnRegisterButton()

    await expect(page).toHaveURL('https://parabank.parasoft.com/parabank/register.htm')
})