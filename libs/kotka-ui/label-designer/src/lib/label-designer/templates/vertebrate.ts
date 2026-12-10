import { FieldType, PresetSetup } from '@luomus/label-designer';

export const vertebrate: PresetSetup = {
  name: 'Vertebrate',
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
      'height.mm': 44,
      'width.mm': 61,
      'marginTop.mm': 1,
      'marginLeft.mm': 1,
      'marginBottom.mm': 1,
      'marginRight.mm': 1,
      'font-family': 'Arial',
      'font-size.pt': 7,
    },
    border: 'thin dashed #999',
    labelItems: [
      {
        type: 'field',
        style: { 'width.mm': 15, 'height.mm': 15 },
        x: 45,
        y: 1,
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
        style: {
          'width.mm': 43,
          'height.mm': 4,
          'font-weight': 'bold',
        },
        x: 1,
        y: 1,
        fields: [
          {
            field: 'documentURI',
            content: 'http://tun.fi/ID',
            label: 'URI',
            type: FieldType.id,
          },
        ],
        _id: 2,
      },
      {
        type: 'field',
        y: 6,
        x: 1,
        fields: [
          {
            field: 'originalSpecimenID',
            label: 'Original catalogue number',
          },
        ],
        style: {
          'height.mm': 4,
          'width.mm': 43,
          'font-weight': 'bold',
        },
        _id: 3,
      },
      {
        type: 'field',
        y: 17,
        x: 1,
        fields: [
          {
            field: 'taxon',
            label: 'Species',
            separator: '<br>',
            _menuOpen: true,
            style: { 'font-weight': 'bold', 'font-size.pt': 8 },
            separatorAlways: false,
          },
          {
            field: 'author',
            label: 'Taxon author',
            separator: '<br>',
            _menuOpen: true,
            separatorAlways: true,
          },
          {
            field: 'sex',
            label: 'sex',
            separator: ' ',
            _menuOpen: true,
          },
          { field: 'age', label: 'Age' },
        ],
        style: { 'height.mm': 10, 'width.mm': 59 },
        _id: 4,
      },
      {
        type: 'field',
        y: 28,
        x: 1,
        fields: [
          { field: 'country', label: 'Country' },
          { field: 'municipality', label: 'Municipality' },
          {
            field: 'locality',
            label: 'Locality names',
            separator: '<br>',
            _menuOpen: true,
            separatorAlways: true,
          },
          {
            field: 'dateBegin',
            label: 'Start date',
            separator: '',
            _menuOpen: true,
          },
          {
            field: 'dateEnd',
            label: 'End date',
            separator: '<br>',
            _menuOpen: true,
            separatorAlways: true,
            prefix: '-',
          },
          {
            field: 'leg',
            label: 'Leg',
            isArray: true,
            separator: '<br>',
            _menuOpen: true,
            suffix: '&nbsp;leg.',
            separatorAlways: true,
          },
          {
            field: 'ring',
            label: 'Ring',
            prefix: 'Ring:&nbsp;',
            _menuOpen: true,
          },
        ],
        style: { 'height.mm': 16, 'width.mm': 59 },
        _id: 5,
      },
    ],
    backSideLabelItems: [],
    valueMap: {
      sex: { '': '', 'M - Male': '♂', 'F - Female': '♀' },
      country: { Finland: ' ', FI: ' ', Suomi: ' ' },
    },
  },
};
