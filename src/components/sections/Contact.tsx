import { useState, type FormEvent } from "react";
import { Mail } from "lucide-react";
import { PROFILE } from "../../data/content";
import { sendContactMessage } from "../../services/contact";
import Roll from "../ui/Roll";
import WhatsAppIcon from "../ui/WhatsAppIcon";

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      await sendContactMessage(PROFILE.email, new FormData(form));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  const field = "w-full border-b border-paper/30 bg-transparent py-3 text-base outline-none transition placeholder:text-paper/40 focus:border-paper";

  return (
    <section id="contact" className="rounded-t-[2.5rem] bg-ink px-6 py-24 text-paper md:px-10">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 lg:grid-cols-2">
        <div data-reveal>
          <h2 className="display text-[11.5vw] leading-[0.9] md:text-[5.25rem] lg:text-[min(5.6vw,4.9rem)]">
            Construyamos <span className="font-serif font-normal normal-case italic text-muted-inverse">algo juntos</span>
          </h2>
          <p className="mt-6 max-w-md text-paper/60">¿Tienes una vacante, un proceso que automatizar o un proyecto? Escríbeme.</p>
          <div className="mt-8 flex gap-4">
            <a href={`mailto:${PROFILE.email}`} aria-label={`Enviar correo a ${PROFILE.email}`} title={PROFILE.email} className="flex h-14 w-14 items-center justify-center rounded-full border border-paper/40 transition hover:scale-110 hover:bg-paper hover:text-ink">
              <Mail size={24} aria-hidden />
            </a>
            <a href={`https://wa.me/${PROFILE.phone}`} target="_blank" rel="noopener noreferrer" aria-label="Escribir por WhatsApp" title="WhatsApp" className="flex h-14 w-14 items-center justify-center rounded-full border border-paper/40 transition hover:scale-110 hover:bg-paper hover:text-ink">
              <WhatsAppIcon />
            </a>
          </div>
        </div>

        <form onSubmit={send} data-reveal className="space-y-5 self-end">
          <input type="hidden" name="_subject" value="Nuevo mensaje desde el portafolio" />
          <input type="hidden" name="_template" value="table" />
          <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" />
          <input name="Nombre" required aria-label="Nombre" placeholder="Tu nombre" autoComplete="name" className={field} />
          <input name="email" type="email" required aria-label="Correo" placeholder="Tu correo" autoComplete="email" className={field} />
          <textarea name="Mensaje" required rows={4} aria-label="Mensaje" placeholder="Cuéntame sobre tu proyecto" className={field} />
          <button disabled={status === "sending"} className="group w-full rounded-lg bg-paper py-4 font-bold text-ink disabled:opacity-60">
            <Roll text={status === "sending" ? "Enviando…" : "Enviar mensaje →"} />
          </button>
          <p role="status" className="min-h-6 text-sm">
            {status === "sent" && "¡Gracias! Tu mensaje fue enviado."}
            {status === "error" && "No se pudo enviar. Escríbeme directamente al correo o por WhatsApp."}
          </p>
        </form>
      </div>
    </section>
  );
}
