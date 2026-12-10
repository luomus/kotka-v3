import { domainMap } from '@kotka/shared/utils';
import { FieldType, PresetSetup } from '@luomus/label-designer';

/** Converted from Kotka v2 label format "HERMA 4607" (kotka/label/herma.phtml). */
export const herma4607: PresetSetup = {
  name: 'HERMA 4607',
  setup: {
    page: {
      'height.mm': 297,
      'width.mm': 210,
      'paddingTop.mm': 16,
      'paddingLeft.mm': 7,
      'paddingBottom.mm': 7,
      'paddingRight.mm': 7,
    },
    label: {
      'height.mm': 16.2,
      'width.mm': 47,
      'marginTop.mm': 1,
      'marginLeft.mm': 1,
      'marginBottom.mm': 0,
      'marginRight.mm': 0,
      'font-family': 'Arial',
      'font-size.pt': 3.4,
    },
    border: 'none',
    labelItems: [
      {
        type: 'field',
        style: { 'width.mm': 8, 'height.mm': 8 },
        x: 1.5,
        y: 0.2,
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
        x: 9.5,
        fields: [
          {
            field: 'domain',
            label: 'Domain',
            content: 'http://tun.fi/',
            type: FieldType.domain,
            separator: '<br>',
          },
          {
            field: 'documentID',
            label: 'ID',
            type: FieldType.id,
            content: 'ID',
            prefix: '&nbsp;&nbsp;&nbsp;&nbsp;',
          },
        ],
        style: { 'height.mm': 8, 'width.mm': 37.5, 'line-height': '1.19' },
        _id: 2,
      },
    ],
    backSideLabelItems: [],
    valueMap: { domain: domainMap },
  },
};
