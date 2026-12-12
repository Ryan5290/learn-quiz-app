import dummyData from "../data/dummyData";

async function getData() {
    await delay(4000)
    const data = dummyData
    //throw new Error("Test")
    return data
}

async function delay(time) {
    await new Promise((resolve) => setTimeout(resolve, time));
}

export { getData }