'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { installer, updateUrl } = require('../src/update');

test('choose the matching package', () => {
    assert.equal(installer('linux', 'x64', { APPIMAGE: 'path' }), 'Cyberia-linux-x86_64.AppImage');
    assert.equal(installer('linux', 'x64', {}), 'Cyberia-linux-amd64.deb');
    assert.equal(installer('darwin', 'arm64', {}), 'Cyberia-mac-arm64.dmg');
    assert.equal(installer('win32', 'x64', {}), 'Cyberia-Setup-x64.exe');
    assert.equal(installer('win32', 'x64', { PORTABLE_EXECUTABLE_FILE: 'path' }), 'Cyberia-portable-x64.exe');
});

test('only newer stable app releases with matching assets open on GitHub', () => {
    const release = { tag_name: 'app-v1.10.0', assets: [{ name: 'file', browser_download_url: 'https://example.org' }] };
    assert.equal(updateUrl('1.9.9', release, 'file'), 'https://github.com/cyberia-temple/singularity/releases/download/app-v1.10.0/file');
    for (const version of ['1.10.0', '2.0.0']) assert.equal(updateUrl(version, release, 'file'), null);
    assert.throws(() => updateUrl('1.0.0', release, 'missing'));
    assert.throws(() => updateUrl('1.0.0', { ...release, tag_name: 'other' }, 'file'));
});
