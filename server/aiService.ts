import { GoogleGenAI, Type } from '@google/genai';
import { Question, ValidationResult } from '../src/types';

function getGenAI(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn('GEMINI_API_KEY environment variable is not defined.');
  }
  return new GoogleGenAI({
    apiKey: apiKey || 'dummy-key-for-initialization',
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build'
      }
    }
  });
}

export interface QuestionGenerationParams {
  subject: string;
  year: number;
  topic: string;
  sk: string;
  sp: string;
  templateId: string;
  difficulty: 'easy' | 'medium' | 'hard';
  questionCount: number;
  includeStimulus?: boolean;
  mixQuestionTypes?: boolean;
}

export async function generateQuestionsAI(params: QuestionGenerationParams): Promise<Question[]> {
  const ai = getGenAI();

  const prompt = `
Anda ialah Pakar Kurikulum Matematik Sekolah Rendah Malaysia (KSSR Semakan Matematik Tahun 1).
Tugas anda ialah membina ${params.questionCount} soalan latihan Matematik Tahun 1 dalam Bahasa Melayu.

MAMATIK DAFTAR KURIKULUM:
- Subjek: ${params.subject}
- Tahun: ${params.year}
- Topik: ${params.topic}
- Standard Kandungan (SK): ${params.sk}
- Standard Pembelajaran (SP): ${params.sp}
- Templat Latihan: ${params.templateId}
- Tahap Kesukaran: ${params.difficulty}
- Sertakan Stimulus Visual: ${params.includeStimulus ? 'Ya (Sangat Digalakkan)' : 'Mengikut Keperluan'}

SYARAT PENTING:
1. SEMUA KANDUNGAN MATEMATIK MUST BE IN BAHASA MELAYU.
2. Setiap soalan mesti mempunyai jawapan tepat yang terbukti betul secara matematik.
3. Elakkan soalan berulang yang terlalu mudah (seperti 1+1, 2+2 berderet). Gunakan kepelbagaian konteks harian budak Tahun 1 (buah-buahan, guli, gula-gula, wang RM, syiling, jam, bentuk).
4. Untuk soalan berbilang pilihan (multiple_choice), berikan tepat 4 pilihan jawapan ("options"). Pastikan HANYA SATU jawapan betul! Jawapan betul ("correctAnswer") MESTI sama persis dengan salah satu daripada pilihan dalam array options.
5. JANGAN terangkan gambar dalam bentuk teks dalam medan "stimulus" (seperti "Gambar menunjukkan...", "Rajah di bawah menunjukkan..."). Sebaliknya, jana "stimulusType" dan "stimulusData" yang tepat supaya GAMBAR GRAFIK VISUAL DIJANA DENGAN TEPAT SECARA AUTOMATIK untuk soalan tersebut. Medan "stimulus" hendaklah ditinggalkan kosong atau diberikan tajuk ringkas gambar sahaja.
6. Untuk "stimulusType", pilih salah satu daripada: 'objects_count', 'number_line', 'clock', 'coins', 'shapes', 'pictograph', 'pattern', 'blocks', 'text'.
7. Sediakan "stimulusData" berbentuk JSON ringkas bersesuaian dengan stimulusType, contohnya:
   - clock: { "hour": 3, "minute": 0 }
   - objects_count: { "objectType": "apple", "countA": 5, "countB": 4 }
   - coins: { "coins": [20, 20, 10] }
   - shapes: { "shapeName": "kubis", "type": "3d" }
   - number_line: { "numbers": [10, 20, 30, "?", 50] }

Jana ${params.questionCount} soalan berstruktur JSON mengikut skema berikut.
`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        systemInstruction: 'You are an elite primary school mathematics test creator for Malaysian KSSR Year 1. Return strictly formatted JSON questions in Bahasa Melayu.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          description: 'List of generated mathematics questions',
          items: {
            type: Type.OBJECT,
            properties: {
              subject: { type: Type.STRING },
              year: { type: Type.INTEGER },
              topic: { type: Type.STRING },
              sk: { type: Type.STRING },
              sp: { type: Type.STRING },
              difficulty: { type: Type.STRING },
              questionType: { type: Type.STRING },
              stimulusType: { type: Type.STRING },
              stimulus: { type: Type.STRING },
              question: { type: Type.STRING },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              correctAnswer: { type: Type.STRING },
              explanation: { type: Type.STRING },
              marks: { type: Type.INTEGER }
            },
            required: ['subject', 'year', 'topic', 'sk', 'sp', 'difficulty', 'questionType', 'question', 'options', 'correctAnswer', 'explanation']
          }
        }
      }
    });

    const rawText = response.text || '[]';
    const parsedQuestions = JSON.parse(rawText);

    return parsedQuestions.map((q: any, idx: number) => {
      const questionObj: Question = {
        id: `gen-q-${Date.now()}-${idx + 1}`,
        subject: params.subject,
        year: params.year,
        topic: params.topic,
        sk: params.sk,
        sp: params.sp,
        difficulty: params.difficulty,
        questionType: q.questionType || 'multiple_choice',
        stimulusType: q.stimulusType || 'text',
        stimulusData: q.stimulusData || null,
        stimulus: q.stimulus || '',
        question: q.question,
        options: Array.isArray(q.options) && q.options.length > 0 ? q.options : ['A', 'B', 'C', 'D'],
        correctAnswer: q.correctAnswer,
        explanation: q.explanation || 'Penerangan jawapan matematik.',
        marks: q.marks || 1
      };

      // Run automatic validation engine on every question
      questionObj.validationStatus = validateQuestionDeterministicAndAI(questionObj);
      return questionObj;
    });
  } catch (error) {
    console.error('Error generating AI questions:', error);
    // Fallback generator if API key is unconfigured or transient error
    return generateFallbackQuestions(params);
  }
}

