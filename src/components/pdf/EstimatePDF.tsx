import {
  Document,
  Image,
  Page,
  StyleSheet,
  Text,
  View,
} from '@react-pdf/renderer'

import awningImage from '../../assets/windows/awning-house.png'
import casementImage from '../../assets/windows/casement.png'
import doubleHungImage from '../../assets/windows/double-hung-house.png'
import geometricImage from '../../assets/windows/specialty-house.png'
import pictureImage from '../../assets/windows/picture.png'
const singleHungImage = doubleHungImage
import slidingImage from '../../assets/windows/sliding.png'
import doorImage from '../../assets/door-hero.png'
import storyLogo from '../../assets/story-windows-doors-logo.png'

type EstimateCustomer = {
  name: string
  email: string
  phone: string
}

type EstimateProject = {
  name: string
  address: string
  salesperson: string
}

type EstimateProductSpecs = {
  position?: string
  supplier?: string
  manufacturer?: string
  productLine?: string
  material?: string
  category?: string
  configuration?: string
  series?: string
  model?: string
  width?: string
  height?: string
  color?: string
  interiorColor?: string
  exteriorColor?: string
  glassType?: string
  glassConstruction?: string
  gasFill?: string
  lowECoating?: string
  privacyGlass?: string
  privacyGlassPattern?: string
  tempered?: string
  tinted?: string
  grids?: string
  gridPattern?: string
  screen?: string
  notes?: string
}

type EstimateProduct = {
  id: string
  openingNumber: string
  location: string
  category: string
  width: string
  height: string
  impact: boolean
  price: number
  promotionalPrice: number
  savings: number
  image?: string
  unitCount?: number
  isMulled?: boolean
  specs?: EstimateProductSpecs[]
}

type EstimateDiscount = {
  id: string
  name: string
  amount: number
}

type EstimatePDFProps = {
  estimateNumber: string
  estimateDate: string
  customer: EstimateCustomer
  project: EstimateProject
  products: EstimateProduct[]
  discounts: EstimateDiscount[]
  windowCount: number
  doorCount: number
  retailPrice: number
  discountTotal: number
  discountPercentage: number
  projectTotal: number
}

const navy = '#082B63'
const gold = '#B59A68'
const green = '#13A85A'
const dark = '#202020'
const medium = '#5E5E5E'
const border = '#D8D8D8'
const soft = '#F7F7F5'

