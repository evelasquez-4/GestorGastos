
import {
    copyFileSync,
    mkdirSync,
    existsSync,
    readdirSync
} from 'node:fs';

import { join } from 'node:path';

const vendorDir = 'vendor';

mkdirSync(vendorDir, { recursive: true });

const libraries = [
    {name:'Inter regular',package:'@fontsource/inter',source:'files/inter-latin-400-normal.woff2',destination:'inter-400.woff2',prefix:'inter'},
    {name:'Inter bold',package:'@fontsource/inter',source:'files/inter-latin-700-normal.woff2',destination:'inter-700.woff2',prefix:'inter'},
    {name:'Lucide wallet',package:'lucide-static',source:'icons/wallet.svg',destination:'wallet.svg',prefix:'lucide'},
    {name:'axe-core',package:'axe-core',source:'axe.min.js',destination:'axe.min.js',prefix:'axe'},
    {
        name: 'Chart.js',
        package: 'chart.js',
        source: 'dist/chart.umd.js',
        destination: 'chart.umd.js',
        prefix: 'chart'
    },
    {
        name: 'jsPDF',
        package: 'jspdf',
        source: 'dist/jspdf.umd.min.js',
        destination: 'jspdf.umd.min.js',
        prefix: 'jspdf'
    },
    {
        name: 'jsPDF-AutoTable',
        package: 'jspdf-autotable',
        source: 'dist/jspdf.plugin.autotable.min.js',
        destination: 'jspdf.plugin.autotable.min.js',
        prefix: 'autotable'
    }
];

let errors = 0;

console.log('\n=== GGE: Integración de bibliotecas ===\n');

for (const lib of libraries) {
    const packageDir = join('node_modules', lib.package);
    const source = join(packageDir, lib.source);
    const destination = join(vendorDir, lib.destination);

    try {
        if (!existsSync(source)) {
            throw new Error(`Archivo no encontrado: ${source}`);
        }

        const licenses = readdirSync(packageDir)
            .filter(file => /^(license|licence|copying)(\.|$)/i.test(file));

        if (licenses.length === 0) {
            throw new Error(
                `No se encontró la licencia de ${lib.name}`
            );
        }

        copyFileSync(source, destination);

        console.log(`✓ ${lib.name}: biblioteca copiada`);

        for (const license of licenses) {
            copyFileSync(
                join(packageDir, license),
                join(vendorDir, `${lib.prefix}-${license}`)
            );

            console.log(`✓ Licencia copiada: ${license}`);
        }

    } catch (error) {
        errors++;
        console.error(`✗ ${lib.name}: ${error.message}`);
    }
}

console.log('\n====================================');

if (errors > 0) {
    console.error(`Proceso finalizado con ${errors} errores.`);
    process.exitCode = 1;
} else {
    console.log('Todas las bibliotecas fueron integradas.');
}
