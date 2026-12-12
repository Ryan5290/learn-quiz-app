import dummyData from "../data/dummyData";

async function getData() {
    //await delay(4000)
    //throw new Error("Test")
    const data = dummyData
    return data
}

async function delay(time) {
    await new Promise((resolve) => setTimeout(resolve, time));
}

export { getData }