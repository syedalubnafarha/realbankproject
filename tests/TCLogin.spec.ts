import { POManager } from '../pageobject/POManager'
import {costomtest as test } from '../fixutres/testfixture'

test('Log In  ', async ({ page,testdataForregistration }) => {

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