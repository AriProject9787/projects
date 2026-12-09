// Firebase configuration - API key encrypted with AES-GCM (PBKDF2)
// Password used for encryption: M.Harish9787

const ENCRYPTED_API_KEY = {
    salt: "9cG77IdRch0yYt8MeCW4Cg==",
    iv: "1sVb8ZdNmANXuCBi",
    ct: "yS22fPC996vbbcTfCp3cbggYE5l4572V23ALuZFlV2IsK4NBeJs7Yx13m5P+qHfhASE2AEnmYg=="
};

const PASS = "M.Harish9787";

function fromBase64(b64) {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes;
}

async function decryptApiKey(payload, password) {
    const subtle = (globalThis.crypto && globalThis.crypto.subtle);
    if (!subtle) throw new Error("Web Crypto API is required to decrypt Firebase API key.");
    const enc = new TextEncoder();
    const keyMaterial = await subtle.importKey(
        "raw",
        enc.encode(password),
        "PBKDF2",
        false,
        ["deriveKey"]
    );
    const aesKey = await subtle.deriveKey(
        {
            name: "PBKDF2",
            salt: fromBase64(payload.salt),
            iterations: 100000,
            hash: "SHA-256"
        },
        keyMaterial,
        { name: "AES-GCM", length: 256 },
        false,
        ["decrypt"]
    );
    const decrypted = await subtle.decrypt(
        { name: "AES-GCM", iv: fromBase64(payload.iv) },
        aesKey,
        fromBase64(payload.ct)
    );
    return new TextDecoder().decode(decrypted);
}

const apiKey = await decryptApiKey(ENCRYPTED_API_KEY, PASS);

const firebaseConfig = {
    apiKey,
    authDomain: "birthdaycountdown9787.firebaseapp.com",
    projectId: "birthdaycountdown9787",
    storageBucket: "birthdaycountdown9787.firebasestorage.app",
    messagingSenderId: "1057605732413",
    appId: "1:1057605732413:web:18768b4a6bb5a7c2f64254",
    measurementId: "G-M3914S92YP"
};

export default firebaseConfig;
