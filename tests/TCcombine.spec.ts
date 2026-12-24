import { POManager } from '../pageobject/POManager'
import {costomtest as test } from '../fixutres/testfixture'

test('@sanityRegistration ', async ({ page,testdataForregistration }) => {

    // const homepage = new Homepage(page)
    const pomanager = new POManager(page)
    const homepage = pomanager.getHomePage()
    await homepage.goTo()
    await homepage.clickOnRegisterLink()


    const registerpage = pomanager.getRegistrationPage()
    await registerpage.registerUser(
        testdataForregistration.firstname,
        testdataForregistration.lastname,
        testdataForregistration.address,
        testdataForregistration.city,
        testdataForregistration.state,
        testdataForregistration.zipcode,
        testdataForregistration.phonenumber,
        testdataForregistration.ssn,
        testdataForregistration.username,
        testdataForregistration.password,
        testdataForregistration.confirmpassword
    )
    await registerpage.ClickOnRegisterButton()

//    await expect(page).toHaveURL('https://parabank.parasoft.com/parabank/register.htm')
})

test('@regressionLog In  ', async ({ page,testdataForregistration }) => {

    // const homepage = new Homepage(page)
    const pomanager = new POManager(page)
    const homepage = pomanager.getHomePage()
    await homepage.goTo()
    await homepage.clickOnRegisterLink()


    const loginpage=pomanager.getLoginPage()
    await loginpage.loginToApp(
        testdataForregistration.username,
        testdataForregistration.password

    )
})