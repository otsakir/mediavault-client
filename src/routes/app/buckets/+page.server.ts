import auth from '$lib/auth'
import {api} from '$lib/utils.js'


export async function load({fetch, cookies}) {

    console.log("in buckets/page.server.ts:load()")
    console.log("token:", auth.get_token(cookies))

    const token = auth.get_token(cookies)

    console.log("fetch: ", fetch)
    const buckets_response = await api(fetch, '/api/buckets')

    // return buckets_response.json()
    const buckets_json = await buckets_response.json()
    console.log('buckets_json:', buckets_json)
    return { buckets: buckets_json}
}