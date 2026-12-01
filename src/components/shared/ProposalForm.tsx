'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Loader2,
  Lock,
  Mail,
  Phone,
  Send,
  User,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

import { proposalSolutions, proposalSizes } from '@/data/flash-content';
import { cn, isFreeEmail, isValidCnpj, isValidEmail, maskCnpj, maskPhone } from '@/lib/utils';

import { EASE_OUT } from '../motion/MotionPrimitives';

export interface ProposalSeed {
  employees?: number;
  average?: number;
  solution?: string;
  size?: string;
}

interface ProposalFormProps {
  variant?: 'modal' | 'inline';
  seed?: ProposalSeed;
  onDone?: () => void;
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  cnpj: string;
  size: string;
  solution: string;
  consent: boolean;
}

interface Errors {
  fullName?: string;
  email?: string;
  phone?: string;
  company?: string;
  cnpj?: string;
  size?: string;
  solution?: string;
  consent?: string;
}

function sizeFromEmployees(employees: number): string {
  if (employees <= 30) return proposalSizes[0];
  if (employees <= 100) return proposalSizes[1];
  if (employees <= 500) return proposalSizes[2];
  return proposalSizes[3];
}

function initialForm(seed?: ProposalSeed): FormState {
  return {
    fullName: '',
    email: '',
    phone: '',
    company: '',
    cnpj: '',
    size:
      seed?.size ??
      (seed?.employees ? sizeFromEmployees(seed.employees) : ''),
    solution: seed?.solution ?? '',
    consent: false,
  };
}

const steps = [
  { id: 0, label: 'Contato' },
  { id: 1, label: 'Empresa' },
  { id: 2, label: 'Confirmação' },
] as const;

function Field({
  id,
  label,
  error,
  icon,
  children,
  hint,
}: {
  id: string;
  label: string;
  error?: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  hint?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink">
        {label}
      </label>
      <div className="relative">
        <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-faint">
          {icon}
        </span>
        {children}
      </div>
      {error ? (
        <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
          {error}
        </p>
      ) : hint ? (
        <p className="mt-1.5 text-xs text-ink-muted">{hint}</p>
      ) : null}
    </div>
  );
}

const inputClass =
  'h-12 w-full rounded-xl border border-surface-line bg-white pl-11 pr-3.5 text-sm text-ink placeholder:text-ink-faint transition-colors focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/10';

