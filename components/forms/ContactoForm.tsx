"use client";

import Image from "next/image";
import Link from "next/link";
import { Controller, useForm, type Control, type FieldError as RHFFieldError, type FieldPath, type FieldValues, type RegisterOptions } from "react-hook-form";
import { FieldError } from "@/components/forms/FieldError";
import { useLeadSubmit } from "@/hooks/useLeadSubmit";
import { TERMS_MESSAGE, emailRules, nameRules, phoneRules, requiredRules } from "@/lib/form-validation";
import type { LeadContext, LeadFormValues } from "@/lib/lead";
import { useIsClient } from "@/hooks/useIsClient";
import type { ACFImage, ContactoPageFields, Project } from "@/lib/types";
import { resolveAcfMediaUrl } from "@/lib/utils";

const BORDER_COLOR = "#E3E4E2";
const ERROR_BORDER_COLOR = "#B91C1C";
export const fieldBorder = (invalid: unknown) => ({ border: `1px solid ${invalid ? ERROR_BORDER_COLOR : BORDER_COLOR}` });
/** Solo el color: para cajas cuyo grosor y lados ya vienen de las clases (p. ej. `border border-r-0`). */
export const fieldBorderColor = (invalid: unknown) => ({ borderColor: invalid ? ERROR_BORDER_COLOR : BORDER_COLOR });
export const fieldClass = "flex h-50 flex-col justify-center border border-light-gray px-10";
export const labelClass = "font-poppins text-10 font-semibold leading-none text-near-black md:text-12";
export const controlClass = "min-h-0 w-full border-0 bg-transparent p-0 font-poppins text-16 leading-[1.2] text-near-black outline-none md:text-18";

const DEFAULT_DISTRICTS = ["Miraflores", "San Isidro", "Barranco", "Surco", "San Borja", "Lima"];
const DEFAULT_SOURCES = ["Instagram", "Facebook", "Google", "TikTok", "YouTube", "Referido", "Otro"];
const DEFAULT_PRESUPUESTOS = [
  "Hasta S/ 200,000",
  "S/ 200,000 - S/ 300,000",
  "S/ 300,000 - S/ 400,000",
  "S/ 400,000 - S/ 500,000",
  "Más de S/ 500,000",
];

function options(value: string | string[] | undefined, fallback: string[]) {
  if (Array.isArray(value)) return value.filter(Boolean);
  if (typeof value === "string") {
    const parsed = value.split(/\r?\n|,/).map((item) => item.trim()).filter(Boolean);
    if (parsed.length) return parsed;
  }
  return fallback;
}

function districtFor(project: Project) {
  return project._embedded?.["wp:term"]?.flat().find((term) =>
    ["distrito", "distritos", "ubicacion"].includes(term.taxonomy),
  )?.name;
}

/** Dos líneas del título en mobile (Figma `20147:23431`). */
function splitHomeTitle(title: string): [string, string] {
  const trimmed = title.trim();
  const breakAt = trimmed.toLowerCase().indexOf("información");
  if (breakAt > 0) {
    return [trimmed.slice(0, breakAt).trimEnd(), trimmed.slice(breakAt).trim()];
  }
  const lastSpace = trimmed.lastIndexOf(" ");
  if (lastSpace > 0) {
    return [trimmed.slice(0, lastSpace), trimmed.slice(lastSpace + 1)];
  }
  return [trimmed, ""];
}

const homeLineLabelClass = "font-poppins text-13 font-light leading-18 text-[#555555]";
export const homeLineControlClass =
  "min-h-0 w-full border-0 bg-transparent p-0 font-poppins text-15 font-light leading-21 text-[#0B0B0B] outline-none placeholder:text-[#999999] lg:leading-20";
const homeLineFieldWrap = "flex flex-col gap-6 border-b border-[#aeaeae] pb-6";

type Props = ContactoPageFields & {
  proyectos?: Project[];
  lead?: LeadContext;
  variant?: "default" | "home" | "project";
  texto?: string;
  adorno?: string | ACFImage | false | null;
  presupuestos?: string[];
  color_boton?: string;
};

