import { writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const lines = [
  'KUNDAN KUMAR',
  'SDET | Backend & API Automation Engineer',
  'Gurugram, India  |  kundanarya.jeh@gmail.com',
  '',
  'SUMMARY',
  'SDET / QA Automation Engineer with 4.5+ years of experience specializing in',
  'backend/API and microservices validation using Java, Rest Assured, Postman,',
  'and REST APIs. Experience includes functional, integration, end-to-end,',
  'regression, web, mobile, and connected-device testing across Spring Boot',
  'services and complex service integrations.',
  '',
  'EXPERIENCE',
  'Deutsche Telekom Digital Labs  |  SDET 1  |  Oct 2024 - Present',
  'TMUS backend microservices for home Wi-Fi and router-management platforms.',
  '',
  '7-Eleven Global Solutions  |  Quality Engineer  |  Feb 2025 - Aug 2025',
  '400+ test cases; ~40% testing cycle reduction; ~95% defect detection efficiency.',
  '',
  'Apple - Freelance  |  QA Engineer, UI & Globalization  |  Aug 2024 - Oct 2024',
  'UI, layout, and globalization/localization testing across iOS and macOS.',
  '',
  'LTIMindtree  |  Quality Engineer  |  Jan 2022 - May 2024',
  'Hybrid Java/Selenium framework; web, Android, iOS; API validation.',
  '',
  'EDUCATION',
  'Master of Computer Science  |  Jan 2023 - Jan 2025',
  '',
  'CERTIFICATIONS',
  'Selenium LambdaTest 101, Selenium WebDriver, Core Java, Generative AI, Cloud Testing',
]

function escapePdf(text) {
  return text.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)')
}

const content = [
  'BT',
  '/F1 11 Tf',
  '50 780 Td',
  '14 TL',
  ...lines.map((line, index) => {
    const safe = escapePdf(line || ' ')
    return index === 0 ? `(${safe}) Tj` : `T* (${safe}) Tj`
  }),
  'ET',
].join('\n')

const objects = []
const add = (body) => {
  objects.push(body)
  return objects.length
}

const font = add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>')
const contents = add(`<< /Length ${content.length} >>\nstream\n${content}\nendstream`)
const page = add(
  `<< /Type /Page /Parent 4 0 R /MediaBox [0 0 612 792] /Contents ${contents} 0 R /Resources << /Font << /F1 ${font} 0 R >> >> >>`,
)
const pages = add(`<< /Type /Pages /Kids [${page} 0 R] /Count 1 >>`)
const catalog = add(`<< /Type /Catalog /Pages ${pages} 0 R >>`)

let pdf = '%PDF-1.4\n'
const offsets = [0]
for (let i = 0; i < objects.length; i += 1) {
  offsets.push(pdf.length)
  pdf += `${i + 1} 0 obj\n${objects[i]}\nendobj\n`
}
const xref = pdf.length
pdf += `xref\n0 ${objects.length + 1}\n`
pdf += '0000000000 65535 f \n'
for (let i = 1; i <= objects.length; i += 1) {
  pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`
}
pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalog} 0 R >>\nstartxref\n${xref}\n%%EOF`

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'Kundan_Kumar_Resume.pdf')
writeFileSync(out, pdf)
console.log(`Wrote ${out}`)
