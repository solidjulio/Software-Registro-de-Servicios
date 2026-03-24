import { useState } from 'react';
import PageIntro from '../components/common/PageIntro';
import ServiceRequestForm from '../components/student/ServiceRequestForm';
import ConfirmationCard from '../components/student/ConfirmationCard';

function StudentRegistrationPage() {
  const [submission, setSubmission] = useState(null);

  return (
    <div className="page-shell grid gap-8 pb-12 pt-4 lg:grid-cols-[0.9fr_1.1fr]">
      <section className="grid gap-6 lg:sticky lg:top-8 lg:h-fit">
        <PageIntro
          eyebrow="Formulario QR"
          title="Registra tu solicitud de servicios estudiantiles"
          description="Completa la informacion para canalizar tu caso. La interfaz esta optimizada para uso movil y genera una confirmacion inmediata con numero de caso."
        />

        <div className="rounded-[2rem] border border-sun-300 bg-sun-100 p-6 text-ink-900 shadow-panel">
          <h2 className="font-display text-2xl">Antes de enviar</h2>
          <ul className="mt-4 grid gap-3 text-sm leading-6 text-ink-800">
            <li>Verifica que tu correo y telefono esten correctos.</li>
            <li>Incluye detalles suficientes para acelerar la respuesta.</li>
            <li>Usa el curso relacionado solo si aplica al caso.</li>
          </ul>
        </div>
      </section>

      <section>
        {submission ? (
          <ConfirmationCard submission={submission} onReset={() => setSubmission(null)} />
        ) : (
          <ServiceRequestForm onSuccess={setSubmission} />
        )}
      </section>
    </div>
  );
}

export default StudentRegistrationPage;
