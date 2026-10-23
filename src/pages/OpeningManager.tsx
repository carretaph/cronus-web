// CRONUS_SH_REMOVE_OLD_PREVIEW_V1
// CRONUS_SH_PRICE_ENGINE_V2
// CRONUS_SH_PRICE_ENGINE_V1
// CRONUS_SH_DESIGNER_MATCH_DH_V1
import MulledDoubleHungPreview from '../components/MulledDoubleHungPreview'
import MulledSingleHungPreview from '../components/MulledSingleHungPreview'
import MulledCasementPreview from '../components/MulledCasementPreview'
import { useEffect, useMemo, useState } from 'react'
import type { ChangeEvent } from 'react'
import { Link } from 'react-router-dom'
import PhotographicSlidingGlassDoor from '../components/PhotographicSlidingGlassDoor'
import PhotographicSingleHungWindow from '../components/PhotographicSingleHungWindow'
import PhotographicHorizontalSliderWindow from '../components/PhotographicHorizontalSliderWindow'
import CasementThumbnail from '../components/CasementThumbnail'
import TripleGliderThumbnail from '../components/TripleGliderThumbnail'
import PhotographicTripleGliderWindow from '../components/PhotographicTripleGliderWindow'
import CasementQuotePreview from '../components/CasementQuotePreview'
import PhotographicDoubleHungWindow from '../components/PhotographicDoubleHungWindow' // DOUBLE_HUNG_PHOTO_PREVIEW_V2
import SlidingDoorThumbnail from '../components/SlidingDoorThumbnail'
import HorizontalSliderThumbnail from '../components/HorizontalSliderThumbnail'
import MulledWindowThumbnail from '../components/MulledWindowThumbnail'
import DualHungThumbnail from '../components/DualHungThumbnail' // DOUBLE_HUNG_DYNAMIC_V3

import doubleHungHouseImage from '../assets/windows/double-hung-house.png'
import doubleHungMulled2Image from '../assets/windows/double-hung-2units.png'
import doubleHungMulled3Image from '../assets/windows/double-hung-3units.png'
import slidingMulled2Image from '../assets/windows/sliding-2units.png'
import slidingMulled3Image from '../assets/windows/sliding-3units.png'
import specialtyHouseImage from '../assets/windows/specialty-house.png'
import equalLegArchImage from '../assets/windows/specialty/equal-leg-arch.png'
import springlineImage from '../assets/windows/specialty/springline.png'
import unequalLegArchLeftImage from '../assets/windows/specialty/unequal-leg-arch-left.png'
import unequalLegArchRightImage from '../assets/windows/specialty/unequal-leg-arch-right.png'

import trapezoidImage from '../assets/windows/specialty/trapezoid.png'
import rightTriangleLeftImage from '../assets/windows/specialty/right-triangle-left.png'
import rightTriangleRightImage from '../assets/windows/specialty/right-triangle-right.png'
import triangleImage from '../assets/windows/specialty/triangle.png'

import octagonImage from '../assets/windows/specialty/octagon.png'
import hexagonImage from '../assets/windows/specialty/hexagon.png'

import circleImage from '../assets/windows/specialty/circle.png'

import peakPentagonImage from '../assets/windows/specialty/peak-pentagon.png'
import pentagonImage from '../assets/windows/specialty/pentagon.png'

import circleTopImage from '../assets/windows/specialty/circle-top.png'
import chordImage from '../assets/windows/specialty/chord.png'
import quarterCircleLeftImage from '../assets/windows/specialty/quarter-circle-left.png'
import quarterCircleRightImage from '../assets/windows/specialty/quarter-circle-right.png'
import awningHouseImage from '../assets/windows/awning-house.png'
import casementImage from '../assets/windows/casement.png'
import slidingImage from '../assets/windows/sliding.png'
import pictureImage from '../assets/windows/picture.png'
import casementPlygemImage from '../assets/windows/Plygem/casement.png'
import awningPlygemImage from '../assets/windows/Plygem/awning.png'
import picturePlygemImage from '../assets/windows/Plygem/picture.png'
import slidingGlassDoorImage from '../assets/doors/sliding-glass-door.png'
import frenchDoorImage from '../assets/doors/french-door.png'
import entryDoorImage from '../assets/doors/entry-door.png'
import { calculateCoreProductPrice } from '../services/pricingService'
import {
  getProductPrices,
  type ApiProductPrice,
} from '../services/pricingApi'

type ProductCategory =
  | 'Single Hung'
  | 'Double Hung'
  | 'Sliding Window'
  | 'Picture Window'
  | 'Casement'
  | 'Awning'
  | 'Sliding Glass Door'
  | 'French Door'
  | 'Entry Door'
  | 'Transom'
  | 'Shape'

type GlassType =
  | 'Clear'
  | 'Low-E'
  | 'Tinted'
  | 'Laminated'
  | 'Other'

type ColorOption =
  | 'White'
  | 'Bronze'
  | 'Black'
  | 'Almond'
  | 'Custom'

type YesNoOption = 'Yes' | 'No'

type SwingDirection =
  | 'In Swing'
  | 'Out Swing'
  | 'Not Applicable'

type DoorHanding =
  | 'Left Hand'
  | 'Right Hand'
  | 'Left Hand Reverse'
  | 'Right Hand Reverse'
  | 'Not Applicable'

type SillOption =
  | 'Standard'
  | 'Low Profile'
  | 'ADA'
  | 'Bronze'
  | 'Custom'

type HardwareFinish =
  | 'White'
  | 'Black'
  | 'Bronze'
  | 'Satin Nickel'
  | 'Oil-Rubbed Bronze'
  | 'Custom'

type OpeningProduct = {
  productLine?: string
  catalogProductId?: string
  id: string
  label: string
  position: string
  supplier: string
  manufacturer: string
  material: string
  productCategory: ProductCategory
  configuration: string
  series: string
  model: string
  width: string
  height: string
  color: ColorOption
  interiorColor?: ColorOption
  exteriorColor?: ColorOption
  glassType: GlassType
  tinted: YesNoOption
  privacyGlass: YesNoOption
  tempered: YesNoOption
  grids: YesNoOption
  gridPattern: string
  screen: YesNoOption
  swingDirection: SwingDirection
  doorHanding: DoorHanding
  sill: SillOption
  handleSet: string
  lockset: string
  hardwareFinish: HardwareFinish
  openingDirection?: string
  pgtDoorSeries?: string
  hardwareStyle?: string
  trackSystem?: number
  installation: string
  notes: string
  privacyGlassPattern?: string
  glassConstruction?: string
  gasFill?: string
  lowECoating?: string
}

export type Opening = {
  id: string
  floor: number
  sequence: number
  openingNumber: string
  location: string
  locationDetail: string
  isMulled: boolean
  alignment?: 'Top' | 'Bottom'
  unitCount: number
  impact: boolean
  isActive?: boolean
  mullionCharge: number
  openingPrice?: number
  products: OpeningProduct[]
  interiorPhotos: string[]
  exteriorPhotos: string[]
}

type ProductPriceBreakdown = {
  squareFeet: number
  ratePerSquareFoot: number
  basePrice: number
  impact: number
  tempered: number
  tinted: number
  privacyGlass: number
  grids: number
  color: number
  screenAdjustment: number
  installation: number
  total: number
}

type OpeningPriceBreakdown = {
  products: ProductPriceBreakdown[]
  productsTotal: number
  mullionCharge: number
  total: number
}

type NewOpeningForm = {
  floor: number
  location: string
  locationDetail: string
  isMulled: boolean
  unitCount: number
  impact: boolean
}

const productConfigurationOptions: Partial<
  Record<ProductCategory, string[]>
> = {
  'Sliding Window': [
    'Standard',
    'XO',
    'OX',
    'XOX 1:1:1',
    'XOX 1:2:1',
  ],
  Casement: ['Left Hinge', 'Right Hinge'],
  'Sliding Glass Door': [
    '2 Panels',
    '3 Panels',
    '4 Panels',
    'XO',
      'OX',
      'XX',
      'OXO',
      'XOO',
      'OOX',
      'XXO',
      'OXX',
      'XXX',
      'OXXO',
      'XXXX',
      'OXXX',
      'XXXO',
    ],
  'French Door': [
    '1 Panel',
    '2 Panels',
  ],
  'Entry Door': [
    '1 Panel',
    '2 Panels',
    '1 Panel + 1 Sidelight',
    '1 Panel + 2 Sidelights',
  ],
}

const doubleHungImageFiles = import.meta.glob(
  '../assets/windows/double-hung*.png',
  {
    eager: true,
    query: '?url',
    import: 'default',
  },
) as Record<string, string>

function getDoubleHungImage(
  products: OpeningProduct[],
  unitCount: number,
): string | null {
  if (
    products.length === 0 ||
    !products.every(
      (product) => product.productCategory === 'Double Hung',
    )
  ) {
    return null
  }

  const first = products[0]

  if (
    !products.every(
      (product) =>
        product.color === first.color &&
        product.grids === first.grids &&
        (
          product.grids !== 'Yes' ||
          product.gridPattern === first.gridPattern
        ),
    )
  ) {
    return null
  }

  if (first.color !== 'White' && first.color !== 'Black') {
    return null
  }

  const pattern =
    first.grids === 'Yes'
      ? first.gridPattern.replace(/\s+/g, '').toLowerCase()
      : ''

  if (
    first.grids === 'Yes' &&
    !['2x2', '2x3', '3x2', '3x3'].includes(pattern)
  ) {
    return null
  }

  const prefix =
    unitCount === 2
      ? 'double-hung-2units'
      : unitCount === 3
        ? 'double-hung-3units'
        : 'double-hung'

  const suffix = [
    first.color.toLowerCase(),
    pattern,
  ].filter(Boolean).join('-')

  const filename = `${prefix}-${suffix}.png`
  const assetPath = `../assets/windows/${filename}`

  const colorFallback =
    first.color === 'White'
      ? unitCount === 2
        ? doubleHungMulled2Image
        : unitCount === 3
          ? doubleHungMulled3Image
          : doubleHungHouseImage
      : doubleHungImageFiles[
          `../assets/windows/${prefix}-black.png`
        ]

  return (
    doubleHungImageFiles[assetPath] ??
    colorFallback ??
    null
  )
}

const productImages: Record<ProductCategory, string> = {
  'Single Hung': doubleHungHouseImage,
  'Double Hung': doubleHungHouseImage,
  'Sliding Window': slidingImage,
  'Picture Window': picturePlygemImage,
  Casement: casementPlygemImage,
  Awning: awningPlygemImage,
  'Sliding Glass Door': slidingGlassDoorImage,
  'French Door': frenchDoorImage,
  'Entry Door': entryDoorImage,
  Transom: pictureImage,
  Shape: specialtyHouseImage,
}

const specialtyProductImages: Record<string, string> = {
  'Equal Leg Arch': equalLegArchImage,
  'Springline': springlineImage,
  'Unequal Leg Arch - Left': unequalLegArchLeftImage,
  'Unequal Leg Arch - Right': unequalLegArchRightImage,
  'Trapezoid': trapezoidImage,
  'Right Triangle - Left': rightTriangleLeftImage,
  'Right Triangle - Right': rightTriangleRightImage,
  'Triangle': triangleImage,
  'Octagon': octagonImage,
  'Hexagon': hexagonImage,
  'Circle': circleImage,
  'Peak Pentagon': peakPentagonImage,
  'Pentagon': pentagonImage,
  'Circle Top': circleTopImage,
  'Chord': chordImage,
  'Quarter Circle - Left': quarterCircleLeftImage,
  'Quarter Circle - Right': quarterCircleRightImage,
}


function getProductImage(product: OpeningProduct) {
  if (product.productCategory === 'Shape') {
    return (
      specialtyProductImages[product.configuration] ??
      specialtyHouseImage
    )
  }

  if (product.productCategory === 'Double Hung') {
    return (
      getDoubleHungImage([product], 1) ??
      productImages[product.productCategory]
    )
  }

  return productImages[product.productCategory]
}

const locationOptions = [
  'Front Entry',
  'Living Room',
  'Kitchen',
  'Dining Room',
  'Bedroom',
  'Bathroom',
  'Garage',
  'Hallway',
  'Patio',
  'Other',
]







const doorProductCategories: ProductCategory[] = [
  'Sliding Glass Door',
  'French Door',
  'Entry Door',
]

function isWindowProduct(productCategory: ProductCategory) {
  return !doorProductCategories.includes(productCategory)
}

