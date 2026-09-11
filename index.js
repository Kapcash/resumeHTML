require('dotenv').config()

const fs = require('fs')
const path = require('path')
const yargs = require('yargs/yargs')
const { hideBin } = require('yargs/helpers')
const _template = require('lodash.template')

const argv = yargs(hideBin(process.argv))
  .option('private', {
    alias: 'p',
    type: 'boolean',
    default: false,
    description: 'Disable private data obfuscation in the final build',
  })
  .option('lang', {
    alias: 'l',
    type: 'string',
    choices: ['en', 'fr'],
    default: 'en',
    description: 'Language of the generated resume',
  })
  .example([
    ['$0', 'Build the obfuscated English resume'],
    ['$0 -p', 'Build the entire English resume for private usage'],
    ['$0 -l fr', 'Build the obfuscated French resume'],
  ])
  .argv

const FILE_INPUT = 'index.template.html'

const { private, lang } = argv
const FILE_OUTPUT = lang === 'fr' ? 'index.fr.html' : 'index.html'

const resumeHTMLString = fs.readFileSync(path.resolve(__dirname, FILE_INPUT), 'utf8')

const compiled = _template(resumeHTMLString)
const compiledResumeHTMLString = compiled({
  private,
  lang,
  // Returns the translation matching the current build language
  t: (en, fr) => (lang === 'fr' ? fr : en),
  data: {
    phoneNumber: process.env.PHONE || '+33 6 ** ** ** **',
    email: process.env.EMAIL || 'f*********@******.fr',
  },
})

fs.writeFileSync(path.resolve(__dirname, FILE_OUTPUT), compiledResumeHTMLString)
