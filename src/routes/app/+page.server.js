
import auth from '$lib/auth.js'

export const actions = {
    logout: async ({cookies}) => {
        console.log("in app/logout action")
        auth.logout(cookies)
    }
}