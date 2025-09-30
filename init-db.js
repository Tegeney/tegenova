const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('./models/User');
const Profile = require('./models/Profile');
const Project = require('./models/Project');
const Skill = require('./models/Skill');
const BlogPost = require('./models/BlogPost');

const initDatabase = async () => {
  try {
    // Connect to MongoDB
    const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://eskibeadis_db_user:09247664Tt@cluster0.pamspzw.mongodb.net/portfolio_db?retryWrites=true&w=majority&appName=Cluster0';
    
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Profile.deleteMany({});
    await Project.deleteMany({});
    await Skill.deleteMany({});
    await BlogPost.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Create admin user
    const adminUser = new User({
      username: process.env.ADMIN_USERNAME || 'admin',
      email: process.env.ADMIN_EMAIL || 'admin@example.com',
      password: process.env.ADMIN_PASSWORD || 'admin123',
      role: 'admin'
    });
    await adminUser.save();
    console.log('👤 Created admin user');

    // Create default profile
    const profile = new Profile({
      name: 'Tegene',
      title: 'Full Stack Developer',
      description: 'Passionate developer creating amazing web experiences with modern technologies. I love building scalable applications and solving complex problems.',
      email: 'tegene@example.com',
      phone: '+1 234 567 8900',
      location: 'Addis Ababa, Ethiopia',
      socialLinks: {
        github: 'https://github.com/tegene',
        linkedin: 'https://linkedin.com/in/tegene',
        twitter: 'https://twitter.com/tegene'
      },
      stats: {
        projectsCompleted: 15,
        yearsExperience: 3,
        happyClients: 12
      }
    });
    await profile.save();
    console.log('👨‍💼 Created default profile');

    // Create sample projects
    const projects = [
      {
        title: 'E-commerce Platform',
        description: 'A full-stack e-commerce platform built with React, Node.js, and MongoDB. Features include user authentication, payment processing, and admin dashboard.',
        category: 'web',
        technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Redux'],
        links: {
          live: 'https://ecommerce.example.com',
          github: 'https://github.com/tegene/ecommerce'
        },
        featured: true,
        status: 'published',
        order: 1
      },
      {
        title: 'Mobile Banking App',
        description: 'A secure mobile banking application with biometric authentication, real-time transactions, and comprehensive financial management features.',
        category: 'mobile',
        technologies: ['React Native', 'Node.js', 'PostgreSQL', 'JWT'],
        links: {
          live: 'https://banking.example.com',
          github: 'https://github.com/tegene/banking-app'
        },
        featured: true,
        status: 'published',
        order: 2
      },
      {
        title: 'Portfolio Website',
        description: 'A responsive portfolio website showcasing projects, skills, and blog posts with dark/light mode and admin dashboard.',
        category: 'web',
        technologies: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'MongoDB'],
        links: {
          live: 'https://tegene.example.com',
          github: 'https://github.com/tegene/portfolio'
        },
        featured: true,
        status: 'published',
        order: 3
      }
    ];

    for (const projectData of projects) {
      const project = new Project(projectData);
      await project.save();
    }
    console.log('🚀 Created sample projects');

    // Create sample skills
    const skills = [
      // Frontend
      { name: 'JavaScript', level: 90, category: 'frontend', icon: 'fab fa-js-square', color: '#f7df1e', order: 1 },
      { name: 'React', level: 85, category: 'frontend', icon: 'fab fa-react', color: '#61dafb', order: 2 },
      { name: 'Vue.js', level: 80, category: 'frontend', icon: 'fab fa-vuejs', color: '#4fc08d', order: 3 },
      { name: 'HTML5', level: 95, category: 'frontend', icon: 'fab fa-html5', color: '#e34f26', order: 4 },
      { name: 'CSS3', level: 90, category: 'frontend', icon: 'fab fa-css3-alt', color: '#1572b6', order: 5 },
      
      // Backend
      { name: 'Node.js', level: 85, category: 'backend', icon: 'fab fa-node-js', color: '#339933', order: 1 },
      { name: 'Python', level: 80, category: 'backend', icon: 'fab fa-python', color: '#3776ab', order: 2 },
      { name: 'Express.js', level: 85, category: 'backend', icon: 'fas fa-server', color: '#000000', order: 3 },
      { name: 'PHP', level: 75, category: 'backend', icon: 'fab fa-php', color: '#777bb4', order: 4 },
      
      // Database
      { name: 'MongoDB', level: 80, category: 'database', icon: 'fas fa-database', color: '#47a248', order: 1 },
      { name: 'PostgreSQL', level: 75, category: 'database', icon: 'fas fa-database', color: '#336791', order: 2 },
      { name: 'MySQL', level: 70, category: 'database', icon: 'fas fa-database', color: '#4479a1', order: 3 },
      
      // Tools
      { name: 'Git', level: 85, category: 'tools', icon: 'fab fa-git-alt', color: '#f05032', order: 1 },
      { name: 'Docker', level: 70, category: 'tools', icon: 'fab fa-docker', color: '#2496ed', order: 2 },
      { name: 'AWS', level: 65, category: 'tools', icon: 'fab fa-aws', color: '#ff9900', order: 3 }
    ];

    for (const skillData of skills) {
      const skill = new Skill(skillData);
      await skill.save();
    }
    console.log('🛠️  Created sample skills');

    // Create sample blog posts
    const blogPosts = [
      {
        title: 'Getting Started with React Hooks',
        slug: 'getting-started-with-react-hooks',
        content: `React Hooks revolutionized how we write functional components in React. They allow us to use state and other React features without writing a class.

## What are Hooks?

Hooks are functions that let you "hook into" React state and lifecycle features from function components. They were introduced in React 16.8.

## Basic Hooks

### useState
The useState hook lets you add state to functional components:

\`\`\`javascript
import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
}
\`\`\`

### useEffect
The useEffect hook lets you perform side effects in functional components:

\`\`\`javascript
import React, { useState, useEffect } from 'react';

function Example() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = \`You clicked \${count} times\`;
  });

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
}
\`\`\`

## Conclusion

Hooks make React code more reusable and easier to understand. They're a powerful addition to the React ecosystem.`,
        excerpt: 'Learn how to use React Hooks to build better functional components and manage state effectively.',
        tags: ['react', 'javascript', 'frontend', 'hooks'],
        category: 'web',
        author: adminUser._id,
        status: 'published',
        publishedAt: new Date('2024-01-15'),
        views: 150,
        likes: 12
      },
      {
        title: 'Building Scalable Node.js Applications',
        slug: 'building-scalable-nodejs-applications',
        content: `Building scalable Node.js applications requires careful consideration of architecture, performance, and maintainability.

## Key Principles

1. **Modular Architecture**: Break your application into small, focused modules
2. **Error Handling**: Implement comprehensive error handling
3. **Performance Optimization**: Use caching, compression, and efficient algorithms
4. **Security**: Implement proper authentication and validation

## Best Practices

- Use environment variables for configuration
- Implement proper logging
- Use a process manager like PM2
- Monitor your application performance
- Write comprehensive tests

## Conclusion

Scalable applications are built with careful planning and attention to detail.`,
        excerpt: 'Essential tips and best practices for building scalable Node.js applications that can handle growth.',
        tags: ['nodejs', 'backend', 'scalability', 'performance'],
        category: 'tech',
        author: adminUser._id,
        status: 'published',
        publishedAt: new Date('2024-01-10'),
        views: 89,
        likes: 7
      },
      {
        title: 'The Future of Web Development',
        slug: 'the-future-of-web-development',
        content: `Web development is constantly evolving, with new technologies and frameworks emerging regularly.

## Current Trends

- **Serverless Architecture**: Functions as a Service (FaaS)
- **Progressive Web Apps**: Better mobile experiences
- **WebAssembly**: High-performance web applications
- **AI Integration**: Machine learning in web apps

## What to Learn

Stay updated with:
- Modern JavaScript (ES6+)
- TypeScript
- Modern frameworks (React, Vue, Angular)
- Cloud platforms
- DevOps practices

## Conclusion

The future is bright for web developers who stay curious and keep learning.`,
        excerpt: 'Exploring the latest trends and technologies shaping the future of web development.',
        tags: ['web-development', 'trends', 'future', 'technology'],
        category: 'tech',
        author: adminUser._id,
        status: 'published',
        publishedAt: new Date('2024-01-05'),
        views: 203,
        likes: 15
      }
    ];

    for (const postData of blogPosts) {
      const post = new BlogPost(postData);
      await post.save();
    }
    console.log('📝 Created sample blog posts');

    console.log('\n🎉 Database initialization completed successfully!');
    console.log('\n📊 Summary:');
    console.log(`- Admin user: ${process.env.ADMIN_USERNAME || 'admin'}`);
    console.log(`- Password: ${process.env.ADMIN_PASSWORD || 'admin123'}`);
    console.log(`- Profile: 1`);
    console.log(`- Projects: ${projects.length}`);
    console.log(`- Skills: ${skills.length}`);
    console.log(`- Blog posts: ${blogPosts.length}`);

  } catch (error) {
    console.error('❌ Database initialization failed:', error);
  } finally {
    await mongoose.connection.close();
    console.log('\n🔌 Database connection closed');
  }
};

// Run initialization
initDatabase();
