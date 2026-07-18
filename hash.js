import bcrypt from 'bcrypt';
async function registerUser(plaintextPassword) {
    try {
        const hashedPassword = await bcrypt.hash(plaintextPassword, 10);
        return hashedPassword;
    } catch (error){
        console.error("Hashing failed:", error);
    }
}


console.log(await registerUser('admin1234'));