import { type FormEvent, type Ref, useId, useState } from 'react'
import { createPortal } from 'react-dom'
import { CONTACT_FORM_KEY } from '../data/shared'
import type { Cv, Lang } from '../data/types'
import { ui } from '../i18n/ui'
import { CloseIcon } from './icons'

type Status = 'idle' | 'sending' | 'sent' | 'error'

interface ContactDialogProps {
  ref: Ref<HTMLDialogElement>
  lang: Lang
  /** The "Contact me" texts of the shown version; the window takes the e-mail's subject from it. */
  cta: Cv['contactCta']
}

const field =
  'w-full rounded-xl border border-line bg-page px-3.5 py-2 text-ink transition-colors hover:border-ink focus-visible:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink'

/** A field's caption, with the field under it. */
const caption = 'flex flex-col gap-1 text-sm font-semibold'

/**
 * The contact window that "Contact me" opens on the page, so visitors can write without a mail app. The site is
 * static, so the form posts straight to Web3Forms (https://web3forms.com), which e-mails the message to Erika; the
 * visitor's address becomes the reply-to. The hidden "botcheck" box is a honeypot: people never see it, spam bots
 * tick it, and Web3Forms drops those.
 *
 * A modal <dialog>: the page behind it is dimmed and out of reach, Esc or the x closes it, and so does a click on
 * the dimmed page around it. It is rendered at the end of <body>, so the CV's columns and bands can't clip it; the
 * pro / fun colours and fonts still come from <html data-mode>. The window never scrolls: it is a flex column as high
 * as the screen at most, and on a short screen the message box gives up some of its height instead. Its title is set
 * like a section title, its Send button is a toolbar-sized pill on the right, with the status message to its left.
 */
export function ContactDialog({ ref, lang, cta }: ContactDialogProps) {
  const t = ui[lang].form
  const id = useId()
  const [status, setStatus] = useState<Status>('idle')

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const message = Object.fromEntries(new FormData(form))
    setStatus('sending')
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...message,
          access_key: CONTACT_FORM_KEY,
          subject: `CV: ${cta.subject} (${message.name})`,
          from_name: 'CV contact form',
        }),
      })
      const result: { success?: boolean } = await response.json()
      if (!result.success) throw new Error('Web3Forms did not accept the message')
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return createPortal(
    <dialog
      ref={ref}
      lang={lang}
      aria-labelledby={`${id}-title`}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[min(100%-2rem,28rem)] flex-col overflow-y-auto rounded-3xl bg-page font-body text-[0.9375rem] text-ink shadow-2xl backdrop:bg-black/55 backdrop:backdrop-blur-sm open:flex fun:text-[0.8125rem]"
      onClick={(event) => {
        // A click on the dimmed page around the window (the <dialog> itself, not its content) closes it.
        if (event.target === event.currentTarget) event.currentTarget.close()
      }}
      // Next time it opens without the last "thank you" or error; a half-written message stays.
      onClose={() => setStatus('idle')}
    >
      <div className="flex min-h-0 flex-1 flex-col gap-4 p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id={`${id}-title`}
              className="font-heading text-[0.95rem] leading-tight font-semibold uppercase fun:text-sm fun:font-bold fun:normal-case"
            >
              {t.title}
            </h2>
            <p className="mt-1.5 text-sm leading-snug opacity-80">{t.intro}</p>
          </div>
          <button
            type="button"
            className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full border border-line transition-colors hover:border-ink hover:bg-ink hover:text-page focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            onClick={(event) => event.currentTarget.closest('dialog')?.close()}
            aria-label={t.close}
          >
            <CloseIcon className="size-4" />
          </button>
        </div>

        <form className="flex min-h-0 flex-1 flex-col gap-3" onSubmit={send}>
          <label className={caption} htmlFor={`${id}-name`}>
            {t.name}
            <input id={`${id}-name`} className={field} name="name" autoComplete="name" required maxLength={100} />
          </label>
          <label className={caption} htmlFor={`${id}-email`}>
            {t.email}
            <input
              id={`${id}-email`}
              className={field}
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={200}
            />
          </label>
          {/* The message box is 8rem high, but on a short screen it shrinks (to 4rem at least) so the window fits. */}
          <label className={`${caption} min-h-0 shrink`} htmlFor={`${id}-message`}>
            {t.message}
            <textarea
              id={`${id}-message`}
              className={`${field} h-32 min-h-16 shrink resize-y`}
              name="message"
              required
              maxLength={5000}
            />
          </label>
          <input className="hidden" type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" />

          {/* The Send button on the right, its status message to the left of it. */}
          <div className="flex flex-row-reverse flex-wrap items-center gap-x-5 gap-y-2">
            <button
              type="submit"
              disabled={status === 'sending'}
              className="flex h-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-ink px-4 text-xs font-semibold text-page uppercase shadow-lg transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:cursor-wait disabled:opacity-60 fun:bg-linear-to-r fun:from-uni-hotpink fun:to-uni-purple fun:text-white"
            >
              {status === 'sending' ? t.sending : t.send}
            </button>
            <p role="status" className="min-w-0 flex-1 text-sm leading-snug font-semibold">
              {status === 'sent' && t.sent}
              {status === 'error' && <span className="text-shape">{t.error}</span>}
            </p>
          </div>
          <p className="text-[0.65rem] leading-snug opacity-70">{t.privacy}</p>
        </form>
      </div>
    </dialog>,
    document.body,
  )
}
