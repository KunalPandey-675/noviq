// AES-256-GCM encryption helpers using the Web Crypto API (available in
// Convex's default runtime). Replaces AWS Secrets Manager: secret values are
// encrypted here and stored in the Convex "secrets" table, with the encryption
// key held in the SECRETS_ENCRYPTION_KEY Convex environment variable.

import { internal } from "../_generated/api";
import type { ActionCtx } from "../_generated/server";

const IV_LENGTH_BYTES = 12;

// Drop-in replacement for the AWS getSecretValue + parseSecretString combo.
// Call from actions: const secret = await getSecretValue<{...}>(ctx, plugin.secretName);
export async function getSecretValue<T = Record<string, unknown>>(
    ctx: ActionCtx,
    secretName: string,
): Promise<T | null> {
    const secret = await ctx.runQuery(internal.system.secrets.getBySecretName, {
        secretName,
    });

    if (!secret) {
        return null;
    }

    return await decryptSecretValue<T>(secret.encryptedValue);
};

async function getEncryptionKey(): Promise<CryptoKey> {
    const hexKey = process.env.SECRETS_ENCRYPTION_KEY;

    if (!hexKey || hexKey.length !== 64) {
        throw new Error(
            "SECRETS_ENCRYPTION_KEY must be set to a 64-char hex string (32 bytes). " +
            "Generate one with: openssl rand -hex 32",
        );
    }

    const rawKey = hexToBytes(hexKey);

    return await crypto.subtle.importKey(
        "raw",
        rawKey,
        { name: "AES-GCM" },
        false,
        ["encrypt", "decrypt"],
    );
};

export async function encryptSecretValue(
    secretValue: Record<string, unknown>,
): Promise<string> {
    const key = await getEncryptionKey();
    const iv = crypto.getRandomValues(new Uint8Array(IV_LENGTH_BYTES));
    const plaintext = new TextEncoder().encode(JSON.stringify(secretValue));

    const ciphertext = await crypto.subtle.encrypt(
        { name: "AES-GCM", iv },
        key,
        plaintext,
    );

    return `${bytesToBase64(iv)}:${bytesToBase64(new Uint8Array(ciphertext))}`;
};

export async function decryptSecretValue<T = Record<string, unknown>>(
    encryptedValue: string,
): Promise<T | null> {
    const [ivBase64, ciphertextBase64] = encryptedValue.split(":");

    if (!ivBase64 || !ciphertextBase64) {
        return null;
    }

    try {
        const key = await getEncryptionKey();
        const iv = base64ToBytes(ivBase64);
        const ciphertext = base64ToBytes(ciphertextBase64);

        const plaintext = await crypto.subtle.decrypt(
            { name: "AES-GCM", iv },
            key,
            ciphertext,
        );

        return JSON.parse(new TextDecoder().decode(plaintext)) as T;
    } catch {
        return null;
    }
};

function hexToBytes(hex: string): Uint8Array<ArrayBuffer> {
    const bytes = new Uint8Array(hex.length / 2);

    for (let i = 0; i < bytes.length; i++) {
        bytes[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
    }

    return bytes;
};

function bytesToBase64(bytes: Uint8Array): string {
    let binary = "";

    for (const byte of bytes) {
        binary += String.fromCharCode(byte);
    }

    return btoa(binary);
};

function base64ToBytes(base64: string): Uint8Array<ArrayBuffer> {
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);

    for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
    }

    return bytes;
};
