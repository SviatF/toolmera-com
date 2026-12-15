'use client';

import { useEffect } from 'react';
import { pushAnalyticsEvent } from '@/lib/analytics';

function cleanLabel(value: string) {
  return value.replace(/\s+/g, ' ').trim().slice(0, 120);
}

export function PublicAnalyticsEvents() {
  useEffect(() => {
    if (window.location.pathname === '/admin/' || window.location.pathname.startsWith('/admin/')) return;

    function onClick(event: MouseEvent) {
      const target = event.target as HTMLElement | null;
      if (!target) return;

      const ecosystem = target.closest('a[data-ecosystem-link="pts"]') as HTMLAnchorElement | null;
      if (ecosystem) {
        if (new URL(ecosystem.href).origin !== 'https://pts-cooperation.com') return;
        if (navigator.doNotTrack === '1' || (navigator as Navigator & {globalPrivacyControl?: boolean}).globalPrivacyControl === true) return;
        pushAnalyticsEvent({event:'ecosystem_click',source_brand:'toolmera',destination_brand:'pts',source_page:window.location.pathname,destination_url:'https://pts-cooperation.com/',link_placement:ecosystem.dataset.ecosystemPlacement,language:ecosystem.dataset.ecosystemLanguage});
        return;
      }

      const download = target.closest('a[download]') as HTMLAnchorElement | null;
      if (download) {
        pushAnalyticsEvent({
          event: 'file_download',
          file_name: download.getAttribute('download') || 'download',
          link_text: cleanLabel(download.textContent || 'Download'),
        });
        return;
      }

      const button = target.closest('button') as HTMLButtonElement | null;
      if (!button) return;

      const label = cleanLabel(button.getAttribute('aria-label') || button.textContent || 'button');
      if (!label) return;

      if (/\bcopy\b/i.test(label)) {
        pushAnalyticsEvent({
          event: 'copy_result',
          action_label: label,
        });
        return;
      }

      if (button.closest('.toolUi')) {
        pushAnalyticsEvent({
          event: 'tool_action',
          action_label: label,
        });
      }
    }

    function onChange(event: Event) {
      const target = event.target as HTMLInputElement | null;
      if (!target) return;
      if (target.matches('.toolUi input[type="file"]')) {
        pushAnalyticsEvent({
          event: 'tool_action',
          action_label: 'file_selected',
          file_count: target.files?.length || 0,
        });
      }
    }

    document.addEventListener('click', onClick, true);
    document.addEventListener('change', onChange, true);
    return () => {
      document.removeEventListener('click', onClick, true);
      document.removeEventListener('change', onChange, true);
    };
  }, []);

  return null;
}
