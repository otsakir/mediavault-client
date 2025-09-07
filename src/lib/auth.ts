import {api} from '$lib/utils'
import {redirect} from '@sveltejs/kit'



export default {

    login: async(username:string, password:string, cookies, fetch ) => {
        const response = await api(fetch, '/api/login', {username, password})

        console.log('logging in with ', username, password)
        if (!response.ok) {
            console.log("throwing error")
            throw new Error(`Error ${response.status} logging in`)
        }

        const json = await response.json()
        cookies.set('access_token', json.token, {
            path: '/',
            httpOnly: true,
            secure: true,
            sameSite: 'strict',
            maxAge: 60 * 15    // 15 minutes            
        })
    },

    logout: (cookies) => {
        console.log('auth service: deleting cookie...')
        cookies.delete('access_token', {
            path: '/'
        })
        throw redirect(303, '/login')
        
    },

    // do we even need this ?
    get_token: (cookies) => {
        return cookies.get('access_token')
    }

}