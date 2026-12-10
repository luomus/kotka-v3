import { FieldType, PresetSetup } from '@luomus/label-designer';

/**
 * Converted from Kotka v2 label format "bryophytes" (kotka/label/bryophyte.phtml).
 */
export const bryophytes: PresetSetup = {
  name: 'Bryophytes',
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
      'height.mm': 90,
      'width.mm': 99,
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
        y: 1,
        x: 58,
        fields: [
          {
            field: 'documentURI',
            content: 'http://tun.fi/ID',
            label: 'URI',
            type: FieldType.uri,
          },
        ],
        style: {
          'height.mm': 2.5,
          'width.mm': 40,
          'font-size.pt': 5,
          'text-align': 'right',
        },
        _id: 1,
      },
      {
        type: 'field',
        y: 3.5,
        x: 2,
        fields: [
          {
            field: '',
            label: 'Text line 1',
            type: FieldType.text,
            content: 'Luomus - Finnish Museum of Natural History',
            separator: '<br>',
          },
          {
            field: '',
            label: 'Text line 2',
            type: FieldType.text,
            content: 'Botanical Museum (H)',
          },
        ],
        style: {
          'height.mm': 7.5,
          'width.mm': 95,
          'font-size.pt': 9,
          'font-weight': 'bold',
          'text-align': 'center',
        },
        _id: 2,
      },
      {
        type: 'field',
        y: 11.5,
        x: 2,
        fields: [
          {
            field: '',
            label: 'Bryophytes of',
            type: FieldType.text,
            content: 'Bryophytes of',
            separator: ' ',
          },
          { field: 'country', label: 'Country' },
        ],
        style: {
          'height.mm': 4,
          'width.mm': 95,
          'font-size.pt': 9,
          'font-weight': 'bold',
          'text-align': 'center',
        },
        _id: 3,
      },
      {
        type: 'field',
        y: 20,
        x: 5,
        fields: [
          {
            field: 'taxon',
            label: 'Species',
            separator: ' ',
            style: { 'font-style': 'italic' },
          },
          { field: 'author', label: 'Taxon author' },
        ],
        style: { 'height.mm': 4.5, 'width.mm': 92, 'font-size.pt': 9 },
        _id: 4,
      },
      {
        type: 'field',
        style: { 'width.mm': 18, 'height.mm': 18 },
        x: 79,
        y: 27,
        fields: [
          {
            field: 'documentURI',
            content: 'http://tun.fi/ID',
            label: 'URI - QRCode',
            type: FieldType.qrCode,
          },
        ],
        _id: 5,
      },
      {
        type: 'field',
        y: 27,
        x: 2,
        fields: [
          {
            field: 'country',
            label: 'Country',
            separator: '',
            style: { 'text-transform': 'uppercase' },
            styleAppliesTo: 'content',
          },
          {
            field: 'province',
            label: 'Province',
            prefix: ', ',
            separator: '',
          },
          {
            field: 'municipality',
            label: 'Municipality',
            prefix: ', ',
            separator: '',
          },
          {
            field: 'locality',
            label: 'Locality names',
            prefix: ', ',
            separator: '',
          },
          {
            field: 'localityDescription',
            label: 'Locality description',
            prefix: ', ',
            separator: '<br>',
            separatorAlways: true,
          },
          {
            field: 'habitatDescription',
            label: 'Habitat description',
            separator: '',
          },
          {
            field: 'habitatClassification',
            label: 'Habitat classification',
            prefix: ' (',
            suffix: ')',
            separator: '',
          },
          {
            field: 'alt',
            label: 'Altitude',
            prefix: ' Alt ',
            suffix: ' m asl. /',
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
            separator: '<br>',
            separatorAlways: true,
          },
          {
            field: 'coordinates_long',
            label: 'Coordinates (long)',
            separator: '<br>',
            separatorAlways: true,
          },
          {
            field: 'documentURI',
            content: 'http://tun.fi/ID',
            label: 'URI',
            type: FieldType.uri,
            prefix: '&nbsp;&nbsp;&nbsp;&nbsp;Specimen ID: ',
          },
        ],
        style: { 'height.mm': 61, 'width.mm': 76, 'line-height': '1.3' },
        _id: 6,
      },
    ],
    backSideLabelItems: [],
    valueMap: {},
  },
};
