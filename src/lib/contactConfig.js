export const CONTACT_INFO = {
  companyName: 'M PROJECT S.R.L.',
  legalFormNote: 'Società con socio unico',
  shareCapital: '€ 2.500,00 i.v.',
  businessRegister: 'Registro delle Imprese di Como-Lecco',
  vat: '04314510134',
  vatEu: 'IT04314510134',
  rea: 'CO-435726',
  addressLine1: 'Via Civati 23',
  addressLine2: '22031 Albavilla (CO), Italia',
  email: 'info@mprojectsrl.it',
  pec: 'infomproject@pec.it',
  phoneDisplay: '+39 393 304 9952',
  phoneHref: 'tel:+393933049952',
  whatsappNumber: '393933049952',
};

export function buildWhatsAppUrl(
  message = 'Ciao M Project S.r.l., vorrei informazioni su una soluzione software o un preventivo.'
) {
  return `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
