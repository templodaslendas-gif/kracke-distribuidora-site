import {
  BadgeCheck,
  Biohazard,
  Building2,
  Droplets,
  Factory,
  FlaskConical,
  Leaf,
  MessageCircle,
  PawPrint,
  Recycle,
  ShieldCheck,
  Sprout,
  Waves,
  Wind,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export type IconItem = {
  title: string
  description: string
  icon: LucideIcon
}

export const navItems = [
  { label: 'Início', href: '#inicio' },
  { label: 'Problemas', href: '#problemas' },
  { label: 'Soluções', href: '#solucoes' },
  { label: 'Produtos', href: '#produtos' },
  { label: 'Segmentos', href: '#segmentos' },
  { label: 'Processo', href: '#processo' },
  { label: 'Contato', href: '#contato' },
]

export const heroCards = [
  { title: 'Controle de odores', icon: Wind },
  { title: 'Tratamento de dejetos', icon: Recycle },
  { title: 'Biodigestores', icon: Waves },
  { title: 'Produtos Embio', icon: FlaskConical },
]

export const problems: IconItem[] = [
  {
    title: 'Odor excessivo em lagoas e esterqueiras',
    description: 'Apoio para entender o cenário e indicar uma abordagem biológica adequada.',
    icon: Wind,
  },
  {
    title: 'Manejo difícil de dejetos',
    description: 'Soluções pensadas para rotinas de operação rural, granjas e estruturas técnicas.',
    icon: Recycle,
  },
  {
    title: 'Excesso de matéria orgânica',
    description: 'Aplicações com orientação para ambientes que exigem controle e acompanhamento.',
    icon: Droplets,
  },
  {
    title: 'Baixa eficiência biológica',
    description: 'Análise consultiva antes da indicação do produto para cada realidade operacional.',
    icon: Biohazard,
  },
  {
    title: 'Necessidade de solução sustentável',
    description: 'Tecnologia biológica aplicada com responsabilidade no campo e na indústria.',
    icon: Leaf,
  },
  {
    title: 'Desafios sanitários em ambientes técnicos',
    description: 'Atendimento para propriedades, agroindústrias, áreas comerciais e higiene ambiental.',
    icon: ShieldCheck,
  },
]

export const authorityBlocks: IconItem[] = [
  {
    title: 'Atendimento consultivo',
    description: 'Você explica a realidade da operação antes de escolher a solução.',
    icon: MessageCircle,
  },
  {
    title: 'Soluções técnicas',
    description: 'Indicação conforme cenário operacional e objetivo de aplicação.',
    icon: FlaskConical,
  },
  {
    title: 'Aplicações no agro',
    description: 'Foco em granjas, pecuária, biodigestores, lagoas e ambientes produtivos.',
    icon: Sprout,
  },
  {
    title: 'Eficiência operacional',
    description: 'Apoio para melhorar manejo, rotina e previsibilidade de aplicação.',
    icon: BadgeCheck,
  },
]

export const solutions: IconItem[] = [
  { title: 'Tratamento de dejetos', description: 'Soluções biotecnológicas para estruturas rurais e industriais.', icon: Recycle },
  { title: 'Controle de odores', description: 'Abordagem técnica para ambientes com odor persistente.', icon: Wind },
  { title: 'Limpeza biológica', description: 'Aplicações para higiene ambiental e manutenção técnica.', icon: Droplets },
  { title: 'Biodigestores', description: 'Orientação para cenários que exigem equilíbrio biológico.', icon: Waves },
  { title: 'Lagoas e esterqueiras', description: 'Indicação conforme manejo, ambiente e objetivo operacional.', icon: Leaf },
  { title: 'Suinocultura', description: 'Atendimento para granjas e estruturas de produção intensiva.', icon: Sprout },
  { title: 'Bovinocultura', description: 'Soluções para pecuária de corte, leite e manejo rural.', icon: ShieldCheck },
  { title: 'Pets e higiene ambiental', description: 'Produtos para cuidado técnico de ambientes e odores.', icon: PawPrint },
  { title: 'Agroindústria', description: 'Apoio a ambientes que demandam rotina sanitária e operação contínua.', icon: Factory },
]

export const products = [
  'Embio 3000',
  'Embio 3100',
  'Embio 6000',
  'Propulsor para aplicação em lagoas',
]

export const segments = [
  { title: 'Granjas suínas', icon: Sprout },
  { title: 'Pecuária de corte e leite', icon: ShieldCheck },
  { title: 'Biodigestores', icon: Waves },
  { title: 'Agroindústrias', icon: Factory },
  { title: 'Propriedades rurais', icon: Leaf },
  { title: 'Ambientes comerciais', icon: Building2 },
  { title: 'Pets e higiene técnica', icon: PawPrint },
]

export const processSteps = [
  'Você explica o cenário',
  'A equipe entende o problema',
  'É indicada a solução adequada',
  'Você recebe orientação de aplicação',
  'A operação acompanha os resultados',
]

export const contactItems = [
  'WhatsApp: +55 45 99809-5254',
  'Instagram: informe o perfil oficial para ativar o link',
  'Região de atendimento: atendimento consultivo para operações rurais e técnicas',
]

export const productSafetyNotes = [
  'Aplicação conforme orientação técnica.',
  'Indicação conforme cenário operacional.',
  'Consulte a equipe para entender a solução adequada.',
]