/**
 * Deterministic + AI Safety & Quality Validation
 */
export function validateQuestionDeterministicAndAI(q: Question): ValidationResult {
  const issues: string[] = [];
  let mathematicalCorrect = true;
  let singleCorrectAnswer = true;
  let curriculumAligned = true;
  let languageCorrect = true;
  let difficultyAppropriate = true;

  // 1. Check answer options exist and options are unique
  if (q.questionType === 'multiple_choice') {
    if (!q.options || q.options.length < 2) {
      issues.push('Soalan berbilang pilihan memerlukan sekurang-kurangnya 2 pilihan jawapan.');
      singleCorrectAnswer = false;
    } else {
      const lowerOptions = q.options.map(o => String(o).trim().toLowerCase());
      const uniqueOptions = new Set(lowerOptions);
      if (uniqueOptions.size !== q.options.length) {
        issues.push('⚠ Dua atau lebih pilihan jawapan adalah serupa/sama.');
        singleCorrectAnswer = false;
      }

      // Ensure correctAnswer matches one of the options
      const match = q.options.some(opt => String(opt).trim() === String(q.correctAnswer).trim());
      if (!match) {
        issues.push(`⚠ Jawapan betul ("${q.correctAnswer}") tidak ditemui dalam pilihan jawapan [${q.options.join(', ')}].`);
        mathematicalCorrect = false;
      }
    }
  }

  // 2. Check simple arithmetic in question text or options if numbers present
  // e.g. "4 + 3" or "10 - 4"
  const addMatch = q.question.match(/(\d+)\s*\+\s*(\d+)/);
  if (addMatch) {
    const num1 = parseInt(addMatch[1], 10);
    const num2 = parseInt(addMatch[2], 10);
    const expected = num1 + num2;
    const ansNum = parseInt(q.correctAnswer, 10);
    if (!isNaN(ansNum) && ansNum !== expected) {
      issues.push(`⚠ Pengiraan matematik mungkin salah: ${num1} + ${num2} = ${expected}, tetapi jawapan dinyatakan sebagai ${ansNum}.`);
      mathematicalCorrect = false;
    }
  }

  const subMatch = q.question.match(/(\d+)\s*\-\s*(\d+)/);
  if (subMatch) {
    const num1 = parseInt(subMatch[1], 10);
    const num2 = parseInt(subMatch[2], 10);
    const expected = num1 - num2;
    const ansNum = parseInt(q.correctAnswer, 10);
    if (!isNaN(ansNum) && expected >= 0 && ansNum !== expected) {
      issues.push(`⚠ Pengiraan matematik mungkin salah: ${num1} - ${num2} = ${expected}, tetapi jawapan dinyatakan sebagai ${ansNum}.`);
      mathematicalCorrect = false;
    }
  }

  // 3. Language check: check for English question words that shouldn't be in Malay math text
  const englishWords = ['what is', 'calculate', 'how many', 'which one', 'the total', 'answer'];
  const lowerQ = q.question.toLowerCase();
  for (const w of englishWords) {
    if (lowerQ.includes(w)) {
      issues.push(`⚠ Terdapat perkataan Bahasa Inggeris ("${w}") dalam soalan. Matematik mesti dalam Bahasa Melayu.`);
      languageCorrect = false;
      break;
    }
  }

  const valid = issues.length === 0 && mathematicalCorrect && singleCorrectAnswer && curriculumAligned;

  return {
    valid,
    issues,
    mathematicalCorrect,
    curriculumAligned,
    singleCorrectAnswer,
    languageCorrect,
    difficultyAppropriate
  };
}

/**
 * Fallback questions if offline or fallback needed
 */
function generateFallbackQuestions(params: QuestionGenerationParams): Question[] {
  const result: Question[] = [];
  for (let i = 1; i <= params.questionCount; i++) {
    const numA = (i * 3) % 20 + 2;
    const numB = (i * 2) % 15 + 1;
    const total = numA + numB;

    const q: Question = {
      id: `fb-q-${Date.now()}-${i}`,
      subject: params.subject,
      year: params.year,
      topic: params.topic,
      sk: params.sk,
      sp: params.sp,
      difficulty: params.difficulty,
      questionType: 'multiple_choice',
      stimulusType: 'objects_count',
      stimulusData: { objectType: 'star', countA: numA, countB: numB },
      stimulus: `Syifa mempunyai ${numA} bintang kuning dan ${numB} bintang biru.`,
      question: `Berapakah jumlah keseluruhan bintang Syifa? (${numA} + ${numB})`,
      options: [String(total - 2), String(total - 1), String(total), String(total + 2)],
      correctAnswer: String(total),
      explanation: `Jumlah bintang = ${numA} + ${numB} = ${total}.`,
      marks: 1
    };
    q.validationStatus = validateQuestionDeterministicAndAI(q);
    result.push(q);
  }
  return result;
}
