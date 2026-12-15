"use client";

import Image from "next/image";
import { useForm, Controller, type FieldError as RHFFieldError, type RegisterOptions, type UseFormRegister } from "react-hook-form";
import { FieldError } from "@/components/forms/FieldError";
import { useCf7Submit, type Cf7FormValues } from "@/hooks/useCf7Submit";
import { useIsClient } from "@/hooks/useIsClient";
import { REQUIRED_MESSAGE, TERMS_MESSAGE } from "@/lib/form-validation";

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

/** Campos de texto: los checkboxes se validan aparte con `Controller`. */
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
/** Celular peruano: 9 dígitos que empiezan con 9. Se guarda sin espacios ni guiones. */
const phoneRules: Rules = {
  required,
  setValueAs: (value: unknown) => (typeof value === "string" ? value.replace(/[\s-]/g, "") : value),
  pattern: { value: /^9\d{8}$/, message: "Ingresa un celular de 9 dígitos que empiece con 9." },
};
const dniRules: Rules = {
  required,
  setValueAs: (value: unknown) => (typeof value === "string" ? value.trim() : value),
  pattern: { value: /^\d{8}$/, message: "El DNI debe tener 8 dígitos." },
};

const BORDER_COLOR = "rgba(255, 255, 255, 0.4)";
const ERROR_BORDER_COLOR = "#FCA5A5";
const borderColor = (invalid: unknown) => ({ borderColor: invalid ? ERROR_BORDER_COLOR : BORDER_COLOR });
const ERROR_TEXT_CLASS = "mt-4 text-red-300";

const fieldClass = "flex min-w-0 h-50 flex-col justify-center border border-white/40 px-10";
const fieldLabelClass = "font-poppins text-12 font-semibold not-italic leading-[normal] text-white/70";
const inputClass =
  "min-h-0 min-w-0 w-full border-0 bg-transparent p-0 font-poppins text-18 leading-[1.2] text-white outline-none";

type TextFieldProps = {
  name: Exclude<TextFieldName, "tu-telefono" | "referido-telefono">;
  label: string;
  type?: "text" | "email";
  inputMode?: "numeric";
  maxLength?: number;
  autoComplete?: string;
  rules: Rules;
  register: UseFormRegister<ReferidosFormValues>;
  error?: RHFFieldError;
  className?: string;
};

function TextField({ name, label, type = "text", inputMode, maxLength, autoComplete, rules, register, error, className }: TextFieldProps) {
  const id = `referidos-${name}`;
  return (
    <div className={className}>
      <label htmlFor={id} className={`${fieldLabelClass} mb-6 block`}>{label}</label>
      <div className={fieldClass} style={borderColor(error)}>
        <input
          id={id}
          type={type}
          inputMode={inputMode}
          maxLength={maxLength}
          autoComplete={autoComplete}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={`${id}-error`}
          className={inputClass}
          {...register(name, rules)}
        />
      </div>
      <FieldError id={`${id}-error`} error={error} className={ERROR_TEXT_CLASS} />
    </div>
  );
}

type PhoneInputProps = {
  name: "tu-telefono" | "referido-telefono";
  label: string;
  rules: Rules;
  register: UseFormRegister<ReferidosFormValues>;
  error?: RHFFieldError;
};

function PhoneInput({ name, label, rules, register, error }: PhoneInputProps) {
  const id = `referidos-${name}`;
  return (
    <div className="flex flex-col gap-6">
      <label htmlFor={id} className="font-poppins text-12 font-semibold leading-[normal] text-white/70">{label}</label>
      <div className="flex h-50 min-w-0 w-full">
        <div className="flex shrink-0 items-center gap-4 border border-r-0 border-white/40 bg-transparent px-10" style={borderColor(error)}>
          <Image
            unoptimized
            src="/images/referidos/icon-flag.svg"
            alt="Perú"
            width={20}
            height={15}
            className="pointer-events-none h-15 w-20"
          />
          <span className="sr-only">+51</span>
          <Image
            unoptimized
            src="/images/referidos/icon-dropdown.svg"
            alt=""
            width={24}
            height={24}
            className="h-18 w-18"
          />
        </div>
        <div className="flex min-w-0 flex-1 flex-col justify-center border border-white/40 px-10" style={borderColor(error)}>
          <input
            id={id}
            type="tel"
            inputMode="numeric"
            maxLength={11}
            autoComplete={name === "tu-telefono" ? "tel-national" : "off"}
            aria-invalid={error ? "true" : "false"}
            aria-describedby={`${id}-error`}
            className={inputClass}
            {...register(name, rules)}
          />
        </div>
      </div>
      <FieldError id={`${id}-error`} error={error} className="text-red-300" />
    </div>
  );
}

