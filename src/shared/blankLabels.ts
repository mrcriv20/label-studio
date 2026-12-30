import type { Product } from '../main/types'

const BLANK_LABEL_ID_PREFIX = 'blank:'

/**
 * A printable stand-in for a label design with no product on it. It travels
 * through the same sheet, print, and export paths as a product; renderers check
 * `blankDesign` and leave out every product field. `name` is only for on-screen
 * lists and file names, and never prints.
 */
export function blankLabel(template: { id: string; name: string }): Product {
  return {
    id: `${BLANK_LABEL_ID_PREFIX}${template.id}`,
    blankDesign: true,
    name: `${template.name} (blank)`,
    templateId: template.id,
    price: '',
    category: '',
    servingInfo: '',
    nutritionInfo: '',
    cookingInstructions: '',
    customerName: '',
    labelBackgroundColor: '',
    ingredients: '',
    allergenStatement: '',
    barcodeValue: '',
    barcodeType: 'CODE128',
    barcodeImagePath: null,
    logoImagePath: null,
    showPrice: true,
    showBarcode: true,
    showCookingInstructions: true,
    tillieProductId: null,
    createdAt: '',
    updatedAt: '',
  }
}
