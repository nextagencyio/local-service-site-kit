import { Snowflake, Flame, Home, Wrench, Sparkles, Smile, Heart, Shield, Scale, Car, HardHat, Star, Phone, Clock, MapPin, Mail, Check, ChevronDown, Menu, X, ArrowRight } from 'lucide-react'
const map = { snowflake: Snowflake, flame: Flame, home: Home, wrench: Wrench, sparkles: Sparkles, smile: Smile, heart: Heart, shield: Shield, scale: Scale, car: Car, hardhat: HardHat, star: Star, phone: Phone, clock: Clock, pin: MapPin, mail: Mail, check: Check, down: ChevronDown, menu: Menu, close: X, arrow: ArrowRight }
export type IconName = keyof typeof map
export function Icon({ name, className = 'h-5 w-5' }: { name: string; className?: string }) {
  const C = map[name as IconName] ?? Shield
  return <C className={className} aria-hidden="true" strokeWidth={2} />
}