export function SeParte({ title, form_id }: SeParteProps) {
  const titleParts = title?.trim().match(/^([\s\S]*?)\s+(plan\s+de\s+referidos)\s*$/i);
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
    <section data-layout="se_parte" className="w-full bg-slate px-16 py-52 md:px-24 md:py-90">
      <div className="mx-auto max-w-1025">
        {title && (
          <h2 className="m-0 text-center font-medium not-italic leading-[normal] text-white">
            {titleParts ? (
              <>
                <span className="block font-gotham text-24 md:text-40">
                  {titleParts[1]}
                </span>
                <span className="mt-5 block font-gotham-black text-36 md:text-60">
                  {titleParts[2]}
                </span>
              </>
            ) : (
              <span className="whitespace-pre-line font-gotham-black text-36 md:text-60">{title}</span>
            )}
          </h2>
        )}

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="mt-24 flex flex-col gap-16 md:mt-36 md:gap-36"
        >
          {/* Tus datos */}
          <div className="flex flex-col gap-16">
            <p className="m-0 text-center font-gotham text-24 font-medium italic text-white" style={{ lineHeight: 1.3 }}>
              Ingresa tus datos:
            </p>

            <div className="grid grid-cols-1 gap-16 md:grid-cols-2 md:gap-30 [&>div]:min-w-0">
              <TextField name="tu-nombre" label="Nombres*" autoComplete="given-name" rules={nameRules} register={register} error={errors["tu-nombre"]} />
              <TextField name="tu-apellido" label="Apellido*" autoComplete="family-name" rules={nameRules} register={register} error={errors["tu-apellido"]} />
              <TextField name="tu-email" label="Correo electrónico*" type="email" autoComplete="email" rules={emailRules} register={register} error={errors["tu-email"]} className="md:col-span-2" />
              <PhoneInput name="tu-telefono" label="Celular*" rules={phoneRules} register={register} error={errors["tu-telefono"]} />
              <TextField name="tu-dni" label="DNI*" inputMode="numeric" maxLength={8} rules={dniRules} register={register} error={errors["tu-dni"]} />
            </div>
          </div>

          {/* Datos del referido */}
          <div className="flex flex-col gap-16 mt-24 md:mt-0">
            <p className="m-0 text-center font-gotham text-24 font-medium not-italic text-white" style={{ lineHeight: 1.3 }}>
              Ingresa los datos de tu referido:
            </p>

            <div className="grid grid-cols-1 gap-16 md:grid-cols-2 md:gap-30 [&>div]:min-w-0">
              <TextField name="referido-nombre" label="Nombres*" autoComplete="off" rules={nameRules} register={register} error={errors["referido-nombre"]} />
              <TextField name="referido-apellido" label="Apellido*" autoComplete="off" rules={nameRules} register={register} error={errors["referido-apellido"]} />
              <TextField
                name="referido-email"
                label="Correo electrónico*"
                type="email"
                autoComplete="off"
                rules={{
                  ...emailRules,
                  validate: (value, values) =>
                    String(value).trim().toLowerCase() !== values["tu-email"].trim().toLowerCase() ||
                    "El correo de tu referido debe ser distinto al tuyo.",
                }}
                register={register}
                error={errors["referido-email"]}
              />
              <PhoneInput
                name="referido-telefono"
                label="Celular*"
                rules={{
                  ...phoneRules,
                  validate: (value, values) =>
                    value !== values["tu-telefono"] || "El celular de tu referido debe ser distinto al tuyo.",
                }}
                register={register}
                error={errors["referido-telefono"]}
              />
            </div>
          </div>

          {/* Checkboxes */}
          <div className="flex flex-col gap-12">
            <Controller
              name="aceptoTerminos"
              control={control}
              defaultValue={false}
              rules={{ required: TERMS_MESSAGE }}
              render={({ field: { value, onChange, ref, name } }) => (
                <div className="flex items-start gap-8">
                  <div className="relative mt-1 h-18 w-30 shrink-0">
                    <input
                      id={`referidos-${name}`}
                      aria-labelledby={`referidos-${name}-texto`}
                      aria-describedby={`referidos-${name}-error`}
                      ref={ref}
                      name={name}
                      type="checkbox"
                      checked={Boolean(value)}
                      onChange={(e) => onChange(e.target.checked)}
                      className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                    />
                    <label htmlFor={`referidos-${name}`} className={`flex h-full w-full cursor-pointer items-center overflow-hidden rounded-full px-3 transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-white ${value ? "justify-end bg-peach" : "justify-start bg-white/40"}`}>
                      <span aria-hidden="true" className="h-12 w-12 shrink-0 rounded-full bg-white" />
                    </label>
                  </div>
                  <span id={`referidos-${name}-texto`} className="font-poppins text-14 text-white">
                    He leído y acepto las{" "}
                    <a
                      href="/politica-de-privacidad"
                      className="form-legal-link !text-white"
                    >
                      Políticas de Privacidad
                    </a>
                    .
                  </span>
                </div>
              )}
            />

            <FieldError id="referidos-aceptoTerminos-error" error={errors.aceptoTerminos} className="-mt-6 text-red-300" />

            <Controller
              name="autorizoMarketing"
              control={control}
              defaultValue={false}
              render={({ field: { value, onChange, ref, name } }) => (
                <div className="flex items-start gap-8">
                  <div className="relative mt-1 h-18 w-30 shrink-0">
                    <input
                      id={`referidos-${name}`}
                      aria-labelledby={`referidos-${name}-texto`}
                      aria-describedby={`referidos-${name}-error`}
                      ref={ref}
                      name={name}
                      type="checkbox"
                      checked={Boolean(value)}
                      onChange={(e) => onChange(e.target.checked)}
                      className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                    />
                    <label htmlFor={`referidos-${name}`} className={`flex h-full w-full cursor-pointer items-center overflow-hidden rounded-full px-3 transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-white ${value ? "justify-end bg-peach" : "justify-start bg-white/40"}`}>
                      <span aria-hidden="true" className="h-12 w-12 shrink-0 rounded-full bg-white" />
                    </label>
                  </div>
                  <span id={`referidos-${name}-texto`} className="font-poppins text-14 text-white">
                    Autorizo a Armando Paredes para que realice las actividades de
                    prospección comercial y marketing descritas en las{" "}
                    <a
                      href="/politica-de-privacidad"
                      className="form-legal-link !text-white"
                    >
                      Políticas de Privacidad
                    </a>
                    .
                  </span>
                </div>
              )}
            />

            <Controller
              name="autorizoReferido"
              control={control}
              defaultValue={false}
              rules={{ required: "Debes confirmar que tienes autorización para compartir los datos de tu referido." }}
              render={({ field: { value, onChange, ref, name } }) => (
                <div className="flex items-start gap-8">
                  <div className="relative mt-1 h-18 w-30 shrink-0">
                    <input
                      id={`referidos-${name}`}
                      aria-labelledby={`referidos-${name}-texto`}
                      aria-describedby={`referidos-${name}-error`}
                      ref={ref}
                      name={name}
                      type="checkbox"
                      checked={Boolean(value)}
                      onChange={(e) => onChange(e.target.checked)}
                      className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                    />
                    <label htmlFor={`referidos-${name}`} className={`flex h-full w-full cursor-pointer items-center overflow-hidden rounded-full px-3 transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-white ${value ? "justify-end bg-peach" : "justify-start bg-white/40"}`}>
                      <span aria-hidden="true" className="h-12 w-12 shrink-0 rounded-full bg-white" />
                    </label>
                  </div>
                  <span id={`referidos-${name}-texto`} className="font-poppins text-14 text-white">
                    He recibido la autorización de mi referido para compartir sus datos
                    personales.
                  </span>
                </div>
              )}
            />
            <FieldError id="referidos-autorizoReferido-error" error={errors.autorizoReferido} className="-mt-6 text-red-300" />
          </div>

          {Object.keys(errors).length > 0 && (
            <p className="text-center font-poppins text-14 text-red-300" role="alert">
              Revisa los campos y las autorizaciones obligatorias indicados arriba.
            </p>
          )}

          <button
            type="submit"
            disabled={isPending || !isClient}
            className="mx-auto inline-flex h-50 cursor-pointer w-full items-center justify-center bg-peach font-gotham text-18 font-bold uppercase text-white transition-opacity hover:opacity-90 disabled:opacity-50 md:mt-22"
          >
            {isPending ? "Enviando..." : "ENVIAR"}
          </button>

          {status && (
            <div
              role={status.ok ? "status" : "alert"}
              className={`text-center font-poppins text-14 ${
                status.ok ? "text-green-300" : "text-red-300"
              }`}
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
