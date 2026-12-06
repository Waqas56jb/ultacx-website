import { company } from '../../data/content.js'

/**
 * Transparent globe mark plus a typeset wordmark.
 * The PNG has no white plate, so the icon sits cleanly on navy or white.
 */
export default function Logo({
  className = 'h-10 w-auto',
  onDark = false,
  loading = 'eager',
}) {
  return (
    <span className="inline-flex items-center gap-2 sm:gap-2.5">
      <span className="logo-spin inline-block shrink-0">
        <img
          src="/logo-nav.png"
          alt=""
          width="966"
          height="987"
          loading={loading}
          decoding="async"
          className={['block w-auto select-none', className].join(' ')}
        />
      </span>
      <span className="min-w-0 leading-none">
        <span
          className={[
            'block font-display text-[1.35rem] font-extrabold tracking-tight sm:text-[1.55rem]',
            onDark ? 'text-white' : 'text-navy-800',
          ].join(' ')}
        >
          Ulta<span className={onDark ? 'text-moss-300' : 'text-moss-600'}>CX</span>
        </span>
        <span
          className={[
            'mt-1 block max-w-[10rem] text-[8.5px] font-semibold uppercase leading-[1.35] tracking-[0.1em] sm:max-w-[17rem] sm:text-[9px] lg:max-w-[18.5rem] lg:text-[9.5px]',
            onDark ? 'text-navy-100/75' : 'text-navy-500',
          ].join(' ')}
        >
          {/* Wrap only between the phrases, never inside one. */}
          {company.logoTagline.split(/(?<=\.)\s+/).map((phrase, i) => (
            <span key={phrase}>
              {i > 0 && ' '}
              <span className="whitespace-nowrap">{phrase}</span>
            </span>
          ))}
        </span>
      </span>
    </span>
  )
}
