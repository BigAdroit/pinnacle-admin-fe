/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/**/*.{html,ts}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Poppins', 'sans-serif'],
            },
            colors: {
                'fg-primary': '#FFFFFF',
                'fg-secondary': '#9BA1A6',
                'fg-muted': '#5E636E',
                'bg-primary': '#040b16', /* Deep satisfying brand-aligned dark */
                'bg-secondary': '#0a1428',
                'bg-glass': 'rgba(10, 20, 40, 0.6)',
                'blue-accent': '#304b86', /* Brand blue */
                'blue-glow': 'rgba(48, 75, 134, 0.3)',
                'gold-accent': '#d69e22', /* Brand gold */
                'gold-glow': 'rgba(214, 158, 34, 0.3)',
                'border-light': 'rgba(255, 255, 255, 0.08)',
                'success': '#10b981',
                'danger': '#ef4444',
            },
            boxShadow: {
                'glow-blue': '0 0 20px rgba(48, 75, 134, 0.25)',
                'glow-gold': '0 0 20px rgba(214, 158, 34, 0.25)',
            }
        },
    },
    plugins: [],
}
