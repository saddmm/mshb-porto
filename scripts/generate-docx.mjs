import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import {
  AlignmentType,
  BorderStyle,
  Document,
  ExternalHyperlink,
  ImageRun,
  LevelFormat,
  Packer,
  Paragraph,
  TabStopType,
  Table,
  TableBorders,
  TableCell,
  TableLayoutType,
  TableRow,
  TextRun,
  VerticalAlign,
  WidthType,
} from 'docx';
import { cvContent } from './cv-data.mjs';

const ROOT_DIR = path.resolve(import.meta.dirname, '..');
const EXPORT_DIR = path.join(ROOT_DIR, 'exports');
const PHOTO_PATH = path.join(ROOT_DIR, 'scripts', 'assets', 'photo-saddam.jpg');

const A4_WIDTH_DXA = 11906;
const A4_HEIGHT_DXA = 16838;

function decodeHtml(str) {
  return str.replaceAll('&amp;', '&').replaceAll('&lt;', '<').replaceAll('&gt;', '>');
}

function parseRichText(htmlStr, baseOptions = {}) {
  const tokens = htmlStr.split(/(<b>.*?<\/b>|<i>.*?<\/i>)/g).filter(Boolean);
  return tokens.map((token) => {
    if (token.startsWith('<b>') && token.endsWith('</b>')) {
      return new TextRun({
        ...baseOptions,
        bold: true,
        text: decodeHtml(token.slice(3, -4)),
      });
    }
    if (token.startsWith('<i>') && token.endsWith('</i>')) {
      return new TextRun({
        ...baseOptions,
        italics: true,
        text: decodeHtml(token.slice(3, -4)),
      });
    }
    return new TextRun({
      ...baseOptions,
      text: decodeHtml(token),
    });
  });
}

function makeHyperlink(label, url, options = {}) {
  return new ExternalHyperlink({
    link: decodeHtml(url),
    children: [
      new TextRun({
        text: decodeHtml(label),
        color: options.color ?? '1155CC',
        underline: options.underline === false ? undefined : {},
        font: options.font,
        size: options.size,
        bold: options.bold,
      }),
    ],
  });
}

function createBulletNumbering(font, sizeHalfPt) {
  return {
    config: [
      {
        reference: 'cv-bullets',
        levels: [
          {
            level: 0,
            format: LevelFormat.BULLET,
            text: '\u2022',
            alignment: AlignmentType.LEFT,
            style: {
              paragraph: {
                indent: { left: 360, hanging: 180 },
              },
              run: {
                font,
                size: sizeHalfPt,
              },
            },
          },
        ],
      },
    ],
  };
}

