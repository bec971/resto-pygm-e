/*
  Icônes SVG dessinées à la main — style linéaire premium, trait 1.75px,
  cohérent sur tout le site. Aucune icône ne provient d'une librairie d'emoji.
*/
const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export function WhatsAppIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M6.5 17.5 5 20l2.6-1.4A7.9 7.9 0 1 0 4.3 14.6" />
      <path d="M8.7 8.6c-.2.6-.2 1.6.6 2.7.9 1.4 2.6 3 4.3 3.5 1.1.3 1.8-.1 2.1-.6l.4-.7a.6.6 0 0 0-.2-.7l-1.4-1c-.2-.2-.5-.1-.7.1l-.4.5c-.2.2-.4.2-.6.1a5.6 5.6 0 0 1-2.4-2.4c-.1-.3-.1-.5.1-.6l.5-.5c.2-.2.2-.4.1-.7l-.9-1.6a.6.6 0 0 0-.7-.3z" />
    </svg>
  )
}

export function PhoneIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M6 3h3l1.5 4.5-2 1.5a11 11 0 0 0 6 6l1.5-2L20.5 15V18a2 2 0 0 1-2 2A15 15 0 0 1 4 6a2 2 0 0 1 2-3z" />
    </svg>
  )
}

export function CartIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M3.5 4.5h2l2 11.5h9.5l1.5-8h-12" />
      <circle cx="9" cy="19.5" r="1.3" />
      <circle cx="16.5" cy="19.5" r="1.3" />
    </svg>
  )
}

export function GlobeIcon(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.6 2.3 4 5.3 4 8.5s-1.4 6.2-4 8.5c-2.6-2.3-4-5.3-4-8.5s1.4-6.2 4-8.5z" />
    </svg>
  )
}

export function LocationIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 21s6.5-6.1 6.5-11A6.5 6.5 0 0 0 5.5 10c0 4.9 6.5 11 6.5 11z" />
      <circle cx="12" cy="10" r="2.3" />
    </svg>
  )
}

export function ClockIcon(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  )
}

export function MenuIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M4 6.5h16M4 12h16M4 17.5h16" />
    </svg>
  )
}

export function CloseIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M5 5l14 14M19 5 5 19" />
    </svg>
  )
}

export function ChevronRightIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M9 5.5 15.5 12 9 18.5" />
    </svg>
  )
}

export function PlusIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  )
}

export function MinusIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M5 12h14" />
    </svg>
  )
}

export function CheckIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M5 12.5 9.5 17 19 6.5" />
    </svg>
  )
}

export function SendIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M4.5 11.5 20 4l-6 16-3.4-6.6L4.5 11.5z" />
      <path d="M10.6 13.4 20 4" />
    </svg>
  )
}

/* Icônes de catégories de menu */

export function LeafCategoryIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M5 19c-1-6 2-11 8-13 3.5-1.2 6 .3 6 .3s1.5 2.5.3 6c-2 6-8 8-14 6.7z" />
      <path d="M5 19c3-4 6.5-7 9.5-9.5" />
    </svg>
  )
}

export function SkewerCategoryIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M3.5 20.5 20.5 3.5" />
      <circle cx="8" cy="16" r="1.8" />
      <circle cx="12" cy="12" r="1.8" />
      <circle cx="16" cy="8" r="1.8" />
    </svg>
  )
}

export function BowlCategoryIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M4 11.5h16a8 6.5 0 0 1-16 0z" />
      <path d="M8.5 11.5c0-2 1-3.5 1-5M15.5 11.5c0-2-1-3.5-1-5" />
    </svg>
  )
}

export function CupCategoryIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M7 3.5h10l-1.2 14a2 2 0 0 1-2 1.8h-3.6a2 2 0 0 1-2-1.8L7 3.5z" />
      <path d="M8 8.5h8" />
    </svg>
  )
}

export function StarBadgeIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 4.5l2.2 4.7 5.1.6-3.8 3.6.9 5.1L12 16l-4.4 2.5.9-5.1-3.8-3.6 5.1-.6z" />
    </svg>
  )
}
