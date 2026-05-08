import {test as basetest } from '@playwright/test';

type MyFixtures = {
    logindata:any;
    recruitdata:any;
}   

export let test1 = basetest.extend<MyFixtures>({
    logindata: {
        username: "Admin",
        password: "admin123"
    },
    recruitdata: {
        firstname: "Parthik",
        middlename: "Kiran",
        lastname: "Parekh",
        email: "parekh@gmail.com"
    }
})