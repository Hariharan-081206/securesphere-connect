
const testGet = async () => {
    const API_URL = "http://127.0.0.1:5000/api/complaints";

    console.log("Testing Fetch All Complaints...");
    try {
        const res = await fetch(API_URL);
        if (res.ok) {
            const data = await res.json();
            console.log("Success. Count:", data.length);
            console.log("First item:", data[0]);
        } else {
            console.log("Failed:", await res.text());
        }
    } catch (e) {
        console.log("Error:", e.message);
    }
};

testGet();
