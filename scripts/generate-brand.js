#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const ask = (question) => new Promise((resolve) => rl.question(question, resolve));

const askWithDefault = async (question, defaultValue) => {
  const answer = await ask(`${question} [${defaultValue}]: `);
  return answer.trim() || defaultValue;
};

const askChoice = async (question, options) => {
  console.log(question);
  options.forEach((opt, i) => console.log(`  ${i + 1}. ${opt}`));
  const answer = await ask('Enter number: ');
  const idx = parseInt(answer, 10) - 1;
  return options[idx] || options[0];
};

async function main() {
  console.log('\n🎰 Brand Generator\n');
  console.log('This script will create a new brand project from the template.\n');

  // Basic brand info
  const rawBrandCode = await ask('Brand code (e.g., project-c): ');
  const brandCode = rawBrandCode.toLowerCase().replace(/\s+/g, '-');
  const brandName = await ask('Brand name (e.g., Blue Casino): ');
  const tagline = await ask('Tagline: ');
  const primaryHue = await ask('Primary color HSL hue (0-360, e.g., 220 for blue): ');
  const port = await ask('Dev server port (e.g., 3003): ');

  // Logo path
  const logoPath = await askWithDefault('Logo path (relative to public/)', '/logo.png');

  // Menu options
  console.log('\n📋 Menu Configuration:');
  const menuPosition = await askChoice('Menu position:', ['left', 'right', 'top']);
  const showIcons = (await askWithDefault('Show menu icons? (y/n)', 'y')).toLowerCase() === 'y';
  const collapsible = (await askWithDefault('Collapsible menu? (y/n)', 'y')).toLowerCase() === 'y';

  // Product card configuration
  console.log('\n🃏 Product Card Configuration:');
  const variant = await askChoice('Product card variant:', ['vertical', 'horizontal', 'compact']);
  const showTags = (await askWithDefault('Show tags on product cards? (y/n)', 'y')).toLowerCase() === 'y';
  const thumbnailCount = parseInt(await askWithDefault('Thumbnail count (1 or 2)', '1'), 10);
  const titlePosition = await askChoice('Title position:', ['top-left', 'top-center', 'bottom-left', 'bottom-center']);

  // Features configuration
  console.log('\n⚙️ Features Configuration:');
  const showResponsibleGambling = (await askWithDefault('Show responsible gambling? (y/n)', 'y')).toLowerCase() === 'y';
  const enableLiveChat = (await askWithDefault('Enable live chat? (y/n)', 'y')).toLowerCase() === 'y';
  const showCategoryTags = (await askWithDefault('Show category tags? (y/n)', 'n')).toLowerCase() === 'y';

  // Button alert message
  const buttonAlert = await askWithDefault('Button alert message', `Hello from ${brandName}`);

  rl.close();

  const appsDir = path.join(__dirname, '..', 'apps');
  const templateDir = path.join(appsDir, 'template');
  const targetDir = path.join(appsDir, brandCode);

  if (fs.existsSync(targetDir)) {
    console.error(`\n❌ Error: ${brandCode} already exists in apps/`);
    process.exit(1);
  }

  console.log(`\n📦 Creating ${brandCode}...`);

  // Copy template
  copyDir(templateDir, targetDir);

  // Replace placeholders in all files
  console.log('📝 Replacing template placeholders...');
  replaceInDirectory(targetDir, {
    '{{BRAND_CODE}}': brandCode,
    '{{BRAND_NAME}}': escapeQuotes(brandName),
    '{{TAGLINE}}': escapeQuotes(tagline),
    '{{PRIMARY_HUE}}': primaryHue,
    '{{PORT}}': port,
    "echo 'Skipping template build' && exit 0": 'next build',
  });

  // Create brand config in packages/config
  const brandConfigsDir = path.join(__dirname, '..', 'packages', 'config', 'src', 'brands');
  const newBrandConfig = `import type { BrandConfig } from '@repo/types';

export const ${toCamelCase(brandCode)}Config: BrandConfig = {
  code: '${brandCode}',
  name: '${escapeQuotes(brandName)}',
  tagline: '${escapeQuotes(tagline)}',
  logoUrl: '${logoPath}',
  theme: {
    primary: '${primaryHue} 76% 36%',
    secondary: '${primaryHue} 76% 46%',
    accent: '${primaryHue} 76% 56%',
    background: '0 0% 100%',
    foreground: '240 10% 3.9%',
    muted: '240 4.8% 95.9%',
    mutedForeground: '240 3.8% 46.1%',
    border: '240 5.9% 90%',
    ring: '${primaryHue} 76% 36%',
  },
  menu: {
    position: '${menuPosition}',
    showIcons: ${showIcons},
    collapsible: ${collapsible},
  },
  productCard: {
    variant: '${variant}',
    showTags: ${showTags},
    thumbnailCount: ${thumbnailCount},
    titlePosition: '${titlePosition}',
  },
  buttonAlert: '${escapeQuotes(buttonAlert)}',
  features: {
    showResponsibleGambling: ${showResponsibleGambling},
    enableLiveChat: ${enableLiveChat},
    showCategoryTags: ${showCategoryTags},
  },
};
`;
  fs.writeFileSync(path.join(brandConfigsDir, `${brandCode}.ts`), newBrandConfig);

  // Update brands index
  const brandsIndexPath = path.join(brandConfigsDir, 'index.ts');
  let brandsIndex = fs.readFileSync(brandsIndexPath, 'utf8');
  
  // Add import
  const lastImport = brandsIndex.lastIndexOf("import { ");
  const nextLine = brandsIndex.indexOf('\n', lastImport);
  brandsIndex = brandsIndex.slice(0, nextLine + 1) + 
    `import { ${toCamelCase(brandCode)}Config } from './${brandCode}';\n` + 
    brandsIndex.slice(nextLine + 1);
  
  // Add to brandConfigs
  brandsIndex = brandsIndex.replace(
    /const brandConfigs: Record<BrandCode, BrandConfig> = \{/,
    `const brandConfigs: Record<BrandCode, BrandConfig> = {\n  '${brandCode}': ${toCamelCase(brandCode)}Config,`
  );
  
  fs.writeFileSync(brandsIndexPath, brandsIndex);

  // Update BrandCode type
  const typesPath = path.join(__dirname, '..', 'packages', 'types', 'src', 'brand.ts');
  let types = fs.readFileSync(typesPath, 'utf8');
  types = types.replace(
    /export type BrandCode = '([^']+)' \| '([^']+)';/,
    `export type BrandCode = '$1' | '$2' | '${brandCode}';`
  );
  fs.writeFileSync(typesPath, types);

  console.log(`\n✅ Brand ${brandCode} created successfully!`);
  console.log(`\nNext steps:`);
  console.log(`  1. Run: pnpm install`);
  console.log(`  2. Run: pnpm dev --filter ${brandCode}`);
  console.log(`  3. Visit: http://localhost:${port}`);
}

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  const entries = fs.readdirSync(src, { withFileTypes: true });

  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    if (entry.name === 'node_modules' || entry.name === '.next' || entry.name === '.gitkeep') continue;

    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function replaceInDirectory(dir, replacements) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      replaceInDirectory(fullPath, replacements);
    } else {
      const ext = path.extname(entry.name);
      const textExtensions = ['.ts', '.tsx', '.js', '.jsx', '.json', '.css', '.md', '.html', '.mjs'];
      
      if (textExtensions.includes(ext)) {
        let content = fs.readFileSync(fullPath, 'utf8');
        let modified = false;

        for (const [placeholder, value] of Object.entries(replacements)) {
          if (content.includes(placeholder)) {
            content = content.split(placeholder).join(value);
            modified = true;
          }
        }

        if (modified) {
          fs.writeFileSync(fullPath, content);
        }
      }
    }
  }
}

function toCamelCase(str) {
  return str.replace(/-([a-z])/g, (g) => g[1].toUpperCase());
}

function escapeQuotes(str) {
  return str.replace(/'/g, "\\'");
}

main().catch(console.error);
