export type Exercise =
  | { kind: 'mcq'; prompt: LocalizedText; code?: string; options: LocalizedText[]; answer: number; explain: LocalizedText }
  | { kind: 'fill'; prompt: LocalizedText; codeTemplate: string[]; answer: string; explain: LocalizedText }
  | { kind: 'arrange'; prompt: LocalizedText; lines: string[]; explain: LocalizedText };

export type LocalizedText = { ar: string; en: string };

export type Lesson = {
  id: string;
  title: LocalizedText;
  theory: LocalizedText;
  theoryCode?: string;
  exercises: Exercise[];
};

export type Chapter = {
  id: string;
  title: LocalizedText;
  lessons: Lesson[];
};

export type Path = {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  emoji: string;
  color: string;
  chapters: Chapter[];
};

const pythonPath: Path = {
  id: 'python',
  emoji: '🐍',
  color: '#3776AB',
  title: { ar: 'بايثون من الصفر', en: 'Python from Zero' },
  description: {
    ar: 'أول خطواتك ف برمجة: المتغيرات، الشروط، والحلقات.',
    en: 'Your first steps: variables, conditionals, and loops.',
  },
  chapters: [
    {
      id: 'py-basics',
      title: { ar: 'الأساسيات', en: 'Basics' },
      lessons: [
        {
          id: 'py-hello',
          title: { ar: 'أول برنامج', en: 'Your first program' },
          theory: {
            ar: 'ف بايثون كنستعملو الدالة print() باش نطبعو نص على الشاشة. النص كيتكتب بين علامتي تنصيص.',
            en: 'In Python you use the print() function to show text on the screen. Text goes inside quotes.',
          },
          theoryCode: 'print("Hello, world!")',
          exercises: [
            {
              kind: 'mcq',
              prompt: { ar: 'أشمن دالة كنستعملو باش نطبعو نص؟', en: 'Which function prints text?' },
              options: [
                { ar: 'print()', en: 'print()' },
                { ar: 'say()', en: 'say()' },
                { ar: 'show()', en: 'show()' },
                { ar: 'echo()', en: 'echo()' },
              ],
              answer: 0,
              explain: { ar: 'print() هي الدالة الرسمية ف بايثون للطباعة.', en: 'print() is the standard Python function for output.' },
            },
            {
              kind: 'fill',
              prompt: { ar: 'عمّر الفراغ باش تطبع السلام:', en: 'Fill the blank to print the greeting:' },
              codeTemplate: ['___("Salam!")'],
              answer: 'print',
              explain: { ar: 'كنعيطو على print مع النص بين تنصيص.', en: 'We call print with the text in quotes.' },
            },
            {
              kind: 'arrange',
              prompt: { ar: 'رتّب السطور باش يحول البرنامج 2 درجات فهرنهايت ل سيلزيوس و يطبعها.', en: 'Arrange the lines to convert 2 Fahrenheit to Celsius and print it.' },
              lines: [
                'fahrenheit = 2',
                'celsius = (fahrenheit - 32) * 5 / 9',
                'print(celsius)',
              ],
              explain: {
                ar: 'أولاً كنخزنو القيمة، من بعد كنحسبو، وف الأخير كنطبعو.',
                en: 'First store the value, then compute, then print.',
              },
            },
          ],
        },
        {
          id: 'py-vars',
          title: { ar: 'المتغيرات', en: 'Variables' },
          theory: {
            ar: 'المتغير كيشوف ل قيمة باش نستعملوها من بعد. ف بايثون ما كنحتاجوش نحددو النوع.',
            en: 'A variable stores a value so you can use it later. In Python you never declare a type.',
          },
          theoryCode: 'name = "Amine"\nage = 25',
          exercises: [
            {
              kind: 'mcq',
              prompt: { ar: 'شنو كيخرج هاد الكود؟', en: 'What does this code print?' },
              code: 'x = 5\nx = x + 3\nprint(x)',
              options: [
                { ar: '8', en: '8' },
                { ar: '5', en: '5' },
                { ar: '3', en: '3' },
                { ar: '53', en: '53' },
              ],
              answer: 0,
              explain: { ar: 'x بدات ب 5 ومن بعد ولات 5+3=8.', en: 'x starts at 5, then becomes 5+3=8.' },
            },
            {
              kind: 'fill',
              prompt: { ar: 'عمّر الفراغ باش تكمل المتغير:', en: 'Fill the blank to complete the variable:' },
              codeTemplate: ['city = ___"Rabat"'],
              answer: '"',
              explain: { ar: 'النص خاصو يكتب بين علامتي تنصيص.', en: 'Text must be wrapped in quotes.' },
            },
          ],
        },
        {
          id: 'py-if',
          title: { ar: 'الشروط if', en: 'Conditionals' },
          theory: {
            ar: 'جملة if كتنفذ كود غير إلى كان الشرط صحيح. ف بايثون المسافة البادئة (indentation) إجبارية.',
            en: 'An if statement runs code only when its condition is true. Indentation is required in Python.',
          },
          theoryCode: 'age = 20\nif age >= 18:\n    print("Adult")',
          exercises: [
            {
              kind: 'mcq',
              prompt: { ar: 'شنو كيخرج هاد الكود؟', en: 'What does this code print?' },
              code: 'x = 10\nif x > 5:\n    print("big")\nelse:\n    print("small")',
              options: [
                { ar: 'big', en: 'big' },
                { ar: 'small', en: 'small' },
                { ar: 'big small', en: 'big small' },
                { ar: 'والو', en: 'Nothing' },
              ],
              answer: 0,
              explain: { ar: '10 > 5 صحيح، إذن كيتنفذ فرع if.', en: '10 > 5 is true, so the if branch runs.' },
            },
            {
              kind: 'arrange',
              prompt: { ar: 'رتّب السطور باش يكون برنامج صحيح:', en: 'Arrange the lines into a valid program:' },
              lines: ['score = 80', 'if score >= 60:', '    print("Pass")'],
              explain: { ar: 'أولاً المتغير، من بعد الشرط، ومن بعد السطر اللي كيتنفذ بمسافة بادئة.', en: 'Variable first, then the condition, then the indented body.' },
            },
          ],
        },
        {
          id: 'py-loops',
          title: { ar: 'الحلقات loops', en: 'Loops' },
          theory: {
            ar: 'حلقة for كتكرر كود على عناصر ديال تسلسل، بحال range.',
            en: 'A for loop repeats code over the items of a sequence, like range.',
          },
          theoryCode: 'for i in range(3):\n    print(i)',
          exercises: [
            {
              kind: 'mcq',
              prompt: { ar: 'شنو كيخرج هاد الكود؟', en: 'What does this code print?' },
              code: 'for i in range(2):\n    print(i)',
              options: [
                { ar: '0 ثم 1', en: '0 then 1' },
                { ar: '1 ثم 2', en: '1 then 2' },
                { ar: '0 ثم 1 ثم 2', en: '0 then 1 then 2' },
                { ar: '2', en: '2' },
              ],
              answer: 0,
              explain: { ar: 'range(2) كيعطي 0 و 1 — الاخير مستثنى.', en: 'range(2) yields 0 and 1 — the end is exclusive.' },
            },
            {
              kind: 'fill',
              prompt: { ar: 'عمّر الفراغ باش تطبع 5 مرات:', en: 'Fill the blank to print 5 times:' },
              codeTemplate: ['for i in ___(5):', '    print("hi")'],
              answer: 'range',
              explain: { ar: 'range(5) كيعطي التسلسل 0..4.', en: 'range(5) produces 0..4.' },
            },
          ],
        },
      ],
    },
  ],
};

