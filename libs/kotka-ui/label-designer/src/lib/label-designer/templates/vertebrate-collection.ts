import { whenNonFinnishCountry } from './template-utils';
import { domainMap } from '@kotka/shared/utils';
import { FieldType, PresetSetup } from '@luomus/label-designer';

/** Converted from Kotka v2 label format "Vertebrate collection" (kotka/label/vertebrate_1.phtml). */
export const vertebrateCollection: PresetSetup = {
  name: 'Vertebrate collection',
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
      'height.mm': 40,
      'width.mm': 66.6,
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
        style: { 'width.mm': 18, 'height.mm': 18 },
        x: 48.6,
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
        y: 2,
        x: 1.5,
        fields: [
          {
            field: 'domain',
            label: 'Domain',
            content: 'http://tun.fi/',
            type: FieldType.domain,
            separator: '',
            style: { 'font-size.pt': 6.5 },
          },
          {
            field: 'documentID',
            label: 'ID',
            content: 'ID',
            type: FieldType.id,
            separator: '<br>',
            separatorAlways: true,
            style: { 'font-weight': 'bold' },
          },
          {
            field: 'originalSpecimenID',
            label: 'Original catalogue number',
            separator: '',
            style: { 'font-weight': 'bold' },
          },
        ],
        style: { 'height.mm': 9, 'width.mm': 46, 'line-height': '1.6' },
        _id: 2,
      },
      {
        type: 'field',
        y: 13.5,
        x: 1.5,
        fields: [
          {
            field: 'taxon',
            label: 'Species',
            separator: '<br>',
            separatorAlways: true,
            style: { 'font-weight': 'bold', 'font-style': 'italic' },
          },
          {
            field: 'author',
            label: 'Taxon author',
            separator: '<br>',
            separatorAlways: true,
          },
          { field: 'sex', label: 'Sex', separator: ' ' },
          { field: 'age', label: 'Age', separator: '' },
        ],
        style: { 'height.mm': 11, 'width.mm': 46, 'font-size.pt': 9 },
        _id: 3,
      },
      {
        type: 'field',
        y: 25,
        x: 1.5,
        fields: [
          {
            field: 'country',
            label: 'Country',
            separator: ', ',
            displayCondition: whenNonFinnishCountry,
          },
          {
            field: 'administrativeProvince',
            label: 'Administrative province',
            separator: ', ',
          },
          { field: 'municipality', label: 'Municipality', separator: ', ' },
          { field: 'locality', label: 'Locality names', separator: '' },
        ],
        style: { 'height.mm': 6, 'width.mm': 63.5, 'line-height': '1.1' },
        _id: 4,
      },
      {
        type: 'field',
        y: 30.8,
        x: 1.5,
        fields: [
          { field: 'dateBegin', label: 'Start date', separator: '' },
          {
            field: 'dateEnd',
            label: 'End date',
            prefix: '-',
            separator: '<br>',
            separatorAlways: true,
          },
          {
            field: 'leg',
            label: 'Leg',
            isArray: true,
            join: ' & ',
            suffix: '&nbsp;&nbsp;leg.',
            separator: '<br>',
          },
          {
            field: 'ring',
            label: 'Ring',
            prefix: 'Ring: ',
            separator: '',
          },
        ],
        style: { 'height.mm': 9.2, 'width.mm': 63.5, 'line-height': '1.1' },
        _id: 5,
      },
    ],
    backSideLabelItems: [],
    valueMap: {
      domain: domainMap,
      sex: { 'M - Male': '♂', 'F - Female': '♀' },
    },
  },
};
