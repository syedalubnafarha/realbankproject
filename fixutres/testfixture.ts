import {test,expect} from '@playwright/test'

interface RegistrationData {

firstname:string;
lastname:string;
city:string;
address:string;
state:string;
zipcode:string;
phonenumber:string;
ssn:string;
username:string;
password:string;
confirmpassword:string;
}

interface CustomFixtures {
testdataForregistration:RegistrationData;
}

export const costomtest = test.extend<CustomFixtures>({
testdataForregistration: async({},use)=> {
await use({
firstname:"ss",
lastname:"ss1",
city:"hyd",
address:"hyd",
state:"TS",
zipcode:"123456789",
phonenumber:"1234567890",
ssn:"12334567",
username:"ssreg",
password:"ssreg",
confirmpassword:"ssreg"
});
}
});

export{expect};