const webPath: Path = {
  id: 'web',
  emoji: '🌐',
  color: '#E34F26',
  title: { ar: 'HTML و CSS', en: 'HTML & CSS' },
  description: {
    ar: 'ابنِ أول صفحة ويب ليك: الهيكلة ب HTML والتصميم ب CSS.',
    en: 'Build your first web page: structure with HTML, style with CSS.',
  },
  chapters: [
    {
      id: 'html-basics',
      title: { ar: 'أساسيات HTML', en: 'HTML basics' },
      lessons: [
        {
          id: 'html-tags',
          title: { ar: 'الوسوم tags', en: 'Tags' },
          theory: {
            ar: 'HTML كيتكون من وسوم بحال <p> للفقرة و <h1> للعنوان الكبير. كل وسم عندو بداية ونهاية.',
            en: 'HTML is made of tags like <p> for a paragraph and <h1> for a big heading. Tags open and close.',
          },
          theoryCode: '<h1>My page</h1>\n<p>Salam, world!</p>',
          exercises: [
            {
              kind: 'mcq',
              prompt: { ar: 'أشمن وسم كنستعملو للعنوان الأكبر؟', en: 'Which tag is the biggest heading?' },
              options: [
                { ar: '<h1>', en: '<h1>' },
                { ar: '<h6>', en: '<h6>' },
                { ar: '<big>', en: '<big>' },
                { ar: '<title>', en: '<title>' },
              ],
              answer: 0,
              explain: { ar: '<h1> هو أعلى مستوى عنوان، و <h6> الأصغر.', en: '<h1> is the top heading level; <h6> the smallest.' },
            },
            {
              kind: 'fill',
              prompt: { ar: 'عمّر الفراغ باش تسد الفقرة:', en: 'Fill the blank to close the paragraph:' },
              codeTemplate: ['<p>Salam</___>'],
              answer: 'p',
              explain: { ar: 'الوسم كيتسد ب نفس الاسم: </p>.', en: 'A tag closes with its own name: </p>.' },
            },
          ],
        },
        {
          id: 'css-colors',
          title: { ar: 'CSS: الألوان', en: 'CSS: colors' },
          theory: {
            ar: 'CSS كيصمم الصفحة. خاصية color كتغير لون النص، و background لون الخلفية.',
            en: 'CSS styles the page. The color property sets text color, background sets the backdrop.',
          },
          theoryCode: 'h1 {\n  color: purple;\n}',
          exercises: [
            {
              kind: 'mcq',
              prompt: { ar: 'أشمن خاصية كتغير لون الخلفية؟', en: 'Which property changes the background?' },
              options: [
                { ar: 'background-color', en: 'background-color' },
                { ar: 'color', en: 'color' },
                { ar: 'font-size', en: 'font-size' },
                { ar: 'border', en: 'border' },
              ],
              answer: 0,
              explain: { ar: 'background-color كتحدد لون الخلفية ديال العنصر.', en: 'background-color sets the element backdrop.' },
            },
            {
              kind: 'arrange',
              prompt: { ar: 'رتّب قاعدة CSS صحيحة:', en: 'Arrange a valid CSS rule:' },
              lines: ['p {', '  color: green;', '}'],
              explain: { ar: 'القاعدة: المحدد، ثم الأقواس بالمحتوى، ثم إغلاق القوس.', en: 'Selector, braces with declarations, then the closing brace.' },
            },
          ],
        },
      ],
    },
  ],
};

export const paths: Path[] = [pythonPath, webPath];

export function findPath(id: string): Path | undefined {
  return paths.find((p) => p.id === id);
}

export function findLesson(pathId: string, lessonId: string) {
  const path = findPath(pathId);
  for (const chapter of path?.chapters ?? []) {
    const lesson = chapter.lessons.find((l) => l.id === lessonId);
    if (lesson) return { path, chapter, lesson };
  }
  return undefined;
}

export function lessonOrder(pathId: string): string[] {
  const path = findPath(pathId);
  return (path?.chapters ?? []).flatMap((c) => c.lessons.map((l) => l.id));
}
