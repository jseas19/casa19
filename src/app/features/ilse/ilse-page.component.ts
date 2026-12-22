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

interface YearlyMilestone {
  stage: string;
  date: string;
  weight: string;
  muscle: string;
  fat: string;
  fatPct: string;
  visceral: string;
  score: string;
  focus: string;
  isCurrent?: boolean;
  isGoal?: boolean;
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

  public yearlyProjection: YearlyMilestone[] = [
    {
      stage: 'Inicio',
      date: 'Dic 2026',
      weight: '61.3 kg',
      muscle: '23.4 kg',
      fat: '18.9 kg',
      fatPct: '30.8%',
      visceral: '7',
      score: '76',
      focus: 'Línea base: piernas 96.2% / 92.7%, grasa troncal 9.7 kg.',
      isCurrent: true
    },
    {
      stage: 'T1',
      date: 'Mar 2027',
      weight: '60.0–60.5',
      muscle: '23.6–23.7',
      fat: '17.4–17.8',
      fatPct: '~29.0%',
      visceral: '6–7',
      score: '78',
      focus: 'Hábito de caminatas consolidado, técnica firme y dead hang 30–40 s.'
    },
    {
      stage: 'T2',
      date: 'Jun 2027',
      weight: '58.8–59.5',
      muscle: '23.9–24.1',
      fat: '15.8–16.5',
      fatPct: '~27.0%',
      visceral: '5–6',
      score: '80',
      focus: 'Subida de cargas en sentadilla y clean & press; menor asimetría en piernas.'
    },
    {
      stage: 'T3',
      date: 'Sep 2027',
      weight: '57.5–58.5',
      muscle: '24.1–24.4',
      fat: '14.5–15.3',
      fatPct: '~25.5%',
      visceral: '5',
      score: '82',
      focus: 'Menor asistencia en dominadas, piernas cerca del 100% y menos grasa troncal.'
    },
    {
      stage: 'Meta 1 año',
      date: 'Dic 2027',
      weight: '56.5–57.5',
      muscle: '24.4–24.6',
      fat: '13.5–14.3',
      fatPct: '23.5–25%',
      visceral: '4–5',
      score: '83–85',
      focus: 'Recomposición consolidada: −4.5 a −5.5 kg grasa y +1.0 a +1.2 kg músculo.',
      isGoal: true
    }
  ];

  public workoutRoutines: WorkoutRoutine[] = [
    {
      id: 'dia-1',
      dayLabel: 'Día 1 · Lunes',
      title: 'Rutina A — Pierna + Core en Barra',
      tag: 'Énfasis piernas',
      exercises: [
        { name: 'Sentadillas', sets: '4 × 8–12' },
        { name: 'Pantorrillas (elevación de talones)', sets: '3–4 × 12–15' },
        {
          name: 'Desplantes',
          sets: '3 × 10 c/pierna',
          note: 'Empezar siempre con la pierna derecha (92.7% vs 96.2% izq.)'
        },
        {
          name: 'Core en barra de dominadas (elevación de piernas)',
          sets: '3 × 8–12'
        },
        {
          name: 'Colgarse en barra de dominadas (dead hang)',
          sets: '3 × 20–40 s',
          note: 'Fortalece agarre, hombros y descompresión de espalda'
        }
      ]
    },
    {
      id: 'dia-2',
      dayLabel: 'Día 2 · Jueves',
      title: 'Rutina B — Tren Superior + Pesa Rusa + Core',
      tag: 'Fuerza + kettlebell',
      exercises: [
        { name: 'Lagartijas', sets: '3–4 × 8–12' },
        { name: 'Dominadas (asistidas)', sets: '3–4 × 6–10' },
        { name: 'Clean & Press con pesa rusa', sets: '3–4 × 8–10 c/lado' },
        { name: 'Elevaciones horizontales', sets: '3 × 12–15' },
        {
          name: 'Core en barra de dominadas (elevación de piernas)',
          sets: '3 × 8–12'
        }
      ]
    },
    {
      id: 'dia-3',
      dayLabel: 'Día 3 · Sábado',
      title: 'Repetición de Rutina A (o alternar A / B)',
      tag: '2.º estímulo pierna',
      exercises: [
        { name: 'Sentadillas', sets: '4 × 8–12' },
        { name: 'Pantorrillas (elevación de talones)', sets: '3–4 × 12–15' },
        { name: 'Desplantes', sets: '3 × 10 c/pierna' },
        { name: 'Core en barra de dominadas (elevación de piernas)', sets: '3 × 8–12' },
        { name: 'Colgarse en barra de dominadas (dead hang)', sets: '3 × 20–40 s' }
      ],
      tip: 'Repetir Rutina A los sábados da 2 estímulos semanales al tren inferior (zona prioritaria del InBody). También puede alternarse semana a semana (A-B-A / B-A-B).'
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
