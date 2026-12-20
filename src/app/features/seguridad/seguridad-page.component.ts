import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AppIconComponent } from '../../shared/app-icon/app-icon.component';
import { ThemeSwitcherComponent } from '../../shared/theme-switcher/theme-switcher.component';

type SeguridadTab = 'empresas' | 'hibrido' | 'checklist';

interface SecurityProvider {
  id: string;
  name: string;
  badge: string;
  badgeType: 'recommended' | 'neutral' | 'warning';
  website: string;
  phone?: string;
  priceHint: string;
  nvr247: string;
  summary: string;
  pros: string[];
  cons: string[];
}

interface ChecklistItem {
  id: string;
  title: string;
  question: string;
}

const CHECKLIST_STORAGE_KEY = 'casa19_seguridad_checklist_v1';

@Component({
  selector: 'app-seguridad-page',
  standalone: true,
  imports: [CommonModule, RouterLink, AppIconComponent, ThemeSwitcherComponent],
  templateUrl: './seguridad-page.component.html',
  styleUrls: ['./seguridad-page.component.scss']
})
export class SeguridadPageComponent {
  public activeTab = signal<SeguridadTab>('empresas');
  public checkedMap = signal<Record<string, boolean>>(this.loadChecked());

  public providers: SecurityProvider[] = [
    {
      id: 'k9',
      name: 'K-9 Seguridad Electrónica',
      badge: '⭐ Muy sólida',
      badgeType: 'recommended',
      website: 'https://solucionesk-9.com',
      priceHint: 'Bajo cotización',
      nvr247: '✅ CCTV a la medida',
      summary: 'Más de 30 años en CR. Fuerte en respuesta motorizada y alarmas de gama alta (Ajax Systems anti-inhibidores).',
      pros: ['Excelente respaldo físico/motorizado', 'Tecnología Ajax contra inhibidores', 'CCTV y alarma integrables'],
      cons: ['No publica tarifas fijas en línea (requiere visita)']
    },
    {
      id: 'alfa',
      name: 'Grupo Corporativo Alfa',
      badge: '⭐ Certificada ISO',
      badgeType: 'recommended',
      website: 'https://grupocorporativoalfa.com',
      priceHint: 'Bajo cotización',
      nvr247: '✅ CCTV profesional',
      summary: 'Desde 1995 en Costa Rica. Certificados ISO 9001 e ISO 18788, central 24/7 con protocolos parametrizados.',
      pros: ['Procesos formales y certificados', 'Buena atención técnica local', 'Monitoreo 24/7 + patrulla'],
      cons: ['Requiere cotización según zona y inmueble']
    },
    {
      id: 'sts',
      name: 'STS Security',
      badge: '🎥 Fuerte en video IA',
      badgeType: 'recommended',
      website: 'https://sts-cr.com',
      phone: '+506 2203-7118',
      priceHint: 'Bajo cotización',
      nvr247: '✅ Video 24/7 + IA',
      summary: 'Especialistas en videomonitoreo inteligente en tiempo real y respuesta motorizada en condominios y residenciales.',
      pros: ['Operadores rápidos y bilingües', 'Fuerte integración de cámaras con IA'],
      cons: ['Más orientada a condominios/residenciales de gama media-alta']
    },
    {
      id: 'medianas',
      name: 'INSEYCO / Selca / Grupo CRA',
      badge: '💰 Mejor relación precio',
      badgeType: 'neutral',
      website: 'https://inseyco.com',
      priceHint: '₡19,500 – ₡27,000 + IVA/mes',
      nvr247: '✅ Bajo cotización',
      summary: 'Empresas medianas locales con monitoreo 24/7 y respuesta armada. Trato más directo que las multinacionales.',
      pros: ['Mensualidades competitivas', 'Trato más personalizado', 'Ideales para contratar solo alarma'],
      cons: ['Verificar cobertura de patrulla en tu cantón y registro Control PAS']
    },
    {
      id: 'securitas',
      name: 'Securitas Costa Rica',
      badge: '🌐 Multinacional',
      badgeType: 'neutral',
      website: 'https://www.securitascostarica.com',
      priceHint: 'Bajo cotización',
      nvr247: '✅ CCTV + SOC 24/7',
      summary: 'Filial de la multinacional Securitas. Ofrece SOC 24/7, botón SOS, alarmas, cercas y patrullaje móvil.',
      pros: ['Respaldo y formalidad internacional', 'App oficial y botón SOS'],
      cons: ['Revisar plazos de permanencia y costos de mantenimiento']
    },
    {
      id: 'emapro',
      name: 'EMAPRO (Referencia)',
      badge: '⚠️ Planes web Wi-Fi',
      badgeType: 'warning',
      website: 'https://www.emaprocr.com/planes/',
      phone: '+506 4001-4865',
      priceHint: 'Bajo cotización',
      nvr247: '⚠️ Pedir NVR cableado aparte',
      summary: 'Empresa tica (+25 años). Sus planes web (Alerta Total/Visual) usan cámaras Wi-Fi con video inteligente.',
      pros: ['Buen hardware moderno y domótica', 'Paneles táctiles y analíticas IA'],
      cons: ['Planes web no incluyen NVR cableado 24/7', 'Observaciones sobre consistencia de operadores']
    },
    {
      id: 'adt',
      name: 'ADT Costa Rica',
      badge: '⚠️ Quejas en servicio',
      badgeType: 'warning',
      website: 'https://www.adt.co.cr',
      phone: '+506 2295-6500',
      priceHint: 'Desde ~₡26,775/mes',
      nvr247: '⚠️ Mayormente nube',
      summary: 'La más conocida en alarmas residenciales, pero acumula quejas frecuentes en Costa Rica (r/Ticos y Google).',
      pros: ['Infraestructura estable y app robusta'],
      cons: ['Soporte técnico lento para citas', 'Contratos forzosos 1–3 años y multas altas al cancelar']
    }
  ];

