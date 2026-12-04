'use client';
import React, { useEffect, useState } from 'react';
import { certificateService, type CertificateData } from '@/services/certificateService';

export default function Certifications({ initialCertificates }: { initialCertificates?: CertificateData[] }) {
  const [certs, setCerts] = useState<CertificateData[]>(initialCertificates || []);
  useEffect(() => {
    if (!initialCertificates) certificateService.getCertificates().then(setCerts);
  }, [initialCertificates]);
  if (!certs.length) return <p className="text-sm text-[var(--text-muted)]">Credential details will be added after verification.</p>;
  return <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
    {certs.map((cert, i) => <article key={cert.id || i} className="border border-[var(--grid-line)] rounded-xl p-6">
      <h3 className="text-lg font-medium text-white">{cert.title}</h3>
      <p className="text-sm text-[var(--text-muted)] mt-2">{cert.issuer}{cert.timeline ? ' · ' + cert.timeline : ''}</p>
      {cert.description && <p className="text-sm text-[var(--text-muted)] mt-4 leading-relaxed">{cert.description}</p>}
    </article>)}
  </div>;
}
