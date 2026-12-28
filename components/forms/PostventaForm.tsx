"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { Consent, HomeLineField, SelectField, homeLineControlClass, lineaContactoClass, lineaLegalLinkClass } from "@/components/forms/ContactoForm";
import { useCf7Submit } from "@/hooks/useCf7Submit";
import { useIsClient } from "@/hooks/useIsClient";
import { emailRules, nameRules, phoneRules, requiredRules } from "@/lib/form-validation";
import type { LeadFormValues } from "@/lib/lead";

const ID = "postventa";

const CAMPOS = [
  { name: "departamento", label: "Departamento", type: "text", placeholder: "Escribe aquí", rules: requiredRules },
  { name: "nombres", label: "Nombre", type: "text", placeholder: "Armando", rules: nameRules },
  { name: "apellido", label: "Apellido", type: "text", placeholder: "Paredes", rules: nameRules },
  { name: "correo", label: "Correo electrónico", type: "email", placeholder: "armando@gmail.com", rules: emailRules },
  { name: "celular", label: "Celular", type: "tel", placeholder: "999 999 999", rules: phoneRules, inputMode: "numeric", maxLength: 11 },
] as const;

type PostventaFormProps = {
  titulo?: string;
  subtitulo?: string;
  /** Formulario de Contact Form 7 que recibe las consultas de postventa. */
  formularioId?: string | number;
  proyectos: string[];
};

export function PostventaForm({
  titulo = "Déjanos tu consulta",
  subtitulo = "Uno de nuestros asesores se comunicará contigo",
  formularioId = "4299",
  proyectos,
}: PostventaFormProps) {
  const { register, handleSubmit, control, formState: { errors } } = useForm<LeadFormValues>({
    defaultValues: {
      proyecto: "", departamento: "", nombres: "", apellido: "", correo: "", celular: "", consulta: "", terminos: false,
    },
  });
  const router = useRouter();
  // Las consultas de postventa no son leads comerciales: van a CF7 y no a Sperant.
  const { submit, isPending, status } = useCf7Submit(formularioId, { raw: true });
  const isClient = useIsClient();

  const onSubmit = async (values: LeadFormValues) => {
    const ok = await submit(values);
    if (!ok) return;
    // Página WP 4826 (“Gracias de PostVenta”), distinta a la de solicitar información.
    router.push("/contacto/gracias-postventa");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-32">
      <div className="flex flex-col gap-6">
        <h2 className="m-0 font-libre-bodoni text-26 font-normal leading-28 md:text-36 md:leading-40 text-[#0b0b0b]">{titulo}</h2>
        {subtitulo && <p className="m-0 font-poppins text-15 font-light leading-20 text-[#555]">{subtitulo}</p>}
      </div>

      <div className="grid grid-cols-1 gap-32 md:grid-cols-2 md:gap-x-20">
        <SelectField className={lineaContactoClass} icono="/images/contacto/select.svg" idPrefix={ID} label="Proyecto adquirido" name="proyecto" values={proyectos} register={register} error={errors.proyecto} />
        {CAMPOS.map(({ name, label, rules, ...input }) => (
          <HomeLineField key={name} className={lineaContactoClass} id={`${ID}-${name}`} label={label} error={errors[name]}>
            <input id={`${ID}-${name}`} aria-invalid={errors[name] ? "true" : "false"} aria-describedby={`${ID}-${name}-error`} className={homeLineControlClass} {...input} {...register(name, rules)} />
          </HomeLineField>
        ))}
      </div>

      <HomeLineField id={`${ID}-consulta`} label="Mensaje" error={errors.consulta}>
        <textarea id={`${ID}-consulta`} placeholder="Escribe aquí" aria-invalid={errors.consulta ? "true" : "false"} aria-describedby={`${ID}-consulta-error`} className={`${homeLineControlClass} block h-89 resize-none`} {...register("consulta", requiredRules)} />
      </HomeLineField>

      <Consent idPrefix={ID} name="terminos" required control={control} layout="contacto">
        He leído y acepto las <Link href="/politica-de-privacidad" className={lineaLegalLinkClass}>Políticas de Privacidad</Link>
      </Consent>

      <button type="submit" disabled={isPending || !isClient} className="flex h-48 w-full cursor-pointer items-center justify-center rounded-4 border-0 bg-[#0b0b0b] px-21 font-poppins text-17 font-light leading-22 text-white transition-opacity hover:opacity-90 disabled:opacity-50 md:w-230">
        {isPending ? "Enviando..." : "Enviar"}
      </button>
      {status && <p role="status" className={`m-0 text-14 ${status.ok ? "text-green-700" : "text-red-700"}`}>{status.message}</p>}
    </form>
  );
}
