
const base_url = 'http://localhost:8000'

export const api = async(fetch_override, url:string, data:object|undefined = undefined):Promise<any> => {

    const fetch_function = fetch_override || fetch

    console.log("in utils.js: fetch:", fetch )
    const response = await fetch_function(`${base_url}${url}`, {
        method: data ? 'POST':'GET',
        body: data ? JSON.stringify(data) : undefined,
        headers: data? {'Content-Type': 'application/json'} : undefined
    })

    return response
}

