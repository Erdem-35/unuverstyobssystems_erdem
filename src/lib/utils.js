import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merge Tailwind CSS classes with clsx
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

/**
 * Format date to Turkish locale
 */
export function formatDate(date, options = {}) {
  const defaultOptions = {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    ...options,
  };
  return new Date(date).toLocaleDateString('tr-TR', defaultOptions);
}

/**
 * Format date with time
 */
export function formatDateTime(date) {
  return new Date(date).toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/**
 * Format time only
 */
export function formatTime(date) {
  return new Date(date).toLocaleTimeString('tr-TR', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

/**
 * Calculate GPA from letter grades
 */
const gradePoints = {
  'AA': 4.0, 'BA': 3.5, 'BB': 3.0, 'CB': 2.5,
  'CC': 2.0, 'DC': 1.5, 'DD': 1.0, 'FD': 0.5, 'FF': 0.0,
};

export function letterToPoints(letter) {
  return gradePoints[letter] ?? 0;
}

export function calculateGPA(courses) {
  if (!courses.length) return 0;
  const totalCredits = courses.reduce((sum, c) => sum + c.credits, 0);
  const totalPoints = courses.reduce((sum, c) => sum + (letterToPoints(c.grade) * c.credits), 0);
  return totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : '0.00';
}

/**
 * Get grade badge color
 */
export function getGradeColor(grade) {
  if (['AA', 'BA'].includes(grade)) return 'emerald';
  if (['BB', 'CB'].includes(grade)) return 'blue';
  if (['CC', 'DC'].includes(grade)) return 'amber';
  if (['DD'].includes(grade)) return 'orange';
  return 'red';
}

/**
 * Get status badge variant
 */
export function getStatusVariant(status) {
  const map = {
    active: 'success', completed: 'success', approved: 'success',
    pending: 'warning', in_progress: 'warning',
    rejected: 'danger', failed: 'danger', cancelled: 'danger',
    draft: 'info', default: 'default',
  };
  return map[status] || map.default;
}

/**
 * Simulate API delay
 */
export function delay(ms = 600) {
  return new Promise(resolve => setTimeout(resolve, ms + Math.random() * 400));
}

/**
 * Format number with locale
 */
export function formatNumber(num) {
  return new Intl.NumberFormat('tr-TR').format(num);
}

/**
 * Format currency
 */
export function formatCurrency(amount) {
  return new Intl.NumberFormat('tr-TR', {
    style: 'currency',
    currency: 'TRY',
  }).format(amount);
}

/**
 * Truncate text
 */
export function truncate(str, length = 50) {
  if (!str) return '';
  return str.length > length ? str.slice(0, length) + '...' : str;
}

/**
 * Generate initials from name
 */
export function getInitials(name) {
  if (!name) return '';
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
}

/**
 * Random ID generator
 */
export function generateId() {
  return Math.random().toString(36).substr(2, 9);
}
