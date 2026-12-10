import { domainMap } from '@kotka/shared/utils';
import { FieldType, PresetSetup } from '@luomus/label-designer';

/** Converted from Kotka v2 label format "Invertebrate tube QR" (kotka/label/invertebrate_tube_qr.phtml). */
export const invertebrateTubeQr: PresetSetup = {
  name: 'Invertebrate tube QR',
  setup: {
    page: {
      'height.mm': 210,
      'width.mm': 297,
      'paddingTop.mm': 8,
      'paddingLeft.mm': 8.5,
      'paddingBottom.mm': 13,
      'paddingRight.mm': 8.5,
    },
    label: {
      'height.mm': 27,
      'width.mm': 40,
      'marginTop.mm': 0,
      'marginLeft.mm': 0,
      'marginBottom.mm': 0,
      'marginRight.mm': 0,
      'font-family': 'Arial',
      'font-size.pt': 5,
    },
    border: '1px solid #ddd',
    labelItems: [
      {
        type: 'field',
        style: { 'width.mm': 9, 'height.mm': 9 },
        x: 1.8,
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
        y: 1,
        x: 11.3,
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
            content: 'ID',
            type: FieldType.id,
            style: { 'font-weight': 'bold', 'font-size.pt': 6 },
            styleAppliesTo: 'content',
          },
        ],
        style: {
          'height.mm': 4.5,
          'width.mm': 14,
          'font-size.pt': 4.7,
          'text-align': 'center',
        },
        _id: 2,
      },
      {
        type: 'field',
        y: 10.5,
        x: 0.8,
        fields: [
          {
            field: 'taxon',
            label: 'Species',
            separator: '<br>',
            style: { 'font-style': 'italic', 'font-size.pt': 8 },
          },
          { field: 'author', label: 'Taxon author', prefix: '&nbsp;' },
        ],
        style: { 'height.mm': 6, 'width.mm': 38.4, 'font-size.pt': 6 },
        _id: 3,
      },
      {
        type: 'field',
        y: 17,
        x: 0.8,
        fields: [
          {
            field: 'country',
            label: 'Country',
            separator: ', ',
            style: { 'text-transform': 'uppercase' },
            styleAppliesTo: 'content',
          },
          {
            field: 'province',
            label: 'Province',
            separator: ', ',
          },
          {
            field: 'municipality',
            label: 'Municipality',
            separator: ', ',
            separatorOnlyWhenNextNotEmpty: true,
          },
          { field: 'locality', label: 'Locality names', separator: '' },
          {
            field: 'count',
            label: 'Count',
            prefix: ' ',
            suffix: '&nbsp;exx',
            separator: '',
          },
          {
            field: 'date_roman',
            label: 'Date with Roman',
            prefix: '<br>',
            separator: '',
          },
          {
            field: 'leg',
            label: 'Leg',
            isArray: true,
            join: ' & ',
            prefix: '<br>&nbsp;&nbsp;&nbsp;&nbsp;',
            suffix: '&nbsp;&nbsp;leg.',
            separator: '',
          },
          {
            field: 'legID',
            label: 'Leg ID',
            prefix: ' (',
            suffix: ')',
            separator: '',
          },
        ],
        style: { 'height.mm': 9, 'width.mm': 38.4 },
        _id: 4,
      },
    ],
    backSideLabelItems: [],
    valueMap: { domain: domainMap },
  },
};