function calculateProductPrice(
  product: OpeningProduct,
  impact: boolean,
): ProductPriceBreakdown {
  const windowProduct = isWindowProduct(
    product.productCategory,
  )

  const calculatedPrice =
    calculateCoreProductPrice({
      width: product.width,
      height: product.height,
      productCategory:
        product.productCategory,
      configuration:
        product.configuration,
      isDoor: !windowProduct,
      impact: Boolean(impact),
      tempered: product.tempered === 'Yes',
      tinted: product.tinted === 'Yes',
      privacyGlass:
        product.privacyGlass === 'Yes',
      grids: product.grids === 'Yes',
      color: product.color,
      screen: product.screen !== 'No',
    })

  return {
    squareFeet:
      calculatedPrice.squareFeet,
    ratePerSquareFoot:
      calculatedPrice.ratePerSquareFoot,
    basePrice:
      calculatedPrice.basePrice,
    impact:
      calculatedPrice.impactPrice,
    tempered:
      calculatedPrice.temperedPrice,
    tinted:
      calculatedPrice.tintedPrice,
    privacyGlass:
      calculatedPrice.privacyGlassPrice,
    grids:
      calculatedPrice.gridsPrice,
    color:
      calculatedPrice.colorPrice,
    screenAdjustment:
      calculatedPrice.screenAdjustment,
    installation:
      calculatedPrice.installationPrice,
    total:
      calculatedPrice.total,
  }
}

function calculateOpeningPrice(
  opening: Opening,
): OpeningPriceBreakdown {
  const products = opening.products.map((product) =>
    calculateProductPrice(product, opening.impact),
  )

  const productsTotal = products.reduce(
    (total, product) => total + product.total,
    0,
  )

  return {
    products,
    productsTotal,
    mullionCharge: opening.mullionCharge,
    total: productsTotal + opening.mullionCharge,
  }
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  }).format(value)
}

const quoteDraftStorageKey = 'cronus_quote_draft_v1'

type StoredQuoteDraft = {
  openings: Opening[]
  savedAt: string
}

function loadQuoteDraft(): Opening[] {
  try {
    const storedDraft = localStorage.getItem(
      quoteDraftStorageKey,
    )

    if (!storedDraft) {
      return []
    }

    const parsedDraft = JSON.parse(
      storedDraft,
    ) as StoredQuoteDraft

    return Array.isArray(parsedDraft.openings)
      ? parsedDraft.openings
      : []
  } catch {
    return []
  }
}

function writeQuoteDraft(openings: Opening[]) {
  const draft: StoredQuoteDraft = {
    openings,
    savedAt: new Date().toISOString(),
  }

  localStorage.setItem(
    quoteDraftStorageKey,
    JSON.stringify(draft),
  )
}

type OpeningManagerProps = {
  embedded?: boolean
  initialOpenings?: Opening[]
  onOpeningsChange?: React.Dispatch<React.SetStateAction<Opening[]>>
  onSaveQuote?: React.Dispatch<React.SetStateAction<Opening[]>>
}

