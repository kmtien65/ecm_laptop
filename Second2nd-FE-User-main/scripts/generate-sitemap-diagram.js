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
    name: 'User Interface',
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
    .replace('User Info', 'Profile')
    .replace('Order Success', 'Success');
}

function generateMermaidDiagram(tree) {
  let mermaid = `# User Interface Sitemap Structure

\`\`\`mermaid
graph TD
    A[🏠 User Interface] --> B[🔐 Authentication]
    A --> C[🛍️ Shopping]
    A --> D[👤 Account]
    A --> E[📱 Others]
    
    B --> B1[Login]
    B --> B2[Register]
    
    C --> C1[🏪 Home/Products]
    C --> C2[📂 Categories]
    C --> C3[🔍 Search]
    C --> C4[🛒 Cart]
    C --> C5[✅ Confirm Order]
    C --> C6[🎉 Order Success]
    
    D --> D1[👤 User Profile]
    D --> D2[💳 Payment]
    D --> D3[📋 Order Guide]
    
    E --> E1[ℹ️ About]
    
    classDef primary fill:#4CAF50,stroke:#333,stroke-width:3px,color:#fff
    classDef auth fill:#FF9800,stroke:#333,stroke-width:2px,color:#fff
    classDef shopping fill:#2196F3,stroke:#333,stroke-width:2px,color:#fff
    classDef account fill:#9C27B0,stroke:#333,stroke-width:2px,color:#fff
    classDef others fill:#607D8B,stroke:#333,stroke-width:2px,color:#fff
    
    class A primary
    class B,B1,B2 auth
    class C,C1,C2,C3,C4,C5,C6 shopping
    class D,D1,D2,D3 account
    class E,E1 others
\`\`\`

## 📊 Statistics
- **Total Pages**: ${countTotalPages(tree)}
- **Main Sections**: 4 (Auth, Shopping, Account, Others)
- **Shopping Features**: 6 (Home, Categories, Search, Cart, Confirm, Success)
- **Account Features**: 3 (Profile, Payment, Order Guide)
- **Authentication**: 2 (Login, Register)
`;

  return mermaid;
}

function generateHTMLVisualization(tree, mermaidContent) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>User Interface Sitemap Structure</title>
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
            background: linear-gradient(135deg, #2196F3 0%, #1976D2 100%);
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
            border-left: 4px solid #2196F3;
        }
        .stat-number {
            font-size: 2em;
            font-weight: bold;
            color: #2196F3;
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
            border-left: 3px solid #2196F3;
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
            <h1>🛍️ User Interface Sitemap</h1>
            <p>Visual Structure of Second2nd User Shopping Experience</p>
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
                    <div class="stat-number">6</div>
                    <div class="stat-label">Shopping Features</div>
                </div>
                <div class="stat-card">
                    <div class="stat-number">3</div>
                    <div class="stat-label">Account Features</div>
                </div>
            </div>

            <div class="mermaid">
graph TD
    A[🏠 User Interface] --> B[🔐 Authentication]
    A --> C[🛍️ Shopping]
    A --> D[👤 Account]
    A --> E[📱 Others]
    
    B --> B1[Login]
    B --> B2[Register]
    
    C --> C1[🏪 Home/Products]
    C --> C2[📂 Categories]
    C --> C3[🔍 Search]
    C --> C4[🛒 Cart]
    C --> C5[✅ Confirm Order]
    C --> C6[🎉 Order Success]
    
    D --> D1[👤 User Profile]
    D --> D2[💳 Payment]
    D --> D3[📋 Order Guide]
    
    E --> E1[ℹ️ About]
    
    classDef primary fill:#4CAF50,stroke:#333,stroke-width:3px,color:#fff
    classDef auth fill:#FF9800,stroke:#333,stroke-width:2px,color:#fff
    classDef shopping fill:#2196F3,stroke:#333,stroke-width:2px,color:#fff
    classDef account fill:#9C27B0,stroke:#333,stroke-width:2px,color:#fff
    classDef others fill:#607D8B,stroke:#333,stroke-width:2px,color:#fff
    
    class A primary
    class B,B1,B2 auth
    class C,C1,C2,C3,C4,C5,C6 shopping
    class D,D1,D2,D3 account
    class E,E1 others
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
