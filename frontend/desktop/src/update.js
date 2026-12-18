'use strict';

const repo = 'cyberia-temple/singularity';

function installer(platform, arch, env) {
    if (platform === 'darwin' && ['arm64', 'x64'].includes(arch)) return `Cyberia-mac-${arch}.dmg`;
    if (arch !== 'x64') throw new Error('Unsupported architecture');
    if (platform === 'win32') return env.PORTABLE_EXECUTABLE_FILE ? 'Cyberia-portable-x64.exe' : 'Cyberia-Setup-x64.exe';
    if (platform === 'linux') return env.APPIMAGE ? 'Cyberia-linux-x86_64.AppImage' : 'Cyberia-linux-amd64.deb';
    throw new Error('Unsupported platform');
}

function updateUrl(current, release, file) {
    const tag = release.tag_name;
    if (!/^app-v\d+\.\d+\.\d+$/.test(tag) || release.draft || release.prerelease) throw new Error('Invalid release');
    const installed = current.split('.').map(Number);
    const next = tag.slice(5).split('.').map(Number);
    const index = next.findIndex((part, i) => part !== installed[i]);
    if (index < 0 || next[index] < installed[index]) return null;
    if (!release.assets.some((asset) => asset.name === file)) throw new Error('Missing installer');
    // Never open a URL supplied by the release response.
    return `https://github.com/${repo}/releases/download/${tag}/${file}`;
}

async function downloadUpdate(net, shell, current) {
    const response = await net.fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
        cache: 'no-store', credentials: 'omit', signal: AbortSignal.timeout(12000),
    });
    if (!response.ok) throw new Error('Release lookup failed');
    const release = await response.json();
    const url = updateUrl(current, release, installer(process.platform, process.arch, process.env));
    if (!url) return null;
    await shell.openExternal(url);
    return release.tag_name.slice(5);
}

module.exports = { installer, updateUrl, downloadUpdate };
