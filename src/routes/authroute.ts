import { Hono } from "hono";
import { generateOAuthUrl, GetTokenParams } from "../lib/googleClient.js";
import dotenv from 'dotenv';

dotenv.config()

const GenURL = generateOAuthUrl();
const auth = new Hono()

auth.get('/login', (c) => {
    return c.redirect(GenURL.url)
})

auth.get('/callback', async (c) => {

    
    const url = new URL(c.req.url);
    const code = url.searchParams.get('code') as string;
    const state = url.searchParams.get('state') as string;

    if (state !== GenURL.state) return c.json({ error: 'Invalid state' }, 400);

    const params = await GetTokenParams(code);
    console.log(params);

    const response = await fetch(`https://${process.env.DOMAIN_NAME}/oauth/token`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams(params).toString()
    });

    const jsonResponse = await response.json();
    console.log(jsonResponse);

    if (!response.ok) {
        return c.json({ error: 'Failed to exchange code for tokens' }, 400);
    }


    return c.redirect(`/`);
})


export default auth