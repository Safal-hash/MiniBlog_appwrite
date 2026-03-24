import conf from "../conf/conf";

import { Client, Account, ID } from "appwrite";



export class AuthService {
    client = new Client();
    account;

    constructor() {
        this.client
            .setEndpoint(conf.appwriteURL)
            .setProject(conf.appwriteProjectID);
        this.account = new Account(this.client);
    }

    async createAccount(email, password) {
        try {
            const user = await this.account.create({
                userId: ID.unique(),
                email: email,
                password: password
            });
            console.log(user)
        } catch (e) {
            console.error(e)
        }


    }

    async login(email, password) {
        try {
            const session = await this.account.createEmailPasswordSession({
                email: email,
                password: password
            });
            console.log(session)
        } catch (e) {
            console.error(e)
        }
    }

    async getCurrentUser() {
        try {
            const user = await this.account.get();
            if (user) {
                return user;
            }
        } catch (e) {
            console.error(e)
        }
    }

    async logout() {
        try {
            await this.account.deleteSessions();
        } catch (e) {
            console.error(e)
        }
    }
}

const authService = new AuthService();

export default authService;