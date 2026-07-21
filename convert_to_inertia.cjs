const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'resources', 'js', 'Pages', 'Dashboard');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx'));
files.push('../../Layouts/DashboardLayout.tsx');

for (const file of files) {
    const fullPath = path.join(dir, file);
    let content = fs.readFileSync(fullPath, 'utf8');

    // Remove "use client"; (not needed in Inertia React)
    content = content.replace(/"use client";\n?/g, '');

    // Replace next/link
    content = content.replace(/import Link from ["']next\/link["'];/g, 'import { Link } from "@inertiajs/react";');

    // Replace next/image (if any)
    content = content.replace(/import Image from ["']next\/image["'];/g, '');
    content = content.replace(/<Image([^>]+)>/g, '<img$1 />');

    // Replace usePathname
    if (content.includes('next/navigation')) {
        content = content.replace(/import \{ usePathname \} from ["']next\/navigation["'];/g, 'import { usePage } from "@inertiajs/react";');
        content = content.replace(/const pathname = usePathname\(\);/g, 'const { url } = usePage();\n  const pathname = url;');
    }

    fs.writeFileSync(fullPath, content, 'utf8');
    console.log(`Converted ${file}`);
}
