import { QRCodeSVG } from 'qrcode.react';
import Button from '../common/Button';
import { getPublicRegistrationUrl } from '../../utils/publicUrls';

function downloadQrCode() {
  const svgElement = document.getElementById('student-registration-qr');

  if (!svgElement) {
    return;
  }

  const serializer = new XMLSerializer();
  const svgString = serializer.serializeToString(svgElement);
  const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.download = 'qr-registro-servicios-estudiantiles.svg';
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function QRCodeCard() {
  const registrationUrl = getPublicRegistrationUrl();

  return (
    <section className="panel p-6">
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="flex justify-center">
          <div className="rounded-[1.75rem] border border-black/10 bg-white p-5 shadow-sm">
            <QRCodeSVG
              id="student-registration-qr"
              value={registrationUrl}
              size={220}
              level="H"
              includeMargin
            />
          </div>
        </div>

        <div className="grid gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ink-500">
              Codigo QR del formulario
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-ink-900">
              Acceso directo al registro estudiantil
            </h2>
            <p className="mt-3 text-sm leading-7 text-ink-600">
              Este QR apunta directamente a la ruta pública del formulario. La persona que lo escanee
              entra de inmediato a `/registro`, sin pasar por el inicio ni por el panel
              administrativo.
            </p>
          </div>

          <div className="rounded-3xl border border-sun-200 bg-sun-50 px-4 py-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-500">
              Destino actual
            </p>
            <p className="mt-2 break-all text-sm font-medium text-ink-900">{registrationUrl}</p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button onClick={downloadQrCode}>Descargar QR</Button>
            <a
              href={registrationUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-sun-300 px-5 py-3 text-sm font-semibold text-ink-900 ring-1 ring-sun-400 transition hover:bg-sun-200"
            >
              Probar enlace
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default QRCodeCard;