const styles = StyleSheet.create({
  page: {
    paddingTop: 26,
    paddingRight: 26,
    paddingBottom: 52,
    paddingLeft: 26,
    fontFamily: 'Helvetica',
    fontSize: 8,
    color: dark,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'stretch',
    minHeight: 146,
    paddingBottom: 14,
  },
  headerLeft: {
    width: '60%',
    paddingRight: 20,
  },
  headerRight: {
    width: '40%',
    paddingTop: 7,
    paddingLeft: 22,
    borderLeftWidth: 1.2,
    borderLeftColor: gold,
  },
  logo: {
    width: 220,
    height: 82,
    objectFit: 'contain',
    objectPosition: 'left center',
  },
  customerBlock: {
    marginTop: 7,
  },
  customerLine: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  customerLabel: {
    width: 70,
    fontFamily: 'Helvetica-Bold',
    fontSize: 8.6,
    color: navy,
  },
  customerValue: {
    flex: 1,
    fontSize: 9,
    color: dark,
  },
  companyInfo: {
    fontSize: 8.7,
    lineHeight: 1.5,
  },
  companyDataLine: {
    marginBottom: 5,
    color: dark,
  },
  estimateMetaBlock: {
    marginTop: 20,
  },
  estimateMetaLine: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  estimateMetaLabel: {
    width: 72,
    fontFamily: 'Helvetica-Bold',
    fontSize: 9,
    color: navy,
  },
  estimateMetaValue: {
    flex: 1,
    fontSize: 9,
    fontFamily: 'Helvetica-Bold',
    color: dark,
  },
  blueBar: {
    height: 19,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    backgroundColor: navy,
  },
  blueBarText: {
    color: '#FFFFFF',
    fontSize: 7,
    fontFamily: 'Helvetica-Bold',
    letterSpacing: 0.4,
  },
  idColumn: { width: '8%' },
  roomColumn: { width: '15%' },
  sizeColumn: { width: '11%' },
  imageColumn: { width: '22%' },
  detailsColumn: { width: '26%' },
  priceColumn: { width: '18%' },
  productRow: {
    minHeight: 112,
    flexDirection: 'row',
    borderRightWidth: 0.8,
    borderBottomWidth: 0.8,
    borderLeftWidth: 0.8,
    borderColor: dark,
  },
  productCell: {
    paddingTop: 11,
    paddingRight: 7,
    paddingBottom: 9,
    paddingLeft: 7,
  },
  bold: {
    fontFamily: 'Helvetica-Bold',
  },
  roomText: {
    fontSize: 8,
    textTransform: 'uppercase',
  },
  sizeText: {
    fontSize: 8,
    lineHeight: 1.5,
  },
  productImageWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  productImage: {
    width: 92,
    height: 90,
    objectFit: 'contain',
  },
  detailsText: {
    fontSize: 7.1,
    lineHeight: 1.35,
    marginBottom: 2,
  },
  pricingLabel: {
    fontSize: 6.4,
    color: medium,
    textTransform: 'uppercase',
  },
  retailPrice: {
    marginTop: 2,
    fontSize: 9,
    textDecoration: 'line-through',
  },
  promotionalLabel: {
    marginTop: 9,
    fontSize: 6.4,
    color: medium,
    textTransform: 'uppercase',
  },
  promotionalPrice: {
    marginTop: 2,
    fontSize: 11,
    fontFamily: 'Helvetica-Bold',
    color: green,
  },
  savings: {
    marginTop: 9,
    fontSize: 8,
    fontFamily: 'Helvetica-Bold',
    color: green,
  },
  summary: {
    flexDirection: 'row',
    borderRightWidth: 0.8,
    borderBottomWidth: 0.8,
    borderLeftWidth: 0.8,
    borderColor: dark,
  },
  summaryCounts: {
    width: '52%',
    padding: 9,
  },
  summaryCountRow: {
    flexDirection: 'row',
    marginBottom: 3,
  },
  summaryCountLabel: {
    width: 72,
    fontFamily: 'Helvetica-Bold',
  },
  summaryTotals: {
    width: '48%',
    padding: 9,
  },
  summaryTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  summaryTotalLabel: {
    fontFamily: 'Helvetica-Bold',
  },
  greenValue: {
    fontFamily: 'Helvetica-Bold',
    color: green,
  },
  projectTotal: {
    fontSize: 10,
    fontFamily: 'Helvetica-Bold',
  },
  termsHeader: {
    marginTop: 9,
    paddingBottom: 4,
    borderBottomWidth: 1,
    borderBottomColor: dark,
    fontSize: 9,
    fontFamily: 'Helvetica-Bold',
  },
  termsLayout: {
    flexDirection: 'row',
    gap: 20,
    paddingTop: 6,
  },
  termsColumn: {
    flex: 1,
  },
  termBlock: {
    marginBottom: 6,
  },
  termTitle: {
    marginBottom: 2,
    fontSize: 7.5,
    fontFamily: 'Helvetica-Bold',
  },
  termBody: {
    fontSize: 7,
    lineHeight: 1.3,
  },
  salesCard: {
    marginBottom: 7,
    padding: 7,
    borderWidth: 0.8,
    borderColor: border,
    backgroundColor: soft,
  },
  salesRow: {
    flexDirection: 'row',
    marginBottom: 3,
  },
  salesLabel: {
    width: 52,
    fontFamily: 'Helvetica-Bold',
  },
  paymentBox: {
    marginTop: 4,
    padding: 7,
    borderWidth: 0.8,
    borderColor: border,
  },
  paymentLine: {
    marginTop: 2,
    fontSize: 7,
  },

  // CRONUS_ESTIMATE_CARD_LAYOUT_V2
  sectionHeading: {
    marginTop: 8,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1.5,
    borderBottomColor: gold,
    paddingBottom: 7,
  },
  sectionTitle: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 11,
    color: navy,
    letterSpacing: 0.6,
  },
  sectionCaption: {
    fontSize: 7,
    color: medium,
  },
  estimateCard: {
    marginBottom: 12,
    borderWidth: 0.8,
    borderColor: '#DCD9D2',
    borderRadius: 7,
    backgroundColor: '#FFFFFF',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 13,
    paddingVertical: 11,
    backgroundColor: '#F7F6F3',
    borderBottomWidth: 0.8,
    borderBottomColor: '#E4E0D8',
  },
  cardHeaderLeft: {
    width: '69%',
  },
  cardEyebrow: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 7.3,
    color: gold,
    marginBottom: 4,
    letterSpacing: 0.4,
  },
  cardTitle: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 11,
    color: dark,
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 7.6,
    lineHeight: 1.45,
    color: medium,
  },
  cardHeaderRight: {
    width: '30%',
    alignItems: 'flex-end',
  },
  cardPriceLabel: {
    fontSize: 6.8,
    color: medium,
    marginBottom: 4,
  },
  cardPrice: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 14,
    color: navy,
  },
  cardBody: {
    flexDirection: 'row',
    padding: 9,
    minHeight: 130,
  },
  cardImageArea: {
    width: '26%',
    paddingRight: 11,
    alignItems: 'center',
    justifyContent: 'center',
    borderRightWidth: 0.7,
    borderRightColor: '#E9E6E0',
  },
  cardImage: {
    width: 105,
    height: 105,
    objectFit: 'contain',
  },
  cardMulled: {
    marginTop: 5,
    fontSize: 7,
    fontFamily: 'Helvetica-Bold',
    textAlign: 'center',
    color: navy,
  },
  cardSpecsArea: {
    width: '74%',
    paddingLeft: 13,
  },
  cardSpecsHeading: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 8,
    color: navy,
    marginBottom: 7,
  },
  cardSpecsColumns: {
    flexDirection: 'row',
    gap: 11,
  },
  cardSpecsColumn: {
    flex: 1,
  },
  cardSpecLine: {
    fontSize: 7.6,
    lineHeight: 1.38,
    color: dark,
    marginBottom: 4,
  },
  cardNotes: {
    marginHorizontal: 12,
    marginBottom: 11,
    padding: 9,
    borderLeftWidth: 2.5,
    borderLeftColor: gold,
    backgroundColor: '#F8F7F4',
  },
  cardNotesTitle: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 7.5,
    color: navy,
    marginBottom: 4,
  },
  cardNotesBody: {
    fontSize: 8,
    lineHeight: 1.4,
    color: dark,
  },
  cardPriceFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 0.7,
    borderTopColor: '#E4E0D8',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  cardRetail: {
    fontSize: 7.5,
    color: medium,
  },
  cardSavings: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 7.5,
    color: green,
  },
  footer: {
    position: 'absolute',
    right: 26,
    bottom: 15,
    left: 26,
    flexDirection: 'row',
    justifyContent: 'space-between',
    color: '#888888',
    fontSize: 6.5,
  },
})

