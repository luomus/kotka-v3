import { hasValue, whenAll, whenNonFinnishCountry } from './template-utils';
import { domainMap } from '@kotka/shared/utils';
import { FieldType, PresetSetup } from '@luomus/label-designer';

/** Converted from Kotka v2 label format "Invertebrate jar" (kotka/label/invertebrate_jar.phtml). */
export const invertebrateJar: PresetSetup = {
  name: 'Invertebrate jar',
  setup: {
    page: {
      'height.mm': 210,
      'width.mm': 297,
      'paddingTop.mm': 8,
      'paddingLeft.mm': 11,
      'paddingBottom.mm': 12,
      'paddingRight.mm': 11,
    },
    label: {
      'height.mm': 38,
      'width.mm': 55,
      'marginTop.mm': 0,
      'marginLeft.mm': 0,
      'marginBottom.mm': 0,
      'marginRight.mm': 0,
      'font-family': 'Arial',
      'font-size.pt': 8,
    },
    border: '1px solid #ddd',
    labelItems: [
      {
        type: 'field',
        style: { 'width.mm': 13, 'height.mm': 13 },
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
        x: 16.8,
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
            style: { 'font-weight': 'bold', 'font-size.pt': 9 },
            styleAppliesTo: 'content',
          },
        ],
        style: {
          'height.mm': 7,
          'width.mm': 14,
          'font-size.pt': 7.7,
          'text-align': 'center',
        },
        _id: 2,
      },
      {
        type: 'field',
        y: 16,
        x: 0.8,
        fields: [
          {
            field: 'taxon',
            label: 'Species',
            separator: '<br>',
            style: { 'font-style': 'italic', 'font-weight': 'bold' },
          },
          { field: 'author', label: 'Taxon author' },
        ],
        style: { 'height.mm': 7.5, 'width.mm': 53.4, 'font-size.pt': 9 },
        _id: 3,
      },
      {
        type: 'field',
        y: 24,
        x: 0.8,
        fields: [
          {
            field: 'country',
            label: 'Country',
            separator: '',
            displayCondition: whenNonFinnishCountry,
          },
          {
            field: 'administrativeProvince',
            label: 'Administrative province',
            prefix: ', ',
            separator: '',
          },
          {
            field: 'biologicalProvince',
            label: 'Biogeographical province',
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
            separator: '<br>',
            separatorAlways: true,
          },
          { field: 'date_roman', label: 'Date with Roman', separator: '' },
          {
            field: '',
            label: '&nbsp;&nbsp;&nbsp;&nbsp;',
            type: FieldType.text,
            content: '&nbsp;&nbsp;&nbsp;&nbsp;',
            displayCondition: whenAll(
              hasValue('date_roman'),
              hasValue('count'),
            ),
            separator: '',
          },
          {
            field: 'count',
            label: 'Count',
            suffix: '&nbsp;exx',
            separator: '',
          },
          {
            field: 'leg',
            label: 'Leg',
            isArray: true,
            join: ' & ',
            prefix: '<br>',
            suffix: '&nbsp;&nbsp;leg.',
            separator: '',
          },
        ],
        style: { 'height.mm': 13, 'width.mm': 53.4 },
        _id: 4,
      },
    ],
    backSideLabelItems: [],
    valueMap: { domain: domainMap },
  },
};
