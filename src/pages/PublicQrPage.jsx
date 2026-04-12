import QRCodeCard from '../components/admin/QRCodeCard';
import PageIntro from '../components/common/PageIntro';

function PublicQrPage() {
  return (
    <div className="page-shell grid gap-6 pb-12 pt-4 lg:pb-16">
      <section className="rounded-[2rem] border border-black/10 bg-white p-6 shadow-panel sm:p-8">
        <PageIntro
          eyebrow="Acceso QR"
          title="Código QR del formulario estudiantil"
          description="Esta vista permite consultar, probar o descargar el código QR oficial del sistema. El destino del QR apunta directamente al formulario público de registro."
        />
      </section>

      <QRCodeCard />
    </div>
  );
}

export default PublicQrPage;
