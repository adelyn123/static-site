const fs = require('fs-extra');
const path = require('path');
const { marked } = require('marked');
const frontMatter = require('front-matter');

// Configure marked for better output
marked.setOptions({
  breaks: true,
  gfm: true
});

// Create directories if they don't exist
async function ensureDirectories() {
  await fs.ensureDir('dist');
  await fs.ensureDir('dist/posts');
  await fs.ensureDir('dist/assets');
  await fs.ensureDir('dist/css');
  await fs.ensureDir('dist/js');
}

// Read and parse markdown files
async function processMarkdownFiles() {
  const postsDir = 'posts';
  const posts = [];
  
  if (await fs.pathExists(postsDir)) {
    const files = await fs.readdir(postsDir);
    
    for (const file of files) {
      if (file.endsWith('.md')) {
        const content = await fs.readFile(path.join(postsDir, file), 'utf8');
        const { attributes, body } = frontMatter(content);
        const html = marked(body);
        
        const post = {
          ...attributes,
          slug: file.replace('.md', ''),
          content: html,
          date: attributes.date || new Date().toISOString()
        };
        
        posts.push(post);
      }
    }
  }
  
  // Sort posts by date (newest first)
  posts.sort((a, b) => new Date(b.date) - new Date(a.date));
  
  return posts;
}

// Generate HTML from template
function generateHTML(template, data) {
  return template.replace(/\{\{(\w+)\}\}/g, (match, key) => {
    return data[key] || '';
  });
}

// Create the landing page
async function createLandingPage(posts) {
  const template = await fs.readFile('templates/index.html', 'utf8');
  
  const recentPosts = posts.slice(0, 5).map(post => `
    <article class="post-preview">
      <h3><a href="posts/${post.slug}.html">${post.title}</a></h3>
      <div class="post-meta">
        <time datetime="${post.date}">${new Date(post.date).toLocaleDateString()}</time>
      </div>
      <p>${post.excerpt || post.content.substring(0, 200)}...</p>
    </article>
  `).join('');
  
  const html = generateHTML(template, {
    recentPosts,
    title: 'My Static Blog',
    description: 'A simple static blog built with HTML, CSS, and JavaScript'
  });
  
  await fs.writeFile('dist/index.html', html);
}

// Create individual post pages
async function createPostPages(posts) {
  const template = await fs.readFile('templates/post.html', 'utf8');
  
  for (const post of posts) {
    const html = generateHTML(template, {
      title: post.title,
      content: post.content,
      date: new Date(post.date).toLocaleDateString(),
      description: post.excerpt || ''
    });
    
    await fs.writeFile(`dist/posts/${post.slug}.html`, html);
  }
}

// Copy static assets
async function copyAssets() {
  if (await fs.pathExists('assets')) {
    await fs.copy('assets', 'dist/assets');
  }
  if (await fs.pathExists('css')) {
    await fs.copy('css', 'dist/css');
  }
  if (await fs.pathExists('js')) {
    await fs.copy('js', 'dist/js');
  }
}

// Main build function
async function build() {
  console.log('Building static site...');
  
  await ensureDirectories();
  const posts = await processMarkdownFiles();
  
  await createLandingPage(posts);
  await createPostPages(posts);
  await copyAssets();
  
  console.log(`Built site with ${posts.length} posts`);
  console.log('Site generated in dist/ directory');
}

build().catch(console.error); 