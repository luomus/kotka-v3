import { FieldType, PresetSetup } from '@luomus/label-designer';

export const insectaDet: PresetSetup = {
  name: 'InsectaDet',
  setup: {
    page: {
      'height.mm': 297,
      'width.mm': 210,
      'paddingTop.mm': 10,
      'paddingLeft.mm': 10,
      'paddingBottom.mm': 10,
      'paddingRight.mm': 10,
    },
    label: {
      'height.mm': 10,
      'width.mm': 35,
      'marginTop.mm': 1,
      'marginLeft.mm': 1,
      'marginBottom.mm': 1,
      'marginRight.mm': 1,
      'font-family': 'Arial',
      'font-size.pt': 4,
    },
    border: 'none',
    labelItems: [
      {
        type: 'field',
        style: { 'width.mm': 10, 'height.mm': 10 },
        x: 0,
        y: 0,
        fields: [
          {
            field: 'documentURI',
            content: 'http://tun.fi/ID',
            label: 'URI - QRCode',
            type: FieldType.qrCode,
          },
        ],
        _id: 1,
      },
      {
        type: 'field',
        y: 0,
        x: 11,
        fields: [
          {
            field: 'domain',
            label: 'Domain',
            type: FieldType.id,
            separator: '<br>',
          },
          {
            field: 'id',
            label: 'ID',
            type: FieldType.id,
            prefix: '&nbsp;&nbsp;&nbsp;&nbsp;',
          },
        ],
        style: { 'height.mm': 4, 'width.mm': 24 },
        _id: 2,
      },
      {
        type: 'field',
        y: 4,
        x: 11,
        fields: [
          {
            field: 'taxon',
            label: 'Species',
            separator: ' ',
            style: { 'font-style': 'italic' },
            _menuOpen: true,
          },
          {
            field: 'sex',
            label: 'sex',
            separator: '<br>',
            separatorAlways: true,
            _menuOpen: true,
          },
          {
            field: 'author',
            label: 'Taxon author',
            separator: '<br>',
            _menuOpen: true,
            separatorAlways: true,
          },
          {
            field: 'det',
            label: 'Det.',
            separator: ', ',
            _menuOpen: true,
            suffix: '&nbsp;det.',
          },
        ],
        style: { 'height.mm': 6, 'width.mm': 24 },
        _id: 3,
      },
    ],
    backSideLabelItems: [],
    valueMap: { sex: { 'M - Male': '♂', 'F - Female': '♀' } },
  },
};
