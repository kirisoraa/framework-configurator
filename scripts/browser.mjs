import { chromium } from 'playwright-core';
export const launch = () => chromium.launch({ executablePath: '/usr/bin/chromium', headless: true, args: ['--use-angle=vulkan', '--ignore-gpu-blocklist', '--enable-gpu', '--no-first-run'] });
