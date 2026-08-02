// scripts/randomize_title.js

export function initTitleAnimation() {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*()_+=[]{}|;:,.<>?";
    const originalText = "d3fpy";

    setInterval(() => {
        let result = "";

        for (let i = 0; i < originalText.length; i++) {
            if (Math.random() < 0.7) {
                result += chars[Math.floor(Math.random() * chars.length)];
            } else {
                result += originalText[i];
            }
        }
        let hashTail = "";
        for (let i = 0; i < 1; i++) {
            hashTail += chars[Math.floor(Math.random() * chars.length)];
        }
        document.title = `${result} // [${hashTail}]`;
    }, 65);
}
