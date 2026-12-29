'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { SCRAPBOOK_BODY_HTML } from './templateMarkup';

export function ScrapbookClient() {
  useEffect(() => {
    document.body.dataset.scrapbookBooted = '0';
    const existing = document.getElementById('scrapbook-runtime-script');
    if (existing) existing.remove();

    const script = document.createElement('script');
    script.id = 'scrapbook-runtime-script';
    script.src = `/templates/scrapbook/scrapbook-runtime.js?v=${Date.now()}`;
    script.async = true;
    document.body.appendChild(script);

    return () => {
      script.remove();
      delete document.body.dataset.scrapbookBooted;
    };
  }, []);

  return (
    <>
      <Link
        href="/katalog"
        aria-label="Kembali ke Katalog JanjiKertas"
        style={{
          position: 'fixed',
          top: '14px',
          left: '14px',
          zIndex: 9999,
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          padding: '8px 14px',
          borderRadius: '999px',
          border: '2px solid #20201E',
          backgroundColor: '#FFF8EC',
          color: '#20201E',
          fontSize: '12px',
          fontWeight: 700,
          boxShadow: '2px 2px 0 #20201E',
          textDecoration: 'none',
        }}
      >
        <ArrowLeft style={{ width: '14px', height: '14px' }} />
        Katalog
      </Link>
      <div
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: SCRAPBOOK_BODY_HTML }}
      />
    </>
  );
}
