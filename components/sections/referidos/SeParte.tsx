"use client";

import Image from "next/image";
import { useForm, type FieldErrors, type RegisterOptions, type UseFormRegister } from "react-hook-form";
import { Consent, HomeLineField } from "@/components/forms/ContactoForm";
import { useCf7Submit, type Cf7FormValues } from "@/hooks/useCf7Submit";
import { useIsClient } from "@/hooks/useIsClient";
import { REQUIRED_MESSAGE } from "@/lib/form-validation";

type SeParteProps = {
  title?: string;
  form_id?: string | number;
};

type ReferidosFormValues = {
  "tu-nombre": string;
  "tu-apellido": string;
  "tu-email": string;
  "tu-telefono": string;
  "tu-dni": string;
  "referido-nombre": string;
  "referido-apellido": string;
  "referido-email": string;
  "referido-telefono": string;
  aceptoTerminos: boolean;
  autorizoMarketing: boolean;
  autorizoReferido: boolean;
};

/** Campos de texto: los checkboxes se validan aparte con `Consent`. */
type TextFieldName = Exclude<keyof ReferidosFormValues, "aceptoTerminos" | "autorizoMarketing" | "autorizoReferido">;
type Rules = RegisterOptions<ReferidosFormValues, TextFieldName>;

const required = { value: true, message: REQUIRED_MESSAGE };
const nameRules: Rules = {
  required,
  validate: (value) => String(value).trim().length >= 2 || "Ingresa al menos 2 letras.",
  pattern: { value: /^[A-Za-zÀ-ÖØ-öø-ÿ\s'.-]+$/, message: "Ingresa solo letras." },
};
const emailRules: Rules = {
  required,
  pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, message: "Ingresa un correo electrónico válido." },
};
/** Celular peruano: 9 dígitos que empiezan con 9. Se guarda sin espacios, guiones ni el prefijo +51. */
const phoneRules: Rules = {
  required,
  setValueAs: (value: unknown) => (typeof value === "string" ? value.replace(/[\s-]/g, "").replace(/^\+?51(?=9\d{8}$)/, "") : value),
  pattern: { value: /^9\d{8}$/, message: "Ingresa un celular de 9 dígitos que empiece con 9." },
};
const dniRules: Rules = {
  required,
  setValueAs: (value: unknown) => (typeof value === "string" ? value.trim() : value),
  pattern: { value: /^\d{8}$/, message: "El DNI debe tener 8 dígitos." },
};

type LineInputProps = {
  name: TextFieldName;
  label: string;
  placeholder: string;
  type?: "text" | "email" | "tel";
  inputMode?: "numeric";
  maxLength?: number;
  autoComplete: string;
  rules: Rules;
  register: UseFormRegister<ReferidosFormValues>;
  errors: FieldErrors<ReferidosFormValues>;
};

const labelClass = "font-poppins text-12 font-light leading-17 text-[#555] md:text-13 md:leading-18";
const controlClass =
  "min-h-0 w-full border-0 bg-transparent p-0 font-poppins text-14 font-light leading-20 text-[#0B0B0B] outline-none placeholder:text-[#999] md:text-15";

function LineInput({ name, label, type = "text", rules, register, errors, ...input }: LineInputProps) {
  const id = `referidos-${name}`;
  const error = errors[name];
  return (
    <div className="min-h-56 md:min-h-60">
      <HomeLineField id={id} label={label} error={error} labelClass={labelClass}>
        <input
          id={id}
          type={type}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={`${id}-error`}
          className={controlClass}
          {...input}
          {...register(name, rules)}
        />
      </HomeLineField>
    </div>
  );
}

const subtitleClass = "m-0 font-poppins text-16 font-bold leading-21 text-[#555] md:text-17 md:leading-22";
const rowClass = "grid grid-cols-1 gap-19 md:grid-cols-2 md:gap-20";
const legalLinkClass = "form-legal-link text-inherit! [font-size:inherit]! [font-weight:inherit]!";

export function SeParte({ title, form_id }: SeParteProps) {
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<ReferidosFormValues>({
    mode: "onTouched",
    defaultValues: {
      "tu-nombre": "",
      "tu-apellido": "",
      "tu-email": "",
      "tu-telefono": "",
      "tu-dni": "",
      "referido-nombre": "",
      "referido-apellido": "",
      "referido-email": "",
      "referido-telefono": "",
      aceptoTerminos: false,
      autorizoMarketing: false,
      autorizoReferido: false,
    },
  });
  const { submit, isPending, status } = useCf7Submit(form_id || "976", { raw: true });
  const isClient = useIsClient();

  const onSubmit = async (values: ReferidosFormValues) => {
    const payload: Cf7FormValues = {
      "tu-nombre": values["tu-nombre"],
      "tu-apellido": values["tu-apellido"],
      "tu-email": values["tu-email"],
      "tu-telefono": values["tu-telefono"],
      "tu-dni": values["tu-dni"],
      "referido-nombre": values["referido-nombre"],
      "referido-apellido": values["referido-apellido"],
      "referido-email": values["referido-email"],
      "referido-telefono": values["referido-telefono"],
      aceptoTerminos: values.aceptoTerminos ? "1" : "",
      autorizoMarketing: values.autorizoMarketing ? "1" : "",
      autorizoReferido: values.autorizoReferido ? "1" : "",
    };
    const ok = await submit(payload);
    if (ok) reset();
  };

  return (
    <section data-layout="se_parte" className="w-full bg-[#f9f9f9]">
      <div className="mx-auto flex w-full max-w-1440 flex-col gap-34 px-15 pb-75 pt-113 md:flex-row md:gap-48 md:px-80 md:py-120">
        <div className="flex items-start justify-between gap-19 md:w-401 md:shrink-0 md:flex-col md:justify-start md:gap-50">
          <div className="flex flex-col gap-19 md:gap-20">
            <span className="font-poppins text-12 font-light uppercase leading-17 text-[#555] md:text-13 md:leading-18">
              Formulario
            </span>
            {title && (
              <h2 className="m-0 max-w-255 whitespace-pre-line font-libre-bodoni text-36 font-bold leading-40 text-[#0b0b0b] md:max-w-none md:text-50 md:leading-58">
                {title}
              </h2>
            )}
          </div>
          <Image
            unoptimized
            src="/images/referidos/llaves.webp"
            alt=""
            width={300}
            height={300}
            className="mr-7 h-103 w-103 shrink-0 mix-blend-multiply brightness-105 md:mr-0 md:h-300 md:w-300"
          />
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="flex min-w-0 flex-1 flex-col gap-30 border-0 border-solid border-[#aeaeae] md:gap-32 md:border-l md:pl-48"
        >
          <p className={subtitleClass}>Ingresa tus datos:</p>
          <div className={rowClass}>
            <LineInput name="tu-nombre" label="Nombre" placeholder="Armando" autoComplete="given-name" rules={nameRules} register={register} errors={errors} />
            <LineInput name="tu-apellido" label="Apellido" placeholder="Paredes" autoComplete="family-name" rules={nameRules} register={register} errors={errors} />
          </div>
          <LineInput name="tu-email" label="Correo electrónico" placeholder="armando@gmail.com" type="email" autoComplete="email" rules={emailRules} register={register} errors={errors} />
          <div className={rowClass}>
            <LineInput name="tu-dni" label="DNI" placeholder="01234567" inputMode="numeric" maxLength={8} autoComplete="off" rules={dniRules} register={register} errors={errors} />
            <LineInput name="tu-telefono" label="Celular" placeholder="+51 999 999 999" type="tel" maxLength={15} autoComplete="tel-national" rules={phoneRules} register={register} errors={errors} />
          </div>

          <p className={subtitleClass}>Ingresa los datos de tu referido:</p>
          <div className={rowClass}>
            <LineInput name="referido-nombre" label="Nombre" placeholder="Armando" autoComplete="off" rules={nameRules} register={register} errors={errors} />
            <LineInput name="referido-apellido" label="Apellido" placeholder="Paredes" autoComplete="off" rules={nameRules} register={register} errors={errors} />
          </div>
          <div className={rowClass}>
            <LineInput
              name="referido-email"
              label="Correo electrónico"
              placeholder="armando@gmail.com"
              type="email"
              autoComplete="off"
              rules={{
                ...emailRules,
                validate: (value, values) =>
                  String(value).trim().toLowerCase() !== values["tu-email"].trim().toLowerCase() ||
                  "El correo de tu referido debe ser distinto al tuyo.",
              }}
              register={register}
              errors={errors}
            />
            <LineInput
              name="referido-telefono"
              label="Celular"
              placeholder="+51 999 999 999"
              type="tel"
              maxLength={15}
              autoComplete="off"
              rules={{
                ...phoneRules,
                validate: (value, values) =>
                  value !== values["tu-telefono"] || "El celular de tu referido debe ser distinto al tuyo.",
              }}
              register={register}
              errors={errors}
            />
          </div>

          <Consent name="aceptoTerminos" required control={control} idPrefix="referidos" layout="line">
            He leído y acepto las <a href="/politica-de-privacidad" className={legalLinkClass}>Políticas de Privacidad</a>
          </Consent>
          <Consent name="autorizoMarketing" control={control} idPrefix="referidos" layout="line">
            Autorizo a Armando Paredes para que realice las actividades de prospección comercial y marketing descritas en
            las <a href="/politica-de-privacidad" className={legalLinkClass}>Políticas de Privacidad</a>.
          </Consent>
          <Consent
            name="autorizoReferido"
            required
            requiredMessage="Debes confirmar que tienes autorización para compartir los datos de tu referido."
            control={control}
            idPrefix="referidos"
            layout="line"
          >
            He recibido la autorización de mi referido para compartir sus datos personales.
          </Consent>

          {Object.keys(errors).length > 0 && (
            <p className="m-0 font-poppins text-14 text-red-700" role="alert">
              Revisa los campos y las autorizaciones obligatorias indicados arriba.
            </p>
          )}

          <button
            type="submit"
            disabled={isPending || !isClient}
            className="flex h-45 w-full cursor-pointer items-center justify-center rounded-4 bg-[#0B0B0B] px-21 font-poppins text-16 font-light leading-21 text-white md:text-17 md:leading-22 transition-opacity hover:opacity-90 disabled:opacity-50 md:h-48 md:w-230"
          >
            {isPending ? "Enviando..." : "Enviar"}
          </button>

          {status && (
            <div
              role={status.ok ? "status" : "alert"}
              className={`font-poppins text-14 ${status.ok ? "text-green-700" : "text-red-700"}`}
            >
              <p>{status.message}</p>
              {status.invalidFields?.map(({ field, message }) => {
                const labels: Record<string, string> = {
                  "tu-nombre": "Tus nombres",
                  "tu-apellido": "Tu apellido",
                  "tu-email": "Tu correo electrónico",
                  "tu-telefono": "Tu celular",
                  "tu-dni": "Tu DNI",
                  "referido-nombre": "Nombres de tu referido",
                  "referido-apellido": "Apellido de tu referido",
                  "referido-email": "Correo electrónico de tu referido",
                  "referido-telefono": "Celular de tu referido",
                  aceptoTerminos: "Políticas de Privacidad",
                  autorizoReferido: "Autorización de tu referido",
                  autorizoMarketing: "Autorización de comunicaciones comerciales",
                };

                return <p key={field}>{labels[field] || "Campo del formulario"}: {message}</p>;
              })}
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
