import { hasValue, whenAll, whenAny } from './template-utils';
import { domainMap } from '@kotka/shared/utils';
import { FieldType, PresetSetup } from '@luomus/label-designer';

/** Converted from Kotka v2 label format "Invertebrate box" (kotka/label/invertebrate_box.phtml). */
export const invertebrateBox: PresetSetup = {
  name: 'Invertebrate box',
  setup: {
    page: {
      'height.mm': 210,
      'width.mm': 297,
      'paddingTop.mm': 5,
      'paddingLeft.mm': 8.5,
      'paddingBottom.mm': 5,
      'paddingRight.mm': 8.5,
    },
    label: {
      'height.mm': 40,
      'width.mm': 70,
      'marginTop.mm': 0,
      'marginLeft.mm': 0,
      'marginBottom.mm': 0,
      'marginRight.mm': 0,
      'font-family': 'Arial',
      'font-size.pt': 7,
    },
    border: '1px solid #ddd',
    labelItems: [
      {
        type: 'field',
        style: { 'width.mm': 15, 'height.mm': 15 },
        x: 50.5,
        y: 3,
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
        y: 3,
        x: 1.5,
        fields: [
          {
            field: 'domain',
            label: 'Domain',
            content: 'http://tun.fi/',
            type: FieldType.domain,
            separator: '',
          },
          {
            field: 'documentID',
            label: 'ID',
            content: 'ID',
            type: FieldType.id,
            style: { 'font-weight': 'bold' },
            styleAppliesTo: 'content',
          },
        ],
        style: { 'height.mm': 3.5, 'width.mm': 48, 'font-size.pt': 8 },
        _id: 2,
      },
      {
        type: 'field',
        y: 10.3,
        x: 1.5,
        fields: [
          {
            field: 'taxon',
            label: 'Species',
            separator: '<br>',
            style: { 'font-style': 'italic' },
          },
          { field: 'author', label: 'Taxon author' },
        ],
        style: { 'height.mm': 7.5, 'width.mm': 48, 'font-size.pt': 8 },
        _id: 3,
      },
      {
        type: 'field',
        y: 21.8,
        x: 1.5,
        fields: [
          {
            field: 'country',
            label: 'Country',
            separator: ' ',
            style: { 'text-transform': 'uppercase' },
            styleAppliesTo: 'content',
          },
          {
            field: 'province',
            label: 'Province',
            separator: ' ',
          },
          { field: 'municipality', label: 'Municipality', separator: ' ' },
          { field: 'locality', label: 'Locality names', separator: ' ' },
          {
            field: 'localityDescription',
            label: 'Locality description',
            separator: ' ',
          },
          {
            field: 'habitatDescription',
            label: 'Habitat description',
            separator: ' ',
          },
          {
            field: 'habitatClassification',
            label: 'Habitat classification',
            prefix: '(',
            suffix: ')',
            separator: ' ',
          },
          {
            field: 'alt',
            label: 'Altitude',
            prefix: 'Alt ',
            suffix: ' m asl. /',
            separator: '',
          },
          {
            field: '',
            label: '<br>',
            type: FieldType.text,
            content: '<br>',
            displayCondition: whenAny(
              hasValue('coordinates_short'),
              hasValue('count'),
            ),
            separator: '',
          },
          {
            field: 'coordinates_short',
            label: 'Coordinates (short)',
            separator: '',
          },
          {
            field: '',
            label: '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;',
            type: FieldType.text,
            content: '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;',
            displayCondition: whenAll(
              hasValue('coordinates_short'),
              hasValue('count'),
            ),
            separator: '',
          },
          {
            field: 'count',
            label: 'Count',
            suffix: ' exx',
            separator: '',
            displayCondition: whenAll(
              hasValue('coordinates_short'),
              hasValue('count'),
            ),
          },
          {
            field: 'date_roman',
            label: 'Date with Roman',
            prefix: '<br>',
            separator: '',
          },
          {
            field: 'legVerbatim_or_leg',
            label: 'Leg verbatim or leg',
            isArray: true,
            join: '; ',
            prefix: '<br>',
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
        style: { 'height.mm': 17, 'width.mm': 67 },
        _id: 4,
      },
    ],
    backSideLabelItems: [],
    valueMap: { domain: domainMap },
  },
};
