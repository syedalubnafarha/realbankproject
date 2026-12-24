import { Page, Locator } from '@playwright/test'

export class RegistrationPage {
    private page: Page
    private FirstName: Locator
    private LastName: Locator
    private Address: Locator
    private city: Locator
    private state: Locator
    private ZipCode: Locator
    private phoneNumber: Locator
    private Ssn: Locator
    private UserName: Locator
    private Password: Locator
    private ConfirmPassword: Locator
    private RegisterButton: Locator

    constructor(page: Page) {
        this.page = page
        this.FirstName = page.locator("//input[@id='customer.firstName']")
        this.LastName = page.locator("//input[@id='customer.lastName']")
        this.Address = page.locator("//input[@id='customer.address.street']")
        this.city = page.locator("//input[@id='customer.address.city']")
        this.state = page.locator("//input[@id='customer.address.state']")
        this.ZipCode = page.locator("//input[@id='customer.address.zipCode']")
        this.phoneNumber = page.locator("//input[@id='customer.phoneNumber']")
        this.Ssn = page.locator("//input[@id='customer.ssn']")
        this.UserName = page.locator("//input[@id='customer.username']")
        this.Password = page.locator("//input[@id='customer.password']")
        this.ConfirmPassword = page.locator("//input[@id='repeatedPassword']")
        this.RegisterButton = page.locator("//input[@value='Register']")
    }
    async registerUser(
    
        fname:string,
        lname:string,
        address:string,
        city:string,
        state:string,
        zipcode:string,
        phone:string,
        ssn:string,
        username:string,
        pass:string,
        cpassword:string

    )
    {
        await this.FirstName.fill(fname)
        await this.LastName.fill(lname)
        await this.Address.fill(address)
        await this.city.fill(city)
        await this.state.fill(state)
        await this.ZipCode.fill(zipcode)
        await this.phoneNumber.fill(phone)
        await this.Ssn.fill(ssn)
        await this.UserName.fill(username)
        await this.Password.fill(pass)
        await this.ConfirmPassword.fill(cpassword)
    }
    async ClickOnRegisterButton()
    {
        await this.RegisterButton.click()
    }
}