import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Download } from "lucide-react";
import { certificates } from "@/lib/portfolio";
export default async function CertificatePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const certificate = certificates.find((cert) => cert.id === id && cert.image);
  if (!certificate?.image) notFound();
  return (
    <section className="section certificate-page">
      <div className="container">
        <Link className="text-link" href="/#certifications">
          Back to certifications
        </Link>
        <div className="section-heading">
          <p className="eyebrow">
            {certificate.provider} · {certificate.type}
          </p>
          <h1>{certificate.title}</h1>
          {certificate.date && (
            <p className="section-description">{certificate.date}</p>
          )}
        </div>
        <div className="certificate-view">
          <Image
            src={certificate.image}
            alt={`${certificate.provider} ${certificate.title} certificate for Shubham Sharma`}
            width={1010}
            height={725}
            sizes="(max-width: 1100px) 90vw, 1000px"
          />
        </div>
        <a className="button button-outline" href={certificate.image} download>
          <Download size={17} /> Download certificate
        </a>
      </div>
    </section>
  );
}