export function ProposalForm({ variant = 'inline', seed, onDone }: ProposalFormProps) {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormState>(() => initialForm(seed));
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (variant !== 'modal') return;
    const timer = window.setTimeout(() => {
      const first = containerRef.current?.querySelector<HTMLInputElement>('input');
      first?.focus();
    }, 120);
    return () => window.clearTimeout(timer);
  }, [step, variant]);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function validateStepOne(): boolean {
    const next: Errors = {};
    if (form.fullName.trim().length < 3) {
      next.fullName = 'Informe seu nome completo.';
    }
    if (!isValidEmail(form.email)) {
      next.email = 'Informe um e-mail válido.';
    } else if (isFreeEmail(form.email)) {
      next.email = 'Use seu e-mail corporativo para agilizar a proposta.';
    }
    if (form.phone.replace(/\D/g, '').length < 10) {
      next.phone = 'Informe um WhatsApp com DDD.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function validateStepTwo(): boolean {
    const next: Errors = {};
    if (form.company.trim().length < 2) {
      next.company = 'Informe o nome da empresa.';
    }
    if (!isValidCnpj(form.cnpj)) {
      next.cnpj = 'Informe um CNPJ válido.';
    }
    if (!form.size) {
      next.size = 'Selecione o porte da empresa.';
    }
    if (!form.solution) {
      next.solution = 'Selecione a solução de interesse.';
    }
    if (!form.consent) {
      next.consent = 'É necessário aceitar o tratamento de dados para continuar.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleNext() {
    if (step === 0 && validateStepOne()) {
      setStep(1);
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validateStepTwo()) return;
    setStatus('sending');
    window.setTimeout(() => {
      setStatus('sent');
      setStep(2);
    }, 850);
  }

  function reset() {
    setForm(initialForm(seed));
    setErrors({});
    setStatus('idle');
    setStep(0);
  }

  const progress = status === 'sent' ? 3 : step;

  return (
    <div ref={containerRef} className={variant === 'inline' ? '' : 'p-1'}>
      <div className="mb-6">
        <div className="flex items-center gap-2">
          {steps.map((item, index) => {
            const active = progress >= index;
            return (
              <div key={item.id} className="flex flex-1 items-center gap-2">
                <span
                  className={cn(
                    'flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold transition-colors',
                    active
                      ? 'bg-brand text-white'
                      : 'bg-surface-sunken text-ink-faint',
                  )}
                >
                  {progress > index ? <Check className="h-3.5 w-3.5" /> : index + 1}
                </span>
                <span
                  className={cn(
                    'text-xs font-semibold',
                    active ? 'text-ink' : 'text-ink-faint',
                  )}
                >
                  {item.label}
                </span>
                {index < steps.length - 1 ? (
                  <span className="hidden h-px flex-1 bg-surface-line sm:block" />
                ) : null}
              </div>
            );
          })}
        </div>

        {seed?.employees || seed?.average ? (
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 rounded-xl bg-brand-tint px-3.5 py-2.5 text-xs text-ink-soft">
            <span className="font-semibold text-brand">Simulação anexada</span>
            {seed.employees ? (
              <span>{seed.employees.toLocaleString('pt-BR')} colaboradores</span>
            ) : null}
            {seed.average ? (
              <span>
                R$ {seed.average.toLocaleString('pt-BR')} por colaborador/mês
              </span>
            ) : null}
          </div>
        ) : null}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {status === 'sent' ? (
          <motion.div
            key="success"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="text-center"
          >
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50">
              <CheckCircle2 className="h-8 w-8 text-emerald-600" />
            </div>
            <h3 className="font-display text-2xl font-bold text-ink">
              Proposta solicitada com sucesso.
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
              Recebemos os dados de <strong className="text-ink">{form.company || 'sua empresa'}</strong>.
              Um especialista entra em contato pelo e-mail{' '}
              <strong className="text-ink">{form.email}</strong> em até 1 dia útil.
            </p>

            <dl className="mx-auto mt-6 grid max-w-md gap-2 rounded-2xl border border-surface-line bg-surface-subtle p-4 text-left text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-ink-muted">Contato</dt>
                <dd className="text-right font-medium text-ink">{form.fullName}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-ink-muted">WhatsApp</dt>
                <dd className="text-right font-medium text-ink">{form.phone}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-ink-muted">Porte</dt>
                <dd className="text-right font-medium text-ink">{form.size}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-ink-muted">Solução</dt>
                <dd className="text-right font-medium text-ink">{form.solution}</dd>
              </div>
              {seed?.average ? (
                <div className="flex justify-between gap-4">
                  <dt className="text-ink-muted">Valor simulado</dt>
                  <dd className="text-right font-medium text-ink">
                    R$ {seed.average.toLocaleString('pt-BR')}/colaborador
                  </dd>
                </div>
              ) : null}
            </dl>

            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              {onDone ? (
                <button
                  type="button"
                  onClick={onDone}
                  className="inline-flex h-11 items-center justify-center rounded-full bg-brand px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
                >
                  Voltar para o site
                </button>
              ) : null}
              <button
                type="button"
                onClick={reset}
                className="inline-flex h-11 items-center justify-center rounded-full border border-surface-line px-6 text-sm font-semibold text-ink transition-colors hover:bg-surface-subtle"
              >
                Enviar outra solicitação
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key={`step-${step}`}
            onSubmit={handleSubmit}
            initial={reduce ? false : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduce ? undefined : { opacity: 0, x: -16 }}
            transition={{ duration: 0.35, ease: EASE_OUT }}
            noValidate
          >
            {step === 0 ? (
              <div className="grid gap-4">
                <Field
                  id="proposal-name"
                  label="Nome completo"
                  error={errors.fullName}
                  icon={<User className="h-4 w-4" />}
                >
                  <input
                    id="proposal-name"
                    name="name"
                    autoComplete="name"
                    className={inputClass}
                    placeholder="Como podemos chamar você"
                    value={form.fullName}
                    onChange={(event) => update('fullName', event.target.value)}
                  />
                </Field>

                <Field
                  id="proposal-email"
                  label="E-mail corporativo"
                  error={errors.email}
                  icon={<Mail className="h-4 w-4" />}
                  hint="Usamos este e-mail apenas para retornar a proposta."
                >
                  <input
                    id="proposal-email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    className={inputClass}
                    placeholder="voce@suaempresa.com.br"
                    value={form.email}
                    onChange={(event) => update('email', event.target.value)}
                  />
                </Field>

                <Field
                  id="proposal-phone"
                  label="WhatsApp"
                  error={errors.phone}
                  icon={<Phone className="h-4 w-4" />}
                >
                  <input
                    id="proposal-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    className={inputClass}
                    placeholder="(11) 99999-9999"
                    value={form.phone}
                    onChange={(event) => update('phone', maskPhone(event.target.value))}
                  />
                </Field>

                <button
                  type="button"
                  onClick={handleNext}
                  className="mt-2 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-brand text-sm font-semibold text-white shadow-brand transition-colors hover:bg-brand-hover"
                >
                  Continuar
                  <ArrowRight className="h-4 w-4" />
                </button>
                <p className="flex items-center justify-center gap-1.5 text-[11px] text-ink-faint">
                  <Lock className="h-3 w-3" />
                  Seus dados estão protegidos conforme a LGPD.
                </p>
              </div>
            ) : (
              <div className="grid gap-4">
                <Field
                  id="proposal-company"
                  label="Empresa"
                  error={errors.company}
                  icon={<Building2 className="h-4 w-4" />}
                >
                  <input
                    id="proposal-company"
                    name="organization"
                    autoComplete="organization"
                    className={inputClass}
                    placeholder="Razão social ou nome fantasia"
                    value={form.company}
                    onChange={(event) => update('company', event.target.value)}
                  />
                </Field>

                <Field
                  id="proposal-cnpj"
                  label="CNPJ"
                  error={errors.cnpj}
                  icon={<Building2 className="h-4 w-4" />}
                >
                  <input
                    id="proposal-cnpj"
                    name="cnpj"
                    inputMode="numeric"
                    className={inputClass}
                    placeholder="00.000.000/0000-00"
                    value={form.cnpj}
                    onChange={(event) => update('cnpj', maskCnpj(event.target.value))}
                  />
                </Field>

                <fieldset>
                  <legend className="mb-2 block text-sm font-medium text-ink">
                    Porte da empresa
                  </legend>
                  <div className="grid grid-cols-2 gap-2">
                    {proposalSizes.map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => update('size', size)}
                        aria-pressed={form.size === size}
                        className={cn(
                          'rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition-colors',
                          form.size === size
                            ? 'border-brand bg-brand-tint text-brand'
                            : 'border-surface-line bg-white text-ink-soft hover:border-ink/20',
                        )}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                  {errors.size ? (
                    <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
                      {errors.size}
                    </p>
                  ) : null}
                </fieldset>

                <div>
                  <label
                    htmlFor="proposal-solution"
                    className="mb-1.5 block text-sm font-medium text-ink"
                  >
                    Solução de interesse
                  </label>
                  <select
                    id="proposal-solution"
                    name="solution"
                    className="h-12 w-full rounded-xl border border-surface-line bg-white px-3.5 text-sm text-ink transition-colors focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/10"
                    value={form.solution}
                    onChange={(event) => update('solution', event.target.value)}
                  >
                    <option value="">Selecione uma opção</option>
                    {proposalSolutions.map((solution) => (
                      <option key={solution} value={solution}>
                        {solution}
                      </option>
                    ))}
                  </select>
                  {errors.solution ? (
                    <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
                      {errors.solution}
                    </p>
                  ) : null}
                </div>

                <label className="flex cursor-pointer items-start gap-2.5 rounded-xl bg-surface-subtle p-3 text-xs leading-relaxed text-ink-muted">
                  <input
                    type="checkbox"
                    className="mt-0.5 h-4 w-4 shrink-0 rounded border-surface-line text-brand focus:ring-brand/30"
                    checked={form.consent}
                    onChange={(event) => update('consent', event.target.checked)}
                  />
                  <span>
                    Autorizo a Flash a tratar meus dados para contato comercial, conforme a
                    Política de Privacidade e a LGPD.
                  </span>
                </label>
                {errors.consent ? (
                  <p className="-mt-2 text-xs font-medium text-red-600" role="alert">
                    {errors.consent}
                  </p>
                ) : null}

                <div className="mt-1 flex flex-col-reverse gap-2 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => setStep(0)}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-surface-line px-5 text-sm font-semibold text-ink transition-colors hover:bg-surface-subtle sm:w-auto"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Voltar
                  </button>
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-brand text-sm font-semibold text-white shadow-brand transition-colors hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {status === 'sending' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Enviando
                      </>
                    ) : (
                      <>
                        Enviar solicitação
                        <Send className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