function buildStandardCvDocx(data) {
  const font = 'Times New Roman';
  const bodySize = 19; // 9.5pt
  const headingSize = 20; // 10pt
  const nameSize = 27; // 13.5pt
  const marginX = 850; // ~15mm
  const marginY = 720; // ~12.7mm
  const contentWidth = A4_WIDTH_DXA - marginX * 2;

  const baseRun = { font, size: bodySize, color: '111111' };

  const sectionHeading = (text) =>
    new Paragraph({
      spacing: { before: 140, after: 70 },
      keepNext: true,
      border: {
        bottom: {
          color: '111111',
          space: 2,
          style: BorderStyle.SINGLE,
          size: 8,
        },
      },
      children: [
        new TextRun({
          text: decodeHtml(text),
          font,
          size: headingSize,
          bold: true,
          color: '000000',
        }),
      ],
    });

  const entryHeader = (titleText, dateText, link = null) => {
    const children = [
      new TextRun({
        text: decodeHtml(titleText),
        font,
        size: 19.5,
        bold: true,
        color: '000000',
      }),
    ];
    if (link) {
      children.push(
        new TextRun({ text: ' | ', font, size: 19.5, color: '444444' }),
        makeHyperlink(link.label, link.url, { font, size: 19.5 })
      );
    }
    children.push(
      new TextRun({ text: `\t${decodeHtml(dateText)}`, font, size: 18.5, color: '111111' })
    );

    return new Paragraph({
      spacing: { before: 90, after: 35 },
      keepNext: true,
      tabStops: [{ type: TabStopType.RIGHT, position: contentWidth }],
      children,
    });
  };

  const bulletParagraph = (htmlText, keepWithNext = false) =>
    new Paragraph({
      numbering: { reference: 'cv-bullets', level: 0 },
      spacing: { before: 0, after: 35, line: 265 },
      keepNext: keepWithNext,
      keepLines: true,
      children: parseRichText(htmlText, baseRun),
    });

  const linkChildren = [];
  data.links.forEach((l, idx) => {
    if (idx > 0) {
      linkChildren.push(new TextRun({ text: ' | ', ...baseRun, color: '444444' }));
    }
    linkChildren.push(makeHyperlink(l.label, l.url, { font, size: bodySize }));
  });

  const children = [
    new Paragraph({
      spacing: { before: 0, after: 30 },
      children: [
        new TextRun({
          text: data.name,
          font,
          size: nameSize,
          bold: true,
          color: '000000',
        }),
      ],
    }),
    new Paragraph({
      spacing: { before: 0, after: 20 },
      children: [new TextRun({ text: data.location, ...baseRun })],
    }),
    new Paragraph({
      spacing: { before: 0, after: 20 },
      children: [
        makeHyperlink(data.email, `mailto:${data.email}`, { font, size: bodySize }),
        new TextRun({ text: ` | ${data.phone}`, ...baseRun }),
      ],
    }),
    new Paragraph({
      spacing: { before: 0, after: 60 },
      children: linkChildren,
    }),

    sectionHeading(data.sections.summary),
    new Paragraph({
      spacing: { before: 0, after: 40, line: 270 },
      children: [new TextRun({ text: decodeHtml(data.summary), ...baseRun })],
    }),

    sectionHeading(data.sections.experience),
    ...data.experiences.flatMap((exp) => {
      const items = [entryHeader(exp.title, exp.period)];
      if (exp.intro) {
        items.push(
          new Paragraph({
            spacing: { before: 0, after: 35, line: 265 },
            keepNext: true,
            children: [new TextRun({ text: decodeHtml(exp.intro), ...baseRun })],
          })
        );
      }
      exp.bullets.forEach((b) => items.push(bulletParagraph(b)));
      return items;
    }),

    sectionHeading(data.sections.education),
    ...data.education.flatMap((edu) => {
      const items = [entryHeader(edu.institution, edu.period)];
      if (edu.description) {
        items.push(
          new Paragraph({
            spacing: { before: 0, after: 35, line: 265 },
            children: [new TextRun({ text: decodeHtml(edu.description), ...baseRun })],
          })
        );
      }
      if (edu.bullets) {
        edu.bullets.forEach((b) => items.push(bulletParagraph(b)));
      }
      return items;
    }),

    sectionHeading(data.sections.projects),
    ...data.projects.flatMap((proj) => {
      const link = proj.linkUrl ? { label: proj.linkLabel, url: proj.linkUrl } : null;
      return [
        entryHeader(proj.title, proj.year, link),
        ...proj.bullets.map((b, i) => bulletParagraph(b, i < proj.bullets.length - 1)),
      ];
    }),

    sectionHeading(data.sections.skills),
    ...data.skills.map(
      (skill) =>
        new Paragraph({
          spacing: { before: 0, after: 40, line: 265 },
          children: [
            new TextRun({ text: `${skill.label} : `, ...baseRun, bold: true }),
            new TextRun({ text: skill.value, ...baseRun }),
          ],
        })
    ),
  ];

  return new Document({
    title: data.docTitle,
    creator: data.name,
    numbering: createBulletNumbering(font, bodySize),
    sections: [
      {
        properties: {
          page: {
            size: { width: A4_WIDTH_DXA, height: A4_HEIGHT_DXA },
            margin: { top: marginY, bottom: marginY, left: marginX, right: marginX },
          },
        },
        children,
      },
    ],
  });
}

