# ☕ SWAP.COFFEE Ultimate DEX Platform

A professional, production-ready Decentralized Exchange (DEX) platform built on the TON blockchain.

## 🌟 Features

- **Lightning Fast Trading**: Powered by TON blockchain technology
- **Secure**: Enterprise-grade security and encryption
- **Low Fees**: Minimal transaction costs
- **Global Access**: Available worldwide 24/7
- **Progressive Web App**: Works offline with service workers
- **Responsive Design**: Perfect on desktop, tablet, and mobile

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/finaljrad-IR/swap-coffee-ultimate.git
cd swap-coffee-ultimate

# Install dependencies
npm install
# or
pnpm install

# Start development server
npm run dev

# Build for production
npm run build:app

# Preview production build
npm run preview
```

## 📁 Project Structure

```
swap-coffee-ultimate/
├── src/
│   ├── App.tsx          # Main application component
│   ├── App.css          # Application styles
│   ├── main.tsx         # React entry point
│   ├── index.css        # Global styles
│   ├── server.ts        # Backend server (optional)
│   └── services/        # Business logic services
├── dist/                # Production build output
├── index.html           # HTML template
├── vite.config.ts       # Vite configuration
├── tsconfig.json        # TypeScript configuration
└── package.json         # Project dependencies
```

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run dev:frontend` - Start Vite dev server only
- `npm run build` - Build entire project
- `npm run build:ts` - Compile TypeScript
- `npm run build:app` - Build frontend with Vite
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix linting issues
- `npm run format` - Format code with Prettier
- `npm run type-check` - Check TypeScript types

## 🌐 Deployment

### GitHub Pages (Recommended)
The project is automatically deployed to GitHub Pages on every push to the master/main branch.

**Live URL**: https://finaljrad-ir.github.io/swap-coffee-ultimate/

### Manual Deployment

1. **Build the project**
   ```bash
   npm run build:app
   ```

2. **Deploy to GitHub Pages**
   ```bash
   npm run deploy:pages
   ```

3. **Deploy to Cloudflare Pages**
   ```bash
   npm run deploy:cloudflare
   ```

## 🔐 Security

- HTTPS/TLS encryption
- Content Security Policy (CSP)
- XSS protection
- CORS configuration
- Rate limiting on API endpoints

## 📊 Technology Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Blockchain**: TON SDK (@ton/ton)
- **Wallet**: TonConnect UI
- **Styling**: CSS3
- **PWA**: Workbox + Vite PWA Plugin
- **Build**: Vite
- **Package Manager**: pnpm

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For support, please open an issue on GitHub or contact us at support@swap-coffee.io

## 🔗 Links

- **GitHub**: https://github.com/finaljrad-IR/swap-coffee-ultimate
- **Live Demo**: https://finaljrad-ir.github.io/swap-coffee-ultimate/
- **TON Blockchain**: https://ton.org

---

**Built with ☕ for the TON Community**

Version: 7.5.0  
Last Updated: 2026-06-18
