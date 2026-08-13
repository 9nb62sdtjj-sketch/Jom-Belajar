import { ExerciseTemplate } from '../types';

export const EXERCISE_TEMPLATES: ExerciseTemplate[] = [
  // NUMBER & QUANTITY
  {
    id: 'tmpl-count-objects',
    name: 'Count Objects (Kira Objek)',
    description: 'Count groups of objects and choose or write the correct total number.',
    category: 'NUMBER',
    defaultQuestionType: 'multiple_choice',
    tags: ['counting', 'objects', '1.1', '1.2']
  },
  {
    id: 'tmpl-match-number-quantity',
    name: 'Match Number with Quantity (Padankan Nombor dan Kuantiti)',
    description: 'Match number symbols to visual object groups.',
    category: 'NUMBER',
    defaultQuestionType: 'matching',
    tags: ['matching', '1.2.2']
  },
  {
    id: 'tmpl-compare-quantities',
    name: 'Compare Quantities (Banding Kuantiti)',
    description: 'Compare two groups of objects (Banyak, Sedikit, Sama Banyak, Lebih, Kurang).',
    category: 'NUMBER',
    defaultQuestionType: 'multiple_choice',
    tags: ['comparison', '1.1.1', '1.2.1']
  },
  {
    id: 'tmpl-number-ordering',
    name: 'Number Ordering (Susunan Nombor)',
    description: 'Arrange numbers in ascending (tertib menaik) or descending (tertib menurun) order.',
    category: 'NUMBER',
    defaultQuestionType: 'ordering',
    tags: ['ordering', '1.2.2', '1.5.1']
  },
  {
    id: 'tmpl-number-names',
    name: 'Number Names (Nombor dan Perkataan)',
    description: 'Convert numerals to words in Bahasa Melayu or vice versa.',
    category: 'NUMBER',
    defaultQuestionType: 'multiple_choice',
    tags: ['writing', '1.3.1']
  },
  {
    id: 'tmpl-number-sequences',
    name: 'Complete Number Sequences (Rangkaian Nombor)',
    description: 'Fill in the missing numbers in a counting pattern.',
    category: 'NUMBER',
    defaultQuestionType: 'fill_in_blank',
    tags: ['sequence', '1.5.2', '1.9.2']
  },
  {
    id: 'tmpl-place-value',
    name: 'Place Value & Digit Value (Nilai Tempat & Nilai Digit)',
    description: 'Identify tens (puluh) and ones (sa) place values or digit values.',
    category: 'NUMBER',
    defaultQuestionType: 'multiple_choice',
    tags: ['place-value', '1.6.1']
  },
  {
    id: 'tmpl-rounding',
    name: 'Nearest Ten Rounding (Pembundaran Puluh Terdekat)',
    description: 'Round numbers up to 100 to the nearest ten.',
    category: 'NUMBER',
    defaultQuestionType: 'multiple_choice',
    tags: ['rounding', '1.8.1']
  },

  // ADDITION & SUBTRACTION
  {
    id: 'tmpl-basic-addition',
    name: 'Basic Addition (Tambah Asas)',
    description: 'Single-digit and two-digit addition within 100.',
    category: 'OPERATIONS',
    defaultQuestionType: 'number_input',
    tags: ['addition', '2.2.1', '2.2.2']
  },
  {
    id: 'tmpl-picture-addition',
    name: 'Picture-Based Addition (Tambah Bergambar)',
    description: 'Addition represented visually with objects, apples, blocks or shapes.',
    category: 'OPERATIONS',
    defaultQuestionType: 'multiple_choice',
    tags: ['addition', 'visual', '2.1.3']
  },
  {
    id: 'tmpl-basic-subtraction',
    name: 'Basic Subtraction (Tolak Asas)',
    description: 'Single-digit and two-digit subtraction within 100.',
    category: 'OPERATIONS',
    defaultQuestionType: 'number_input',
    tags: ['subtraction', '2.3.1', '2.3.2']
  },
  {
    id: 'tmpl-picture-subtraction',
    name: 'Picture-Based Subtraction (Tolak Bergambar)',
    description: 'Subtraction illustrated by crossing out or taking away objects.',
    category: 'OPERATIONS',
    defaultQuestionType: 'multiple_choice',
    tags: ['subtraction', 'visual', '2.1.3']
  },
  {
    id: 'tmpl-missing-number',
    name: 'Missing Number Equations (Nombor Tersembunyi)',
    description: 'Find the missing term in an addition or subtraction sentence (e.g., 5 + __ = 9).',
    category: 'OPERATIONS',
    defaultQuestionType: 'number_input',
    tags: ['equations', '2.2.2', '2.3.2']
  },
  {
    id: 'tmpl-word-problems',
    name: 'Word Problems (Penyelesaian Masalah Harian)',
    description: 'Story-based mathematics word problems in everyday Bahasa Melayu context.',
    category: 'OPERATIONS',
    defaultQuestionType: 'multiple_choice',
    tags: ['story', '2.4.2']
  },
  {
    id: 'tmpl-repeated-addition',
    name: 'Repeated Addition (Tambah Berulang)',
    description: 'Write repeated addition sentences (2-2, 5-5, 10-10, 4-4).',
    category: 'OPERATIONS',
    defaultQuestionType: 'fill_in_blank',
    tags: ['repeated-add', '2.5.1']
  },

  // FRACTIONS
  {
    id: 'tmpl-identify-fractions',
    name: 'Identify Fractions (Kenal Pecahan)',
    description: 'Identify half (satu perdua), quarter (satu perempat), two quarters, three quarters.',
    category: 'FRACTIONS',
    defaultQuestionType: 'picture_selection',
    tags: ['fractions', '3.1.1']
  },

  // MONEY
  {
    id: 'tmpl-malaysian-money',
    name: 'Identify Malaysian Coins & Notes (Mata Wang Malaysia)',
    description: 'Identify Malaysian coins (sen) and banknotes (RM1, RM5, RM10) and calculate totals.',
    category: 'MONEY',
    defaultQuestionType: 'multiple_choice',
    tags: ['money', 'coins', 'notes', '4.1.1', '4.1.2']
  },
  {
    id: 'tmpl-money-problems',
    name: 'Money Math Problems (Kira Wang)',
    description: 'Addition, subtraction and spending problems using Malaysian Ringgit and Sen.',
    category: 'MONEY',
    defaultQuestionType: 'multiple_choice',
    tags: ['money', '4.3.1']
  },

  // TIME
  {
    id: 'tmpl-parts-of-day',
    name: 'Parts of Day & Days/Months (Waktu, Hari & Bulan)',
    description: 'Morning/Afternoon/Night, sequence of daily events, 7 days and 12 months.',
    category: 'TIME',
    defaultQuestionType: 'multiple_choice',
    tags: ['time', 'calendar', '5.1.1', '5.1.3']
  },
  {
    id: 'tmpl-clock-reading',
    name: 'Analog Clock Reading (Muka Jam)',
    description: 'Read hours (pukul), half-hours (setengah jam) and quarter-hours (suku jam) on an analog clock.',
    category: 'TIME',
    defaultQuestionType: 'multiple_choice',
    tags: ['clock', 'time', '5.2.3']
  },

  // MEASUREMENT
  {
    id: 'tmpl-nonstandard-measurement',
    name: 'Non-standard Measurement (Ukuran Unit Bukan Piawai)',
    description: 'Compare length, mass, and liquid volume using non-standard units (paperclips, papercups, marbles).',
    category: 'MEASUREMENT',
    defaultQuestionType: 'multiple_choice',
    tags: ['measurement', '6.1.2', '6.1.3']
  },

  // SHAPES
  {
    id: 'tmpl-2d-3d-shapes',
    name: 'Identify 2D & 3D Shapes (Bentuk 2D & 3D)',
    description: 'Name 2D shapes (segi empat, segitiga, bulatan) and 3D shapes (kubus, kuboid, kon, piramid, silinder, sfera).',
    category: 'SHAPES',
    defaultQuestionType: 'picture_selection',
    tags: ['shapes', '7.1.1', '7.2.1']
  },
  {
    id: 'tmpl-shape-properties',
    name: 'Shape Properties (Ciri-ciri Bentuk)',
    description: 'Count sides, vertices (bucu), faces (permukaan rata/melengkung).',
    category: 'SHAPES',
    defaultQuestionType: 'multiple_choice',
    tags: ['shapes', '7.1.2', '7.2.2']
  },

  // DATA
  {
    id: 'tmpl-pictographs',
    name: 'Read Pictographs (Piktograf)',
    description: 'Read pictographs and answer questions based on the picture data.',
    category: 'DATA',
    defaultQuestionType: 'multiple_choice',
    tags: ['data', 'pictograph', '8.2.1', '8.3.1']
  }
];
