import { FieldType, PresetSetup } from '@luomus/label-designer';

/** Converted from Kotka v2 label format "temporary" (kotka/label/temporary.phtml). */
export const temporary: PresetSetup = {
  name: 'Temporary',
  setup: {
    page: {
      'height.mm': 297,
      'width.mm': 210,
      'paddingTop.mm': 5,
      'paddingLeft.mm': 5,
      'paddingBottom.mm': 5,
      'paddingRight.mm': 5,
    },
    label: {
      'height.mm': 22,
      'width.mm': 200,
      'marginTop.mm': 0,
      'marginLeft.mm': 0,
      'marginBottom.mm': 0,
      'marginRight.mm': 0,
      'font-family': 'Arial',
      'font-size.pt': 8,
    },
    border: 'thin dotted #666',
    labelItems: [
      {
        type: 'field',
        style: { 'width.mm': 18, 'height.mm': 18 },
        x: 2,
        y: 2,
        fields: [
          {
            field: 'documentID',
            content: 'GV.123',
            label: 'ID - QRCode',
            type: FieldType.qrCode,
          },
        ],
        _id: 1,
      },
      {
        type: 'field',
        y: 2,
        x: 25.6,
        fields: [
          {
            field: 'taxon',
            label: 'Species',
            separator: ' ',
            separatorAlways: true,
            style: { 'font-style': 'italic', 'font-size.pt': 9 },
          },
          {
            field: 'author',
            label: 'Taxon author',
            separator: '<br>',
            separatorAlways: true,
            style: { 'font-size.pt': 9 },
          },
          {
            field: 'documentURI',
            content: 'http://tun.fi/ID',
            label: 'URI',
            type: FieldType.uri,
            separator: '<br>',
            separatorAlways: true,
            style: { 'font-weight': 'bold' },
          },
          {
            field: 'country',
            label: 'Country',
            separator: '',
            style: { 'text-transform': 'uppercase' },
            styleAppliesTo: 'content',
          },
          {
            field: 'municipality',
            label: 'Municipality',
            prefix: ' ',
            separator: '',
          },
          {
            field: 'locality',
            label: 'Locality names',
            prefix: ' ',
            separator: '',
          },
          {
            field: 'localityDescription',
            label: 'Locality description',
            prefix: ' ',
            separator: '<br>',
            separatorAlways: true,
          },
          {
            field: 'date_roman',
            label: 'Date with Roman',
            separator: '',
          },
          {
            field: 'legVerbatim_or_leg',
            label: 'Leg verbatim or leg',
            isArray: true,
            join: '; ',
            prefix: '&nbsp;&nbsp;&nbsp;&nbsp;',
            separator: '',
          },
        ],
        style: { 'height.mm': 18, 'width.mm': 172.4, 'line-height': '1.3' },
        _id: 2,
      },
    ],
    backSideLabelItems: [],
    valueMap: {},
  },
};
