
import {api} from '$lib/utils.js'
import auth from '$lib/auth.js'
import { error, fail, redirect } from '@sveltejs/kit'


export const actions = {
    default: async function({request, cookies, fetch}) {
        console.log("IN page.server.js POST")

        const formData = await request.formData()
        const username = formData.get('username')?.toString() ?? ''
        const password = formData.get('password')?.toString() ?? ''

        try {
            await auth.login(username, password, cookies, fetch)
        } catch (e) {
            console.log("in page.server.js - error: ", e)
            return fail(400, {
                username: username,
                error: 'Login error'  // use e.message or e.name if needed
                // no password returned
            })
        }
 
        // ok
        return redirect(303, '/app/buckets')        

    }
}