function money(value: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value)
}

function getProductImage(category: string) {
  const normalized = category
    .toLowerCase()
    .replace(/[*_()-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

  if (
    normalized.includes('sliding door') ||
    normalized.includes('french door') ||
    normalized.includes('entry door') ||
    normalized.includes('patio door') ||
    normalized === 'door'
  ) {
    return doorImage
  }

  if (normalized.includes('awning')) {
    return awningImage
  }

  if (normalized.includes('casement')) {
    return casementImage
  }

  if (
    normalized.includes('double hung') ||
    normalized.includes('doublehung')
  ) {
    return doubleHungImage
  }

  if (
    normalized.includes('geometric') ||
    normalized.includes('shape')
  ) {
    return geometricImage
  }

  if (
    normalized.includes('picture') ||
    normalized.includes('fixed')
  ) {
    return pictureImage
  }

  if (
    normalized.includes('single hung') ||
    normalized.includes('singlehung')
  ) {
    return singleHungImage
  }

  if (
    normalized.includes('sliding') ||
    normalized.includes('slider')
  ) {
    return slidingImage
  }

  return pictureImage
}

// CRONUS_ESTIMATE_CLIENT_FRIENDLY_V2
function productDetails(product: EstimateProduct): string[] {
  const specs = product.specs ?? []
  if (!specs.length) return []

  const result: string[] = []

  const add = (label: string, value?: string) => {
    const clean = value?.trim()
    if (clean) result.push(`${label}: ${clean}`)
  }

  const manufacturers = [...new Set(
    specs
      .map((item) => item.manufacturer?.trim())
      .filter((value): value is string => Boolean(value)),
  )]

  add('Manufacturer', manufacturers.join(' / '))

  const describe = (item: EstimateProductSpecs): string[] => {
    const lines: string[] = []

    const put = (label: string, value?: string) => {
      const clean = value?.trim()
      if (clean) lines.push(`${label}: ${clean}`)
    }

    const inside = item.interiorColor || item.color
    const outside = item.exteriorColor || item.color

    if (
      inside && outside &&
      inside.trim().toLowerCase() ===
        outside.trim().toLowerCase()
    ) {
      put('Frame color', inside)
    } else {
      put('Interior color', inside)
      put('Exterior color', outside)
    }

    const glass = [
      item.glassConstruction,
      item.glassType,
      item.lowECoating,
      item.gasFill,
    ]
      .map((value) => value?.trim())
      .filter((value): value is string => Boolean(value))

    if (glass.length) {
      put('Glass', [...new Set(glass)].join(' / '))
    }

    if (item.grids && item.grids !== 'No') {
      put(
        'Grids',
        item.grids === 'Yes'
          ? item.gridPattern || 'Included'
          : item.grids,
      )
    }

    if (item.privacyGlass === 'Yes') {
      put(
        'Privacy glass',
        item.privacyGlassPattern || 'Yes',
      )
    }

    if (item.tempered === 'Yes') {
      put('Tempered glass', 'Yes')
    }

    if (item.tinted === 'Yes') {
      put('Tinted glass', 'Yes')
    }

    if (item.screen === 'Yes') {
      put('Screen', 'Included')
    } else if (item.screen === 'No') {
      put('Screen', 'Not included')
    }

    return lines
  }

  const perWindow = specs.map(describe)

  if (perWindow.length === 1) {
    return [...result, ...perWindow[0]]
  }

  const common = perWindow[0].filter(
    (line) =>
      perWindow.every((lines) => lines.includes(line)),
  )

  result.push(...common)

  perWindow.forEach((lines, index) => {
    const unique = lines.filter(
      (line) => !common.includes(line),
    )

    if (!unique.length) return

    const position = specs[index].position?.trim()
    const normalized = position?.toLowerCase() || ''

    const label =
      normalized.includes('left')
        ? 'Left window'
        : normalized.includes('right')
          ? 'Right window'
          : position || `Window ${index + 1}`

    unique.forEach((line) => {
      result.push(`${label} — ${line}`)
    })
  })

  return result
}


// CRONUS_MULLED_HEADER_DIMENSIONS_V3
function estimateDimensions(product: EstimateProduct): string {
  const specs = product.specs ?? []

  if (!product.isMulled && specs.length <= 1) {
    return `${product.width || '0'}" × ${product.height || '0'}"`
  }

  const dimensions = specs.map((item, index) => {
    const position = item.position?.trim()
    const normalized = position?.toLowerCase() || ''

    const label =
      normalized.includes('left')
        ? 'Left'
        : normalized.includes('right')
          ? 'Right'
          : position || `Window ${index + 1}`

    const width = item.width?.trim()
    const height = item.height?.trim()

    if (width && height) {
      return `${label}: ${width}" × ${height}"`
    }

    if (width) return `${label}: ${width}" wide`
    if (height) return `${label}: ${height}" high`

    return `${label}: dimensions not specified`
  })

  return dimensions.length
    ? dimensions.join('  •  ')
    : 'Individual dimensions not specified'
}

export default function EstimatePDF({
  estimateNumber,
  estimateDate,
  customer,
  project,
  products,
  windowCount,
  doorCount,
  retailPrice,
  discountTotal,
  discountPercentage,
  projectTotal,
}: EstimatePDFProps) {
  return (
    <Document
      title={`Story Windows & Doors Estimate ${estimateNumber}`}
      author="Story Windows & Doors"
      subject="Window and door project estimate"
      creator="Story Windows & Doors"
    >
      <Page size="LETTER" style={styles.page}>
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Image src={storyLogo} style={styles.logo} />

            <View style={styles.customerBlock}>
              <View style={styles.customerLine}>
                <Text style={styles.customerLabel}>
                  CUSTOMER:
                </Text>
                <Text style={styles.customerValue}>
                  {customer.name}
                </Text>
              </View>

              <View style={styles.customerLine}>
                <Text style={styles.customerLabel}>
                  ADDRESS:
                </Text>
                <Text style={styles.customerValue}>
                  {project.address}
                </Text>
              </View>

              <View style={styles.customerLine}>
                <Text style={styles.customerLabel}>
                  PHONE:
                </Text>
                <Text style={styles.customerValue}>
                  {customer.phone || '—'}
                </Text>
              </View>

              <View style={styles.customerLine}>
                <Text style={styles.customerLabel}>
                  EMAIL:
                </Text>
                <Text style={styles.customerValue}>
                  {customer.email || '—'}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.headerRight}>
            <View style={styles.companyInfo}>
              <Text style={styles.companyDataLine}>
                2005 Murcott Dr F
              </Text>
              <Text style={styles.companyDataLine}>
                St Cloud, FL 34771
              </Text>
              <Text style={styles.companyDataLine}>
                407-279-6536
              </Text>
              <Text style={styles.companyDataLine}>
                Customers@storywindows.com
              </Text>
            </View>

            <View style={styles.estimateMetaBlock}>
              <View style={styles.estimateMetaLine}>
                <Text style={styles.estimateMetaLabel}>
                  DATE:
                </Text>
                <Text style={styles.estimateMetaValue}>
                  {estimateDate}
                </Text>
              </View>

              <View style={styles.estimateMetaLine}>
                <Text style={styles.estimateMetaLabel}>
                  ESTIMATE #:
                </Text>
                <Text style={styles.estimateMetaValue}>
                  {estimateNumber}
                </Text>
              </View>
            </View>
          </View>
        </View>


        <View style={styles.sectionHeading} wrap={false}>
          <Text style={styles.sectionTitle}>
            PROJECT WINDOWS &amp; DOORS
          </Text>
          <Text style={styles.sectionCaption}>
            {products.length} OPENINGS
          </Text>
        </View>

        {products.map((product) => {
          const details = productDetails(product)

          const productNotes = (product.specs ?? [])
            .map((item) => item.notes?.trim())
            .filter((note): note is string => Boolean(note))
            .filter(
              (note, index, notes) =>
                notes.indexOf(note) === index,
            )

          const leftDetails = details.filter(
            (_, index) => index % 2 === 0,
          )

          const rightDetails = details.filter(
            (_, index) => index % 2 === 1,
          )



          return (
            <View
              key={product.id}
              style={styles.estimateCard}
              wrap={false}
            >
              <View style={styles.cardHeader} wrap={false}>
                <View style={styles.cardHeaderLeft}>
                  <Text style={styles.cardEyebrow}>
                    OPENING {product.openingNumber}
                    {'  •  '}
                    {(product.location || 'LOCATION NOT SPECIFIED').toUpperCase()}
                  </Text>

                  <Text style={styles.cardTitle}>
                    {product.category}
                    {product.isMulled ? ` — ${product.unitCount || product.specs?.length || 2} Windows Mulled` : ''}
                  </Text>

                  <Text style={styles.cardSubtitle}>
                    {estimateDimensions(product)}
                    {'  •  '}
                    {product.impact ? 'Impact' : 'Non-Impact'}

                  </Text>
                </View>

                <View style={styles.cardHeaderRight}>
                  <Text style={styles.cardPriceLabel}>
                    PROJECT PRICE
                  </Text>
                  <Text style={styles.cardPrice}>
                    {money(product.promotionalPrice)}
                  </Text>
                </View>
              </View>

              <View style={styles.cardBody} wrap={false}>
                <View style={styles.cardImageArea}>
                  <Image
                    src={product.image ?? getProductImage(product.category)}
                    style={styles.cardImage}
                  />

                  {product.isMulled && (
                    <Text style={styles.cardMulled}>
                      {product.unitCount || product.specs?.length || 1}
                      {' WINDOWS MULLED'}
                    </Text>
                  )}
                </View>

                <View style={styles.cardSpecsArea}>
                  <Text style={styles.cardSpecsHeading}>
                    WINDOW DETAILS
                  </Text>

                  <View style={styles.cardSpecsColumns}>
                    <View style={styles.cardSpecsColumn}>
                      {leftDetails.map((detail, index) => (
                        <Text
                          key={`left-${index}`}
                          style={styles.cardSpecLine}
                        >
                          {detail}
                        </Text>
                      ))}
                    </View>

                    <View style={styles.cardSpecsColumn}>
                      {rightDetails.map((detail, index) => (
                        <Text
                          key={`right-${index}`}
                          style={styles.cardSpecLine}
                        >
                          {detail}
                        </Text>
                      ))}
                    </View>
                  </View>
                </View>
              </View>

              {productNotes.length > 0 && (
                <View style={styles.cardNotes} wrap={false}>
                  <Text style={styles.cardNotesTitle}>
                    SPECIAL INSTRUCTIONS / NOTES
                  </Text>

                  {productNotes.map((note, index) => (
                    <Text
                      key={`note-${index}`}
                      style={styles.cardNotesBody}
                    >
                      {note}
                    </Text>
                  ))}
                </View>
              )}

              {product.savings > 0.005 && (
                <View
                  style={styles.cardPriceFooter}
                  wrap={false}
                >
                  <Text style={styles.cardRetail}>
                    Retail: {money(product.price)}
                  </Text>

                  <Text style={styles.cardSavings}>
                    YOU SAVE: {money(product.savings)}
                  </Text>
                </View>
              )}
            </View>
          )
        })}

        <View style={styles.summary} wrap={false}>
          <View style={styles.summaryCounts}>
            <View style={styles.summaryCountRow}>
              <Text style={styles.summaryCountLabel}>
                WINDOWS:
              </Text>
              <Text>{windowCount}</Text>
            </View>

            <View style={styles.summaryCountRow}>
              <Text style={styles.summaryCountLabel}>
                DOORS:
              </Text>
              <Text>{doorCount}</Text>
            </View>
          </View>

          <View style={styles.summaryTotals}>
            <View style={styles.summaryTotalRow}>
              <Text style={styles.summaryTotalLabel}>
                RETAIL TOTAL:
              </Text>
              <Text style={styles.bold}>
                {money(retailPrice)}
              </Text>
            </View>

            {discountTotal > 0.005 && (
              <View style={styles.summaryTotalRow}>
                <Text style={styles.summaryTotalLabel}>
                  DISCOUNT TOTAL:
                </Text>

                <Text style={styles.greenValue}>
                  {money(discountTotal)}
                </Text>
              </View>
            )}

            <View style={styles.summaryTotalRow}>
              <Text style={styles.projectTotal}>
                PROJECT TOTAL:
              </Text>
              <Text style={styles.projectTotal}>
                {money(projectTotal)}
              </Text>
            </View>

            {discountTotal > 0.005 && (
              <Text style={{ marginTop: 3, fontSize: 6.5 }}>
                Effective savings: {discountPercentage.toFixed(2)}%
              </Text>
            )}
          </View>
        </View>

        <Text style={styles.termsHeader} minPresenceAhead={260}>
          TERMS &amp; CONDITIONS
        </Text>

        <View style={styles.termsLayout} wrap={false}>
          <View style={styles.termsColumn}>
            <View style={styles.termBlock}>
              <Text style={styles.termTitle}>
                Estimate Validity
              </Text>
              <Text style={styles.termBody}>
                This proposal is valid for 60 days from the
                date of issue.
              </Text>
            </View>

            <View style={styles.termBlock}>
              <Text style={styles.termTitle}>
                Payment Terms
              </Text>
              <Text style={styles.termBody}>
                Cash payment: 50% deposit upon contract
                signing and 50% upon substantial completion.
                Financing options are available through our
                approved financing partners, subject to
                credit approval.
              </Text>
            </View>

            <View style={styles.termBlock}>
              <Text style={styles.termTitle}>
                Measurements
              </Text>
              <Text style={styles.termBody}>
                Final measurements will be verified by
                Story Windows & Doors prior to manufacturing. Any required
                adjustments will be discussed with the
                customer before production.
              </Text>
            </View>

            <View style={styles.termBlock}>
              <Text style={styles.termTitle}>
                Production &amp; Installation
              </Text>
              <Text style={styles.termBody}>
                Estimated production and installation times
                may vary depending on product availability,
                custom orders, weather conditions, and
                manufacturer lead times.
              </Text>
            </View>

            <View style={styles.termBlock}>
              <Text style={styles.termTitle}>
                Permits
              </Text>
              <Text style={styles.termBody}>
                Permit fees are included unless otherwise
                stated in this proposal.
              </Text>
            </View>
          </View>

          <View style={styles.termsColumn}>
            <View style={styles.salesCard} wrap={false}>
              <View style={styles.salesRow}>
                <Text style={styles.salesLabel}>
                  SALES REP:
                </Text>
                <Text>{project.salesperson || '—'}</Text>
              </View>

              <View style={styles.salesRow}>
                <Text style={styles.salesLabel}>
                  CUSTOMER:
                </Text>
                <Text>{customer.name}</Text>
              </View>

              <View style={styles.salesRow}>
                <Text style={styles.salesLabel}>
                  PHONE:
                </Text>
                <Text>{customer.phone || '—'}</Text>
              </View>

              <View style={styles.salesRow}>
                <Text style={styles.salesLabel}>
                  EMAIL:
                </Text>
                <Text>{customer.email || '—'}</Text>
              </View>
            </View>

            <View style={styles.termBlock}>
              <Text style={styles.termTitle}>
                Warranty
              </Text>
              <Text style={styles.termBody}>
                Products and installation are covered under
                the applicable manufacturer's warranty and
                Story Windows & Doors workmanship warranty.
              </Text>
            </View>

            <View style={styles.termBlock}>
              <Text style={styles.termTitle}>
                Change Orders
              </Text>
              <Text style={styles.termBody}>
                Any modifications requested after contract
                approval may result in additional charges
                and/or schedule changes.
              </Text>
            </View>

            <View style={styles.termBlock}>
              <Text style={styles.termTitle}>
                Cancellation
              </Text>
              <Text style={styles.termBody}>
                If this agreement qualifies for a
                cancellation period under applicable Florida
                law, the customer may cancel this contract
                within three (3) business days of signing,
                without penalty. After that period, a 35%
                cancellation fee will apply. If the products
                have entered manufacturing or production, a
                60% cancellation fee will apply due to custom
                manufacturing and production costs.
              </Text>
            </View>

          </View>
        </View>

        <View style={styles.footer} fixed>
          <Text>Story Windows &amp; Doors</Text>
          <Text>
            {estimateNumber}
          </Text>
          <Text
            render={({ pageNumber, totalPages }) =>
              `Page ${pageNumber} of ${totalPages}`
            }
          />
        </View>
      </Page>
    </Document>
  )
}
