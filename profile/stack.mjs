import logos from './icons.json' with { type: 'json' }

// Each row keeps its category and the visible labels next to the icon keys.
const groups = [
  ['Programming|languages', [
    ['python','Python'], ['typescript','TypeScript'], ['javascript','JavaScript'],
    ['java','Java'], ['sql','SQL']
  ]],
  ['Frontend|development', [
    ['react','React'], ['nextjs','Next.js'], ['vitejs','Vite'], ['html5','HTML5'], ['css3','CSS3']
  ]],
  ['Backend|development', [
    ['django','Django','#60EBA2'], ['djangorest','Django REST|Framework'],
    ['rest','REST API'], ['sqlalchemy','SQLAlchemy']
  ]],
  ['Data engineering|& analysis', [
    ['apachespark','PySpark'], ['pandas','Pandas'], ['streamlit','Streamlit'],
    ['googlecolab','Google|Colab'], ['googleplay','Google Play|Scraper','#65D7F0']
  ]],
  ['Databases', [
    ['postgresql','PostgreSQL'], ['supabase','Supabase'], ['mysql','MySQL']
  ]],
  ['IoT & embedded|systems', [
    ['espressif','ESP32','#FF625B'], ['mqtt','MQTT','#C99AFF'],
    ['integration','REST API|integration'], ['arduino','Arduino']
  ]],
  ['DevOps &|developer tools', [
    ['docker','Docker'], ['compose','Docker|Compose'], ['git','Git'], ['github','GitHub'],
    ['vscode','VS Code'], ['powershell','PowerShell'], ['uv','uv']
  ]]
]

const symbols = {
  sql: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0"/>',
  rest: '<path d="m7 6-5 6 5 6m10-12 5 6-5 6M14 3l-4 18"/>',
  integration: '<path d="M10 7H8a5 5 0 0 0 0 10h2m4 0h2a5 5 0 0 0 0-10h-2M8 12h8"/>',
  compose: '<path d="m12 2 10 5-10 5L2 7ZM2 12l10 5 10-5M2 17l10 5 10-5" stroke="#39BFFF"/>'
}
const lightTiles = new Set(['github','djangorest','sqlalchemy','pandas','mysql','java','nextjs'])

function icon(key, color) {
  if (symbols[key]) {
    return `<g transform="scale(1.75)" fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${symbols[key]}</g>`
  }
  const { size, body } = logos[key]
  return `<g transform="scale(${42 / size})" color="${color}">${body}</g>`
}

export function renderStack({ card, rect, t, colors, ink, white, lime }) {
  const title = groups.map(([category, items]) =>
    category + ' · ' + items.map(([,name]) => name).join(', ')
  ).join(' / ').replaceAll('|', ' ')

  function tile([key, name, color = lime], x, y) {
    const background = rect(x-28, y+2, 56, 56, lightTiles.has(key) ? white : '#252525', 14)
    const art = `<g transform="translate(${x-21} ${y+9})">${icon(key, color)}</g>`
    const caption = name.split('|').map((line, i) =>
      t(0, y+79+i*17, 14, line, white, 600)
    ).join('')
    return background + art + `<g transform="translate(${x} 0)" text-anchor="middle">${caption}</g>`
  }

  function layout(mobile) {
    const width = mobile ? 490 : 900
    const margin = mobile ? 24 : 34
    const columns = mobile ? 5 : 7
    let y = 22
    let body = ''
    for (const [row, [category, items]] of groups.entries()) {
      if (row) body += rect(margin, y-10, width-2*margin, 1, '#303030')
      if (mobile) {
        body += t(margin, y+20, 20, category.replace('|', ' '), colors[row])
        y += 37
      } else {
        const lines = category.split('|')
        body += lines.map((line, i) =>
          t(margin, y + 57 + (i - (lines.length - 1) / 2) * 22, 18, line, colors[row])
        ).join('')
      }
      for (const [index, item] of items.entries()) {
        if (index && index % columns === 0) y += 109
        const x = mobile ? 61 + (index % columns) * 92 : 239 + index * 98
        body += tile(item, x, y)
      }
      y += 115
    }
    return {width, height: y+2, body}
  }
  const desktop = layout(false)
  card('stack',desktop.width,desktop.height,ink,title,desktop.body,null,layout(true))
}
