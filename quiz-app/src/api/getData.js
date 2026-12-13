import dummyData from "../data/dummyData";

async function getData() {
    //await delay(4000)
    //throw new Error("Test")
    const res = await fetch('https://opentdb.com/api.php?amount=5&type=multiple')
    if (!res.ok) {
            throw new Error(`Request failed with status ${response.status}`)
        }
        
    const data = await res.json()
    if (data.response_code !== 0) {
            throw new Error(`API returned response code ${data.response_code}`)
        }
        
    return data.results
    
    // const test = dummyData
    // return test
}

async function delay(time) {
    await new Promise((resolve) => setTimeout(resolve, time));
}

export { getData }