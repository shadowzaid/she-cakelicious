interface ImportMetaEnv {
  readonly VITE_WHATSAPP_NUMBER?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

declare module 'lucide-react' {
  import type { ComponentType, SVGProps } from 'react'
  type IconComponent = ComponentType<SVGProps<SVGSVGElement> & { size?: number }>
  export const ArrowDown: IconComponent
  export const ArrowRight: IconComponent
  export const ArrowUpRight: IconComponent
  export const Flower2: IconComponent
  export const Instagram: IconComponent
  export const Menu: IconComponent
  export const MessageCircle: IconComponent
  export const Minus: IconComponent
  export const Plus: IconComponent
  export const Sparkles: IconComponent
  export const X: IconComponent
}
