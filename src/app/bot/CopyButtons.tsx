'use client';

import { useEffect } from 'react';

/** Adds a "Copy" button to each code box once JS runs. Without JS the boxes
 *  still show and can be selected by hand, so nothing depends on this. */
export default function CopyButtons() {
    useEffect(() => {
        const added: HTMLButtonElement[] = [];
        for (const box of document.querySelectorAll<HTMLElement>('.xb .code')) {
            if (box.querySelector('.copy')) continue;
            const b = document.createElement('button');
            b.className = 'copy';
            b.type = 'button';
            b.textContent = 'Copy';
            b.addEventListener('click', async () => {
                try {
                    await navigator.clipboard.writeText(box.querySelector('code')?.textContent ?? '');
                    b.textContent = 'Copied';
                } catch {
                    b.textContent = 'Select and copy';
                }
                setTimeout(() => {
                    b.textContent = 'Copy';
                }, 1800);
            });
            box.appendChild(b);
            added.push(b);
        }
        return () => added.forEach((b) => b.remove());
    }, []);
    return null;
}
