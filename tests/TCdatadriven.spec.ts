import { test, expect } from '@playwright/test'
import { POManager } from '../pageobject/POManager'
import testdata from '../utils/data.json'

test(`Registration from Data File ${testdata[0].username}`, async ({ page }) => {
    const data = testdata[0]

    const pomanager = new POManager(page)
    const homepage = pomanager.getHomePage()
    await homepage.goTo()
    await homepage.clickOnRegisterLink()


    const registerpage = pomanager.getRegistrationPage()
    await registerpage.registerUser(
        data.firstname,
        data.lastname,
        data.address,
        data.city,
        data.state,
        data.zipCode,
        data.phoneNumber,
        data.ssn,
        data.username,
        data.password,
        data.confirmPassword
    )
    await registerpage.ClickOnRegisterButton()

    await expect(page).toHaveURL('https://parabank.parasoft.com/parabank/register.htm')
})