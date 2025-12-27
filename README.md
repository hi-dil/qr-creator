# QR Creator

A modern, customizable QR code generator built with SvelteKit. Create beautiful QR codes with custom styles, colors, gradients, logos, and frames.

## Features

- **Style Presets** - 6 built-in styles (Classic, Rounded, Dots, Classy, Elegant, Modern)
- **Color Palettes** - 40+ color palettes organized in 8 categories (Neutral, Blue, Green, Red, Purple, Orange, Cyan, Dark)
- **Gradient Support** - Linear and radial gradients for QR dots
- **Logo Support** - Add custom logos to the center of your QR code
- **Frames** - Add frames with custom text labels (SCAN ME, etc.)
- **Multiple Export Formats** - Download as PNG, SVG, or JPEG
- **Batch Generation** - Generate multiple QR codes at once and download as ZIP
- **Dark Mode** - Toggle between light and dark themes
- **Responsive Design** - Works on desktop and mobile

## Tech Stack

- [SvelteKit](https://kit.svelte.dev/) - Web framework
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [shadcn-svelte](https://shadcn-svelte.com/) - UI components
- [qr-code-styling](https://github.com/niclasleonbock/qr-code-styling) - QR code generation
- [JSZip](https://stuk.github.io/jszip/) - Batch ZIP downloads

## Getting Started

### Prerequisites

- Node.js 20+
- npm or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/qr-creator.git
cd qr-creator

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at http://localhost:5173

### Building for Production

```bash
npm run build
npm run preview
```

## Docker

### Using Docker Compose (Recommended)

```bash
# Build and run
docker compose up --build -d

# View logs
docker compose logs -f

# Stop
docker compose down
```

The app will be available at http://localhost:3000

### Using Docker directly

```bash
# Build the image
docker build -t qr-creator .

# Run the container
docker run -p 3000:3000 qr-creator
```

## Usage

1. **Enter Content** - Type a URL or text in the content field
2. **Choose a Style** - Select from 6 style presets
3. **Pick Colors** - Browse color categories and select a palette
4. **Customize** - Fine-tune colors, add gradients, upload a logo, or add a frame
5. **Export** - Download your QR code as PNG, SVG, or JPEG

### Batch Generation

1. Go to the "Batch" tab
2. Enter multiple URLs/text (one per line) or upload a CSV/TXT file
3. Click "Download All (ZIP)" to get all QR codes in a ZIP file

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Author

Mohamad Haidil bin Idris
