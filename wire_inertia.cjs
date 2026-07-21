const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'resources', 'js', 'Pages', 'Dashboard');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx') && f !== 'Categories.tsx');

for (const file of files) {
    const fullPath = path.join(dir, file);
    let content = fs.readFileSync(fullPath, 'utf8');

    // Make sure we have router imported
    if (!content.includes('@inertiajs/react')) {
        content = content.replace(/(import .*?;)\n/, '$1\nimport { router } from "@inertiajs/react";\n');
    } else if (!content.includes('router')) {
        content = content.replace(/import \{.*?\} from '@inertiajs\/react';/, (match) => {
            return match.replace('}', ', router }');
        });
    }

    // Match component signature
    const componentRegex = /export default function ([A-Za-z0-9_]+)\(\) \{/g;
    const match = [...content.matchAll(componentRegex)][0];
    if (match) {
        const componentName = match[1];
        
        // Find useState arrays (with /s flag for dotAll)
        const stateRegex = /const \[(.*?),\s*set.*?\]\s*=\s*useState\(\s*\[[\s\S]*?\]\s*\);/;
        const stateMatch = content.match(stateRegex);
        
        if (stateMatch) {
            const propName = stateMatch[1]; // e.g., 'products'
            
            // Replace signature to accept prop
            content = content.replace(
                match[0], 
                `export default function ${componentName}({ ${propName} = [] }: { ${propName}?: any[] }) {`
            );
            
            // Remove the hardcoded useState block entirely
            content = content.replace(stateMatch[0], '');
            
            // Write it back
            fs.writeFileSync(fullPath, content, 'utf8');
            console.log(`Wired up array in ${file} with prop: ${propName}`);
        } else {
            // Might be an object (like Overview stats)
            const objStateRegex = /const \[(.*?),\s*set.*?\]\s*=\s*useState\(\s*\{[\s\S]*?\}\s*\);/;
            const objStateMatch = content.match(objStateRegex);
            if (objStateMatch) {
                const propName = objStateMatch[1]; // e.g., 'stats'
                content = content.replace(
                    match[0], 
                    `export default function ${componentName}({ ${propName} = {} }: { ${propName}?: any }) {`
                );
                content = content.replace(objStateMatch[0], '');
                fs.writeFileSync(fullPath, content, 'utf8');
                console.log(`Wired up object in ${file} with prop: ${propName}`);
            }
        }
    }
}
