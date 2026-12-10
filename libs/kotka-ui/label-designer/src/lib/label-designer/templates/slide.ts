import { domainMap } from '@kotka/shared/utils';
import { FieldType, PresetSetup } from '@luomus/label-designer';

/** Converted from Kotka v2 label format "Slide" (kotka/label/slide.phtml). */
export const slide: PresetSetup = {
  name: 'Slide',
  setup: {
    page: {
      'height.mm': 297,
      'width.mm': 210,
      'paddingTop.mm': 8,
      'paddingLeft.mm': 5.35,
      'paddingBottom.mm': 5,
      'paddingRight.mm': 5.35,
    },
    label: {
      'height.mm': 20,
      'width.mm': 25,
      'marginTop.mm': 0,
      'marginLeft.mm': 0,
      'marginBottom.mm': 0,
      'marginRight.mm': 0,
      'font-family': 'Arial',
      'font-size.pt': 3.4,
    },
    border: '1px solid #ddd',
    labelItems: [
      {
        type: 'field',
        style: { 'width.mm': 8, 'height.mm': 8 },
        x: 0.8,
        y: 1.2,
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
        y: 1,
        x: 9.3,
        fields: [
          {
            field: 'domain',
            label: 'Domain',
            type: FieldType.domain,
            separator: '<br>',
          },
          {
            field: 'documentID',
            label: 'ID',
            type: FieldType.id,
            style: { 'font-size.pt': 4.4, 'font-weight': 'bold' },
          },
        ],
        style: {
          'height.mm': 3.2,
          'width.mm': 14,
          'font-size.pt': 3.1,
          'text-align': 'center',
          'line-height': '1.3',
        },
        _id: 2,
      },
      {
        type: 'field',
        y: 6.3,
        x: 9.3,
        fields: [
          {
            field: 'taxon',
            label: 'Species',
            separator: ' ',
            style: { 'font-style': 'italic' },
          },
          { field: 'author', label: 'Taxon author' },
        ],
        style: {
          'height.mm': 3.9,
          'width.mm': 14,
          'font-size.pt': 4.4,
          'text-align': 'center',
          'line-height': '1.1',
        },
        _id: 3,
      },
      {
        type: 'field',
        y: 10.2,
        x: 0.8,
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
            prefix: ' ',
            separator: '',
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
            field: 'coordinates_short',
            label: 'Coordinates (short)',
            separator: '<br>',
          },
          {
            field: 'date_roman',
            label: 'Date with Roman',
            separator: '<br>',
          },
          {
            field: 'relationship.host',
            label: 'Host taxon',
            prefix: 'host: ',
            separator: '<br>',
          },
          {
            field: 'leg',
            label: 'Leg',
            isArray: true,
            join: ', ',
            suffix: '&nbsp;&nbsp;leg.',
          },
        ],
        style: { 'height.mm': 8.8, 'width.mm': 23.4, 'line-height': '1.19' },
        _id: 4,
      },
    ],
    backSideLabelItems: [],
    valueMap: {
      domain: domainMap,
    },
  },
};
