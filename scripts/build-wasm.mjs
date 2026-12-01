import { spawnSync } from 'node:child_process';
import { mkdirSync, copyFileSync } from 'node:fs';
const toolchain = 'stable-x86_64-pc-windows-msvc';
const compiler = spawnSync('rustup', ['which', 'rustc', '--toolchain', toolchain], { encoding: 'utf8' });
if (compiler.status !== 0) { console.error(compiler.stderr || `Install the ${toolchain} toolchain with rustup.`); process.exit(compiler.status ?? 1); }
const result = spawnSync('rustup', ['run', toolchain, 'cargo', 'build', '--manifest-path', 'engine/Cargo.toml', '--target', 'wasm32-unknown-unknown', '--release'], { stdio: 'inherit', env: { ...process.env, RUSTC: compiler.stdout.trim(), CARGO_NET_OFFLINE: 'false' } });
if (result.status !== 0) process.exit(result.status ?? 1);
mkdirSync('public/engine', { recursive: true });
copyFileSync('engine/target/wasm32-unknown-unknown/release/puppet_engine.wasm', 'public/engine/puppet_engine.wasm');
console.log('Deformation engine ready.');
