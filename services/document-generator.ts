import {
  AlignmentType,
  Document,
  HeadingLevel,
  Packer,
  Paragraph,
  TextRun,
} from 'docx'

export interface DocumentTemplate {
  type: string
  name: string
  description: string
}

export const availableTemplates: DocumentTemplate[] = [
  {
    type: 'SURAT_PERSETUJUAN_MAGANG',
    name: 'Surat Konfirmasi Persetujuan Magang',
    description: 'Template untuk surat persetujuan magang',
  },
  {
    type: 'SURAT_PERSETUJUAN_PENELITIAN',
    name: 'Surat Konfirmasi Persetujuan Penelitian',
    description: 'Template untuk surat persetujuan penelitian',
  },
  {
    type: 'SURAT_PENOLAKAN_MAGANG',
    name: 'Surat Penolakan Magang',
    description: 'Template untuk surat penolakan magang',
  },
  {
    type: 'SURAT_PENOLAKAN_PENELITIAN',
    name: 'Surat Penolakan Penelitian',
    description: 'Template untuk surat penolakan penelitian',
  },
  {
    type: 'SERTIFIKAT_SELESAI_MAGANG',
    name: 'Sertifikat Selesai Magang',
    description: 'Template untuk sertifikat selesai magang',
  },
  {
    type: 'SURAT_KETERANGAN_SELESAI_PENELITIAN',
    name: 'Surat Keterangan Selesai Penelitian',
    description: 'Template untuk surat keterangan selesai penelitian',
  },
]

export interface DocumentData {
  referenceNumber: string
  studentName: string
  nim: string
  institution: string
  studyProgram: string
  startDate: string
  endDate: string
  divisionName?: string
  researchTitle?: string
  type: string
}

