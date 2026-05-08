import { Page, Locator } from '@playwright/test';

export class LoginPage {

    //Property declaration and type of locators

    readonly page : Page;
    readonly usernametextbox: Locator;
    readonly passwordtextbox: Locator;
    readonly loginbutton: Locator;  

    constructor(page : Page) { 
        //intialization the value of locators insider constructor
        this.page = page;
        // this.usernametextbox = page2.locator('id="idToken1"');
        // this.passwordtextbox = page2.locator('id="idToken2"');
        // this.loginbutton = page2.locator('id="loginButton_0"');

        this.usernametextbox = page.locator('[data-test="username"]');
        this.passwordtextbox = page.locator('[data-test="password"]');
        this.loginbutton = page.locator('[data-test="login-button"]');
    }  

    //Open the application

    async openapplication() {

     //   this.page1.goto('https://iam.iapp-uat.cscglobal.com/am/XUI/?realm=/employees&service=ServiceAccountLogin#login/');
    await this.page.goto("https://www.saucedemo.com/");

    }


//define the methods for login page
    async login(username1: string, password1: string) {
        await this.usernametextbox.fill(username1);
        await this.passwordtextbox.fill(password1);
        await this.loginbutton.click();
    }

}