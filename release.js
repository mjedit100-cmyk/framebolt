async function showLatestRelease() {
  try {
    const response = await fetch('https://api.github.com/repos/mjedit100-cmyk/framebolt/releases/latest', { cache: 'no-store' });
    if (!response.ok) return;
    const release = await response.json();
    const installer = release.assets.find(asset => /^Framebolt-Setup-[\d.]+\.exe$/.test(asset.name));
    if (!installer) return;
    document.querySelector('#download').href = installer.browser_download_url;
    document.querySelector('#version').textContent = ' · ' + release.tag_name;
  } catch {
    // The download link still leads to the latest release if GitHub's API is unavailable.
  }
}

showLatestRelease();
