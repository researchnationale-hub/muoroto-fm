# Muoroto FM - Complete Radio Station Website

A modern, full-featured radio station website built with Next.js 15+, TypeScript, TailwindCSS, and Prisma with Neon Postgres.

## 🎯 Features

### Public Website
- **Live Radio Player**: Persistent audio player with waveform visualization
- **Complete Schedule**: Interactive weekly program grid
- **News & Articles**: Blog with rich content management
- **Podcasts**: YouTube-integrated podcast episodes
- **Responsive Design**: Mobile-first, glassmorphism UI
- **Performance**: Optimized with SSR/SSG where appropriate

### Admin CMS
- **Authentication**: Clerk-powered secure admin access
- **Content Management**: Full CRUD for all content types
- **Rich Text Editor**: WYSIWYG editor for articles
- **Image Uploads**: ImageKit integration with signed uploads
- **Media Library**: Manage all uploaded assets

### Technical Stack
- **Framework**: Next.js 15+ with App Router
- **Database**: Prisma with Neon Postgres
- **Styling**: TailwindCSS with custom Muoroto theme
- **Animations**: Framer Motion throughout
- **Authentication**: Clerk
- **Images**: ImageKit with signed uploads
- **Audio**: Custom persistent radio player

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Neon Postgres database
- Clerk account
- ImageKit account

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd muoroto-fm
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp .env.example .env.local
   ```
   Fill in your environment variables in `.env.local`

4. **Database Setup**
   ```bash
   # Generate Prisma client
   npm run db:generate
   
   # Run migrations
   npm run db:migrate
   
   # Seed the database
   npm run db:seed
   ```

5. **Development Server**
   ```bash
   npm run dev
   ```

   The site will be available at `http://localhost:3000`

   Admin area: `http://localhost:3000/admin`

## 📋 Environment Variables

### Required Variables

```env
# Database
DATABASE_URL="postgresql://username:password@host:port/database?schema=public"

# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...

# ImageKit
NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY=public_key_here
IMAGEKIT_PRIVATE_KEY=private_key_here
NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/your_endpoint

# Email (for contact form)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
```

## 🔧 Configuration

### Clerk Setup
1. Create a Clerk application at [clerk.com](https://clerk.com)
2. Configure the redirect URLs:
   - Sign-in: `http://localhost:3000/sign-in`
   - Sign-up: `http://localhost:3000/sign-up`
   - After sign-in: `/admin`
3. Add your keys to `.env.local`

### Neon Database Setup
1. Create a Neon project at [neon.tech](https://neon.tech)
2. Copy the connection string
3. Add to `DATABASE_URL` in `.env.local`

### ImageKit Setup
1. Create an ImageKit account at [imagekit.io](https://imagekit.io)
2. Get your API keys from the dashboard
3. Configure the URL endpoint
4. Add credentials to `.env.local`

## 🗄️ Database Schema

The Prisma schema includes these main models:

- **User**: Clerk integration with role management
- **Show**: Radio shows with scheduling
- **Host**: Show hosts and presenters  
- **Article**: News and blog posts
- **Podcast**: YouTube podcast episodes
- **Media**: Uploaded files and images
- **SiteSetting**: Dynamic site configuration

## 📱 Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server

# Database
npm run db:generate  # Generate Prisma client
npm run db:migrate   # Run database migrations
npm run db:seed      # Seed database with sample data
npm run db:studio    # Open Prisma Studio

# Codespaces
npm run codespaces:start  # Start in GitHub Codespaces

# Testing
npm run test         # Run tests
npm run test:ui      # Run tests with UI
```

## 🎯 Usage

### Admin Access
1. Navigate to `/admin`
2. Sign in with Clerk
3. Start managing content

### Content Management
- **Shows**: Create/edit radio programs with scheduling
- **Articles**: Write posts with rich text editor
- **Podcasts**: Manage YouTube podcast episodes
- **Media**: Upload and manage images/files

### Live Radio
- The persistent player works across all pages
- Automatically shows current program
- Waveform visualization when playing
- Volume control and mute functionality

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy!

### cPanel Node.js Hosting
1. Build the project: `npm run build`
2. Upload the `.next` folder and `package.json`
3. Configure Node.js in cPanel
4. Set environment variables
5. Start the application

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 📊 Performance Features

- **Image Optimization**: Next.js Image component with lazy loading
- **Code Splitting**: Automatic route-based code splitting
- **Static Generation**: SSG for articles and static pages
- **Database Optimization**: Prisma with connection pooling
- **Audio Optimization**: Persistent player with context state

## 🔒 Security

- **Authentication**: Clerk handles user management
- **Authorization**: Role-based access control
- **Image Uploads**: Signed uploads with ImageKit
- **Environment Variables**: Secure configuration management
- **Input Validation**: Server-side validation with Zod

## 🎨 Design System

### Colors
- **Muoroto Green**: #2E7D32
- **Muoroto Yellow**: #FFC107  
- **Muoroto Teal**: #009688

### Components
- **Glassmorphism**: `.glass`, `.glass-2`, `.glass-dark` utilities
- **Buttons**: `.btn-primary`, `.btn-secondary` classes
- **Cards**: Hover effects and animations
- **Forms**: Consistent styling with validation

## 🧪 Testing

Run the test suite:
```bash
npm run test
```

Tests cover:
- Component rendering
- API routes
- Database operations
- Authentication flows

## 📈 Monitoring

Recommended tools:
- **Vercel Analytics**: Built-in performance monitoring
- **Clerk**: Authentication analytics
- **Neon**: Database performance insights
- **ImageKit**: Media delivery analytics

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For issues and questions:
1. Check the documentation
2. Search existing issues
3. Create a new issue with details
4. Contact support if needed

## 🙏 Acknowledgments

- **Muoroto FM**: For the opportunity to build this platform
- **Next.js Team**: For the amazing framework
- **Clerk**: For seamless authentication
- **ImageKit**: For reliable image management
- **Neon**: For serverless PostgreSQL

---

Built with ❤️ for Muoroto FM - "Mugambo Wa Ma" (The Truthful Voice)