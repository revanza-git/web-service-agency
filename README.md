# Agency Site - Mission-Critical Technology Partner

A professional agency/consultant company-profile website built with Next.js 15 and Tailwind CSS. This site showcases technology services, insights, and career opportunities with a modern, responsive design.

## Features

- **Homepage**: Bold hero section with call-to-actions and 6-tile services grid
- **Services**: Comprehensive service offerings with individual detail pages
- **Insights**: Technology trends and best practices hub
- **Careers**: Job listings and company culture information
- **Contact**: Professional contact form with Formspree integration
- **Dark/Light Mode**: Theme toggle for better user experience
- **Language Toggle**: EN/ID language switcher (UI only)
- **Responsive Design**: Mobile-first approach with Tailwind CSS

## Tech Stack

- **Framework**: Next.js 15.3.0 (App Router)
- **Styling**: Tailwind CSS 3.3.5
- **Language**: TypeScript
- **Theme**: next-themes for dark mode support
- **Forms**: Formspree (requires configuration)

## Getting Started

### Prerequisites

- Node.js 18+ 
- pnpm (recommended) or npm/yarn

### Installation

1. Clone the repository:
```bash
git clone [your-repo-url]
cd web-service-agency
```

2. Install dependencies:
```bash
pnpm install
# or npm install
# or yarn install
```

**Note**: We recommend using pnpm for faster and more efficient dependency management. If pnpm is not installed, you can install it via:
```bash
corepack enable
corepack prepare pnpm@latest --activate
```

3. Run the development server:
```bash
pnpm dev
# or npm run dev
# or yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Configuration

#### Contact Form
The contact form uses Formspree. To enable form submissions:

1. Sign up at [https://formspree.io](https://formspree.io)
2. Create a new form
3. Replace `https://formspree.io/f/yourid` in `src/components/Contact/index.tsx` with your form endpoint

## Project Structure

```
src/
├── app/                    # Next.js app router pages
│   ├── services/          # Services pages
│   ├── insights/          # Insights page
│   ├── careers/           # Careers page
│   └── contact/           # Contact page
├── components/            # React components
│   ├── Header/           # Navigation header
│   ├── Hero/             # Homepage hero section
│   ├── Services/         # Services grid
│   └── Contact/          # Contact form
├── lib/                  # Data and utilities
│   ├── services.ts       # Services data
│   ├── posts.ts          # Insights posts
│   └── roles.ts          # Career listings
└── styles/               # Global styles
```

## Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint

(You can also use `npm run` or `yarn` instead of `pnpm`)

## Customization

### Services
Edit `src/lib/services.ts` to modify service offerings:
- Add/remove services
- Update descriptions
- Change slugs for URLs

### Content
- Update hero text in `src/components/Hero/index.tsx`
- Modify insights posts in `src/lib/posts.ts`
- Update job listings in `src/lib/roles.ts`

### Styling
- Colors and theme settings in `tailwind.config.js`
- Global styles in `src/styles/index.css`

## Deployment

The site can be deployed to any platform that supports Next.js:

### Vercel (Recommended)
```bash
npx vercel
```

### Other Platforms
- Netlify
- AWS Amplify
- DigitalOcean App Platform
- Self-hosted with Node.js

## License

This project is based on the free Startup Next.js template. Please refer to the original license terms.

## Credits

- Original template by [NextJSTemplates](https://nextjstemplates.com)
- Transformed into agency site format with custom content and structure