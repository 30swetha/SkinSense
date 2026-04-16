/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'bg-primary': 'var(--bg-primary)',
                'bg-secondary': 'var(--bg-secondary)',
                'accent-pink': 'var(--accent-pink)',
                'accent-cyan': 'var(--accent-cyan)',
                'accent-gold': 'var(--accent-gold)',
                'text-primary': 'var(--text-primary)',
                'text-muted': 'var(--text-muted)',
            },
            backgroundImage: {
                'glass': 'var(--glass)',
            },
            borderColor: {
                'glass': 'var(--glass-border)',
            }
        },
    },
    plugins: [],
}
