# 🧬 Genomic Platform - DNA Sequence Analysis Tool

A modern web application for analyzing DNA sequences using pattern matching algorithms. Built with React, Firebase, and Tailwind CSS.

## ✨ Features

- **70+ DNA Pattern Detection** - Find promoters, codons, repeats, regulatory elements, and more
- **Sequence Statistics** - GC content, base composition, and detailed analysis
- **DNA Translation** - 6 reading frames (DNA → Protein)
- **ORF Finder** - Identify potential protein-coding regions
- **Reverse Complement** - Generate complementary sequences
- **Export Results** - CSV, JSON, TXT, Excel formats
- **User Authentication** - Firebase Auth with role-based access
- **Real-time Results** - Instant analysis with detailed match positions
- **Beautiful UI** - Modern, DNA-themed interface

## 🚀 Quick Start

### Prerequisites
- Node.js 14+ and npm
- Firebase account (for backend)

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd genomic-platform

# Install dependencies
npm install

# Start development server
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

## 📦 Build for Production

```bash
npm run build
```

This creates a `build/` folder with optimized production files.

## 🌐 Deploy to AWS

### Option 1: AWS Amplify (Recommended - Easiest)

**Quick Start:**
1. Push your code to GitHub/GitLab/Bitbucket
2. Go to [AWS Amplify Console](https://console.aws.amazon.com/amplify)
3. Click "New app" → "Host web app"
4. Connect your repository
5. Deploy!

See [DEPLOYMENT_QUICK_START.md](./DEPLOYMENT_QUICK_START.md) for detailed steps.

### Option 2: S3 + CloudFront

**Using Script:**
```bash
# Windows
deploy-s3.bat

# Mac/Linux
chmod +x deploy-s3.sh
./deploy-s3.sh
```

**Manual Steps:**
1. Build: `npm run build`
2. Create S3 bucket with static website hosting enabled
3. Upload `build/` folder to S3
4. (Optional) Set up CloudFront for HTTPS

See [AWS_DEPLOYMENT_GUIDE.md](./AWS_DEPLOYMENT_GUIDE.md) for complete guide.

## 🔧 Configuration

### Firebase Setup

1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com)
2. Enable Authentication (Email/Password)
3. Create Firestore database
4. Update `src/firebase.js` with your Firebase config

### Environment Variables (Optional)

Create `.env` file:
```
REACT_APP_FIREBASE_API_KEY=your-api-key
REACT_APP_FIREBASE_AUTH_DOMAIN=your-auth-domain
REACT_APP_FIREBASE_PROJECT_ID=your-project-id
REACT_APP_FIREBASE_STORAGE_BUCKET=your-storage-bucket
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
REACT_APP_FIREBASE_APP_ID=your-app-id
```

## 📚 Documentation

- [HOW_IT_WORKS.md](./HOW_IT_WORKS.md) - How the platform works
- [ALGORITHM_EXPLANATION.md](./ALGORITHM_EXPLANATION.md) - Algorithm details
- [AWS_DEPLOYMENT_GUIDE.md](./AWS_DEPLOYMENT_GUIDE.md) - Complete AWS deployment guide
- [POTENTIAL_FEATURES.md](./POTENTIAL_FEATURES.md) - Future feature ideas

## 🛠️ Tech Stack

- **Frontend:** React 18, React Router
- **Styling:** Tailwind CSS
- **Backend:** Firebase (Auth, Firestore, Storage)
- **Build Tool:** Create React App
- **Deployment:** AWS Amplify / S3 + CloudFront

## 📝 Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App (irreversible)

## 🎯 Project Structure

```
genomic-platform/
├── public/              # Static files
├── src/
│   ├── components/      # React components
│   │   ├── AuthPage.jsx
│   │   ├── UserDashboard.jsx
│   │   ├── AdminDashboard.jsx
│   │   ├── ResultsPanel.jsx
│   │   └── SequenceTools.jsx
│   ├── utils/           # Utility functions
│   │   ├── sequenceUtils.js
│   │   └── exportUtils.js
│   ├── dnaTests.js      # Pattern definitions
│   ├── firebase.js      # Firebase configuration
│   └── patternDescriptions.js
├── amplify.yml          # AWS Amplify config
└── package.json
```

## 🔐 User Roles

- **User:** Can analyze DNA sequences and view own results
- **Admin:** Can view all results and manage users

## 📊 What It Analyzes

- Promoter elements (TATA Box, CAAT Box, etc.)
- Regulatory elements (Enhancers, Silencers)
- Coding sequences (Start/Stop codons)
- Splicing signals (Donor/Acceptor sites)
- Repeats & Microsatellites
- Structural features (Telomeres, Palindromes)
- Restriction enzyme sites
- And 60+ more patterns!

## 🚀 Deployment Status

[![AWS Amplify](https://img.shields.io/badge/AWS-Amplify-FF9900?style=flat-square&logo=amazon-aws)](https://aws.amazon.com/amplify/)
[![Firebase](https://img.shields.io/badge/Firebase-Backend-FFCA28?style=flat-square&logo=firebase)](https://firebase.google.com/)

## 📄 License

This project is private and proprietary.

## 🤝 Contributing

This is a private project. For issues or suggestions, please contact the project owner.

## 📧 Support

For deployment help, see [AWS_DEPLOYMENT_GUIDE.md](./AWS_DEPLOYMENT_GUIDE.md)

---

**Built with ❤️ for genomic research**
