#!/usr/bin/env node
/**
 * Generate visual sitemap diagram from sitemap.xml
 */
const fs = require('fs');
const path = require('path');

// Load environment variables from .env file
function loadEnvFile() {
  const envPath = path.join(__dirname, '..', '.env');
  if (fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, 'utf8');
    envContent.split('\n').forEach(line => {
      const trimmed = line.trim();
      if (trimmed && !trimmed.startsWith('#')) {
        const [key, ...valueParts] = trimmed.split('=');
        if (key && valueParts.length > 0) {
          const value = valueParts.join('=');
          if (!process.env[key.trim()]) {
            process.env[key.trim()] = value.trim();
          }
        }
      }
    });
  }
}

// Load .env file first
loadEnvFile();

function generateSitemapDiagram() {
  // Đọc sitemap.xml
  const sitemapPath = path.join(__dirname, '../src/assets/sitemap.xml');
  
  if (!fs.existsSync(sitemapPath)) {
    console.log('❌ Sitemap not found. Run "npm run sitemap" first.');
    return;
  }

  const sitemapContent = fs.readFileSync(sitemapPath, 'utf8');
  
  // Parse URLs from sitemap
  const urlMatches = sitemapContent.match(/<loc>(.*?)<\/loc>/g);
  const urls = urlMatches?.map(match => 
    match.replace(/<\/?loc>/g, '').replace(/http:\/\/localhost:4200/, '')
  ) || [];

  // Tạo cấu trúc tree
  const tree = buildSiteTree(urls);
  
  // Generate Mermaid diagram
  const mermaidDiagram = generateMermaidDiagram(tree);
  
  // Generate HTML visualization
  const htmlVisualization = generateHTMLVisualization(tree, mermaidDiagram);
  
  // Lưu files
  const outputDir = path.join(__dirname, '../src/assets');
  fs.writeFileSync(path.join(outputDir, 'sitemap-diagram.md'), mermaidDiagram);
  fs.writeFileSync(path.join(outputDir, 'sitemap-visualization.html'), htmlVisualization);
  
  console.log('✅ Sitemap diagram generated:');
  console.log('📊 Mermaid: src/assets/sitemap-diagram.md');
  console.log('🌐 HTML: src/assets/sitemap-visualization.html');
  console.log('\n🎯 For demo:');
  console.log(`   Open: ${process.env.DOMAIN || 'http://localhost:4200'}/assets/sitemap-visualization.html`);
}

function buildSiteTree(urls) {
  const tree = {
    name: 'Admin Panel',
    path: '/',
    children: {}
  };
  
  urls.forEach(url => {
    if (!url || url === '/') return;
    
    const parts = url.split('/').filter(p => p);
    let current = tree;
    let currentPath = '';
    
    parts.forEach((part, index) => {
      currentPath += '/' + part;
      
      if (!current.children[part]) {
        current.children[part] = {
          name: formatName(part),
          path: currentPath,
          children: {}
        };
      }
      current = current.children[part];
    });
  });
  
  return tree;
}

function formatName(name) {
  return name
    .replace(/-/g, ' ')
    .replace(/\b\w/g, l => l.toUpperCase())
    .replace('Authentication', 'Auth')
    .replace('Invoice', 'Order');
}

function generateMermaidDiagram(tree) {
  let mermaid = `# Admin Panel Sitemap Structure

\`\`\`mermaid
graph TD
    A[🏠 Admin Panel] --> B[🔐 Authentication]
    A --> C[📊 Dashboard]
    A --> D[👥 Management]
    A --> E[📦 Orders]
    
    B --> B1[Login]
    
    D --> D1[👤 Accounts]
    D --> D2[🏷️ Brands]
    D --> D3[🏭 Suppliers]
    D --> D4[✨ Distinctives]
    D --> D5[📂 Categories]
    D --> D6[🎨 Banners]
    D --> D7[📦 Products]
    
    E --> E1[⏳ Pending]
    E --> E2[🚚 Delivery]
    E --> E3[✅ Complete]
    E --> E4[❌ Cancelled]
    
    D1 --> D1C[➕ Create Account]
    D2 --> D2C[➕ Create Brand]
    D3 --> D3C[➕ Create Supplier]
    D4 --> D4C[➕ Create Distinctive]
    D5 --> D5C[➕ Create Category]
    D6 --> D6C[➕ Create Banner]
    D7 --> D7C[➕ Create Product]
    
    classDef primary fill:#4CAF50,stroke:#333,stroke-width:3px,color:#fff
    classDef auth fill:#FF9800,stroke:#333,stroke-width:2px,color:#fff
    classDef management fill:#2196F3,stroke:#333,stroke-width:2px,color:#fff
    classDef orders fill:#E91E63,stroke:#333,stroke-width:2px,color:#fff
    classDef create fill:#9C27B0,stroke:#333,stroke-width:1px,color:#fff
    
    class A primary
    class B,B1 auth
    class C,D,D1,D2,D3,D4,D5,D6,D7 management
    class E,E1,E2,E3,E4 orders
    class D1C,D2C,D3C,D4C,D5C,D6C,D7C create
\`\`\`

## 📊 Statistics
- **Total Pages**: ${countTotalPages(tree)}
- **Main Sections**: 4 (Auth, Dashboard, Management, Orders)
- **Management Modules**: 7 (Accounts, Brands, Suppliers, etc.)
- **Order Types**: 4 (Pending, Delivery, Complete, Cancelled)
- **Create Forms**: 7 (One for each management module)
`;

  return mermaid;
}

