# Simple Static Blog

A modern, responsive static blog built with HTML, CSS, JavaScript, and Node.js. Features include Markdown support, contact forms, newsletter integration, and a clean, modern design.

## Features

✅ **Simple landing page** - Clean, modern homepage with hero section  
✅ **Blog post template** - Individual post pages with responsive design  
✅ **Markdown to HTML converter** - Write posts in Markdown, automatically converted to HTML  
✅ **ConvertKit integration** - Newsletter signup functionality  
✅ **Contact form** - Working contact form with JavaScript validation  

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Create Your First Post

Add a new Markdown file to the `posts/` directory:

```markdown
---
title: "My First Blog Post"
date: "2024-01-15"
excerpt: "This is a brief description of my first blog post."
---

# My First Blog Post

Welcome to my blog! This is the content of my first post.

## Features

- Written in Markdown
- Automatic HTML conversion
- Responsive design
- Fast loading

## Code Example

```javascript
console.log("Hello, World!");
```

Thanks for reading!
```

### 3. Build the Site

```bash
npm run build
```

This will:
- Convert all Markdown files in `posts/` to HTML
- Generate the landing page with recent posts
- Copy all assets to the `dist/` directory

### 4. Serve the Site

```bash
npm run serve
```

Then open `http://localhost:8000` in your browser.

## Project Structure

```
static-site-3/
├── posts/              # Markdown blog posts
│   ├── hello-world.md
│   └── getting-started-with-static-sites.md
├── templates/          # HTML templates
│   ├── index.html      # Landing page template
│   └── post.html       # Individual post template
├── css/               # Stylesheets
│   └── style.css      # Main styles
├── js/                # JavaScript files
│   ├── main.js        # Main functionality
│   └── convertkit.js  # Newsletter integration
├── dist/              # Built site (generated)
├── build.js           # Build script
├── package.json       # Dependencies and scripts
└── README.md          # This file
```

## Customization

### Styling

Edit `css/style.css` to customize the design. The site uses:
- Modern CSS with Flexbox and Grid
- Responsive design with mobile-first approach
- Inter font family for typography
- CSS custom properties for easy theming

### Templates

Modify the HTML templates in `templates/` to change the structure:
- `index.html` - Landing page layout
- `post.html` - Individual post layout

### Adding Features

#### Newsletter Integration

1. Get your ConvertKit API key and form ID
2. Update `js/convertkit.js` with your credentials
3. The newsletter form will automatically work

#### Contact Form

The contact form is already functional with JavaScript validation. To connect it to a real backend:
1. Replace the simulated submission in `js/main.js`
2. Add your form handling logic

## Writing Posts

### Front Matter

Each post should start with front matter (YAML between `---`):

```yaml
---
title: "Your Post Title"
date: "2024-01-15"
excerpt: "Brief description of the post"
---
```

### Markdown Support

Posts support full Markdown including:
- Headers (`#`, `##`, `###`)
- Lists (ordered and unordered)
- Links and images
- Code blocks with syntax highlighting
- Blockquotes
- Tables

### Code Examples

Use triple backticks for code blocks:

````markdown
```javascript
function hello() {
    console.log("Hello, World!");
}
```
````

## Deployment

### Netlify

1. Push your code to GitHub
2. Connect your repository to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `dist`

### Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in your project directory
3. Follow the prompts

### GitHub Pages

1. Push your code to GitHub
2. Enable GitHub Pages in repository settings
3. Set source to `dist` directory

## Development

### Local Development

```bash
# Install dependencies
npm install

# Build and serve
npm run dev
```

This will build the site and start a local server at `http://localhost:8000`.

### Adding New Posts

1. Create a new `.md` file in the `posts/` directory
2. Add front matter with title, date, and excerpt
3. Write your content in Markdown
4. Run `npm run build` to generate the site

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - feel free to use this project for your own blog!

## Support

If you have questions or need help:
1. Check the documentation above
2. Look at the example posts in `posts/`
3. Review the code comments for guidance

---

Built with ❤️ using HTML, CSS, JavaScript, and Node.js