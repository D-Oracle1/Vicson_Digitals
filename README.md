# Vicson Digitals Ltd Website + CMS

A fully functional, responsive, and modern website with integrated CMS for **Vicson Digitals Ltd** — an ICT services company providing software development, IT consultancy, systems integration, and digital communication solutions.

## 🎨 Features

### Frontend
- **Modern & Responsive Design**: Clean, minimalistic UI with brand colors (Red #9E002D, Gray #4F4F4F)
- **SEO Optimized**: Dynamic meta tags, semantic HTML, and optimized performance
- **Complete Pages**:
  - Home (Hero, Services, Stats, Projects, Testimonials)
  - About Us (Vision, Mission, Values, Team)
  - Services (Main page + 7 individual service pages)
  - Portfolio/Projects (Grid view + detailed project pages)
  - Training & IT Consultancy
  - Blog (Listing + individual post pages)
  - Contact (Form with email notifications)

### Admin CMS
- **Role-Based Authentication**: Admin and Editor roles with JWT
- **Comprehensive Dashboard**: Analytics and quick actions
- **Full CRUD Operations**:
  - Services management
  - Projects/Portfolio management
  - Blog posts with rich text editor
  - Testimonials management
  - Team members management
  - Contact messages inbox
  - Website settings (colors, content, hero section)
- **Image Upload**: File upload system for images
- **Live Preview**: See changes before publishing

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: React Icons
- **Forms**: React Hook Form

### Backend & API
- **API**: Next.js API Routes
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js with JWT
- **Email**: Nodemailer

### Development
- **Package Manager**: npm
- **Linting**: ESLint
- **Type Checking**: TypeScript

## 📁 Project Structure

```
Vicson_Digitals/
├── app/                        # Next.js app directory
│   ├── (frontend pages)
│   │   ├── page.tsx           # Home page
│   │   ├── about/             # About page
│   │   ├── services/          # Services pages
│   │   ├── portfolio/         # Portfolio pages
│   │   ├── training/          # Training page
│   │   ├── blog/              # Blog pages
│   │   └── contact/           # Contact page
│   ├── admin/                 # Admin CMS
│   │   ├── login/
│   │   ├── dashboard/
│   │   ├── services/
│   │   ├── messages/
│   │   └── settings/
│   ├── api/                   # API routes
│   │   ├── auth/
│   │   ├── services/
│   │   ├── projects/
│   │   ├── blog/
│   │   ├── testimonials/
│   │   ├── team/
│   │   ├── messages/
│   │   ├── settings/
│   │   └── upload/
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout
│   └── providers.tsx         # NextAuth provider
├── components/               # Reusable components
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── ServiceCard.tsx
│   ├── ProjectCard.tsx
│   ├── BlogCard.tsx
│   ├── TestimonialCard.tsx
│   ├── ContactForm.tsx
│   └── AdminLayout.tsx
├── lib/                      # Utility libraries
│   ├── prisma.ts            # Prisma client
│   ├── auth.ts              # NextAuth configuration
│   ├── email.ts             # Email functions
│   └── utils.ts             # Helper functions
├── prisma/
│   └── schema.prisma        # Database schema
├── public/
│   └── uploads/             # Uploaded images
├── types/                   # TypeScript types
├── .env.example            # Environment variables template
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- PostgreSQL database
- SMTP email account (for contact form)

### 1. Clone the Repository

```bash
git clone <repository-url>
cd Vicson_Digitals
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/vicson_digitals"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-change-this-in-production"

# Email Configuration (Nodemailer)
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_USER="vicsondigitalsltd@gmail.com"
SMTP_PASSWORD="your-app-specific-password"
ADMIN_EMAIL="vicsondigitalsltd@gmail.com"

# App Configuration
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
NEXT_PUBLIC_SITE_NAME="Vicson Digitals Ltd"
```

### 4. Set Up Database

```bash
# Generate Prisma client
npx prisma generate

# Run migrations
npx prisma migrate dev --name init

# (Optional) Open Prisma Studio to view/edit data
npx prisma studio
```

### 5. Create Admin User

You can create an admin user by making a POST request to `/api/auth/register`:

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "email": "admin@vicsondigitals.com",
    "password": "your-secure-password",
    "role": "ADMIN"
  }'
```

Or use a tool like Postman/Insomnia to make the request.

### 6. Run Development Server

```bash
npm run dev
```

Visit:
- **Frontend**: http://localhost:3000
- **Admin Login**: http://localhost:3000/admin/login

### 7. Build for Production

```bash
npm run build
npm start
```

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/[...nextauth]` - NextAuth endpoints (login/logout)

### Services
- `GET /api/services` - Get all services
- `POST /api/services` - Create service (auth required)
- `GET /api/services/[id]` - Get single service
- `PUT /api/services/[id]` - Update service (auth required)
- `DELETE /api/services/[id]` - Delete service (admin only)

### Projects
- `GET /api/projects` - Get all projects
- `POST /api/projects` - Create project (auth required)
- `GET /api/projects/[id]` - Get single project
- `PUT /api/projects/[id]` - Update project (auth required)
- `DELETE /api/projects/[id]` - Delete project (admin only)

### Blog
- `GET /api/blog` - Get all blog posts
- `POST /api/blog` - Create blog post (auth required)
- `GET /api/blog/[id]` - Get single blog post
- `PUT /api/blog/[id]` - Update blog post (auth required)
- `DELETE /api/blog/[id]` - Delete blog post (admin only)

### Testimonials
- `GET /api/testimonials` - Get all testimonials
- `POST /api/testimonials` - Create testimonial (auth required)
- `PUT /api/testimonials/[id]` - Update testimonial (auth required)
- `DELETE /api/testimonials/[id]` - Delete testimonial (admin only)

### Team Members
- `GET /api/team` - Get all team members
- `POST /api/team` - Create team member (auth required)
- `PUT /api/team/[id]` - Update team member (auth required)
- `DELETE /api/team/[id]` - Delete team member (admin only)

### Messages
- `GET /api/messages` - Get all messages (auth required)
- `POST /api/messages` - Submit contact form (public)
- `PUT /api/messages/[id]` - Update message status (auth required)
- `DELETE /api/messages/[id]` - Delete message (admin only)

### Settings
- `GET /api/settings` - Get website settings
- `PUT /api/settings` - Update settings (admin only)

### Upload
- `POST /api/upload` - Upload image (auth required)

## 🎨 Brand Guidelines

### Colors
- **Primary Red**: `#9E002D` - Use for CTAs, accents, primary buttons
- **Secondary Gray**: `#4F4F4F` - Use for body text, subheadings
- **Charcoal**: `#1C1C1C` - Use for dark text, headings
- **Accent Gray**: `#B0B0B0` - Use for borders, UI shades

### Typography
- **Headings**: Poppins (weights: 500, 600, 700, 800)
- **Body Text**: Roboto (weights: 300, 400, 500, 700)
- **Alternative**: Montserrat

### UI Elements
- **Cards**: Rounded corners (12-16px), subtle shadow
- **Buttons**: Primary (filled red), Secondary (filled gray), Outline
- **Spacing**: Generous white space, 24-32px section gaps

## 🚢 Deployment

### Vercel (Recommended for Frontend)

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy!

```bash
# Or use Vercel CLI
npm i -g vercel
vercel
```

### Database

**Option 1: Neon (PostgreSQL)**
1. Sign up at neon.tech
2. Create a new database
3. Copy connection string to `DATABASE_URL`

**Option 2: Railway**
1. Sign up at railway.app
2. Create PostgreSQL service
3. Copy connection string

**Option 3: Supabase (PostgreSQL)**
1. Sign up at supabase.com
2. Create a new project
3. Use the direct connection string

### Full Stack Deployment

**Option 1: Vercel + External Database**
- Frontend & API: Vercel
- Database: Neon/Railway/Supabase

**Option 2: Railway (All-in-One)**
```bash
# Install Railway CLI
npm i -g @railway/cli

# Login and deploy
railway login
railway init
railway up
```

## 📧 Email Configuration

### Gmail Setup
1. Enable 2-Factor Authentication
2. Generate App-Specific Password
3. Use in `SMTP_PASSWORD`

### SendGrid (Alternative)
```env
SMTP_HOST="smtp.sendgrid.net"
SMTP_PORT="587"
SMTP_USER="apikey"
SMTP_PASSWORD="your-sendgrid-api-key"
```

## 🔒 Security Best Practices

1. **Always use strong passwords** for admin accounts
2. **Keep NEXTAUTH_SECRET secure** - generate with `openssl rand -base64 32`
3. **Use environment variables** - never commit `.env` to git
4. **Enable HTTPS** in production
5. **Regular backups** of database
6. **Update dependencies** regularly: `npm audit fix`

## 📊 Database Schema

Key models:
- **User**: Admin/Editor accounts
- **Settings**: Website configuration
- **Service**: Service offerings
- **Project**: Portfolio items
- **BlogPost**: Blog articles
- **Testimonial**: Client testimonials
- **TeamMember**: Team information
- **Message**: Contact form submissions

See `prisma/schema.prisma` for complete schema.

## 🧪 Testing

### Manual Testing Checklist
- [ ] All pages load correctly
- [ ] Forms validate properly
- [ ] Contact form sends emails
- [ ] Admin login works
- [ ] CRUD operations work
- [ ] Images upload successfully
- [ ] Responsive design on mobile
- [ ] SEO meta tags present

## 📝 Company Information

**Vicson Digitals Ltd**
- **RC Number**: 8747756
- **Email**: vicsondigitalsltd@gmail.com
- **Phone**: 09164608556
- **Address**: 48, Obi Wali Road, Rumuigbo, Port Harcourt
- **Services**: ICT Solutions, Software Development, IT Consultancy
- **Tagline**: Driven by Innovation. Defined by Excellence.

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS
