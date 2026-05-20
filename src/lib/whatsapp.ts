const WHATSAPP_NUMBER = '5545998095254'

export const defaultWhatsAppMessage =
  'Olá, vim pelo site da KRACKE Distribuidora e gostaria de entender qual solução se encaixa melhor na minha operação.'

export function getWhatsAppUrl(message = defaultWhatsAppMessage) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