function generateHTMLVisualization(tree, mermaidContent) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Panel Sitemap Structure</title>
    <script src="https://cdn.jsdelivr.net/npm/mermaid/dist/mermaid.min.js"></script>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            margin: 0;
            padding: 20px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
        }
        .container {
            max-width: 1200px;
            margin: 0 auto;
            background: white;
            border-radius: 12px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            overflow: hidden;
        }
        .header {
            background: linear-gradient(135deg, #4CAF50 0%, #45a049 100%);
            color: white;
            padding: 30px;
            text-align: center;
        }
        .header h1 {
            margin: 0;
            font-size: 2.5em;
            text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
        }
        .header p {
            margin: 10px 0 0 0;
            opacity: 0.9;
            font-size: 1.1em;
        }
        .content {
            padding: 30px;
        }
        .mermaid {
            text-align: center;
            margin: 30px 0;
        }
        .stats {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 20px;
            margin: 30px 0;
        }
        .stat-card {
            background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
            padding: 20px;
            border-radius: 8px;
            text-align: center;
            border-left: 4px solid #4CAF50;
        }
        .stat-number {
            font-size: 2em;
            font-weight: bold;
            color: #4CAF50;
        }
        .stat-label {
            color: #666;
            margin-top: 5px;
        }
        .url-list {
            background: #f8f9fa;
            border-radius: 8px;
            padding: 20px;
            margin: 20px 0;
        }
        .url-list h3 {
            margin-top: 0;
            color: #333;
        }
        .url-item {
            padding: 8px 12px;
            margin: 5px 0;
            background: white;
            border-radius: 4px;
            border-left: 3px solid #4CAF50;
            font-family: monospace;
        }
        .timestamp {
            text-align: center;
            color: #666;
            font-style: italic;
            margin-top: 30px;
            padding-top: 20px;
            border-top: 1px solid #eee;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🗺️ Admin Panel Sitemap</h1>
            <p>Visual Structure of Second2nd Admin Interface</p>
        </div>
        
        <div class="content">
            <div class="stats">
                <div class="stat-card">
                    <div class="stat-number">${countTotalPages(tree)}</div>
                    <div class="stat-label">Total Pages</div>
                </div>
                <div class="stat-card">
                    <div class="stat-number">4</div>
                    <div class="stat-label">Main Sections</div>
                </div>
                <div class="stat-card">
                    <div class="stat-number">7</div>
                    <div class="stat-label">Management Modules</div>
                </div>
                <div class="stat-card">
                    <div class="stat-number">4</div>
                    <div class="stat-label">Order Types</div>
                </div>
            </div>

            <div class="mermaid">
graph TD
    A[🏠 Admin Panel] --> B[🔐 Authentication]
    A --> C[📊 Dashboard]
    A --> D[👥 Management]
    A --> E[📦 Orders]
    
    B --> B1[Login]
    
    D --> D1[👤 Accounts]
    D --> D2[🏷️ Brands]
    D --> D3[🏭 Suppliers]
    D --> D4[✨ Distinctives]
    D --> D5[📂 Categories]
    D --> D6[🎨 Banners]
    D --> D7[📦 Products]
    
    E --> E1[⏳ Pending]
    E --> E2[🚚 Delivery]
    E --> E3[✅ Complete]
    E --> E4[❌ Cancelled]
    
    D1 --> D1C[➕ Create Account]
    D2 --> D2C[➕ Create Brand]
    D3 --> D3C[➕ Create Supplier]
    D4 --> D4C[➕ Create Distinctive]
    D5 --> D5C[➕ Create Category]
    D6 --> D6C[➕ Create Banner]
    D7 --> D7C[➕ Create Product]
    
    classDef primary fill:#4CAF50,stroke:#333,stroke-width:3px,color:#fff
    classDef auth fill:#FF9800,stroke:#333,stroke-width:2px,color:#fff
    classDef management fill:#2196F3,stroke:#333,stroke-width:2px,color:#fff
    classDef orders fill:#E91E63,stroke:#333,stroke-width:2px,color:#fff
    classDef create fill:#9C27B0,stroke:#333,stroke-width:1px,color:#fff
    
    class A primary
    class B,B1 auth
    class C,D,D1,D2,D3,D4,D5,D6,D7 management
    class E,E1,E2,E3,E4 orders
    class D1C,D2C,D3C,D4C,D5C,D6C,D7C create
            </div>

            ${generateUrlList(tree)}

            <div class="timestamp">
                Generated on: ${new Date().toLocaleString()}
            </div>
        </div>
    </div>

    <script>
        mermaid.initialize({ startOnLoad: true, theme: 'default' });
    </script>
</body>
</html>`;
}

function generateUrlList(tree) {
  const urls = [];
  
  function collectUrls(node, parentPath = '') {
    if (node.path && node.path !== '/') {
      urls.push(node.path);
    }
    
    Object.values(node.children || {}).forEach(child => {
      collectUrls(child, node.path);
    });
  }
  
  collectUrls(tree);
  
  const sortedUrls = urls.sort();
  const baseUrl = process.env.DOMAIN || 'http://localhost:4200';
  const domain = baseUrl.replace('http://', '').replace('https://', '');
  
  return `
    <div class="url-list">
        <h3>📋 All Pages (${sortedUrls.length})</h3>
        ${sortedUrls.map(url => `<div class="url-item">${domain}${url}</div>`).join('')}
    </div>
  `;
}

function countTotalPages(tree) {
  let count = 0;
  
  function countNodes(node) {
    if (node.path && node.path !== '/') count++;
    Object.values(node.children || {}).forEach(countNodes);
  }
  
  countNodes(tree);
  return count;
}

if (require.main === module) {
  generateSitemapDiagram();
}

module.exports = { generateSitemapDiagram };
