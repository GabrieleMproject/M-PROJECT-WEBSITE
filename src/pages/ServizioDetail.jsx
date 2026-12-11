import React from 'react';
import ServicePageLayout from '../components/ServicePageLayout';
import { SERVICES_BY_SLUG } from '../data/servicesData';

export default function ServizioDetail({ slug }) {
  const service = SERVICES_BY_SLUG[slug] || SERVICES_BY_SLUG['gestionali-cloud'];
  return <ServicePageLayout service={service} />;
}
