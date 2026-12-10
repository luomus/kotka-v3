import { FieldType, PresetSetup } from '@luomus/label-designer';

export const genericLabel: PresetSetup = {
  name: 'GenericLabel',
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
      'marginTop.mm': 0.5,
      'marginLeft.mm': 0.5,
      'marginBottom.mm': 0.5,
      'marginRight.mm': 0.5,
      'font-family': 'Arial',
      'font-size.pt': 5,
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
            field: 'uri',
            content: 'http://tun.fi/ID',
            label: 'URI - QRCode',
            type: FieldType.qrCode,
          },
        ],
        _id: 1,
      },
      {
        type: 'field',
        y: 5,
        x: 10.5,
        fields: [
          {
            field: '',
            label: 'Text line 1',
            type: FieldType.text,
            content: 'Text line 1',
            separator: '<br>',
          },
          {
            field: '',
            label: 'Text line 2',
            type: FieldType.text,
            content: 'Text line 2',
            separator: '<br>',
          },
        ],
        style: { 'height.mm': 5, 'width.mm': 24 },
        _id: 3,
      },
      {
        type: 'field',
        y: 0,
        x: 10.5,
        fields: [
          {
            field: 'domain',
            label: 'Domain',
            content: 'http://tun.fi/',
            type: FieldType.domain,
            separator: '<br>',
          },
          {
            field: 'id',
            label: 'ID',
            type: FieldType.id,
            content: 'ID',
            prefix: '&nbsp;&nbsp;&nbsp;&nbsp;',
            _menuOpen: true,
          },
        ],
        style: { 'height.mm': 4.5, 'width.mm': 24 },
        _id: 4,
      },
    ],
    backSideLabelItems: [],
    valueMap: {},
  },
};
