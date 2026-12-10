import { domainMap } from '@kotka/shared/utils';
import { FieldType, PresetSetup } from '@luomus/label-designer';

/** Converted from Kotka v2 label format "QR + taxon" (kotka/label/qr_taxon.phtml). */
export const qrTaxon: PresetSetup = {
  name: 'QR + taxon',
  setup: {
    page: {
      'height.mm': 297,
      'width.mm': 210,
      'paddingTop.mm': 5,
      'paddingLeft.mm': 5,
      'paddingBottom.mm': 5,
      'paddingRight.mm': 2,
    },
    label: {
      'height.mm': 19,
      'width.mm': 50,
      'marginTop.mm': 0,
      'marginLeft.mm': 0,
      'marginBottom.mm': 0,
      'marginRight.mm': 0,
      'font-family': 'Arial',
      'font-size.pt': 8,
    },
    border: 'thin dotted #ccc',
    labelItems: [
      {
        type: 'field',
        y: 0,
        x: 2,
        fields: [
          {
            field: 'domain',
            label: 'Domain',
            type: FieldType.domain,
          },
        ],
        style: { 'height.mm': 3, 'width.mm': 46, 'font-size.pt': 6.7 },
        _id: 1,
      },
      {
        type: 'field',
        style: { 'width.mm': 13, 'height.mm': 13 },
        x: 0,
        y: 2.3,
        fields: [
          {
            field: 'documentURI',
            content: 'http://tun.fi/ID',
            label: 'URI - QRCode',
            type: FieldType.qrCode,
          },
        ],
        _id: 2,
      },
      {
        type: 'field',
        y: 2.3,
        x: 15,
        fields: [
          {
            field: 'documentID',
            label: 'ID',
            type: FieldType.id,
          },
        ],
        style: {
          'height.mm': 4.5,
          'width.mm': 35,
          'font-weight': 'bold',
          'line-height': '4.5mm',
        },
        _id: 3,
      },
      {
        type: 'field',
        y: 11.9,
        x: 14,
        fields: [
          {
            field: 'taxon',
            label: 'Species',
          },
        ],
        // Item is intentionally narrower than any word so that each word of the taxon wraps on its own line
        // (PHP: str_replace(' ', '<br>', taxon)); the text overflows to the right and is clipped by the label.
        style: {
          'height.mm': 7.1,
          'width.mm': 1,
          'font-size.pt': 9,
          'font-weight': 'bold',
          'font-style': 'italic',
        },
        _id: 4,
      },
    ],
    backSideLabelItems: [],
    valueMap: {
      domain: domainMap,
    },
  },
};