export function ContactoForm({
  titulo = "Quiero más información",
  formulario_id = "4298",
  distritos,
  medios,
  proyectos = [],
  lead,
  variant = "default",
  texto,
  adorno,
  presupuestos,
  color_boton,
}: Props) {
  const isProject = variant === "project";
  const { register, handleSubmit, control, formState: { errors } } = useForm<LeadFormValues>({
    defaultValues: {
      nombres: "",
      apellido: "",
      correo: "",
      celular: "",
      distrito: "",
      proyecto: "",
      medio: "",
      presupuesto: "",
      terminos: false,
      marketing: false,
    },
  });
  const { submit, isPending, status } = useLeadSubmit({
    ...lead,
    formSource: lead?.formSource || "Página de contacto",
    cf7FormId: formulario_id,
    // Formulario general de /contacto: gracias fija, no ligada a un proyecto.
    redirectTo: lead?.redirectTo || "/contacto/gracias",
  });
  const isClient = useIsClient();
  const onSubmit = async (values: LeadFormValues) => {
    await submit(values);
  };

  const adornoUrl = resolveAcfMediaUrl(adorno);
  const isHome = variant === "home";
  const usesMarketingLayout = isHome || isProject;
  const opcionesPresupuesto =
    presupuestos?.length ? presupuestos : DEFAULT_PRESUPUESTOS;

  const formContent = (
      <form onSubmit={handleSubmit(onSubmit)} noValidate className={usesMarketingLayout ? "flex w-full flex-col gap-32" : "mt-24 flex flex-col gap-16 md:mt-44 md:gap-24"}>
        {isHome ? (
          <>
            <div className="grid grid-cols-1 gap-32 lg:grid-cols-2 lg:gap-20">
              <HomeLineField id="contacto-nombres" label="Nombre" error={errors.nombres}>
                <input
                  id="contacto-nombres"
                  type="text"
                  placeholder="Escribe aquí"
                  aria-invalid={errors.nombres ? "true" : "false"}
                  aria-describedby="contacto-nombres-error"
                  className={homeLineControlClass}
                  {...register("nombres", nameRules)}
                />
              </HomeLineField>
              <HomeLineField id="contacto-apellido" label="Apellido" error={errors.apellido}>
                <input
                  id="contacto-apellido"
                  type="text"
                  placeholder="Escribe aquí"
                  aria-invalid={errors.apellido ? "true" : "false"}
                  aria-describedby="contacto-apellido-error"
                  className={homeLineControlClass}
                  {...register("apellido", nameRules)}
                />
              </HomeLineField>
              <HomeLineField id="contacto-correo" label="Correo electrónico" error={errors.correo}>
                <input
                  id="contacto-correo"
                  type="email"
                  placeholder="Escribe aquí"
                  aria-invalid={errors.correo ? "true" : "false"}
                  aria-describedby="contacto-correo-error"
                  className={homeLineControlClass}
                  {...register("correo", emailRules)}
                />
              </HomeLineField>
              <HomeLineField id="contacto-celular" label="Celular" error={errors.celular}>
                <input
                  id="contacto-celular"
                  type="tel"
                  inputMode="numeric"
                  placeholder="999 999 999"
                  maxLength={11}
                  aria-invalid={errors.celular ? "true" : "false"}
                  aria-describedby="contacto-celular-error"
                  className={homeLineControlClass}
                  {...register("celular", phoneRules)}
                />
              </HomeLineField>
            </div>
            <SelectField
              variant="home"
              label="Estoy buscando depa en"
              name="distrito"
              values={options(distritos, DEFAULT_DISTRICTS)}
              register={register}
              error={errors.distrito}
              classes={{ fieldClass, labelClass, controlClass }}
            />
            <SelectField
              variant="home"
              label="Me interesa este proyecto"
              name="proyecto"
              values={proyectos.map((p) => `${p.title.rendered}${districtFor(p) ? ` - ${districtFor(p)}` : ""}`)}
              register={register}
              error={errors.proyecto}
              classes={{ fieldClass, labelClass, controlClass }}
            />
            <SelectField
              variant="home"
              label="Me enteré del proyecto en"
              name="medio"
              values={options(medios, DEFAULT_SOURCES)}
              register={register}
              error={errors.medio}
              classes={{ fieldClass, labelClass, controlClass }}
            />
            <div className="flex flex-col gap-32 lg:gap-16">
              <Consent name="terminos" required control={control} idPrefix="contacto-home" layout="marketing">
                Acepto las <Link href="/politica-de-privacidad" className="form-legal-link">Políticas de Privacidad</Link>
              </Consent>
              <Consent name="marketing" control={control} idPrefix="contacto-home" layout="marketing">
                Autorizo el uso de mis datos para fines de marketing
              </Consent>
            </div>
            <button
              type="submit"
              disabled={isPending || !isClient}
              className="flex h-48 w-full cursor-pointer items-center justify-center rounded-4 bg-[#0B0B0B] px-21 py-13 font-poppins text-17 font-light leading-22 text-white transition-opacity hover:opacity-90 disabled:opacity-50 lg:h-auto lg:max-w-230"
            >
              {isPending ? "Enviando..." : "Enviar"}
            </button>
          </>
        ) : isProject ? (
          <>
            <div className="grid grid-cols-1 gap-32 lg:grid-cols-2 lg:gap-20">
              <HomeLineField id="contacto-proyecto-nombres" label="Nombre" error={errors.nombres}>
                <input
                  id="contacto-proyecto-nombres"
                  type="text"
                  placeholder="Escribe aquí"
                  aria-invalid={errors.nombres ? "true" : "false"}
                  aria-describedby="contacto-proyecto-nombres-error"
                  className={homeLineControlClass}
                  {...register("nombres", nameRules)}
                />
              </HomeLineField>
              <HomeLineField id="contacto-proyecto-apellido" label="Apellido" error={errors.apellido}>
                <input
                  id="contacto-proyecto-apellido"
                  type="text"
                  placeholder="Escribe aquí"
                  aria-invalid={errors.apellido ? "true" : "false"}
                  aria-describedby="contacto-proyecto-apellido-error"
                  className={homeLineControlClass}
                  {...register("apellido", nameRules)}
                />
              </HomeLineField>
              <HomeLineField id="contacto-proyecto-correo" label="Correo electrónico" error={errors.correo}>
                <input
                  id="contacto-proyecto-correo"
                  type="email"
                  placeholder="Escribe aquí"
                  aria-invalid={errors.correo ? "true" : "false"}
                  aria-describedby="contacto-proyecto-correo-error"
                  className={homeLineControlClass}
                  {...register("correo", emailRules)}
                />
              </HomeLineField>
              <HomeLineField id="contacto-proyecto-celular" label="Celular" error={errors.celular}>
                <input
                  id="contacto-proyecto-celular"
                  type="tel"
                  inputMode="numeric"
                  placeholder="999 999 999"
                  maxLength={11}
                  aria-invalid={errors.celular ? "true" : "false"}
                  aria-describedby="contacto-proyecto-celular-error"
                  className={homeLineControlClass}
                  {...register("celular", phoneRules)}
                />
              </HomeLineField>
            </div>
            <SelectField
              variant="home"
              idPrefix="contacto-proyecto"
              label="Estoy buscando depa en"
              name="distrito"
              values={options(distritos, DEFAULT_DISTRICTS)}
              register={register}
              error={errors.distrito}
              classes={{ fieldClass, labelClass, controlClass }}
            />
            <SelectField
              variant="home"
              idPrefix="contacto-proyecto"
              label="Presupuesto"
              name="presupuesto"
              values={opcionesPresupuesto}
              register={register}
              error={errors.presupuesto}
              classes={{ fieldClass, labelClass, controlClass }}
            />
            <div className="flex flex-col gap-32 lg:gap-16">
              <Consent name="terminos" required control={control} idPrefix="contacto-proyecto" layout="marketing">
                Acepto las <Link href="/politica-de-privacidad" className="form-legal-link">Políticas de Privacidad</Link>
              </Consent>
              <Consent name="marketing" control={control} idPrefix="contacto-proyecto" layout="marketing">
                Autorizo el uso de mis datos para fines de marketing
              </Consent>
            </div>
            <button
              type="submit"
              disabled={isPending || !isClient}
              className="flex h-48 w-full cursor-pointer items-center justify-center rounded-4 px-21 py-13 font-poppins text-17 font-light leading-22 text-white transition-opacity hover:opacity-90 disabled:opacity-50 lg:h-auto lg:max-w-230"
              style={{ backgroundColor: color_boton?.trim() || "#0B0B0B" }}
            >
              {isPending ? "Enviando..." : "Enviar"}
            </button>
          </>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-16 md:grid-cols-2">
              {([
                ["nombres", "Nombres*", "text", nameRules], ["apellido", "Apellido*", "text", nameRules],
                ["correo", "Correo electrónico*", "email", emailRules],
              ] as const).map(([name, label, type, rules]) => (
                <div key={name} className="flex flex-col gap-6">
                  <label htmlFor={`contacto-${name}`} className={labelClass}>{label}</label>
                  <div className={fieldClass} style={fieldBorder(errors[name])}>
                    <input id={`contacto-${name}`} type={type} aria-invalid={errors[name] ? "true" : "false"} aria-describedby={`contacto-${name}-error`} className={controlClass} {...register(name, rules)} />
                  </div>
                  <FieldError id={`contacto-${name}-error`} error={errors[name]} />
                </div>
              ))}
              <div className="flex flex-col gap-6">
                <label htmlFor="contacto-celular" className={labelClass}>Celular*</label>
                <div className="flex h-50">
                  <div className="flex shrink-0 items-center gap-5 border border-r-0 border-light-gray px-9" style={fieldBorderColor(errors.celular)} aria-label="Prefijo Perú +51">
                    <Image unoptimized src="/images/formulario-modal/bandera-peru.svg" alt="Perú" width={20} height={15} />
                    <span className="sr-only">+51</span>
                  </div>
                  <div className={`${fieldClass} min-w-0 flex-1`} style={fieldBorder(errors.celular)}>
                    <input id="contacto-celular" type="tel" inputMode="numeric" maxLength={11} aria-invalid={errors.celular ? "true" : "false"} aria-describedby="contacto-celular-error" className={controlClass} {...register("celular", phoneRules)} />
                  </div>
                </div>
                <FieldError id="contacto-celular-error" error={errors.celular} />
              </div>
              <SelectField label="Estoy buscando depa en" name="distrito" values={options(distritos, DEFAULT_DISTRICTS)} register={register} error={errors.distrito} classes={{ fieldClass, labelClass, controlClass }} />
              <SelectField label="Me interesa este proyecto" name="proyecto" values={proyectos.map((p) => `${p.title.rendered}${districtFor(p) ? ` - ${districtFor(p)}` : ""}`)} register={register} error={errors.proyecto} classes={{ fieldClass, labelClass, controlClass }} />
              <div className="md:col-span-2">
                <SelectField label="Me enteré del proyecto en" name="medio" values={options(medios, DEFAULT_SOURCES)} register={register} error={errors.medio} classes={{ fieldClass, labelClass, controlClass }} />
              </div>
            </div>

            <p className="m-0 font-poppins text-12 text-near-black">* Campos obligatorios</p>

            <div className="flex flex-col gap-14">
              <Consent name="terminos" required control={control}>He leído y acepto las <Link href="/politica-de-privacidad" className="form-legal-link">Políticas de Privacidad</Link>.</Consent>
              <Consent name="marketing" control={control}>Autorizo a Armando Paredes para que realice las actividades de prospección comercial y marketing descritas en las <Link href="/politica-de-privacidad" className="form-legal-link">Políticas de Privacidad</Link>.</Consent>
            </div>

            <button type="submit" disabled={isPending || !isClient} className="mx-auto mt-30 flex h-50 cursor-pointer w-full items-center justify-center bg-slate font-gotham text-16 font-bold uppercase text-white transition-opacity hover:opacity-90 disabled:opacity-50 md:text-18">
              {isPending ? "Enviando..." : "Enviar"}
            </button>
          </>
        )}
        {status && <p role="status" className={`m-0 text-14 ${usesMarketingLayout ? "" : "text-center"} ${status.ok ? "text-green-700" : "text-red-700"}`}>{status.message}</p>}
      </form>
  );

  if (usesMarketingLayout) {
    const heading = titulo?.trim() || "Quiero más información";
    const body = texto?.trim() || "Cuéntanos qué buscas y te escribimos.";
    const [titleLine1, titleLine2] = splitHomeTitle(heading);
    return (
      <div className="mx-auto flex w-full max-w-1296 flex-col gap-48 lg:flex-row lg:items-start">
        <header className="flex w-full flex-col items-center gap-16 lg:hidden">
          {adornoUrl ? (
            <DeviceAdorno src={adornoUrl} className="size-132 object-contain" />
          ) : null}
          <p className="m-0 font-poppins text-13 font-light leading-18 text-[#555555]">CONTACTO</p>
          <h2 className="m-0 text-center font-libre-bodoni text-46 font-bold leading-[1.04] text-[#0B0B0B]">
            <span className="block">{titleLine1}</span>
            {titleLine2 ? <span className="block">{titleLine2}</span> : null}
          </h2>
          <p className="m-0 text-center font-poppins text-15 font-light leading-[1.2] text-[#0B0B0B]">
            {body}
          </p>
          <span className="block h-px w-90 shrink-0 bg-[#aeaeae]" aria-hidden />
        </header>

        <aside className="hidden w-full flex-col gap-50 lg:flex lg:w-401 lg:shrink-0">
          <div className="flex flex-col gap-10">
            <p className="m-0 font-poppins text-13 font-light leading-18 text-[#555555]">CONTACTO</p>
            <h2 className="m-0 font-libre-bodoni text-50 font-bold leading-58 text-[#0B0B0B]">
              {heading}
            </h2>
            <p className="m-0 font-poppins text-15 font-light leading-20 text-[#0B0B0B]">{body}</p>
          </div>
          {adornoUrl ? (
            <DeviceAdorno src={adornoUrl} className="h-auto w-full max-w-401 object-contain" />
          ) : null}
        </aside>
        <div className="hidden w-px shrink-0 self-stretch bg-[#aeaeae] lg:block" aria-hidden />
        <div className="min-w-0 flex-1 lg:pl-0">{formContent}</div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-895">
      <h2 className="mb-0 text-center font-gotham text-36 font-bold leading-tight text-slate md:text-50">{titulo}</h2>
      {formContent}
    </div>
  );
}

function DeviceAdorno({ src, className }: { src: string; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      width={401}
      height={401}
      className={`mix-blend-multiply ${className ?? ""}`}
    />
  );
}

export function HomeLineField({
  id,
  label,
  error,
  labelClass = homeLineLabelClass,
  children,
}: {
  id: string;
  label: string;
  error?: RHFFieldError;
  labelClass?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-6">
      <div
        className={homeLineFieldWrap}
        style={{ borderColor: error ? ERROR_BORDER_COLOR : "#aeaeae" }}
      >
        <label htmlFor={id} className={labelClass}>
          {label}
        </label>
        {children}
      </div>
      <FieldError id={`${id}-error`} error={error} />
    </div>
  );
}

type SelectProps = {
  label: string; name: string; values: string[];
  register: ReturnType<typeof useForm<LeadFormValues>>["register"];
  error?: RHFFieldError;
  /** Por defecto es obligatorio; si no hay opciones no se exige para no bloquear el envío. */
  required?: boolean;
  classes: { fieldClass: string; labelClass: string; controlClass: string };
  /** Prefijo de los ids: la página de contacto monta varios formularios a la vez. */
  idPrefix?: string;
  onChange?: (value: string) => void;
  variant?: "default" | "home";
};

export function SelectField({ label, name, values, register, error, required = true, classes, idPrefix = "contacto", onChange, variant = "default" }: SelectProps) {
  const isRequired = required && values.length > 0;
  const rules: RegisterOptions<LeadFormValues, string> = {
    ...(isRequired ? requiredRules : {}),
    onChange: onChange && ((event) => onChange(event.target.value)),
  };
  const isHome = variant === "home";

  if (isHome) {
    return (
      <div className="flex flex-col gap-6">
        <div
          className={`${homeLineFieldWrap} relative`}
          style={{ borderColor: error ? ERROR_BORDER_COLOR : "#aeaeae" }}
        >
          <label htmlFor={`${idPrefix}-${name}`} className={homeLineLabelClass}>
            {label}
          </label>
          <select
            id={`${idPrefix}-${name}`}
            defaultValue=""
            aria-invalid={error ? "true" : "false"}
            aria-describedby={`${idPrefix}-${name}-error`}
            className={`${homeLineControlClass} appearance-none pr-28 ${!error ? "" : ""}`}
            {...register(name, rules)}
          >
            <option value="" disabled>
              Escoger
            </option>
            {values.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
          <Image
            unoptimized
            src="/images/formulario-modal/chevron-down.svg"
            alt=""
            width={20}
            height={20}
            className="pointer-events-none absolute right-0 bottom-8"
          />
        </div>
        <FieldError id={`${idPrefix}-${name}-error`} error={error} />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <label htmlFor={`${idPrefix}-${name}`} className={classes.labelClass}>{label}{isRequired && "*"}</label>
      <div className={`${classes.fieldClass} relative`} style={fieldBorder(error)}>
      <select id={`${idPrefix}-${name}`} defaultValue="" aria-invalid={error ? "true" : "false"} aria-describedby={`${idPrefix}-${name}-error`} className={`${classes.controlClass} appearance-none pr-28`} {...register(name, rules)}>
        <option value="" disabled hidden />
        {values.map((value) => <option key={value} value={value}>{value}</option>)}
      </select>
      <Image unoptimized src="/images/formulario-modal/chevron-down.svg" alt="" width={18} height={18} className="pointer-events-none absolute right-10 top-1/2 -translate-y-1/2" />
      </div>
      <FieldError id={`${idPrefix}-${name}-error`} error={error} />
    </div>
  );
}

type ConsentProps<T extends FieldValues> = {
  /** El formulario debe declarar el valor inicial (`false`) en `defaultValues`. */
  name: FieldPath<T>; required?: boolean;
  control: Control<T>;
  children: React.ReactNode;
  idPrefix?: string;
  /** Mensaje cuando falta marcarlo; por defecto el de las Políticas de Privacidad. */
  requiredMessage?: string;
  /** `line` acompaña a los campos con línea inferior de Referidos. */
  layout?: "default" | "marketing" | "line";
};

export function Consent<T extends FieldValues>({
  name,
  required,
  control,
  children,
  idPrefix = "contacto",
  requiredMessage = TERMS_MESSAGE,
  layout = "default",
}: ConsentProps<T>) {
  const marketing = layout === "marketing";
  const line = layout === "line";
  return <Controller name={name} control={control} rules={required ? { required: requiredMessage } : undefined} render={({ field, fieldState }) => (
    <div className="flex flex-col gap-6">
    <div
      className={
        line
          ? "flex items-center gap-9 font-poppins text-14 font-light leading-20 text-[#383838] md:gap-12 md:text-15 md:leading-20"
          : marketing
          ? "flex items-center gap-10 font-poppins text-15 font-light leading-21 text-[#383838] lg:items-start lg:gap-8 lg:font-inter lg:text-13 lg:leading-20 lg:text-near-black"
          : "flex items-start gap-8 font-inter text-13 leading-20 text-near-black md:text-14"
      }
    >
      <div
        className={`relative shrink-0 ${line ? "h-19 w-31 md:h-20 md:w-33" : marketing ? "h-20 w-33 lg:mt-1 lg:h-18 lg:w-30" : "mt-1 h-18 w-30"}`}
      >
        <input id={`${idPrefix}-${name}`} aria-labelledby={`${idPrefix}-${name}-texto`} ref={field.ref} name={field.name} type="checkbox" aria-invalid={fieldState.error ? "true" : "false"} aria-describedby={`${idPrefix}-${name}-error`} checked={Boolean(field.value)} onBlur={field.onBlur} onChange={(event) => field.onChange(event.target.checked)} className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0" />
        <label htmlFor={`${idPrefix}-${name}`} className={`flex h-full w-full cursor-pointer items-center overflow-hidden rounded-full px-3 transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-slate ${field.value ? `justify-end ${line ? "bg-[#383838]" : "bg-slate"}` : `justify-start ${line ? "bg-[#aeaeae]" : "bg-light-gray"}`}`}>
          <span aria-hidden="true" className={`shrink-0 rounded-full bg-white ${line ? "h-14 w-14" : "h-12 w-12"}`} />
        </label>
      </div>
      <span id={`${idPrefix}-${name}-texto`}>{children}{required && !line && "*"}</span>
    </div>
    <FieldError id={`${idPrefix}-${name}-error`} error={fieldState.error} />
    </div>
  )} />;
}