function formatDate(dateString: string): string {
  const date = new Date(dateString)
  if (Number.isNaN(date.getTime())) return dateString
  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

interface LetterContent {
  title: string
  subject: string
  body: string[]
  closing: string
}

function buildLetterContent(
  templateType: string,
  data: DocumentData
): LetterContent {
  const period = `${formatDate(data.startDate)} s/d ${formatDate(data.endDate)}`
  const placement = data.divisionName
    ? ` di Divisi ${data.divisionName}`
    : ''

  switch (templateType) {
    case 'SURAT_PERSETUJUAN_MAGANG':
      return {
        title: 'SURAT KONFIRMASI PERSETUJUAN MAGANG',
        subject: `Nomor Referensi: ${data.referenceNumber}`,
        body: [
          `Dengan ini menyatakan bahwa PT Timah memberikan persetujuan kepada:`,
          `Nama: ${data.studentName}`,
          `NIM: ${data.nim}`,
          `Institusi: ${data.institution}`,
          `Program Studi: ${data.studyProgram}`,
          `Untuk melaksanakan kegiatan Magang${placement} pada periode ${period}.`,
        ],
        closing:
          'Demikian surat konfirmasi ini dibuat untuk dapat digunakan sebagaimana mestinya.',
      }

    case 'SURAT_PERSETUJUAN_PENELITIAN':
      return {
        title: 'SURAT KONFIRMASI PERSETUJUAN PENELITIAN',
        subject: `Nomor Referensi: ${data.referenceNumber}`,
        body: [
          `Dengan ini menyatakan bahwa PT Timah memberikan persetujuan kepada:`,
          `Nama: ${data.studentName}`,
          `NIM: ${data.nim}`,
          `Institusi: ${data.institution}`,
          `Program Studi: ${data.studyProgram}`,
          `Judul Penelitian: ${data.researchTitle || '-'}`,
          `Untuk melaksanakan kegiatan Penelitian${placement} pada periode ${period}.`,
        ],
        closing:
          'Demikian surat konfirmasi ini dibuat untuk dapat digunakan sebagaimana mestinya.',
      }

    case 'SURAT_PENOLAKAN_MAGANG':
      return {
        title: 'SURAT PENOLAKAN MAGANG',
        subject: `Nomor Referensi: ${data.referenceNumber}`,
        body: [
          `Dengan ini menyatakan bahwa pengajuan magang berikut ditolak:`,
          `Nama: ${data.studentName}`,
          `NIM: ${data.nim}`,
          `Institusi: ${data.institution}`,
          `Program Studi: ${data.studyProgram}`,
          `Alasan: Permohonan tidak dapat dipenuhi pada periode ${period}.`,
        ],
        closing:
          'Demikian surat penolakan ini disampaikan dengan hormat. Terima kasih.',
      }

    case 'SURAT_PENOLAKAN_PENELITIAN':
      return {
        title: 'SURAT PENOLAKAN PENELITIAN',
        subject: `Nomor Referensi: ${data.referenceNumber}`,
        body: [
          `Dengan ini menyatakan bahwa pengajuan penelitian berikut ditolak:`,
          `Nama: ${data.studentName}`,
          `NIM: ${data.nim}`,
          `Institusi: ${data.institution}`,
          `Program Studi: ${data.studyProgram}`,
          `Judul Penelitian: ${data.researchTitle || '-'}`,
          `Alasan: Permohonan tidak dapat dipenuhi pada periode ${period}.`,
        ],
        closing:
          'Demikian surat penolakan ini disampaikan dengan hormat. Terima kasih.',
      }

    case 'SERTIFIKAT_SELESAI_MAGANG':
      return {
        title: 'SERTIFIKAT SELESAI MAGANG',
        subject: `Nomor Referensi: ${data.referenceNumber}`,
        body: [
          `Sertifikat ini menyatakan bahwa:`,
          `Nama: ${data.studentName}`,
          `NIM: ${data.nim}`,
          `Institusi: ${data.institution}`,
          `Program Studi: ${data.studyProgram}`,
          `Telah menyelesaikan kegiatan Magang${placement} pada periode ${period}.`,
        ],
        closing: 'Sertifikat ini diberikan sebagai tanda penghargaan atas partisipasi.',
      }

    case 'SURAT_KETERANGAN_SELESAI_PENELITIAN':
      return {
        title: 'SURAT KETERANGAN SELESAI PENELITIAN',
        subject: `Nomor Referensi: ${data.referenceNumber}`,
        body: [
          `Surat keterangan ini menyatakan bahwa:`,
          `Nama: ${data.studentName}`,
          `NIM: ${data.nim}`,
          `Institusi: ${data.institution}`,
          `Program Studi: ${data.studyProgram}`,
          `Judul Penelitian: ${data.researchTitle || '-'}`,
          `Telah menyelesaikan kegiatan Penelitian${placement} pada periode ${period}.`,
        ],
        closing: 'Surat keterangan ini diberikan untuk keperluan yang sah.',
      }

    default:
      return {
        title: 'DOKUMEN',
        subject: `Nomor Referensi: ${data.referenceNumber}`,
        body: [
          `Nama: ${data.studentName}`,
          `NIM: ${data.nim}`,
          `Institusi: ${data.institution}`,
          `Program Studi: ${data.studyProgram}`,
          `Jenis: ${data.type}`,
          `Periode: ${period}`,
        ],
        closing: 'Dokumen ini dibuat secara otomatis oleh sistem.',
      }
  }
}

export async function generateDocument(
  templateType: string,
  data: DocumentData
): Promise<Buffer> {
  const template = availableTemplates.find((t) => t.type === templateType)
  const content = buildLetterContent(templateType, data)

  const children: Paragraph[] = [
    new Paragraph({
      alignment: AlignmentType.CENTER,
      heading: HeadingLevel.HEADING_1,
      children: [new TextRun({ text: template?.name || content.title, bold: true })],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [new TextRun({ text: content.subject, italics: true })],
    }),
    new Paragraph({ text: '' }),
    ...content.body.map(
      (line) =>
        new Paragraph({
          children: [new TextRun({ text: line })],
        })
    ),
    new Paragraph({ text: '' }),
    new Paragraph({
      alignment: AlignmentType.JUSTIFIED,
      children: [new TextRun({ text: content.closing })],
    }),
    new Paragraph({ text: '' }),
    new Paragraph({
      alignment: AlignmentType.RIGHT,
      children: [new TextRun({ text: 'PT Timah' })],
    }),
    new Paragraph({
      alignment: AlignmentType.RIGHT,
      children: [new TextRun({ text: `Dicetak: ${new Date().toLocaleString('id-ID')}` })],
    }),
  ]

  const doc = new Document({
    sections: [
      {
        properties: {},
        children,
      },
    ],
  })

  return Packer.toBuffer(doc)
}
