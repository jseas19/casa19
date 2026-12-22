import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AppIconComponent } from '../../shared/app-icon/app-icon.component';
import { ThemeSwitcherComponent } from '../../shared/theme-switcher/theme-switcher.component';

type IlseTab = 'horario' | 'entrenamiento' | 'citas' | 'estetica' | 'labiales';

interface DaySchedule {
  day: string;
  dayIndex: number; // 1 = Mon ... 6 = Sat
  salida: string;
  retorno: string;
  activities: string[];
}

interface MedicalAppointment {
  month: string;
  items: string[];
  pending?: boolean;
}

interface InBodyMetric {
  label: string;
  value: string;
  detail: string;
  highlight?: boolean;
}

interface WorkoutExercise {
  name: string;
  sets: string;
  note?: string;
}

interface WorkoutRoutine {
  id: string;
  dayLabel: string;
  title: string;
  tag: string;
  exercises: WorkoutExercise[];
  tip?: string;
}

interface LipstickItem {
  id: number;
  brand: string;
  product: string;
  shade: string;
  image?: string;
  stores: { label: string; url?: string }[];
  note?: string;
}

@Component({
  selector: 'app-ilse-page',
  standalone: true,
  imports: [CommonModule, RouterLink, AppIconComponent, ThemeSwitcherComponent],
  templateUrl: './ilse-page.component.html',
  styleUrls: ['./ilse-page.component.scss']
})
export class IlsePageComponent {
  public activeTab = signal<IlseTab>('horario');
  public lightboxImage = signal<string | null>(null);
  public todayDayIndex = new Date().getDay();

  public schedule: DaySchedule[] = [
    {
      day: 'Lunes',
      dayIndex: 1,
      salida: '3:30 PM',
      retorno: '8:00 PM',
      activities: ['🏋️ Gimnasio (4:00–5:00 PM / 4:30–5:30 PM)', '🏢 Yiyis']
    },
    {
      day: 'Martes',
      dayIndex: 2,
      salida: '3:30 PM',
      retorno: '6:30 PM',
      activities: ['🧘 Pilates (4:30–5:30 PM)']
    },
    {
      day: 'Miércoles',
      dayIndex: 3,
      salida: '3:30 PM',
      retorno: '8:00 PM',
      activities: ['☕ Café papas', '🏢 Yiyis (4:30–5:00 PM)']
    },
    {
      day: 'Jueves',
      dayIndex: 4,
      salida: '3:30 PM',
      retorno: '5:30 PM',
      activities: ['🏋️ Gimnasio']
    },
    {
      day: 'Viernes',
      dayIndex: 5,
      salida: '3:30 PM',
      retorno: '8:00 PM',
      activities: ['☕ Café papas', '🏢 Yiyis (4:30–5:00 PM)']
    },
    {
      day: 'Sábado',
      dayIndex: 6,
      salida: '—',
      retorno: '8:00 PM',
      activities: [
        '🏋️ Gimnasio (8:00 AM)',
        '🏢 Yiyis (2:00–3:00 PM)',
        '☕ Café papas (4:00–5:00 PM)',
        '🏢 Yiyis (regreso tras café)'
      ]
    }
  ];

  public appointments: MedicalAppointment[] = [
    {
      month: 'Enero',
      items: ['🩺 Mamografía', '🦷 Limpieza dental', '👁️ Examen de la vista', '🩺 Dermatóloga']
    },
    {
      month: 'Julio',
      items: ['👩‍⚕️ Ginecóloga']
    },
    {
      month: 'Octubre – Diciembre',
      items: ['🩺 Dermatóloga (Octubre, Noviembre y Diciembre)']
    },
    {
      month: 'Por definir',
      items: ['🩺 Endocrinólogo (Pendiente)'],
      pending: true
    }
  ];

  public inBodyMetrics: InBodyMetric[] = [
    { label: 'Peso actual', value: '61.3 kg', detail: 'Meta: 55.1 kg (−6.2 kg)' },
    { label: 'Músculo (MME)', value: '23.4 kg', detail: 'Normal alto · 19.5–23.9', highlight: true },
    { label: 'Masa grasa', value: '18.9 kg', detail: '30.8% · Meta: −6.2 kg' },
    { label: 'IMC', value: '24.9', detail: 'Límite normal (18.5–25)' },
    { label: 'Grasa visceral', value: 'Nivel 7', detail: 'Rango normal (1–9)' },
    { label: 'Metab. basal', value: '1286 kcal', detail: 'Ref: 1287–1491 kcal' }
  ];

