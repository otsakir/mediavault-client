import type {Handle} from '@sveltejs/kit'
import {redirect} from '@sveltejs/kit'
import auth from '$lib/auth'

// TODO put these somewhere central
const BACKEND_URL_ROOT = 'http://localhost:8000'  
const publicApiPaths = ['/api/login']
const publicPaths = ['/login']
const loginUrl = '/login'

export const handle:Handle = ({event, resolve}) => {
    // console.log('event.url: ', event.url)
    const token = auth.get_token(event.cookies)

    const {pathname} = event.url
    const isPublicPath = publicPaths.some(publicPath => pathname.startsWith(publicPath))
    // console.log('isPublicPath:', isPublicPath)
    // console.log("token:", token)

    if (!isPublicPath && !token) {
        console.warn("No 'access_token' cookie present while retrieving ${pathname} route. Redirecting to login page")
        throw redirect(303, '/login')
    }


    event.fetch = (url, options) => {
        const isPublicApiPath = publicApiPaths.some(publicPath => url.toString().startsWith(`${BACKEND_URL_ROOT}${publicPath}`))

        options = options || {}
        if (!isPublicApiPath) {

            if (!!token) {
                options.headers = {
                    ...options.headers,
                    'Authorization': `Token ${token}`
                }
            } else {
                console.warn("no 'access_token' cookie present to add to requests to the backend. Redirecting to login page")
                throw redirect(303, '/login')
            }

        }

        return fetch(url, options)
    }

    return resolve(event)
}