  public checklist: ChecklistItem[] = [
    {
      id: 'nvr',
      title: 'Grabación 24/7 real en NVR/DVR',
      question: '¿Las 3-4 cámaras exteriores van cableadas a un grabador local con disco duro continuo 24/7 (no solo clips en la nube)?'
    },
    {
      id: 'ip67',
      title: 'Resistencia a lluvia (IP66/IP67)',
      question: '¿Las cámaras exteriores tienen certificación IP66 o IP67 y buena visión nocturna (ej. ColorVu)?'
    },
    {
      id: 'ownership',
      title: 'Propiedad del equipo',
      question: '¿Los equipos pasan a ser míos o quedan en comodato (alquilados)?'
    },
    {
      id: 'contract',
      title: 'Permanencia y penalizaciones',
      question: '¿Cuál es el plazo mínimo de contrato y la multa exacta si cancelo antes?'
    },
    {
      id: 'backup',
      title: 'Respaldo eléctrico y celular 4G',
      question: '¿La alarma tiene chip celular (GSM/4G) + batería y puedo conectar el NVR a una UPS?'
    },
    {
      id: 'patrol',
      title: 'Cobertura real en mi zona',
      question: '¿Tienen unidad motorizada cerca de mi casa y cuál es el tiempo promedio real de respuesta?'
    },
    {
      id: 'pas',
      title: 'Permisos Control PAS y soporte',
      question: '¿Están al día con Control PAS (MSP) y cuánto tardan en atender una visita técnica?'
    }
  ];

  public completedCount = computed<number>(() => {
    const map = this.checkedMap();
    return this.checklist.filter(item => map[item.id]).length;
  });

  public toggleCheck(id: string): void {
    const next = { ...this.checkedMap(), [id]: !this.checkedMap()[id] };
    this.checkedMap.set(next);
    try {
      localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  }

  private loadChecked(): Record<string, boolean> {
    try {
      const raw = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }
}
