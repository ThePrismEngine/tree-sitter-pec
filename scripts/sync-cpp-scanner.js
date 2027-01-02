const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const source = path.join(root, "node_modules", "tree-sitter-cpp", "src", "scanner.c");
const target = path.join(root, "src", "tree_sitter_cpp_scanner.c");

if (!fs.existsSync(source)) {
    console.error(`Source scanner not found: ${source}`);
    process.exit(1);
}

const sourceContent = fs.readFileSync(source);
const checkOnly = process.argv.includes("--check");

if (checkOnly) {
    if (!fs.existsSync(target) || !fs.readFileSync(target).equals(sourceContent)) {
        console.error("Vendored C++ scanner is out of sync with tree-sitter-cpp.");
        process.exit(1);
    }

    console.log("Vendored C++ scanner is up to date.");
} else {
    fs.copyFileSync(source, target);
    console.log(`Updated ${path.relative(root, target)}`);
}