  public workoutRoutines: WorkoutRoutine[] = [
    {
      id: 'dia-1',
      dayLabel: 'Día 1 · Lunes',
      title: 'Rutina A — Pierna + Deltoides',
      tag: 'Énfasis piernas',
      exercises: [
        { name: 'Sentadillas (goblet o barra)', sets: '4 × 8–12' },
        {
          name: 'Desplantes',
          sets: '3 × 10 c/pierna',
          note: 'Empezar siempre con la pierna derecha (92.7% vs 96.2% izq.)'
        },
        {
          name: 'Peso muerto rumano o puente de glúteo',
          sets: '3 × 10–12',
          note: 'Complemento para isquiotibiales y glúteo'
        },
        { name: 'Deltoides: press militar + elevaciones laterales', sets: '3 × 10–15' }
      ]
    },
    {
      id: 'dia-2',
      dayLabel: 'Día 2 · Jueves',
      title: 'Rutina B — Tren Superior + Pesas Rusas',
      tag: 'Fuerza + kettlebell',
      exercises: [
        { name: 'Lagartijas (piso o inclinadas)', sets: '3–4 × 8–12' },
        { name: 'Dominadas asistidas', sets: '3–4 × 6–10' },
        {
          name: 'Levantamientos con pesa rusa (peso muerto / swings)',
          sets: '4 × 12–15',
          note: 'Alto gasto calórico y cadena posterior'
        },
        {
          name: 'Remo con mancuerna o pesa rusa',
          sets: '3 × 10–12',
          note: 'Equilibra empuje/tracción y postura'
        }
      ]
    },
    {
      id: 'dia-3',
      dayLabel: 'Día 3 · Sábado',
      title: 'Refuerzo Tren Inferior (Rutina A o C)',
      tag: '2.º estímulo pierna',
      exercises: [
        { name: 'Sentadilla goblet con pesa rusa', sets: '4 × 10–12' },
        { name: 'Desplante búlgaro o step-up unilateral', sets: '3 × 10 c/pierna' },
        { name: 'Press de hombro con mancuernas', sets: '3 × 10–12' },
        { name: 'Plancha / trabajo de core', sets: '3 × 30–45 s' }
      ],
      tip: 'Se puede repetir la Rutina A completa o usar esta variante híbrida para dar 2 estímulos semanales a piernas.'
    }
  ];

  public lipsticks: LipstickItem[] = [
    {
      id: 1,
      brand: 'Make Up For Ever',
      product: 'Rouge Artist For Ever',
      shade: '164 Sassy Rhubarb',
      stores: [
        { label: 'Sephora (principal en EE. UU.)', url: 'https://www.sephora.com' },
        { label: 'Sitio oficial', url: 'https://www.makeupforever.com' },
        { label: "Macy's / Nordstrom" }
      ]
    },
    {
      id: 2,
      brand: 'M·A·C Cosmetics',
      product: 'Lustreglass Lipstick',
      shade: '524 Syrup',
      stores: [
        { label: 'Tiendas M·A·C / Web', url: 'https://www.maccosmetics.com' },
        { label: 'Ulta Beauty' },
        { label: "Macy's, Nordstrom, Bloomingdale's, Dillard's" }
      ]
    },
    {
      id: 3,
      brand: 'OG (Outdoor Girl)',
      product: 'True Nude',
      shade: 'T09',
      stores: [{ label: 'Amazon EE. UU. / minoristas en línea' }],
      note: 'En EE. UU. la forma más directa es por Amazon.'
    },
    {
      id: 4,
      brand: 'Benefit Cosmetics',
      product: 'BADgal BOUNCE',
      shade: 'Referencia con foto',
      image: 'ilse/benefit-bounce.jpg',
      stores: [
        { label: 'Sephora', url: 'https://www.sephora.com' },
        { label: 'Sitio oficial', url: 'https://www.benefitcosmetics.com' },
        { label: "Ulta Beauty, Macy's, Nordstrom" }
      ]
    }
  ];

  public openImage(src: string): void {
    this.lightboxImage.set(src);
  }

  public closeImage(): void {
    this.lightboxImage.set(null);
  }
}