export default function OpeningManager({
  embedded = false,
  initialOpenings,
  onOpeningsChange,
  onSaveQuote,
}: OpeningManagerProps) {
  const [openings, setOpenings] = useState<Opening[]>(() =>
    initialOpenings ?? loadQuoteDraft(),
  )

  const [pricingProducts, setPricingProducts] =
    useState<ApiProductPrice[]>([])

  const [selectedOpeningId, setSelectedOpeningId] =
    useState<string | null>(null)

  const [showPricing, setShowPricing] = useState(false)
  const [isProductSelectorOpen, setIsProductSelectorOpen] =
    useState(false)

  const [saveStatus, setSaveStatus] = useState<
    'saved' | 'saving'
  >('saved')

  const [form, setForm] = useState<NewOpeningForm>({
    floor: 1,
    location: 'Front Entry',
    locationDetail: '',
    isMulled: false,
    unitCount: 1,
    impact: false,
  })

  useEffect(() => {
    async function loadPricingProducts() {
      try {
        const products =
          await getProductPrices()

        setPricingProducts(products)

        console.log(
          'Pricing products loaded:',
          products.length,
        )
      } catch (error) {
        console.error(
          'Unable to load pricing products:',
          error,
        )
      }
    }

    loadPricingProducts()
  }, [])

  useEffect(() => {
    onOpeningsChange?.(openings)
  }, [openings, onOpeningsChange])

  useEffect(() => {
    if (!embedded) return

    setOpenings(initialOpenings ?? [])
  }, [embedded, initialOpenings])

  useEffect(() => {
    if (embedded) {
      setSaveStatus('saved')
      return
    }

    setSaveStatus('saving')

    const saveTimer = window.setTimeout(() => {
      writeQuoteDraft(openings)
      setSaveStatus('saved')
    }, 300)

    return () => {
      window.clearTimeout(saveTimer)
    }
  }, [embedded, openings])

  function saveQuoteDraft() {
    if (embedded) {
      onSaveQuote?.(openings)
      onOpeningsChange?.(openings)
      setSaveStatus('saved')
      return
    }

    writeQuoteDraft(openings)
    setSaveStatus('saved')
  }

  const floors = useMemo(() => {
    const floorNumbers = openings.map(
      (opening) => opening.floor,
    )

    return Array.from(new Set(floorNumbers)).sort(
      (a, b) => a - b,
    )
  }, [openings])

  const activeOpenings = openings.filter(
    (opening) => opening.isActive !== false,
  )

  const totalProducts = activeOpenings.reduce(
    (total, opening) =>
      total + opening.products.length,
    0,
  )

  const totalMullionCharges = activeOpenings.reduce(
    (total, opening) =>
      total + opening.mullionCharge,
    0,
  )

  const openingPrices = useMemo(
    () =>
      new Map(
        activeOpenings.map((opening) => [
          opening.id,
          calculateOpeningPrice(opening),
        ]),
      ),
    [activeOpenings],
  )

  const estimatedProjectTotal = Array.from(
    openingPrices.values(),
  ).reduce(
    (total, openingPrice) =>
      total + openingPrice.total,
    0,
  )


  function getNextSequence() {
    if (openings.length === 0) {
      return 1
    }

    return (
      Math.max(
        ...openings.map(
          (opening) => opening.sequence,
        ),
      ) + 1
    )
  }

  function calculateMullionCharge(
    isMulled: boolean,
    unitCount: number,
    impact: boolean,
  ) {
    if (!isMulled || !impact) {
      return 0
    }

    if (unitCount === 2) {
      return 250
    }

    if (unitCount >= 3) {
      return 450
    }

    return 0
  }

  function createEmptyProduct(
    label: string,
    position: string,
    productCategory: ProductCategory = 'Single Hung',
  ): OpeningProduct {
    return {
      id: crypto.randomUUID(),
      label,
      position,
      supplier: 'GL',
      manufacturer: 'Ply Gem',
      material: 'Vinyl',
      productCategory,
      configuration: 'Standard',
      series: '',
      model: '',
      width: '',
      height: '',
      color: 'White',
      glassType: 'Clear',
      tinted: 'No',
      privacyGlass: 'No',
      tempered: 'No',
      grids: 'No',
      gridPattern: '',
      screen: 'Yes',
      swingDirection: 'Not Applicable',
      doorHanding: 'Not Applicable',
      sill: 'Standard',
      handleSet: '',
      lockset: '',
      hardwareFinish: 'Satin Nickel',
      installation: '',
      notes: '',
    }
  }

  function createProducts(
    openingNumber: string,
    unitCount: number,
    isMulled: boolean,
    productCategory: ProductCategory = 'Single Hung',
  ): OpeningProduct[] {
    if (!isMulled) {
      return [
        createEmptyProduct(
          openingNumber,
          'Single unit',
          productCategory,
        ),
      ]
    }

    return Array.from(
      { length: unitCount },
      (_, index) => {
        const letter = String.fromCharCode(65 + index)

        return createEmptyProduct(
          `${openingNumber}${letter}`,
          getExteriorPosition(index, unitCount),
          productCategory,
        )
      },
    )
  }

  function handleCreateOpening(
    productCategory: ProductCategory = 'Single Hung',
    impact = form.impact,
    configuration = 'Standard',
  ) {
    if (!form.location.trim()) {
      return
    }

    const sequence = getNextSequence()
    const openingNumber = String(
      form.floor * 100 + sequence,
    )

    const unitCount = form.isMulled
      ? Math.max(2, form.unitCount)
      : 1

    const newOpening: Opening = {
      id: crypto.randomUUID(),
      floor: form.floor,
      sequence,
      openingNumber,
      location: form.location.trim(),
      locationDetail: form.locationDetail.trim(),
      isMulled: form.isMulled,
      unitCount,
      impact,
      isActive: true,
      mullionCharge: calculateMullionCharge(
        form.isMulled,
        unitCount,
        impact,
      ),
      products: createProducts(
        openingNumber,
        unitCount,
        form.isMulled,
        productCategory,
      ).map((product) => ({
        ...product,
        configuration,
      })),
      interiorPhotos: [],
      exteriorPhotos: [],
    }

    setOpenings((currentOpenings) => [
      ...currentOpenings,
      newOpening,
    ])

    setSelectedOpeningId(newOpening.id)
    setIsProductSelectorOpen(false)

    setForm((currentForm) => ({
      ...currentForm,
      locationDetail: '',
      isMulled: false,
      unitCount: 1,
      impact: false,
    }))
  }

  function handleToggleOpeningActive(openingId: string) {
    setOpenings((currentOpenings) =>
      currentOpenings.map((opening) =>
        opening.id === openingId
          ? {
              ...opening,
              isActive: opening.isActive === false,
            }
          : opening,
      ),
    )
  }

  function handleDeleteOpening(openingId: string) {
    setOpenings((currentOpenings) =>
      currentOpenings.filter(
        (opening) => opening.id !== openingId,
      ),
    )

    if (selectedOpeningId === openingId) {
      setSelectedOpeningId(null)
    }
  }


  function updateOpeningFloor(openingId: string, floor: number) {
    setOpenings((currentOpenings) => {
      const target = currentOpenings.find(
        opening => opening.id === openingId
      )

      if (!target || target.floor === floor) {
        return currentOpenings
      }

      const nextNumber = String(floor * 100 + target.sequence)

      if (currentOpenings.some(
        opening =>
          opening.id !== openingId &&
          opening.openingNumber === nextNumber
      )) {
        window.alert(
          `Opening ${nextNumber} already exists. Choose another floor.`
        )
        return currentOpenings
      }

      return currentOpenings.map(opening => {
        if (opening.id !== openingId) {
          return opening
        }

        return {
          ...opening,
          floor,
          openingNumber: nextNumber,
          products: opening.products.map((product, index) => ({
            ...product,
            label: opening.isMulled
              ? `${nextNumber}${String.fromCharCode(65 + index)}`
              : nextNumber,
          })),
        }
      })
    })
  }

  function updateOpeningConfiguration(
    openingId: string,
    updates: Partial<
      Pick<
        Opening,
        | 'location'
        | 'locationDetail'
        | 'isMulled'
        | 'unitCount'
        | 'impact'
      >
    >,
  ) {
    setOpenings((currentOpenings) =>
      currentOpenings.map((opening) => {
        if (opening.id !== openingId) {
          return opening
        }

        const nextIsMulled =
          updates.isMulled ?? opening.isMulled
        const nextImpact =
          updates.impact ?? opening.impact

        let nextUnitCount =
          updates.unitCount ?? opening.unitCount

        if (!nextIsMulled) {
          nextUnitCount = 1
        } else {
          nextUnitCount = Math.min(3, Math.max(2, nextUnitCount))
        }

        let nextProducts = opening.products

        if (!nextIsMulled) {
          const firstProduct =
            opening.products[0] ??
            createEmptyProduct(
              opening.openingNumber,
              'Single unit',
            )

          nextProducts = [
            {
              ...firstProduct,
              label: opening.openingNumber,
              position: 'Single unit',
            },
          ]
        } else {
          nextProducts = Array.from(
            { length: nextUnitCount },
            (_, index) => {
              const existingProduct =
                opening.products[index]
              const letter = String.fromCharCode(
                65 + index,
              )

              if (existingProduct) {
                return {
                  ...existingProduct,
                  label: `${opening.openingNumber}${letter}`,
                  position: getExteriorPosition(
                    index,
                    nextUnitCount,
                  ),
                }
              }

              const firstProduct =
                opening.products[0] ??
                createEmptyProduct(
                  opening.openingNumber,
                  'Single unit',
                )

              return {
                ...firstProduct,
                id: crypto.randomUUID(),
                label: `${opening.openingNumber}${letter}`,
                position: getExteriorPosition(
                  index,
                  nextUnitCount,
                ),
              }
            },
          )
        }

        return {
          ...opening,
          ...updates,
          isMulled: nextIsMulled,
          unitCount: nextUnitCount,
          impact: nextImpact,
          mullionCharge: calculateMullionCharge(
            nextIsMulled,
            nextUnitCount,
            nextImpact,
          ),
          products: nextProducts,
        }
      }),
    )
  }

  function updateProductField<
    Field extends keyof OpeningProduct,
  >(
    openingId: string,
    productId: string,
    field: Field,
    value: OpeningProduct[Field],
  ) {
    setOpenings((currentOpenings) =>
      currentOpenings.map((opening) => {
        if (opening.id !== openingId) {
          return opening
        }

        return {
          ...opening,
          products: opening.products.map(
            (product) =>
              product.id === productId
                ? field === 'productCategory'
                  ? {
                    ...product,
                    productCategory:
                      value as ProductCategory,
                    configuration:
                      productConfigurationOptions[
                      value as ProductCategory
                      ]?.[0] ?? 'Standard',
                    screen: isWindowProduct(
                      value as ProductCategory,
                    )
                      ? product.screen
                      : 'No',
                    swingDirection: isWindowProduct(
                      value as ProductCategory,
                    )
                      ? 'Not Applicable'
                      : product.swingDirection ===
                        'Not Applicable'
                        ? 'In Swing'
                        : product.swingDirection,
                    doorHanding: isWindowProduct(
                      value as ProductCategory,
                    )
                      ? 'Not Applicable'
                      : product.doorHanding ===
                        'Not Applicable'
                        ? 'Left Hand'
                        : product.doorHanding,
                  }
                  : {
                    ...product,
                    [field]: value,
                  }
                : product,
          ),
        }
      }),
    )
  }

  function handlePhotoUpload(
    openingId: string,
    photoType: 'interior' | 'exterior',
    event: ChangeEvent<HTMLInputElement>,
  ) {
    const files = Array.from(
      event.target.files ?? [],
    )

    if (files.length === 0) {
      return
    }

    const photoNames = files.map(
      (file) => file.name,
    )

    setOpenings((currentOpenings) =>
      currentOpenings.map((opening) => {
        if (opening.id !== openingId) {
          return opening
        }

        if (photoType === 'interior') {
          return {
            ...opening,
            interiorPhotos: [
              ...opening.interiorPhotos,
              ...photoNames,
            ],
          }
        }

        return {
          ...opening,
          exteriorPhotos: [
            ...opening.exteriorPhotos,
            ...photoNames,
          ],
        }
      }),
    )

    event.target.value = ''
  }

  function handleDuplicateOpening(opening: Opening) {
    const sequence = getNextSequence()
    const openingNumber = String(
      opening.floor * 100 + sequence,
    )

    const duplicatedOpening: Opening = {
      ...opening,
      id: crypto.randomUUID(),
      sequence,
      openingNumber,
      products: opening.products.map(
        (product, index) => ({
          ...product,
          id: crypto.randomUUID(),
          label: opening.isMulled
            ? `${openingNumber}${String.fromCharCode(
              65 + index,
            )}`
            : openingNumber,
        }),
      ),
      interiorPhotos: [],
      exteriorPhotos: [],
    }

    setOpenings((currentOpenings) => [
      ...currentOpenings,
      duplicatedOpening,
    ])
    setSelectedOpeningId(duplicatedOpening.id)
  }

  function isProductComplete(product: OpeningProduct) {
    return Boolean(
      product.productCategory &&
      product.width.trim() &&
      product.height.trim(),
    )
  }

  function isOpeningComplete(opening: Opening) {
    return opening.products.every(isProductComplete)
  }

  function getOpeningImage(opening: Opening) {
    const firstProduct = opening.products[0]

    if (!firstProduct) {
      return pictureImage
    }

    if (opening.isMulled) {
      const isHung =
        firstProduct.productCategory === 'Double Hung' ||
        firstProduct.productCategory === 'Single Hung'

      const isSliding =
        firstProduct.productCategory === 'Sliding Window'

      if (isHung && opening.unitCount === 2) {
        return (
          getDoubleHungImage(opening.products, 2) ??
          doubleHungMulled2Image
        )
      }

      if (isHung && opening.unitCount === 3) {
        return (
          getDoubleHungImage(opening.products, 3) ??
          doubleHungMulled3Image
        )
      }

      if (isSliding && opening.unitCount === 2) {
        return slidingMulled2Image
      }

      if (isSliding && opening.unitCount === 3) {
        return slidingMulled3Image
      }
    }

    return getProductImage(firstProduct)
  }

  function getOpeningSummary(opening: Opening) {
    const firstProduct = opening.products[0]

    if (opening.isMulled) {
      return `${opening.products.length}-unit mulled opening`
    }

    return firstProduct?.productCategory ?? 'Product pending'
  }

  function getOpeningDimensions(opening: Opening) {
    if (opening.products.length !== 1) {
      const measured = opening.products.filter(
        (product) =>
          product.width.trim() &&
          product.height.trim(),
      ).length

      return `${measured}/${opening.products.length} units measured`
    }

    const product = opening.products[0]

    if (!product?.width || !product?.height) {
      return 'Measurements pending'
    }

    return `${product.width} × ${product.height}`
  }

  const canCreateOpening =
    form.location.trim().length > 0

  return (
    <section className="px-5 py-9 sm:px-8 lg:px-10 xl:px-12">
      <div className="mx-auto max-w-[1500px]">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.28em] text-[#B59A68]">
              Quote Builder
            </p>

            <h1 className="mt-4 text-4xl font-extralight tracking-[-0.04em] text-[#555555] sm:text-5xl">
              Opening Manager
            </h1>

            <p className="mt-4 max-w-3xl text-base leading-7 text-[#888888]">
              Add each opening in measurement order and complete
              all product details without leaving this page.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-medium uppercase tracking-[0.12em] text-[#999999]">
              {saveStatus === 'saving'
                ? 'Saving...'
                : 'Saved'}
            </span>

            <button
              type="button"
              onClick={saveQuoteDraft}
              className="inline-flex h-12 items-center justify-center rounded-xl border border-[#D8D4CB] bg-white px-5 text-sm font-medium text-[#555555] transition hover:border-[#B59A68] hover:text-[#9A8258]"
            >
              Save quote
            </button>

            <button
              type="button"
              onClick={() =>
                setShowPricing(
                  (currentValue) => !currentValue,
                )
              }
              className="inline-flex h-12 items-center justify-center rounded-xl bg-[#222222] px-5 text-sm font-medium text-white transition hover:bg-[#B59A68]"
            >
              {showPricing
                ? 'Hide pricing'
                : 'Show pricing'}
            </button>

            <Link
              to="/portal/quotes/new"
              className="inline-flex h-12 items-center justify-center rounded-xl border border-[#D8D4CB] bg-white px-5 text-sm font-medium text-[#555555] transition hover:border-[#B59A68] hover:text-[#9A8258]"
            >
              Back to project
            </Link>
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          <SummaryCard
            title="Openings"
            value={String(openings.length)}
            description="Numbered openings"
          />

          <SummaryCard
            title="Products"
            value={String(totalProducts)}
            description="Windows and doors"
          />

          <SummaryCard
            title="Complete"
            value={String(
              openings.filter(isOpeningComplete).length,
            )}
            description="Ready for pricing"
          />

          <SummaryCard
            title={showPricing ? 'Estimated total' : 'Pricing'}
            value={
              showPricing
                ? formatCurrency(estimatedProjectTotal)
                : 'Hidden'
            }
            description={
              showPricing
                ? `Includes ${formatCurrency(
                  totalMullionCharges,
                )} in mullion charges`
                : 'Use Show pricing to display totals'
            }
          />
        </div>

        <div className="mt-7 grid grid-cols-1 gap-7">

          {/* CRONUS_SIMPLE_ADD_OPENING_V2 */}
          <section className="rounded-2xl border border-[#E8E5DE] bg-white px-5 py-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-[#444444]">
                  New Opening
                </h2>
                <p className="mt-1 text-xs text-[#888888]">
                  Select a product to create a new opening.
                </p>
              </div>

              <button
                type="button"
                disabled={!canCreateOpening}
                onClick={() => setIsProductSelectorOpen(true)}
                className="inline-flex h-10 items-center justify-center rounded-lg bg-[#222222] px-6 text-sm font-semibold text-white transition hover:bg-[#B59A68] disabled:bg-[#D8D5CE] disabled:text-[#A8A39A]"
              >
                + Add Opening
              </button>
            </div>
          </section>


          <section className="rounded-[24px] border border-[#E8E5DE] bg-white p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#B59A68]">
                  Measurement sequence
                </p>

                <h2 className="mt-3 text-2xl font-light text-[#444444]">
                  Project openings
                </h2>

                <p className="mt-2 text-sm leading-6 text-[#999999]">
                  Keep the project compact. Open only the row
                  you need to review or change.
                </p>
              </div>

              <span className="rounded-full bg-[#F3EFE6] px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] text-[#9A8258]">
                A = exterior left
              </span>
            </div>

            {openings.length === 0 ? (
              <div className="mt-8 flex min-h-[520px] items-center justify-center rounded-2xl border border-dashed border-[#D8D4CB] bg-[#FAF9F6] px-6 text-center">
                <div className="max-w-sm">
                  <p className="text-lg font-medium text-[#666666]">
                    No openings added
                  </p>

                  <p className="mt-3 text-sm leading-7 text-[#999999]">
                    Begin at the front entry and continue clockwise.
                    The first opening will be numbered 101.
                  </p>
                </div>
              </div>
            ) : (
              <div className="mt-8 space-y-7">
                {floors.map((floor) => {
                  const floorOpenings = openings.filter(
                    (opening) =>
                      opening.floor === floor,
                  )

                  return (
                    <div key={floor}>
                      <div className="mb-4 flex items-center gap-4">
                        <p className="text-sm font-medium uppercase tracking-[0.16em] text-[#777777]">
                          Floor {floor}
                        </p>

                        <div className="h-px flex-1 bg-[#ECE8DF]" />
                      </div>

                      <div className="space-y-3">
                        {floorOpenings.map((opening) => {
                          const isSelected =
                            opening.id ===
                            selectedOpeningId
                          const isActive =
                            opening.isActive !== false

                          return (
                            <article
                              key={opening.id}
                              className={`overflow-hidden rounded-2xl border transition ${
                                !isActive
                                  ? 'border-[#DDD9D0] bg-[#F5F4F1] opacity-60'
                                  : isSelected
                                    ? 'border-[#B59A68] bg-[#FCF9F2]'
                                    : 'border-[#E8E5DE] bg-white'
                              }`}
                            >
                              <div className="grid gap-4 p-5 lg:grid-cols-[auto_auto_1.35fr_1fr_auto] lg:items-center">
                                <div className="h-[100px] w-[144px] overflow-hidden rounded-xl border border-[#E4E0D7] bg-[#F7F7F5]">
                                  {/* OPENING_DYNAMIC_SGD_THUMBNAIL_V1 */}
                                    {opening.products.length === 1 &&
                                    opening.products[0]?.productCategory === 'Sliding Glass Door' ? (
                                      <SlidingDoorThumbnail
                                        configuration={opening.products[0].configuration}
                                        color={opening.products[0].color}
                                        grids={opening.products[0].grids}
                                        gridPattern={opening.products[0].gridPattern}
                                        width={opening.products[0].width}
                                        height={opening.products[0].height}

                hardwareStyle={opening.products[0].hardwareStyle || opening.products[0].handleSet || 'Raised'}
                hardwareFinish={opening.products[0].hardwareFinish || 'Satin Nickel'}

                openingDirection={opening.products[0].openingDirection || 'Slide Right'}
              />
                                    ) : opening.isMulled &&
                                      opening.products.length > 1 &&
                                      opening.products.every(product =>
                                        [
                                          'Double Hung',
                                          'Single Hung',
                                          'Sliding Window',
                                          'Casement',
                                          'Picture Window',
                                          'Awning',
                                        ].includes(product.productCategory)
                                      ) ? (
                                        <MulledWindowThumbnail
                                          products={opening.products}
                                          openingNumber={opening.openingNumber}
                    alignment={opening.alignment ?? 'Bottom'}
                                        />
                                      ) : opening.products.length === 1 &&
                                      opening.products[0]?.productCategory === 'Sliding Window' &&
                                      opening.products[0]?.configuration?.startsWith('XOX') &&
                                      !opening.isMulled ? (
                                        <TripleGliderThumbnail
                                          configuration={opening.products[0].configuration}
                                          color={opening.products[0].color}
                                          interiorColor={opening.products[0].interiorColor}
                                          exteriorColor={opening.products[0].exteriorColor}
                                          grids={opening.products[0].grids}
                                          gridPattern={opening.products[0].gridPattern}
                                          width={opening.products[0].width}
                                          height={opening.products[0].height}
                                        />
                                      ) : opening.products.length === 1 &&
                                      opening.products[0]?.productCategory === 'Sliding Window' &&
                                      !opening.isMulled ? (
                                        <HorizontalSliderThumbnail
                                          color={opening.products[0].color}
                                          interiorColor={opening.products[0].interiorColor}
                                          exteriorColor={opening.products[0].exteriorColor}
                                          grids={opening.products[0].grids}
                                          gridPattern={opening.products[0].gridPattern}
                                          width={opening.products[0].width}
                                          height={opening.products[0].height}
                                        />
                                      ) : opening.products.length === 1 &&
    opening.products[0]?.productCategory === 'Casement' &&
    !opening.isMulled ? (
      <CasementThumbnail
        configuration={opening.products[0].configuration}
        color={opening.products[0].color}
        interiorColor={opening.products[0].interiorColor}
        exteriorColor={opening.products[0].exteriorColor}
        grids={opening.products[0].grids}
        gridPattern={opening.products[0].gridPattern}
        width={opening.products[0].width}
        height={opening.products[0].height}
      />
    ) : opening.products.length === 1 && (opening.products[0]?.productCategory === 'Double Hung' || opening.products[0]?.productCategory === 'Single Hung') && !opening.isMulled ? (
<DualHungThumbnail productCategory={opening.products[0].productCategory as 'Single Hung' | 'Double Hung'} color={opening.products[0].color} interiorColor={opening.products[0].interiorColor} exteriorColor={opening.products[0].exteriorColor} grids={opening.products[0].grids} gridPattern={opening.products[0].gridPattern} width={opening.products[0].width} height={opening.products[0].height} />
) : (
<img
                                        src={getOpeningImage(opening)}
                                        alt={`${opening.products[0]?.productCategory ?? 'Window'} preview`}
                                        className="h-full w-full object-cover"
                                      />
                                    )}
                                </div>

                                <button
                                  type="button"
                                  onClick={() =>
                                    handleToggleOpeningActive(opening.id)
                                  }
                                  title={
                                    isActive
                                      ? 'Exclude opening from quote'
                                      : 'Include opening in quote'
                                  }
                                  className="flex items-center gap-2"
                                >
                                  <span
                                    className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                                      isActive
                                        ? 'border-[#55705B] bg-[#55705B]'
                                        : 'border-[#AAA59C] bg-white'
                                    }`}
                                  >
                                    {isActive && (
                                      <span className="h-2 w-2 rounded-full bg-white" />
                                    )}
                                  </span>

                                  <span
                                    className={`flex h-12 min-w-16 items-center justify-center rounded-xl px-3 text-base font-medium ${
                                      isActive
                                        ? 'bg-[#222222] text-white'
                                        : 'bg-[#D8D5CF] text-[#77716A]'
                                    }`}
                                  >
                                    {opening.openingNumber}
                                  </span>
                                </button>

                                <div>
                                  <p className="font-medium text-[#444444]">
                                    {opening.location}
                                    {opening.locationDetail
                                      ? ` · ${opening.locationDetail}`
                                      : ''}
                                  </p>

                                  <p className="mt-1 text-sm text-[#888888]">
                                    {getOpeningSummary(opening)}
                                    {' · '}
                                    {getOpeningDimensions(opening)}
                                  </p>
                                </div>

                                <div className="flex flex-wrap items-center gap-2">
                                  {!isActive && (
                                    <span className="rounded-full bg-[#EEE9E2] px-3 py-1.5 text-xs font-medium text-[#7A746B]">
                                      Excluded from quote
                                    </span>
                                  )}

                                  <span
                                    className={`rounded-full px-3 py-1.5 text-xs font-medium ${isOpeningComplete(opening)
                                      ? 'bg-[#EAF3EC] text-[#55705B]'
                                      : 'bg-[#F5EEE3] text-[#8B6D46]'
                                      }`}
                                  >
                                    {isOpeningComplete(opening)
                                      ? 'Complete'
                                      : 'Incomplete'}
                                  </span>

                                  <span className="rounded-full bg-[#F2F0EA] px-3 py-1.5 text-xs font-medium text-[#77716A]">
                                    {opening.impact
                                      ? 'Impact'
                                      : 'Non-impact'}
                                  </span>

                                  {showPricing && (
                                    <span className="rounded-full bg-[#F3EFE6] px-3 py-1.5 text-xs font-medium text-[#8E7854]">
                                      {formatCurrency(
                                        openingPrices.get(
                                          opening.id,
                                        )?.total ?? 0,
                                      )}
                                    </span>
                                  )}
                                </div>

                                <div className="flex flex-wrap gap-2 lg:justify-end">


          {/* CRONUS_DH_SINGLE_UNIFIED_V1 */}
          {!opening.isMulled &&
            opening.products.length === 1 &&
            ['Double Hung', 'Single Hung', 'Casement'].includes(opening.products[0]?.productCategory || '') && (
              <button
                type="button"
                onClick={() => {
                  setSelectedOpeningId(opening.id)
                  requestAnimationFrame(() => {
                    const isCasement =
                        opening.products[0]?.productCategory === 'Casement'
                      const target = document.querySelector(
                        isCasement
                          ? `[data-mulled-preview="${opening.id}"]`
                          : `[data-dh-mulled-preview="${opening.id}"]`
                      ) as HTMLButtonElement | null
                    target?.click()
                  })
                }}
                className="rounded-lg bg-[#8E7854] px-3 py-2 text-xs font-semibold text-white hover:bg-[#756344]"
              >
                {opening.products[0]?.productCategory} Designer
              </button>
            )}

{/* CRONUS_DH_OPENING_HEADER_V3 */}
          {opening.isMulled &&
            (opening.products.length === 2 || opening.products.length === 3) &&
            opening.products.every(
              p => ['Double Hung', 'Single Hung'].includes(p.productCategory)
            ) &&
            opening.products.every(p => p.productCategory === opening.products[0].productCategory) && (
              <button
                type="button"
                onClick={() => {
                  setSelectedOpeningId(opening.id)
                  requestAnimationFrame(() => {
                    const target = document.querySelector(
                      `[data-dh-mulled-preview="${opening.id}"]`
                    ) as HTMLButtonElement | null
                    target?.click()
                  })
                }}
                className="rounded-lg bg-[#8E7854] px-3 py-2 text-xs font-semibold text-white hover:bg-[#756344]"
              >
                Mulled {opening.products.length === 3 ? 'A+B+C' : 'A+B'} Designer
              </button>
            )}

        {opening.isMulled &&
          opening.products.length >= 2 &&
          opening.products.length <= 3 &&
          opening.products.every(p => p.productCategory === 'Casement') && (
          <button
      type="button"
      onClick={() => {
        setSelectedOpeningId(opening.id)
        requestAnimationFrame(() => {
          const target = document.querySelector(
            `[data-mulled-preview="${opening.id}"]`
          ) as HTMLButtonElement | null
          target?.click()
        })
      }}
      className="rounded-lg border border-[#8E7854] bg-[#8E7854] px-3 py-2 text-xs font-semibold text-white hover:bg-[#756344]"
    >
      Mulled Designer ({opening.products.length} units)
    </button>

        )}

                                  <button
                                    type="button"
                                    onClick={() =>
                                      setSelectedOpeningId(
                                        isSelected
                                          ? null
                                          : opening.id,
                                      )
                                    }
                                    className="rounded-lg border border-[#D8D4CB] px-3 py-2 text-xs font-medium text-[#555555] transition hover:border-[#B59A68] hover:text-[#9A8258]"
                                  >
                                    {isSelected ? 'Close' : 'Edit'}
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleDuplicateOpening(
                                        opening,
                                      )
                                    }
                                    className="rounded-lg border border-[#D8D4CB] px-3 py-2 text-xs font-medium text-[#555555] transition hover:border-[#B59A68] hover:text-[#9A8258]"
                                  >
                                    Duplicate
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleDeleteOpening(
                                        opening.id,
                                      )
                                    }
                                    className="rounded-lg px-3 py-2 text-xs font-medium text-[#A76B62] transition hover:bg-[#F9ECE9] hover:text-[#7F4038]"
                                  >
                                    Delete
                                  </button>
                                </div>
                              </div>

                              {isSelected && (
                                <div className="border-t border-[#E8E2D8] bg-white p-5 sm:p-6">
                                  {/* CRONUS_COMPACT_OPENING_SETTINGS_V1 */}
<div className="mb-3 rounded-xl border border-[#E4E0D7] bg-[#FAF9F6] px-4 py-3">
                                    <div>
                                      <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#B59A68]">
                                        Opening settings
                                      </p>


                                    </div>

                                    <div className="mt-2 grid gap-3 sm:grid-cols-2 xl:grid-cols-[minmax(120px,0.7fr)_minmax(150px,1fr)_minmax(200px,1.4fr)]">
                                        {/* CRONUS_OPENING_FLOOR_V1 */}
                                        <div className="min-w-0">
                                          <label
                                            htmlFor={`edit-floor-${opening.id}`}
                                            className="text-sm font-medium text-[#666666]"
                                          >
                                            Floor
                                          </label>
                                          <select
                                            id={`edit-floor-${opening.id}`}
                                            value={opening.floor}
                                            onChange={(event) =>
                                              updateOpeningFloor(
                                                opening.id,
                                                Number(event.target.value),
                                              )
                                            }
                                            className="mt-1 h-9 w-full rounded-lg border border-[#DEDAD1] bg-white px-3 text-sm text-[#444444] outline-none transition focus:border-[#B59A68]"
                                          >
                                            <option value={1}>First floor</option>
                                            <option value={2}>Second floor</option>
                                            <option value={3}>Third floor</option>
                                            <option value={4}>Fourth floor</option>
                                          </select>
                                        </div>

                                      <div>
                                        <label
                                          htmlFor={`edit-location-${opening.id}`}
                                          className="text-sm font-medium text-[#666666]"
                                        >
                                          Location
                                        </label>

                                        <select
                                          id={`edit-location-${opening.id}`}
                                          value={opening.location}
                                          onChange={(event) =>
                                            updateOpeningConfiguration(
                                              opening.id,
                                              {
                                                location:
                                                  event.target.value,
                                              },
                                            )
                                          }
                                          className="mt-1 h-9 w-full rounded-lg border border-[#DEDAD1] bg-white px-4 text-sm text-[#444444] outline-none transition focus:border-[#B59A68]"
                                        >
                                          {locationOptions.map(
                                            (location) => (
                                              <option
                                                key={location}
                                                value={location}
                                              >
                                                {location}
                                              </option>
                                            ),
                                          )}
                                        </select>
                                      </div>

                                      <div className="min-w-0">
                                        <label
                                          htmlFor={`edit-location-detail-${opening.id}`}
                                          className="text-sm font-medium text-[#666666]"
                                        >
                                          Location detail
                                          <span className="ml-2 font-normal text-[#AAAAAA]">
                                            Optional
                                          </span>
                                        </label>

                                        <input
                                          id={`edit-location-detail-${opening.id}`}
                                          type="text"
                                          value={opening.locationDetail}
                                          onChange={(event) =>
                                            updateOpeningConfiguration(
                                              opening.id,
                                              {
                                                locationDetail:
                                                  event.target.value,
                                              },
                                            )
                                          }
                                          placeholder="Example: Master bedroom, rear wall"
                                          className="mt-1 h-9 w-full rounded-lg border border-[#DEDAD1] bg-white px-4 text-sm text-[#444444] outline-none transition placeholder:text-[#AAAAAA] focus:border-[#B59A68]"
                                        />
                                      </div>
                                    </div>

                                    <div className="mt-2 grid gap-2 sm:grid-cols-2">
                                      <OptionCard
                                        title="Mulled opening"
                                        description=""
                                        checked={opening.isMulled}
                                        onChange={(checked) =>
                                          updateOpeningConfiguration(
                                            opening.id,
                                            {
                                              isMulled: checked,
                                              unitCount: checked
                                                ? Math.max(
                                                  2,
                                                  opening.unitCount,
                                                )
                                                : 1,
                                            },
                                          )
                                        }
                                      />

                                      <OptionCard
                                        title="Impact products"
                                        description=""
                                        checked={opening.impact}
                                        onChange={(checked) =>
                                          updateOpeningConfiguration(
                                            opening.id,
                                            {
                                              impact: checked,
                                            },
                                          )
                                        }
                                      />
                                    </div>

                                    {opening.isMulled && (
                                      <div className="mt-2 max-w-xs">
                                        <label
                                          htmlFor={`edit-unit-count-${opening.id}`}
                                          className="text-sm font-medium text-[#666666]"
                                        >
                                          Number of joined units
                                        </label>

                                        <select
                                          id={`edit-unit-count-${opening.id}`}
                                          value={opening.unitCount}
                                          onChange={(event) =>
                                            updateOpeningConfiguration(
                                              opening.id,
                                              {
                                                unitCount: Number(
                                                  event.target.value,
                                                ),
                                              },
                                            )
                                          }
                                          className="mt-2 h-12 w-full rounded-xl border border-[#DEDAD1] bg-white px-4 text-sm text-[#444444] outline-none transition focus:border-[#B59A68]"
                                        >
                                          <option value={2}>
                                            2 units
                                          </option>
                                          <option value={3}>
                                            3 units
                                          </option>
                                        </select>
                                      </div>
                                    )}
                                  </div>

                                  <div className="space-y-5">
                                    {opening.products.map(
                                      (product) => (
                                        <ProductEditor
                                          key={product.id}
                                          openingId={
                                            opening.id
                                          }
                                          product={product}
                                          siblingProducts={opening.products}
                                            alignment={opening.alignment}
                                            onAlignmentChange={(id, value) =>
                                              setOpenings(current => current.map(item =>
                                                item.id === id ? { ...item, alignment: value } : item
                                              ))
                                            }
                                          openingNumber={opening.openingNumber}
                                          impact={
                                            opening.impact
                                          }
                                          pricingProducts={
                                            pricingProducts
                                          }
                                          onChange={
                                            updateProductField
                                          }
                                        />
                                      ),
                                    )}
                                  </div>

                                  {opening.mullionCharge > 0 && (
                                    <div className="mt-5 flex items-center justify-between rounded-xl bg-[#F4EFE4] px-4 py-3">
                                      <span className="text-sm text-[#776A53]">
                                        Impact mullion charge
                                      </span>

                                      <span className="text-sm font-medium text-[#5D503B]">
                                        ${opening.mullionCharge}
                                      </span>
                                    </div>
                                  )}

                                  {showPricing && (
                                    <PricingPanel
                                      opening={opening}
                                      pricing={
                                        openingPrices.get(
                                          opening.id,
                                        ) ??
                                        calculateOpeningPrice(
                                          opening,
                                        )
                                      }
                                    />
                                  )}

                                  <div className="mt-5 grid gap-4 border-t border-[#E9E4DB] pt-5 sm:grid-cols-2">
                                    <PhotoUploader
                                      title="Interior photos"
                                      inputId={`interior-${opening.id}`}
                                      photos={
                                        opening.interiorPhotos
                                      }
                                      onChange={(event) =>
                                        handlePhotoUpload(
                                          opening.id,
                                          'interior',
                                          event,
                                        )
                                      }
                                    />

                                    <PhotoUploader
                                      title="Exterior photos"
                                      inputId={`exterior-${opening.id}`}
                                      photos={
                                        opening.exteriorPhotos
                                      }
                                      onChange={(event) =>
                                        handlePhotoUpload(
                                          opening.id,
                                          'exterior',
                                          event,
                                        )
                                      }
                                    />
                                  </div>

                                  <div className="mt-6 flex justify-end">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        saveQuoteDraft()
                                        setSelectedOpeningId(
                                          null,
                                        )
                                      }}
                                      className="inline-flex h-11 items-center justify-center rounded-xl bg-[#222222] px-5 text-sm font-medium text-white transition hover:bg-[#B59A68]"
                                    >
                                      Save changes
                                    </button>
                                  </div>
                                </div>
                              )}
                            </article>
                          )
                        })}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </section>
        </div>
      </div>

      {isProductSelectorOpen && (
        <VisualProductSelector
          impact={form.impact}
          onImpactChange={(impact) =>
            setForm((currentForm) => ({
              ...currentForm,
              impact,
            }))
          }
          onSelect={(productCategory, impact, configuration) =>
            handleCreateOpening(
              productCategory,
              impact,
              configuration,
            )
          }
          onClose={() =>
            setIsProductSelectorOpen(false)
          }
        />
      )}
    </section>
  )
}

type PricingPanelProps = {
  opening: Opening
  pricing: OpeningPriceBreakdown
}

function PricingPanel({
  opening,
  pricing,
}: PricingPanelProps) {
  return (
    <section className="mt-5 rounded-2xl border border-[#E4E0D7] bg-[#FAF9F6] p-5">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#B59A68]">
            Pricing
          </p>

          <h4 className="mt-2 text-lg font-medium text-[#444444]">
            Opening {opening.openingNumber}
          </h4>
        </div>

        <p className="text-2xl font-light text-[#555555]">
          {formatCurrency(pricing.total)}
        </p>
      </div>

      <div className="mt-5 space-y-4">
        {opening.products.map((product, index) => {
          const productPrice = pricing.products[index]

          return (
            <div
              key={product.id}
              className="rounded-xl border border-[#E9E4DB] bg-white p-4"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-medium text-[#4D4D4D]">
                    {product.label} · {product.productCategory}
                  </p>

                  <p className="mt-1 text-xs text-[#999999]">
                    {productPrice.squareFeet.toFixed(2)} sq. ft. ×{' '}
                    {formatCurrency(
                      productPrice.ratePerSquareFoot,
                    )}
                  </p>
                </div>

                <p className="font-medium text-[#555555]">
                  {formatCurrency(productPrice.total)}
                </p>
              </div>

              <div className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                <PriceLine
                  label="Base price"
                  value={productPrice.basePrice}
                />

                {productPrice.impact !== 0 && (
                  <PriceLine
                    label="Impact"
                    value={productPrice.impact}
                  />
                )}

                {product.tempered === 'Yes' && (
                  <PriceLine
                    label="Tempered"
                    value={productPrice.tempered}
                  />
                )}

                {product.tinted === 'Yes' && (
                  <PriceLine
                    label="Tinted"
                    value={productPrice.tinted}
                  />
                )}

                {product.privacyGlass === 'Yes' && (
                  <PriceLine
                    label="Privacy glass"
                    value={productPrice.privacyGlass}
                  />
                )}

                {product.grids === 'Yes' && (
                  <PriceLine
                    label="Grids"
                    value={productPrice.grids}
                  />
                )}

                {product.color !== 'White' && (
                  <PriceLine
                    label={`${product.color} color`}
                    value={productPrice.color}
                  />
                )}

                {isWindowProduct(
                  product.productCategory,
                ) &&
                  product.screen === 'No' && (
                    <PriceLine
                      label="Screen removed"
                      value={
                        productPrice.screenAdjustment
                      }
                    />
                  )}
              </div>
            </div>
          )
        })}

        {pricing.mullionCharge > 0 && (
          <PriceLine
            label="Impact mullion charge"
            value={pricing.mullionCharge}
            emphasized
          />
        )}

        <div className="flex items-center justify-between border-t border-[#DED8CD] pt-4">
          <span className="font-medium text-[#444444]">
            Opening total
          </span>

          <span className="text-xl font-medium text-[#444444]">
            {formatCurrency(pricing.total)}
          </span>
        </div>
      </div>
    </section>
  )
}

type PriceLineProps = {
  label: string
  value: number
  emphasized?: boolean
}

function PriceLine({
  label,
  value,
  emphasized = false,
}: PriceLineProps) {
  return (
    <div
      className={`flex items-center justify-between gap-4 ${emphasized
        ? 'rounded-xl bg-[#F4EFE4] px-4 py-3'
        : ''
        }`}
    >
      <span
        className={
          emphasized
            ? 'text-[#776A53]'
            : 'text-[#777777]'
        }
      >
        {label}
      </span>

      <span
        className={
          emphasized
            ? 'font-medium text-[#5D503B]'
            : 'font-medium text-[#555555]'
        }
      >
        {formatCurrency(value)}
      </span>
    </div>
  )
}

type ProductEditorProps = {
  alignment?: 'Top' | 'Bottom'
  onAlignmentChange: (id: string, value: 'Top' | 'Bottom') => void
  siblingProducts: OpeningProduct[]
  openingNumber: string | number
  openingId: string
  product: OpeningProduct
  impact: boolean
  pricingProducts: ApiProductPrice[]
  onChange: <Field extends keyof OpeningProduct>(
    openingId: string,
    productId: string,
    field: Field,
    value: OpeningProduct[Field],
  ) => void
}

function ProductEditor({
  alignment,
  onAlignmentChange,
  siblingProducts,
  openingNumber,
  openingId,
  product,
  impact,
  pricingProducts,
  onChange,
}: ProductEditorProps) {
  const [previewOpen, setPreviewOpen] = useState(false)
  const [previewDimensions, setPreviewDimensions] = useState({
    width: product.width,
    height: product.height,
  })
  const [mulledHungPreviewOpen, setMulledHungPreviewOpen] = useState(false)
  const [mulledPreviewOpen, setMulledPreviewOpen] = useState(false)

  return (
    <>
    <div className="rounded-2xl border border-[#E4E0D7] bg-white p-5">
      <div className="flex flex-col justify-between gap-4 border-b border-[#EEEAE2] pb-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <div className="h-20 w-24 overflow-hidden rounded-xl border border-[#E4E0D7] bg-[#F7F7F5]">
            {product.productCategory === 'Sliding Glass Door' ? (
              <SlidingDoorThumbnail
                configuration={product.configuration}
                color={product.color}
                grids={product.grids}
                gridPattern={product.gridPattern}
                width={product.width}
                height={product.height}

                hardwareStyle={product.hardwareStyle || product.handleSet || 'Raised'}
                hardwareFinish={product.hardwareFinish || 'Satin Nickel'}

                openingDirection={product.openingDirection || 'Slide Right'}
              />
            ) : product.productCategory === 'Sliding Window' &&
              product.configuration?.startsWith('XOX') ? (
              <TripleGliderThumbnail
                configuration={product.configuration}
                color={product.color}
                interiorColor={product.interiorColor}
                exteriorColor={product.exteriorColor}
                grids={product.grids}
                gridPattern={product.gridPattern}
                width={product.width}
                height={product.height}
              />
            ) : product.productCategory === 'Sliding Window' ? (
              <HorizontalSliderThumbnail
                color={product.color}
                interiorColor={product.interiorColor}
                exteriorColor={product.exteriorColor}
                grids={product.grids}
                gridPattern={product.gridPattern}
                width={product.width}
                height={product.height}
              />
            ) : product.productCategory === 'Casement' ? (
      <CasementThumbnail
        configuration={product.configuration}
        color={product.color}
        interiorColor={product.interiorColor}
        exteriorColor={product.exteriorColor}
        grids={product.grids}
        gridPattern={product.gridPattern}
        width={product.width}
        height={product.height}
      />
    ) : (product.productCategory === 'Double Hung' || product.productCategory === 'Single Hung') ? (
<DualHungThumbnail productCategory={product.productCategory as 'Single Hung' | 'Double Hung'} color={product.color} interiorColor={product.interiorColor} exteriorColor={product.exteriorColor} grids={product.grids} gridPattern={product.gridPattern} width={product.width} height={product.height} />
) : (
<img
                src={getProductImage(product)}
                alt={`${product.productCategory} preview`}
                className="h-full w-full object-cover"
              />
            )}
          </div>

          <div>
            <p className="text-lg font-medium text-[#444444]">
              Product {product.label}
            </p>

            <p className="mt-1 text-xs text-[#999999]">
              {product.position}
              </p>

                {(

                  product.productCategory === 'Sliding Window' ||
                    product.productCategory === 'Casement'
                ) && (
                  <button
                    type="button"
                    data-casement-single-preview={
                        product.productCategory === 'Casement'
                          ? openingId
                          : undefined
                      }
                      onClick={() => setPreviewOpen(true)}
                    className={product.productCategory === 'Casement' ? "hidden" : "mt-3 rounded-lg bg-[#8E7854] px-4 py-2 text-sm font-semibold text-white hover:bg-[#756344]"}
                  >
                    {product.productCategory === 'Casement' ? 'Casement Designer' : 'Preview Window'}
                  </button>
                )}


                {['Double Hung', 'Single Hung'].includes(product.productCategory) &&
                  (siblingProducts.length >= 1 && siblingProducts.length <= 3) &&
                  siblingProducts[0]?.id === product.id
                  && siblingProducts.every(
                    p => p.productCategory === product.productCategory
                  ) && (
                    <button data-dh-mulled-preview={openingId} aria-hidden="true" tabIndex={-1}
                      type="button"
                      onClick={() => setMulledHungPreviewOpen(true)}
                      className="hidden"
                    >
                      Preview Mulled {siblingProducts.length === 3 ? 'A+B+C' : 'A+B'}
                    </button>
                  )}

{product.productCategory === 'Casement' &&
      siblingProducts.length >= 1 &&
      siblingProducts.length <= 3 &&
      siblingProducts.every(p => p.productCategory === 'Casement') &&
      siblingProducts[0]?.id === product.id && (
        <button
          type="button"
          data-mulled-preview={openingId}
          onClick={() => setMulledPreviewOpen(true)}
          className="hidden"
        >
          Open Mulled
        </button>
      )}
      {product.productCategory === 'Sliding Glass Door' && (
                <button
                  type="button"
                  onClick={() => setPreviewOpen(true)}
                  className="mt-3 rounded-lg bg-[#8E7854] px-4 py-2 text-sm font-semibold text-white hover:bg-[#756344]"
                >
                  Preview Door
                </button>
              )}
              {product.productCategory === 'Sliding Glass Door' && (
                <div className="mt-2 text-xs leading-5 text-[#777777]">
                  {product.openingDirection && (
                    <div>Opening: {product.openingDirection}</div>
                  )}
                  {product.pgtDoorSeries && (
                    <div>PGT Series: {product.pgtDoorSeries === 'ns' ? 'NS' : 'Standard'}</div>
                  )}
                  {product.hardwareStyle && (
                    <div>Handle: {product.hardwareStyle}</div>
                  )}
                  {product.trackSystem && (
                    <div>Tracks: {product.trackSystem}</div>
                  )}
                </div>
              )}
          </div>
        </div>

        <span className="rounded-full bg-[#F3EFE6] px-3 py-1.5 text-xs font-medium uppercase tracking-[0.1em] text-[#8E7854]">
          {impact ? 'Impact' : 'Non-impact'}
        </span>
      </div>


        {/* CRONUS_WINDOW_DETAILS_V2 */}
        <div className="mt-5 rounded-xl border border-[#E5E0D7] bg-[#FAF9F6] p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-[#514638]">
              WINDOW DETAILS — PRODUCT {product.label}
            </h3>
            <span className="rounded-full bg-white px-3 py-1 text-xs text-[#8E7854]">
              {product.productCategory}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm md:grid-cols-4">
            {([
              // CRONUS_DH_PRODUCT_CONFIGURATION_V2
                ['Supplier', product.supplier],
                ['Manufacturer', product.manufacturer],
                ['Product Line', product.productLine || 'Not specified'],
                ['Material', product.material],
                ['Series', product.series || 'Not specified'],
                ['Model', product.model || 'Not specified'],
                ['Dimensions', `${product.width}" × ${product.height}"`],
              ['Interior Finish', product.interiorColor || product.color],
              ['Exterior Finish', product.exteriorColor || product.color],
              ['Glass Package', product.glassType],

              ['Glass Construction',
                product.glassConstruction || 'Not specified'],
              ['Gas Fill',
                product.gasFill || 'Not specified'],
              ['Low-E Coating',
                product.lowECoating || 'Not specified'],
              ['Privacy Glass', product.privacyGlass],
              ['Glass Pattern',
                product.privacyGlass === 'Yes'
                  ? (product.privacyGlassPattern || 'Obscure (P516)')
                  : 'None'],
              ['Grids', product.grids],
              ['Grid Pattern',
                product.grids === 'Yes'
                  ? (product.gridPattern || 'Standard')
                  : 'None'],
              ['Tinted Glass', product.tinted],
              ['Tempered Glass', product.tempered],
              ['Screen Included', product.screen],
              ['Impact', impact ? 'Yes' : 'No'],
            ] as const).map(([label, value]) => (
              <div key={label} className="min-w-0">
                <div className="text-[11px] text-[#888]">
                  {label}
                </div>
                <div className="mt-0.5 break-words font-medium text-[#514638]">
                  {value || 'Not specified'}
                </div>
              </div>
            ))}
          </div>

          {product.privacyGlass === 'Yes' && (
            <div className="mt-4 flex items-center gap-3 border-t border-[#E5E0D7] pt-4">
              {(product.privacyGlassPattern || 'Obscure (P516)') === 'Obscure (P516)' && (
                <img
                  src="/window-glass/pgt-obscure-p516.webp"
                  alt="PGT Obscure P516 glass sample"
                  className="h-20 w-20 shrink-0 rounded-lg border border-[#E5E0D7] object-cover"
                />
              )}
              <div>
                <div className="text-sm font-semibold text-[#514638]">
                  {product.privacyGlassPattern || 'Obscure (P516)'}
                </div>
                <p className="mt-1 text-xs text-[#888]">
                  {(product.privacyGlassPattern || 'Obscure (P516)') === 'Obscure (P516)'
                    ? 'PGT glass finish reference sample. Confirm compatibility with the selected manufacturer.'
                    : 'Manufacturer photograph pending verification.'}
                </p>
              </div>
            </div>
          )}
        </div>


        {/* CRONUS_SIMPLIFIED_PRODUCT_EDITOR_V7 */}
        <div className="mt-4 rounded-xl border border-[#E5E0D7] bg-white p-4">
          <label
            htmlFor={`notes-${product.id}`}
            className="text-sm font-semibold text-[#514638]"
          >
            Notes
          </label>

          <p className="mt-1 text-xs text-[#888888]">
            Special instructions, customer requests or production notes.
          </p>

          <textarea
            id={`notes-${product.id}`}
            value={product.notes}
            onChange={(event) =>
              onChange(
                openingId,
                product.id,
                'notes',
                event.target.value,
              )
            }
            placeholder="Add notes for this product..."
            rows={3}
            className="mt-3 w-full resize-y rounded-xl border border-[#DEDAD1] bg-[#FAF9F6] px-4 py-3 text-sm leading-6 text-[#444444] outline-none transition placeholder:text-[#AAAAAA] focus:border-[#B59A68] focus:bg-white"
          />
        </div>

    </div>




        {mulledHungPreviewOpen &&
          (siblingProducts.length >= 1 && siblingProducts.length <= 3) &&
          siblingProducts.every(
            p => ['Double Hung', 'Single Hung'].includes(p.productCategory)
          ) && siblingProducts.every(p => p.productCategory === siblingProducts[0].productCategory) && (
            <div
              className="fixed inset-0 z-[210] flex items-center justify-center bg-black/70 p-4"
              role="dialog"
              aria-modal="true"
              aria-label="Window Designer"
            >
              <div className="max-h-[95vh] w-full max-w-[1450px] overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl">
                <div className="mb-4 flex items-center justify-between gap-4">
                  <h2 className="text-xl font-semibold text-[#444]">
                      {siblingProducts.length === 1
                        ? `${siblingProducts[0].productCategory} Designer`
                        : `Mulled ${siblingProducts[0].productCategory} Designer`}
                    </h2>
                  <button
                    type="button"
                    onClick={() => setMulledHungPreviewOpen(false)}
                    className="rounded-lg border px-4 py-2"
                  >
                    Close
                  </button>
                </div>
                {(() => {
                  const Designer = siblingProducts[0].productCategory === 'Single Hung'
                    ? MulledSingleHungPreview
                    : MulledDoubleHungPreview
                  return <Designer
                  products={siblingProducts}
                  openingNumber={openingNumber}
                  initialAlignment={alignment ?? 'Bottom'}
                  {...(siblingProducts[0].productCategory === 'Single Hung'
                    ? { pricingProducts }
                    : {})}
                  onApply={(updates, selectedAlignment) => {
                    onAlignmentChange(openingId, selectedAlignment)
                    updates.forEach(update => {

                        // CRONUS_DH_PRODUCT_CONFIGURATION_V2
                        onChange(openingId, update.id, 'supplier',
                          update.supplier || 'ABC Supply')
                        onChange(openingId, update.id, 'manufacturer',
                          update.manufacturer || 'PGT')
                        onChange(openingId, update.id, 'material',
                          update.material || 'Vinyl')
                        onChange(openingId, update.id, 'productLine',
                          update.productLine || '')
                        if (siblingProducts[0].productCategory === 'Single Hung') {
                          onChange(
                            openingId,
                            update.id,
                            'catalogProductId',
                            'catalogProductId' in update &&
                              typeof update.catalogProductId === 'string'
                              ? update.catalogProductId
                              : ''
                          )
                        }
                        onChange(openingId, update.id, 'series',
                          update.series || '')
                        onChange(openingId, update.id, 'model',
                          update.model || '')
                      onChange(openingId, update.id, 'width', update.width)
                      onChange(openingId, update.id, 'height', update.height)

                      onChange(openingId, update.id, 'color',
                        update.color as OpeningProduct['color'])
                      onChange(openingId, update.id, 'interiorColor',
                        update.interiorColor as OpeningProduct['interiorColor'])
                      onChange(openingId, update.id, 'exteriorColor',
                        update.exteriorColor as OpeningProduct['exteriorColor'])
                      onChange(openingId, update.id, 'grids',
                        update.grids as OpeningProduct['grids'])
                      onChange(openingId, update.id, 'gridPattern',
                        update.gridPattern)
                      onChange(openingId, update.id, 'glassType',
                        update.glassType)
                      onChange(openingId, update.id, 'tinted',
                        update.tinted)
                      onChange(openingId, update.id, 'privacyGlass',
                        update.privacyGlass)
                      onChange(
                        openingId,
                        update.id,
                        'privacyGlassPattern',
                        update.privacyGlassPattern || '',
                      )

                        onChange(
                          openingId, update.id,
                          'glassConstruction',
                          update.glassConstruction
                        )
                        onChange(
                          openingId, update.id,
                          'gasFill',
                          update.gasFill
                        )
                        onChange(
                          openingId, update.id,
                          'lowECoating',
                          update.lowECoating
                        )
                        onChange(openingId, update.id, 'tempered',
                        update.tempered)
                      onChange(openingId, update.id, 'screen',
                        update.screen)

                    })
                    setMulledHungPreviewOpen(false)
                  }}
                />
                })()}
              </div>
            </div>
          )}

{mulledPreviewOpen &&
        siblingProducts.length >= 1 &&
        siblingProducts.length <= 3 &&
        siblingProducts.every(
          p => p.productCategory === 'Casement'
        ) && (
          <div
            className="fixed inset-0 z-[210] flex items-center justify-center bg-black/70 p-4"
            role="dialog"
            aria-modal="true"
            aria-label={siblingProducts.length === 1 ? 'Casement Designer' : 'Mulled Casement Designer'}
          >
            <div className="max-h-[95vh] w-full max-w-[1450px] overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl">
              <div className="mb-4 flex items-center justify-between gap-4">
                <h2 className="text-xl font-semibold text-[#444]">
                  {siblingProducts.length === 1 ? 'Casement Designer' : 'Mulled Casement Designer'}
                </h2>
                <button
                  type="button"
                  onClick={() => setMulledPreviewOpen(false)}
                  className="rounded-lg border px-4 py-2"
                >
                  Close
                </button>
              </div>

              <MulledCasementPreview
                  initialAlignment={alignment ?? 'Bottom'}
                products={siblingProducts}
                openingNumber={openingNumber}
                  onApply={(updates, selectedAlignment) => {
                    onAlignmentChange(openingId, selectedAlignment)
                    updates.forEach(unit => {
                      const fields = [
                        'width', 'height', 'configuration',
                        'color', 'interiorColor', 'exteriorColor',
                        'grids', 'gridPattern', 'supplier',
                        'manufacturer', 'material', 'productLine',
                        'series', 'model', 'glassConstruction',
                        'gasFill', 'lowECoating',
                          'glassType', 'tinted', 'privacyGlass',
                          'tempered', 'screen', 'privacyGlassPattern'
                      ] as const

                      fields.forEach(field => {
                        const value = unit[field]
                        if (value !== undefined) {
                          onChange(openingId, unit.id, field, value)
                        }
                      })
                    })
                    setMulledPreviewOpen(false)
                  }}
              />
            </div>
          </div>
        )}
        {previewOpen && product.productCategory === 'Casement' && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/70 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Casement Designer"
        >
          <div className="max-h-[95vh] w-full max-w-[1450px] overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between gap-4">
              <h2 className="text-xl font-semibold text-[#444444]">
                Casement Designer
              </h2>
              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                className="rounded-lg border px-4 py-2"
              >
                Close
              </button>
            </div>
            <CasementQuotePreview
              initial={{
                color: product.color,
                interiorColor: product.interiorColor,
                exteriorColor: product.exteriorColor,
                grids: product.grids,
                gridPattern: product.gridPattern,
                configuration: product.configuration,
                  supplier: product.supplier,
                  manufacturer: product.manufacturer,
                  material: product.material,
                  productLine: product.productLine,
                  series: product.series,
                  model: product.model,
                  glassConstruction: product.glassConstruction,
                  gasFill: product.gasFill,
                  lowECoating: product.lowECoating,
              }}
              onApply={changes => {
                onChange(openingId, product.id, 'configuration', changes.configuration)
                onChange(openingId, product.id, 'color', changes.color as typeof product.color)
                onChange(openingId, product.id, 'interiorColor', changes.interiorColor as typeof product.color)
                onChange(openingId, product.id, 'exteriorColor', changes.exteriorColor as typeof product.color)
                onChange(openingId, product.id, 'grids', changes.grids as typeof product.grids)
                onChange(openingId, product.id, 'gridPattern', changes.gridPattern)
                
                  onChange(openingId, product.id, 'supplier', changes.supplier || 'ABC Supply')
                  onChange(openingId, product.id, 'manufacturer', changes.manufacturer || 'PGT')
                  onChange(openingId, product.id, 'material', changes.material || 'Vinyl')
                  onChange(openingId, product.id, 'productLine', changes.productLine || '')
                  onChange(openingId, product.id, 'series', changes.series || '')
                  onChange(openingId, product.id, 'model', changes.model || '')
                  onChange(openingId, product.id, 'glassConstruction', changes.glassConstruction)
                  onChange(openingId, product.id, 'gasFill', changes.gasFill)
                  onChange(openingId, product.id, 'lowECoating', changes.lowECoating)
setPreviewOpen(false)
              }}
            />
          </div>
        </div>
      )}

{previewOpen && (
      product.productCategory === 'Double Hung' ||
      product.productCategory === 'Single Hung'
    ) && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/70 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Double Hung Preview"
        >
          <div className="max-h-[95vh] w-full max-w-6xl overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between gap-4">
              <h2 className="text-xl font-semibold text-[#444444]">
                Opening #{openingNumber} — {product.productCategory} Window Preview
                  <span className="ml-3 text-sm font-normal text-[#777777]">
                    {previewDimensions.width}" × {previewDimensions.height}"
                  </span>
              </h2>
              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                className="rounded-lg border px-4 py-2"
              >
                Close
              </button>
            </div>

            {product.productCategory === 'Single Hung'
              ? <PhotographicSingleHungWindow
                initialWidth={product.width}
                initialHeight={product.height}
                onDimensionsChange={(width, height) =>
                  setPreviewDimensions({ width, height })
                }
              initial={{
                color: product.color,
                interiorColor: product.interiorColor,
                exteriorColor: product.exteriorColor,
                grids: product.grids,
                gridPattern: product.gridPattern,
              }}
              onApply={(changes) => {
                  if (changes.width !== undefined) {
                    onChange(openingId, product.id, 'width', changes.width)
                  }
                  if (changes.height !== undefined) {
                    onChange(openingId, product.id, 'height', changes.height)
                  }
                onChange(openingId, product.id, 'color',
                  changes.color as typeof product.color)
                onChange(openingId, product.id, 'interiorColor',
                  (changes.interiorColor ?? 'White') as typeof product.color)
                onChange(openingId, product.id, 'exteriorColor',
                  (changes.exteriorColor ?? changes.color) as typeof product.color)
                onChange(openingId, product.id, 'grids',
                  changes.grids as typeof product.grids)
                onChange(openingId, product.id, 'gridPattern',
                  changes.gridPattern)
                setPreviewOpen(false)
              }}
            /> : <PhotographicDoubleHungWindow
                initialWidth={product.width}
                initialHeight={product.height}
                onDimensionsChange={(width, height) =>
                  setPreviewDimensions({ width, height })
                }
              initial={{
                color: product.color,
                interiorColor: product.interiorColor,
                exteriorColor: product.exteriorColor,
                grids: product.grids,
                gridPattern: product.gridPattern,
              }}
              onApply={(changes) => {
                  if (changes.width !== undefined) {
                    onChange(openingId, product.id, 'width', changes.width)
                  }
                  if (changes.height !== undefined) {
                    onChange(openingId, product.id, 'height', changes.height)
                  }
                onChange(openingId, product.id, 'color',
                  changes.color as typeof product.color)
                onChange(openingId, product.id, 'interiorColor',
                  (changes.interiorColor ?? 'White') as typeof product.color)
                onChange(openingId, product.id, 'exteriorColor',
                  (changes.exteriorColor ?? changes.color) as typeof product.color)
                onChange(openingId, product.id, 'grids',
                  changes.grids as typeof product.grids)
                onChange(openingId, product.id, 'gridPattern',
                  changes.gridPattern)
                setPreviewOpen(false)
              }}
            />}
          </div>
        </div>
      )}

{previewOpen && product.productCategory === 'Sliding Window' && (
      <div
        className="fixed inset-0 z-[200] flex items-center justify-center bg-black/70 p-4"
        role="dialog"
        aria-modal="true"
        aria-label="Sliding Window Preview"
      >
        <div className="max-h-[95vh] w-full max-w-6xl overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl">
          <div className="mb-4 flex items-center justify-between gap-4">
            <h2 className="text-xl font-semibold text-[#444444]">
              {product.configuration.startsWith('XOX')
                ? 'Triple Glider Window Preview'
                : 'Horizontal Slider Window Preview'}
            </h2>
            <button
              type="button"
              onClick={() => setPreviewOpen(false)}
              className="rounded-lg border px-4 py-2"
            >
              Close
            </button>
          </div>

          <div className="mb-5 rounded-xl border border-[#E4E0D7] bg-[#FAF9F6] p-4">
            <label className="block text-sm font-medium text-[#555555]">
              Window Configuration
            </label>
            <select
              value={product.configuration}
              onChange={(event) =>
                onChange(openingId, product.id, 'configuration', event.target.value)
              }
              className="mt-2 h-11 w-full rounded-lg border border-[#DEDAD1] bg-white px-3 text-sm text-[#444444]"
            >
              {['Standard', 'XO', 'OX', 'XOX 1:1:1', 'XOX 1:2:1'].map(option => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </div>

          {product.configuration.startsWith('XOX') ? (
            <PhotographicTripleGliderWindow
              initial={{
                color: product.color,
                interiorColor: product.interiorColor,
                exteriorColor: product.exteriorColor,
                grids: product.grids,
                gridPattern: product.gridPattern,
              }}
              ratio={product.configuration === 'XOX 1:2:1' ? '1:2:1' : '1:1:1'}
              onApply={(changes) => {
                onChange(openingId, product.id, 'color',
                  changes.color as typeof product.color)
                onChange(openingId, product.id, 'interiorColor',
                  changes.interiorColor as typeof product.color)
                onChange(openingId, product.id, 'exteriorColor',
                  changes.exteriorColor as typeof product.color)
                onChange(openingId, product.id, 'grids',
                  changes.grids as typeof product.grids)
                onChange(openingId, product.id, 'gridPattern',
                  changes.gridPattern)
                setPreviewOpen(false)
              }}
            />
          ) : (
            <PhotographicHorizontalSliderWindow
              initial={{
                color: product.color,
                interiorColor: product.interiorColor,
                exteriorColor: product.exteriorColor,
                grids: product.grids,
                gridPattern: product.gridPattern,
              }}
              onApply={(changes) => {
                onChange(openingId, product.id, 'color',
                  changes.color as typeof product.color)
                onChange(openingId, product.id, 'interiorColor',
                  (changes.interiorColor ?? 'White') as typeof product.color)
                onChange(openingId, product.id, 'exteriorColor',
                  (changes.exteriorColor ?? changes.color) as typeof product.color)
                onChange(openingId, product.id, 'grids',
                  changes.grids as typeof product.grids)
                onChange(openingId, product.id, 'gridPattern',
                  changes.gridPattern)
                setPreviewOpen(false)
              }}
            />
          )}
        </div>
      </div>
    )}

{previewOpen && product.productCategory === 'Sliding Glass Door' && (
      <div
        className="fixed inset-0 z-[200] flex items-center justify-center bg-black/70 p-4"
        role="dialog"
        aria-modal="true"
        aria-label="Sliding Glass Door Preview"
      >
        <div className="max-h-[95vh] w-full max-w-6xl overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl">
          <div className="mb-4 flex items-center justify-between gap-4">
            <h2 className="text-xl font-semibold text-[#444444]">
              Sliding Glass Door Preview
            </h2>
            <button
              type="button"
              onClick={() => setPreviewOpen(false)}
              className="rounded-lg border px-4 py-2"
            >
              Close
            </button>
          </div>
          <PhotographicSlidingGlassDoor
            initial={{
              configuration: product.configuration,
              color: product.color,
              grids: product.grids,
              gridPattern: product.gridPattern,
              hardwareFinish: product.hardwareFinish,
              handleSet: product.handleSet,
              openingDirection: product.openingDirection,
              pgtDoorSeries: product.pgtDoorSeries,
              hardwareStyle: product.hardwareStyle,
              trackSystem: product.trackSystem,
            }}
            onApply={(changes) => {
              if (changes.openingDirection !== undefined)
                onChange(openingId, product.id, 'openingDirection', changes.openingDirection)
              if (changes.pgtDoorSeries !== undefined)
                onChange(openingId, product.id, 'pgtDoorSeries', changes.pgtDoorSeries)
              if (changes.hardwareStyle !== undefined)
                onChange(openingId, product.id, 'hardwareStyle', changes.hardwareStyle)
              if (changes.trackSystem !== undefined)
                onChange(openingId, product.id, 'trackSystem', changes.trackSystem)
              if (changes.configuration !== undefined)
                onChange(openingId, product.id, 'configuration', changes.configuration)
              if (changes.color !== undefined)
                onChange(openingId, product.id, 'color', changes.color)
              if (changes.grids !== undefined)
                onChange(openingId, product.id, 'grids', changes.grids)
              if (changes.gridPattern !== undefined)
                onChange(openingId, product.id, 'gridPattern', changes.gridPattern)
              if (changes.hardwareFinish !== undefined)
                onChange(openingId, product.id, 'hardwareFinish', changes.hardwareFinish)
              if (changes.handleSet !== undefined)
                onChange(openingId, product.id, 'handleSet', changes.handleSet)
              setPreviewOpen(false)
            }}
          />
        </div>
      </div>
    )}
    </>
  )
}
function getExteriorPosition(
  index: number,
  unitCount: number,
) {
  if (unitCount === 2) {
    return index === 0
      ? 'Left viewed from exterior'
      : 'Right viewed from exterior'
  }

  if (index === 0) {
    return 'Far left viewed from exterior'
  }

  if (index === unitCount - 1) {
    return 'Far right viewed from exterior'
  }

  return `Position ${index + 1} from exterior left`
}

type SummaryCardProps = {
  title: string
  value: string
  description: string
}

function SummaryCard({
  title,
  value,
  description,
}: SummaryCardProps) {
  return (
    <article className="rounded-[22px] border border-[#E8E5DE] bg-white p-6">
      <p className="text-sm font-medium text-[#777777]">
        {title}
      </p>

      <p className="mt-4 text-4xl font-light tracking-[-0.04em] text-[#333333]">
        {value}
      </p>

      <p className="mt-3 text-sm leading-6 text-[#999999]">
        {description}
      </p>
    </article>
  )
}

type OptionCardProps = {
  title: string
  description: string
  checked: boolean
  onChange: (checked: boolean) => void
}

function OptionCard({
  title,
  description,
  checked,
  onChange,
}: OptionCardProps) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`flex items-center justify-between rounded-2xl border p-4 text-left transition ${checked
        ? 'border-[#B59A68] bg-[#F8F4EB]'
        : 'border-[#DEDAD1] bg-[#FAF9F6] hover:border-[#C9C2B5]'
        }`}
    >
      <span>
        <span className="block text-sm font-medium text-[#555555]">
          {title}
        </span>

        <span className="mt-1 block text-xs leading-5 text-[#999999]">
          {description}
        </span>
      </span>

      <span
        className={`relative ml-4 h-6 w-11 shrink-0 rounded-full transition ${checked ? 'bg-[#B59A68]' : 'bg-[#D5D1C8]'
          }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${checked ? 'left-6' : 'left-1'
            }`}
        />
      </span>
    </button>
  )
}

type PhotoUploaderProps = {
  title: string
  inputId: string
  photos: string[]
  onChange: (
    event: ChangeEvent<HTMLInputElement>,
  ) => void
}

function PhotoUploader({
  title,
  inputId,
  photos,
  onChange,
}: PhotoUploaderProps) {
  return (
    <div className="rounded-xl border border-[#E4E0D7] bg-white p-4">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-[#555555]">
            {title}
          </p>

          <p className="mt-1 text-xs text-[#999999]">
            {photos.length} uploaded
          </p>
        </div>

        <label
          htmlFor={inputId}
          className="cursor-pointer rounded-lg bg-[#222222] px-3 py-2 text-xs font-medium text-white transition hover:bg-[#B59A68]"
        >
          Add photos
        </label>

        <input
          id={inputId}
          type="file"
          accept="image/*"
          multiple
          onChange={onChange}
          className="hidden"
        />
      </div>

      {photos.length > 0 && (
        <div className="mt-4 space-y-2">
          {photos.map((photo, index) => (
            <p
              key={`${photo}-${index}`}
              className="truncate rounded-lg bg-[#FAF9F6] px-3 py-2 text-xs text-[#777777]"
            >
              {photo}
            </p>
          ))}
        </div>
      )}
    </div>
  )
}

type ProductGroup =
  | 'Windows'
  | 'Specialty'
  | 'Patio Doors'
  | 'Entry Doors'


type SpecialtyVariant = {
  title: string
  subtitle: string
  image: string
}

type SpecialtyFamily = {
  title: string
  subtitle: string
  variants: SpecialtyVariant[]
}

const specialtyFamilies: SpecialtyFamily[] = [
  {
    title: 'Radius Top',
    subtitle: 'Arched architectural windows',
    variants: [
      {
        title: 'Equal Leg Arch',
        subtitle: 'Symmetrical radius top',
        image: equalLegArchImage,
      },
      {
        title: 'Springline',
        subtitle: 'Classic springline arch',
        image: springlineImage,
      },
      {
        title: 'Unequal Leg Arch - Left',
        subtitle: 'Exterior view · Left',
        image: unequalLegArchLeftImage,
      },
      {
        title: 'Unequal Leg Arch - Right',
        subtitle: 'Exterior view · Right',
        image: unequalLegArchRightImage,
      },
    ],
  },
  {
    title: 'Triangle',
    subtitle: 'Angular architectural windows',
    variants: [
      {
        title: 'Trapezoid',
        subtitle: 'Sloped geometric window',
        image: trapezoidImage,
      },
      {
        title: 'Right Triangle - Left',
        subtitle: 'Exterior view · Left',
        image: rightTriangleLeftImage,
      },
      {
        title: 'Right Triangle - Right',
        subtitle: 'Exterior view · Right',
        image: rightTriangleRightImage,
      },
      {
        title: 'Triangle',
        subtitle: 'Symmetrical triangle',
        image: triangleImage,
      },
    ],
  },
  {
    title: 'Polygon',
    subtitle: 'Multi-sided geometric windows',
    variants: [
      {
        title: 'Octagon',
        subtitle: 'Eight-sided window',
        image: octagonImage,
      },
      {
        title: 'Hexagon',
        subtitle: 'Six-sided window',
        image: hexagonImage,
      },
    ],
  },
  {
    title: 'Circle',
    subtitle: 'Round architectural windows',
    variants: [
      {
        title: 'Circle',
        subtitle: 'Full round window',
        image: circleImage,
      },
    ],
  },
  {
    title: 'Pentagon',
    subtitle: 'Five-sided architectural windows',
    variants: [
      {
        title: 'Peak Pentagon',
        subtitle: 'Tall peaked pentagon',
        image: peakPentagonImage,
      },
      {
        title: 'Pentagon',
        subtitle: 'Classic pentagon',
        image: pentagonImage,
      },
    ],
  },
  {
    title: 'Part-Circle',
    subtitle: 'Partial-radius architectural windows',
    variants: [
      {
        title: 'Circle Top',
        subtitle: 'Half-round window',
        image: circleTopImage,
      },
      {
        title: 'Chord',
        subtitle: 'Segmented radius window',
        image: chordImage,
      },
      {
        title: 'Quarter Circle - Left',
        subtitle: 'Exterior view · Left',
        image: quarterCircleLeftImage,
      },
      {
        title: 'Quarter Circle - Right',
        subtitle: 'Exterior view · Right',
        image: quarterCircleRightImage,
      },
    ],
  },
]

type SpecialtySelectorProps = {
  impact: boolean
  onSelect: (
    category: ProductCategory,
    impact: boolean,
    configuration?: string,
  ) => void
}

function SpecialtySelector({
  impact,
  onSelect,
}: SpecialtySelectorProps) {
  const [variantIndexes, setVariantIndexes] =
    useState<number[]>(
      () => specialtyFamilies.map(() => 0),
    )

  function moveVariant(
    familyIndex: number,
    direction: number,
  ) {
    setVariantIndexes((current) => {
      const next = [...current]
      const count =
        specialtyFamilies[familyIndex].variants.length

      next[familyIndex] =
        (next[familyIndex] + direction + count) % count

      return next
    })
  }

  return (
    <div className="overflow-y-auto px-7 py-8 sm:px-10">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B59A68]">
            Specialty shapes
          </p>
          <p className="mt-1 text-sm text-[#888888]">
            Scroll left or right between families. Use ↑ ↓ to explore each shape.
          </p>
        </div>

        <div className="hidden text-xs font-semibold uppercase tracking-[0.14em] text-[#999999] md:block">
          ← Scroll to explore →
        </div>
      </div>

      <div className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-6">
        {specialtyFamilies.map((family, familyIndex) => {
          const variantIndex =
            variantIndexes[familyIndex] ?? 0

          const variant =
            family.variants[variantIndex]

          return (
            <div
              key={family.title}
              className="group relative flex min-h-[560px] w-[300px] flex-none snap-start flex-col overflow-hidden rounded-[24px] border border-[#DEDAD1] bg-white text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#B59A68] hover:shadow-xl sm:w-[340px]"
            >
              <div className="relative h-[380px] overflow-hidden bg-[#F1EFEA]">
                <img
                  src={variant.image}
                  alt={variant.title}
                  className="h-full w-full object-cover object-center transition duration-500"
                />

                <span
                  className={`absolute left-5 top-5 rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] ${
                    impact
                      ? 'bg-[#B59A68] text-white'
                      : 'bg-[#222222] text-white'
                  }`}
                >
                  {impact ? 'Impact' : 'Non-Impact'}
                </span>

                {family.variants.length > 1 && (
                  <div className="absolute right-4 top-1/2 flex -translate-y-1/2 flex-col gap-2">
                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation()
                        moveVariant(familyIndex, -1)
                      }}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/70 bg-white/90 text-xl text-[#444444] shadow-md backdrop-blur transition hover:bg-white hover:text-[#B59A68]"
                      aria-label={`Previous ${family.title} shape`}
                    >
                      ↑
                    </button>

                    <div className="rounded-full bg-black/65 px-2.5 py-1 text-center text-[10px] font-semibold text-white backdrop-blur">
                      {variantIndex + 1}/{family.variants.length}
                    </div>

                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation()
                        moveVariant(familyIndex, 1)
                      }}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/70 bg-white/90 text-xl text-[#444444] shadow-md backdrop-blur transition hover:bg-white hover:text-[#B59A68]"
                      aria-label={`Next ${family.title} shape`}
                    >
                      ↓
                    </button>
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B59A68]">
                  {family.title}
                </p>

                <h3 className="mt-2 text-2xl font-light text-[#333333]">
                  {variant.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-[#888888]">
                  {variant.subtitle}
                </p>

                {family.variants.length > 1 && (
                  <div className="mt-4 flex gap-1.5">
                    {family.variants.map((_, index) => (
                      <span
                        key={index}
                        className={`h-1.5 rounded-full transition-all ${
                          index === variantIndex
                            ? 'w-6 bg-[#B59A68]'
                            : 'w-1.5 bg-[#DDD8CE]'
                        }`}
                      />
                    ))}
                  </div>
                )}

                <button
                  type="button"
                  onClick={() =>
                      onSelect(
                        'Shape',
                        impact,
                        variant.title,
                      )
                    }
                  className="mt-auto pt-5 text-left"
                >
                  <span className="inline-flex items-center text-xs font-semibold uppercase tracking-[0.14em] text-[#555555] transition hover:text-[#B59A68]">
                    Select {variant.title} →
                  </span>
                </button>
              </div>
            </div>
          )
        })}
      </div>

      <p className="mt-1 text-center text-xs font-semibold uppercase tracking-[0.18em] text-[#AAA49A]">
        ← Scroll to explore all specialty shapes →
      </p>
    </div>
  )
}

type VisualProductSelectorProps = {
  impact: boolean
  onImpactChange: (impact: boolean) => void
  onSelect: (
    category: ProductCategory,
    impact: boolean,
    configuration?: string,
  ) => void
  onClose: () => void
}

function VisualProductSelector({
  impact,
  onImpactChange,
  onSelect,
  onClose,
}: VisualProductSelectorProps) {
  const [selectedGroup, setSelectedGroup] =
    useState<ProductGroup | null>(null)

  const visualProducts: {
    category: ProductCategory
    group: ProductGroup
    title: string
    subtitle: string
    image: string
  }[] = [
    {
      category: 'Double Hung',
      group: 'Windows',
      title: 'Double Hung',
      subtitle: 'Both upper & lower sash operable',
      image: doubleHungHouseImage,
    },
    {
      category: 'Single Hung',
      group: 'Windows',
      title: 'Single Hung',
      subtitle: 'Fixed upper sash · operable lower sash',
      image: doubleHungHouseImage,
    },
    {
      category: 'Sliding Window',
      group: 'Windows',
      title: 'Slider / Glider',
      subtitle: 'Horizontal operation',
      image: slidingImage,
    },
    {
      category: 'Casement',
      group: 'Windows',
      title: 'Casement',
      subtitle: 'Crank-out operation',
      image: casementImage,
    },
    {
      category: 'Awning',
      group: 'Windows',
      title: 'Awning',
      subtitle: 'Top-hinged operation',
      image: awningHouseImage,
    },
    {
      category: 'Picture Window',
      group: 'Windows',
      title: 'Picture',
      subtitle: 'Fixed glass',
      image: pictureImage,
    },
    {
      category: 'Shape',
      group: 'Specialty',
      title: 'Geometric / Shape',
      subtitle: 'Custom architectural shapes',
      image: pictureImage,
    },
    {
      category: 'Transom',
      group: 'Specialty',
      title: 'Transom',
      subtitle: 'Fixed transom window',
      image: pictureImage,
    },
    {
      category: 'Sliding Glass Door',
      group: 'Patio Doors',
      title: 'Sliding Glass Door',
      subtitle: 'Sliding patio door system',
      image: slidingGlassDoorImage,
    },
    {
      category: 'French Door',
      group: 'Patio Doors',
      title: 'French Door',
      subtitle: 'Hinged patio door system',
      image: frenchDoorImage,
    },
    {
      category: 'Entry Door',
      group: 'Entry Doors',
      title: 'Entry Door',
      subtitle: 'Exterior entry system',
      image: entryDoorImage,
    },
  ]

  const categoryCards: {
    group: ProductGroup
    title: string
    subtitle: string
    image: string
  }[] = [
    {
      group: 'Windows',
      title: 'Windows',
      subtitle: 'Hung, sliding, casement, awning & picture',
      image: doubleHungHouseImage,
    },
    {
      group: 'Specialty',
      title: 'Specialty',
      subtitle: 'Shapes, geometric & transom windows',
      image: specialtyHouseImage,
    },
    {
      group: 'Patio Doors',
      title: 'Patio Doors',
      subtitle: 'Sliding glass & French doors',
      image: slidingGlassDoorImage,
    },
    {
      group: 'Entry Doors',
      title: 'Entry Doors',
      subtitle: 'Exterior entry door systems',
      image: entryDoorImage,
    },
  ]

  const filteredProducts = visualProducts.filter(
    (product) => product.group === selectedGroup,
  )

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <div className="flex max-h-[94vh] w-full max-w-[1500px] flex-col overflow-hidden rounded-[28px] bg-[#F7F5F0] shadow-2xl">
        <div className="flex items-start justify-between border-b border-[#DDD8CE] bg-white px-7 py-6 sm:px-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B59A68]">
              Add opening
            </p>

            <h2 className="mt-2 text-3xl font-light text-[#333333]">
              {selectedGroup
                ? `Select ${selectedGroup}`
                : 'Select category'}
            </h2>

            <p className="mt-2 text-sm text-[#888888]">
              {selectedGroup
                ? 'Choose the product type for this opening.'
                : 'Choose a product category to continue.'}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#DDD8CE] bg-white text-2xl font-light text-[#777777] transition hover:border-[#B59A68] hover:text-[#B59A68]"
            aria-label="Close product selector"
          >
            ×
          </button>
        </div>

        {!selectedGroup ? (
          <div className="overflow-y-auto px-7 py-8 sm:px-10">
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {categoryCards.map((category) => (
                <button
                  key={category.group}
                  type="button"
                  onClick={() =>
                    setSelectedGroup(category.group)
                  }
                  className="group flex min-h-[560px] flex-col overflow-hidden rounded-[24px] border border-[#DEDAD1] bg-white text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#B59A68] hover:shadow-xl"
                >
                  <div className="flex h-[400px] items-center justify-center overflow-hidden bg-[#F1EFEA]">
                    <img
                      src={category.image}
                      alt={category.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B59A68]">
                      Category
                    </p>

                    <h3 className="mt-2 text-2xl font-light text-[#333333]">
                      {category.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-[#888888]">
                      {category.subtitle}
                    </p>

                    <div className="mt-auto pt-5">
                      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#555555] transition group-hover:text-[#B59A68]">
                        View products →
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DDD8CE] bg-[#EEEAE2] px-7 py-4 sm:px-10">
              <button
                type="button"
                onClick={() => setSelectedGroup(null)}
                className="text-xs font-semibold uppercase tracking-[0.14em] text-[#666666] transition hover:text-[#B59A68]"
              >
                ← Back to categories
              </button>

              <div className="flex items-center rounded-full bg-white p-1 shadow-sm">
                <button
                  type="button"
                  onClick={() => onImpactChange(false)}
                  className={`rounded-full px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition ${
                    !impact
                      ? 'bg-[#222222] text-white'
                      : 'text-[#888888] hover:text-[#333333]'
                  }`}
                >
                  Non-Impact
                </button>

                <button
                  type="button"
                  onClick={() => onImpactChange(true)}
                  className={`rounded-full px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition ${
                    impact
                      ? 'bg-[#B59A68] text-white'
                      : 'text-[#888888] hover:text-[#333333]'
                  }`}
                >
                  Impact
                </button>
              </div>
            </div>

            {selectedGroup === 'Specialty' ? (
              <SpecialtySelector
                impact={impact}
                onSelect={onSelect}
              />
            ) : (
            <div className="overflow-y-auto px-7 py-8 sm:px-10">
              <div className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-6">
                {filteredProducts.map((product) => (
                  <button
                    key={product.category}
                    type="button"
                    onClick={() =>
                      onSelect(product.category, impact)
                    }
                    className="group relative flex min-h-[520px] w-[300px] flex-none snap-start flex-col overflow-hidden rounded-[24px] border border-[#DEDAD1] bg-white text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#B59A68] hover:shadow-xl sm:w-[340px]"
                  >
                    <div className="relative flex h-[360px] items-center justify-center overflow-hidden bg-[#F1EFEA] p-7">
                      <img
                        src={product.image}
                        alt={product.title}
                        className="max-h-full max-w-full object-contain transition duration-500 group-hover:scale-[1.04]"
                      />

                      <span
                        className={`absolute left-5 top-5 rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] ${
                          impact
                            ? 'bg-[#B59A68] text-white'
                            : 'bg-[#222222] text-white'
                        }`}
                      >
                        {impact ? 'Impact' : 'Non-Impact'}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B59A68]">
                        Product
                      </p>

                      <h3 className="mt-2 text-2xl font-light text-[#333333]">
                        {product.title}
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-[#888888]">
                        {product.subtitle}
                      </p>

                      <div className="mt-auto pt-5">
                        <span className="inline-flex items-center text-xs font-semibold uppercase tracking-[0.14em] text-[#555555] transition group-hover:text-[#B59A68]">
                          Select product →
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

