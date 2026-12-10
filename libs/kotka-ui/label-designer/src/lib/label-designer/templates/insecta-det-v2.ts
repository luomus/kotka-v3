import { domainMap } from '@kotka/shared/utils';
import { FieldType, PresetSetup } from '@luomus/label-designer';

/** Converted from Kotka v2 label format "insecta det version 2" (kotka/label/insecta_det_v2.phtml). */
export const insectaDetV2: PresetSetup = {
  name: 'Insecta det version 2',
  setup: {
    page: {
      'height.mm': 297,
      'width.mm': 210,
      'paddingTop.mm': 7,
      'paddingLeft.mm': 7,
      'paddingBottom.mm': 7,
      'paddingRight.mm': 7,
    },
    label: {
      'height.mm': 9,
      'width.mm': 25,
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
        x: 0,
        y: 0.2,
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
        y: 0,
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
            prefix: '&nbsp;&nbsp;',
            separator: '<br>',
            separatorAlways: true,
          },
          {
            field: 'taxon',
            label: 'Species',
            separator: '',
            style: { 'font-style': 'italic' },
          },
          {
            field: 'sex',
            label: 'Sex',
            prefix: ' ',
            separator: '<br>',
            separatorAlways: true,
          },
          {
            field: 'infraRank',
            label: 'Infra rank',
            separator: ' ',
          },
          {
            field: 'infraEpithet',
            label: 'Infra epithet',
            separator: '<br>',
            style: { 'font-style': 'italic' },
          },
          {
            field: 'author',
            label: 'Taxon author',
            separator: '<br>',
            separatorAlways: true,
          },
          {
            field: 'detFormatted',
            label: 'Det. (formatted)',
            separator: ' ',
          },
          { field: 'detDate', label: 'Det date' },
        ],
        style: { 'height.mm': 8.8, 'width.mm': 15.7, 'line-height': '1.19' },
        _id: 2,
      },
    ],
    backSideLabelItems: [],
    valueMap: {
      domain: domainMap,
      sex: {
        'M - Male': '♂',
        'F - Female': '♀',
        'MY.sexM': '♂',
        'MY.sexF': '♀',
      },
      infraRank: {
        'MY.infraRankSsp': 'ssp.',
        'MY.infraRankVar': 'var.',
      },
    },
  },
};