function buildAtgCvDocx(data) {
  const font = 'Calibri';
  const navy = '133B6D';
  const bodySize = 18; // 9pt
  const headingSize = 20; // 10pt
  const nameSize = 30; // 15pt
  const marginX = 850; // ~15mm
  const marginY = 567; // ~10mm
  const contentWidth = A4_WIDTH_DXA - marginX * 2; // 10206 dxa

  const baseRun = { font, size: bodySize, color: '1F2937' };

  const sectionHeading = (text) =>
    new Paragraph({
      spacing: { before: 110, after: 55 },
      keepNext: true,
      border: {
        bottom: {
          color: navy,
          space: 2,
          style: BorderStyle.SINGLE,
          size: 8,
        },
      },
      children: [
        new TextRun({
          text,
          font,
          size: headingSize,
          bold: true,
          color: navy,
        }),
      ],
    });

  const entryHeader = (titleText, dateText) =>
    new Paragraph({
      spacing: { before: 70, after: 25 },
      keepNext: true,
      tabStops: [{ type: TabStopType.RIGHT, position: contentWidth }],
      children: [
        new TextRun({
          text: decodeHtml(titleText),
          font,
          size: 18.5,
          bold: true,
          color: '111111',
        }),
        new TextRun({
          text: `\t${decodeHtml(dateText)}`,
          font,
          size: 18,
          bold: true,
          color: '111111',
        }),
      ],
    });

  const atgBullet = (htmlText) =>
    new Paragraph({
      numbering: { reference: 'cv-bullets', level: 0 },
      spacing: { before: 0, after: 20, line: 225 },
      keepLines: true,
      children: parseRichText(htmlText, baseRun),
    });

  const photoData = fs.readFileSync(PHOTO_PATH);

  const photoCell = new TableCell({
    width: { size: 1550, type: WidthType.DXA },
    verticalAlign: VerticalAlign.TOP,
    margins: { top: 0, bottom: 0, left: 0, right: 220 },
    children: [
      new Paragraph({
        spacing: { before: 0, after: 0 },
        children: [
          new ImageRun({
            type: 'jpg',
            data: photoData,
            transformation: {
              width: 87,
              height: 116,
            },
          }),
        ],
      }),
    ],
  });

  const profileLine = (label, valueChildren) =>
    new Paragraph({
      spacing: { before: 0, after: 28, line: 225 },
      children: [
        new TextRun({ text: `${label} `, font, size: bodySize, bold: true, color: '111111' }),
        ...valueChildren,
      ],
    });

  const identityCell = new TableCell({
    width: { size: contentWidth - 1550, type: WidthType.DXA },
    verticalAlign: VerticalAlign.TOP,
    children: [
      new Paragraph({
        spacing: { before: 0, after: 75 },
        children: [
          new TextRun({
            text: data.name,
            font,
            size: nameSize,
            bold: true,
            color: navy,
          }),
        ],
      }),
      profileLine('Tempat, Tanggal lahir:', [
        new TextRun({ text: 'Pasuruan, 03 April 2004', ...baseRun }),
      ]),
      profileLine('Alamat:', [
        new TextRun({ text: data.location, ...baseRun }),
      ]),
      profileLine('No Kontak:', [
        new TextRun({ text: data.phone, ...baseRun }),
      ]),
      profileLine('Email:', [
        makeHyperlink(data.email, `mailto:${data.email}`, {
          font,
          size: bodySize,
          color: navy,
        }),
      ]),
    ],
  });

  const headerTable = new Table({
    width: { size: contentWidth, type: WidthType.DXA },
    layout: TableLayoutType.FIXED,
    borders: TableBorders.NONE,
    rows: [
      new TableRow({
        children: [photoCell, identityCell],
      }),
    ],
  });

  const skillBullets = [
    '<b>Bahasa &amp; Frontend:</b> Go (Golang), TypeScript, JavaScript, Python, PHP, C#, SQL, React.js, Electron.js, Next.js, Tailwind CSS, Bootstrap.',
    '<b>Backend &amp; API:</b> Go Fiber (v2/v3), Go Gin, Node.js, Express.js, Laravel, ASP.NET Core (.NET), FastAPI, Flask, PocketBase, LangGraph, REST API, GraphQL, NATS JetStream/KV, WebSocket, SSE, gRPC, Kafka.',
    '<b>Database &amp; Storage:</b> PostgreSQL (RLS, sqlc), MySQL (GORM), SQLite, Redis, MongoDB, Firestore, ChromaDB, AWS S3 / MinIO / Garage.',
    '<b>Cloud, DevOps &amp; Tools:</b> Docker, Google Cloud Platform (GCP), Cloud Run, Linux VPS, Nginx, Cloudflare Tunnel, Git, Jira, Bitbucket Pipelines, Atlas DB Migrations, Postman.',
  ];

  const additionalBullets = [
    '<b>Sertifikat:</b> Lulusan Bangkit Academy 2024 – Cloud Computing Learning Path (Google, GoTo, Traveloka).',
    '<b>Proyek Pilihan:</b> ModuPOS (modupos.my.id), Real-Time Bus Tracker (Express.js &amp; GraphQL), Chatbot Academic (FastAPI, LangGraph &amp; Ollama), Posyandu API Service (Go Fiber &amp; MySQL), EYECON API (TensorFlow.js &amp; Cloud Run).',
    '<b>Tautan Profesional:</b> Portfolio (mshb-porto.vercel.app) | GitHub (github.com/saddmm) | LinkedIn (linkedin.com/in/saddmm).',
  ];

  const children = [
    headerTable,
    sectionHeading('RINGKASAN'),
    new Paragraph({
      spacing: { before: 0, after: 30, line: 230 },
      children: [new TextRun({ text: decodeHtml(data.summary), ...baseRun })],
    }),

    sectionHeading('PENGALAMAN KERJA'),
    ...data.experiences.flatMap((exp) => [
      entryHeader(exp.shortTitle, exp.shortPeriod),
      ...exp.bullets.map((b) => atgBullet(b)),
    ]),

    sectionHeading('PENDIDIKAN'),
    entryHeader('Universitas Muhammadiyah Sidoarjo', '2022 - 2026'),
    new Paragraph({
      spacing: { before: 0, after: 35, line: 225 },
      children: [new TextRun({ text: 'S1 Informatika (IPK: 3.80 / 4.00)', ...baseRun })],
    }),
    entryHeader('Bangkit Academy – Cloud Computing Learning Path', '2024'),
    new Paragraph({
      spacing: { before: 0, after: 35, line: 225 },
      children: [
        new TextRun({
          text: 'Pelatihan Cloud Computing menggunakan Google Cloud Platform (GCP), Docker, dan optimalisasi layanan cloud.',
          ...baseRun,
        }),
      ],
    }),

    sectionHeading('SKILL'),
    ...skillBullets.map((s) => atgBullet(s)),

    sectionHeading('INFORMASI TAMBAHAN'),
    ...additionalBullets.map((item) => atgBullet(item)),
  ];

  return new Document({
    title: 'CV Standar ATG - Muhammad Saddam Heykal Bustomy',
    creator: data.name,
    numbering: createBulletNumbering(font, bodySize),
    sections: [
      {
        properties: {
          page: {
            size: { width: A4_WIDTH_DXA, height: A4_HEIGHT_DXA },
            margin: { top: marginY, bottom: marginY, left: marginX, right: marginX },
          },
        },
        children,
      },
    ],
  });
}

async function writeDocx(doc, filePath) {
  const buffer = await Packer.toBuffer(doc);
  fs.writeFileSync(filePath, buffer);
  console.log(`Generated DOCX: ${filePath}`);
}

async function main() {
  fs.mkdirSync(EXPORT_DIR, { recursive: true });

  const idDocxPath = path.join(EXPORT_DIR, 'cv-saddam-id.docx');
  const enDocxPath = path.join(EXPORT_DIR, 'cv-saddam-en.docx');
  const atgDocxPath = path.join(EXPORT_DIR, 'cv-saddam-atg.docx');

  await writeDocx(buildStandardCvDocx(cvContent.id), idDocxPath);
  await writeDocx(buildStandardCvDocx(cvContent.en), enDocxPath);
  await writeDocx(buildAtgCvDocx(cvContent.id), atgDocxPath);

  execFileSync('libreoffice', ['--headless', '--convert-to', 'pdf', '--outdir', EXPORT_DIR, atgDocxPath], {
    stdio: 'inherit',
  });
  console.log(`Generated PDF: ${path.join(EXPORT_DIR, 'cv-saddam-atg.pdf')}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
