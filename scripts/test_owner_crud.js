
async function testOwnerCRUD() {
    console.log("Testing Owner CRUD Access...");
    try {
        // 1. Login as Admin (Owner)
        const loginRes = await fetch("http://localhost:4000/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username: "admin", password: "admin" }),
        });

        if (!loginRes.ok) throw new Error(await loginRes.text());
        const { token } = await loginRes.json();
        console.log("Login successful.");

        const headers = {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json"
        };

        // 2. Create User
        const testUser = "OwnerCreatedUser_" + Math.floor(Math.random() * 1000);
        console.log("Attempting to create user:", testUser);
        const createRes = await fetch("http://localhost:4000/api/users", {
            method: "POST",
            headers,
            body: JSON.stringify({ username: testUser, password: "password123", role: "Worker" })
        });

        if (!createRes.ok) {
            console.error("Create failed:", await createRes.text());
        } else {
            const createData = await createRes.json();
            console.log("Create successful:", createData.user.username);
            const userId = createData.user._id;

            // 3. Update User
            console.log("Attempting to update user...");
            const updateRes = await fetch(`http://localhost:4000/api/users/${userId}`, {
                method: "PUT",
                headers,
                body: JSON.stringify({ role: "Staff" })
            });
            if (!updateRes.ok) console.error("Update failed:", await updateRes.text());
            else console.log("Update successful.");

            // 4. Delete User
            console.log("Attempting to delete user...");
            const deleteRes = await fetch(`http://localhost:4000/api/users/${userId}`, {
                method: "DELETE",
                headers
            });
            if (!deleteRes.ok) console.error("Delete failed:", await deleteRes.text());
            else console.log("Delete successful.");
        }

    } catch (err) {
        console.error("Test failed:", err);
    }
}

testOwnerCRUD();
