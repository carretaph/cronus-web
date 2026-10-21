// CRONUS_ESTIMATE_DYNAMIC_IMAGES_V1
// Browser-only technical rendering for estimate PDFs.

export type EstimateImageProduct = {
  productCategory: string
  configuration?: string
  width: string
  height: string
  color: string
  exteriorColor?: string
  grids: string
  gridPattern: string
}

function finishColor(value: string): string {
  const name = value.toLowerCase()
  if (name.includes('black')) return '#292b2d'
  if (name.includes('bronze')) return '#615344'
  if (name.includes('almond')) return '#e0d5bf'
  if (name.includes('beige')) return '#d3c3a8'
  return '#f4f3ee'
}

function dimensions(product: EstimateImageProduct) {
  const w = Number(product.width)
  const h = Number(product.height)
  return {
    w: Number.isFinite(w) && w > 0 ? w : 36,
    h: Number.isFinite(h) && h > 0 ? h : 60,
  }
}

function drawProduct(
  ctx: CanvasRenderingContext2D,
  product: EstimateImageProduct,
  x: number,
  y: number,
  width: number,
  height: number,
) {
  const category = product.productCategory || ''
  const configuration = product.configuration || ''
  const finish = finishColor(
    product.exteriorColor || product.color || 'White',
  )
  const dark = /black|bronze/i.test(
    product.exteriorColor || product.color || '',
  )
  const outline = dark ? '#202224' : '#92999c'
  const margin = Math.max(5, Math.min(width, height) * 0.055)

  ctx.fillStyle = finish
  ctx.strokeStyle = outline
  ctx.lineWidth = 3
  ctx.fillRect(x, y, width, height)
  ctx.strokeRect(x, y, width, height)

  const gx = x + margin
  const gy = y + margin
  const gw = Math.max(8, width - margin * 2)
  const gh = Math.max(8, height - margin * 2)

  const sliding = category === 'Sliding Window'
  const hung = category === 'Double Hung' ||
    category === 'Single Hung'
  const door = /door/i.test(category)
  const isTriple = sliding &&
    /XOX|3.panel|triple/i.test(configuration)

  const count = hung ? 2 : sliding
    ? (isTriple ? 3 : 2)
    : door && /3.panel|3 track|3-panel/i.test(configuration)
      ? 3
      : door && /sliding/i.test(category)
        ? 2
        : 1

  const weights = isTriple && /1:2:1/.test(configuration)
    ? [1, 2, 1]
    : Array(count).fill(1)

  const total = weights.reduce((a, b) => a + b, 0)
  const pattern = (product.gridPattern || '')
    .match(/(\d+)\s*[x×]\s*(\d+)/i)
  const cols = pattern
    ? Math.max(1, Math.min(8, Number(pattern[1])))
    : 2
  const rows = pattern
    ? Math.max(1, Math.min(8, Number(pattern[2])))
    : 2
  const hasGrids = (product.grids || '').toLowerCase() === 'yes'
  const prairie = /prairie/i.test(product.gridPattern || '')

  let consumed = 0

  for (let i = 0; i < count; i++) {
    const fraction = weights[i] / total
    const px = hung ? gx : gx + consumed * gw
    const py = hung ? gy + i * gh / count : gy
    const pw = hung ? gw : gw * fraction
    const ph = hung ? gh / count : gh

    if (!hung) consumed += fraction

    const gradient = ctx.createLinearGradient(
      px, py, px + pw, py + ph,
    )
    gradient.addColorStop(0, '#b7d6e5')
    gradient.addColorStop(0.5, '#e8f3f7')
    gradient.addColorStop(1, '#98bdce')

    ctx.fillStyle = gradient
    ctx.fillRect(px, py, pw, ph)

    if (hasGrids) {
      ctx.strokeStyle = finish
      ctx.lineWidth = Math.max(1.5, Math.min(pw, ph) * 0.018)

      if (pattern) {
        for (let c = 1; c < cols; c++) {
          const xx = px + pw * c / cols
          ctx.beginPath()
          ctx.moveTo(xx, py)
          ctx.lineTo(xx, py + ph)
          ctx.stroke()
        }
        for (let r = 1; r < rows; r++) {
          const yy = py + ph * r / rows
          ctx.beginPath()
          ctx.moveTo(px, yy)
          ctx.lineTo(px + pw, yy)
          ctx.stroke()
        }
      } else if (prairie) {
        for (const f of [0.22, 0.78]) {
          ctx.beginPath()
          ctx.moveTo(px + pw * f, py)
          ctx.lineTo(px + pw * f, py + ph)
          ctx.moveTo(px, py + ph * f)
          ctx.lineTo(px + pw, py + ph * f)
          ctx.stroke()
        }
      }
    }

    ctx.strokeStyle = finish
    ctx.lineWidth = Math.max(4, Math.min(pw, ph) * 0.045)
    ctx.strokeRect(px, py, pw, ph)
  }

  if (category === 'Casement' || category === 'Awning') {
    ctx.strokeStyle = outline
    ctx.lineWidth = 2
    ctx.beginPath()

    if (category === 'Awning') {
      ctx.moveTo(gx + 5, gy + 5)
      ctx.lineTo(gx + gw / 2, gy + gh * 0.35)
      ctx.lineTo(gx + gw - 5, gy + 5)
    } else if (/right/i.test(configuration)) {
      ctx.moveTo(gx + gw - 5, gy + 5)
      ctx.lineTo(gx + gw * 0.65, gy + gh / 2)
      ctx.lineTo(gx + gw - 5, gy + gh - 5)
    } else {
      ctx.moveTo(gx + 5, gy + 5)
      ctx.lineTo(gx + gw * 0.35, gy + gh / 2)
      ctx.lineTo(gx + 5, gy + gh - 5)
    }

    ctx.stroke()
  }
}

export function renderEstimateOpeningImage(
  products: EstimateImageProduct[],
): string | undefined {
  if (!products.length) return undefined

  const canvas = document.createElement('canvas')
  canvas.width = 900
  canvas.height = 600

  const ctx = canvas.getContext('2d')
  if (!ctx) return undefined

  ctx.fillStyle = '#f4f3ef'
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  const widths = products.map((p) => dimensions(p).w)
  const heights = products.map((p) => dimensions(p).h)
  const totalWidth = widths.reduce((a, b) => a + b, 0)
  const maxHeight = Math.max(...heights)

  const availableWidth = 820
  const availableHeight = 480
  const scale = Math.min(
    availableWidth / totalWidth,
    availableHeight / maxHeight,
  )

  const drawingWidth = totalWidth * scale
  const startX = (canvas.width - drawingWidth) / 2
  const bottom = 530

  let offset = 0

  products.forEach((product, index) => {
    const w = widths[index] * scale
    const h = heights[index] * scale
    const x = startX + offset
    const y = bottom - h

    drawProduct(ctx, product, x, y, w, h)

    if (index > 0) {
      ctx.strokeStyle = '#777b7d'
      ctx.lineWidth = 3
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(x, bottom)
      ctx.stroke()
    }

    offset += w
  })

  return canvas.toDataURL('image/png')
}
