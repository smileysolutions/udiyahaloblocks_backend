
async function testTechTeamAccess() {
    console.log("Testing Technical Team Access...");
    try {
        // 1. Login as Developer
        const loginRes = await fetch("http://localhost:4000/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username: "Developer", password: "Sanmugapriyan" }),
        });

        if (!loginRes.ok) {
            const err = await loginRes.text();
            console.error("Login failed:", err);
            return;
        }

        const loginData = await loginRes.json();
        console.log("Login successful. Token:", loginData.token ? "Received" : "Missing");
        const token = loginData.token;

        // 2. Fetch Users
        const usersRes = await fetch("http://localhost:4000/api/users", {
            headers: { "Authorization": `Bearer ${token}` }
        });

        if (!usersRes.ok) {
            const err = await usersRes.text();
            console.error("Fetch users failed:", err);
        } else {
            const usersData = await usersRes.json();
            console.log("Users fetched successfully:", usersData.users.length, "users found.");
            usersData.users.forEach(u => console.log(`- ${u.username} (${u.role})`));
        }

    } catch (err) {
        console.error("Test failed:", err);
    }
}

testTechTeamAccess();
