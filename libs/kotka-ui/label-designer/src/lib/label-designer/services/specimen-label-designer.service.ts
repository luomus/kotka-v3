import { Injectable } from '@angular/core';
import {
  FieldType,
  ILabelData,
  ILabelField,
} from '@luomus/label-designer';
import { Observable, of } from 'rxjs';
import { convertYkjToWGS84 } from '@kotka/shared/utils';
import { formatCoordinates } from './coordinate-labels';
import { formatDate } from './date-labels';
import {
  SearchField,
  SearchResult,
} from '@kotka/shared/models';
import { get } from 'lodash';
import { formatDeterminer } from './name-labels';

interface AugmentedFields {
  coordinates_long?: string;
  coordinates_short?: string;
  wgs84Latitude_1dec?: string;
  wgs84Longitude_1dec?: string;
  wgs84Latitude_2dec?: string;
  wgs84Longitude_2dec?: string;
  wgs84Latitude_3dec?: string;
  wgs84Longitude_3dec?: string;
  wgs84Latitude_4dec?: string;
  wgs84Longitude_4dec?: string;
  wgs84Latitude_5dec?: string;
  wgs84Longitude_5dec?: string;
  date_roman?: string;
  date_month?: string;
  legVerbatim_or_leg?: string | string[];
  province?: string;
  detFormatted?: string;
}

interface CustomLabelField extends ILabelField {
  afterField?: string;
}

@Injectable({
  providedIn: 'root',
})
export class SpecimenLabelDesignerService {
  private customFields: CustomLabelField[] = [
    {
      field: 'documentURI',
      content: 'http://tun.fi/ID',
      label: 'URI - QRCode',
      type: FieldType.qrCode,
    },
    {
      field: 'documentURI',
      content: 'http://tun.fi/ID',
      label: 'URI',
      type: FieldType.uri,
    },
    {
      field: '',
      label: 'Free text',
      content: 'Free text',
      type: FieldType.text,
    },
    {
      field: 'coordinates_short',
      label: 'Coordinates (short)',
      afterField: 'coordinatesVerbatim',
    },
    {
      field: 'coordinates_long',
      label: 'Coordinates (long)',
      afterField: 'coordinatesVerbatim',
    },
    {
      field: 'wgs84Latitude_1dec',
      label: 'WGS84 latitude (1 decimal place)',
      afterField: 'wgs84Longitude',
    },
    {
      field: 'wgs84Longitude_1dec',
      label: 'WGS84 longitude (1 decimal place)',
      afterField: 'wgs84Longitude',
    },
    {
      field: 'wgs84Latitude_2dec',
      label: 'WGS84 latitude (2 decimal place)',
      afterField: 'wgs84Longitude',
    },
    {
      field: 'wgs84Longitude_2dec',
      label: 'WGS84 longitude (2 decimal place)',
      afterField: 'wgs84Longitude',
    },
    {
      field: 'wgs84Latitude_3dec',
      label: 'WGS84 latitude (3 decimal place)',
      afterField: 'wgs84Longitude',
    },
    {
      field: 'wgs84Longitude_3dec',
      label: 'WGS84 longitude (3 decimal place)',
      afterField: 'wgs84Longitude',
    },
    {
      field: 'wgs84Latitude_4dec',
      label: 'WGS84 latitude (4 decimal place)',
      afterField: 'wgs84Longitude',
    },
    {
      field: 'wgs84Longitude_4dec',
      label: 'WGS84 longitude (4 decimal place)',
      afterField: 'wgs84Longitude',
    },
    {
      field: 'wgs84Latitude_5dec',
      label: 'WGS84 latitude (5 decimal place)',
      afterField: 'wgs84Longitude',
    },
    {
      field: 'wgs84Longitude_5dec',
      label: 'WGS84 longitude (5 decimal place)',
      afterField: 'wgs84Longitude',
    },
    {
      field: 'date_roman',
      label: 'Date with Roman',
      afterField: 'dateEnd',
    },
    {
      field: 'date_month',
      label: 'Date with abbr. month',
      afterField: 'dateEnd',
    },
    {
      field: 'legVerbatim_or_leg',
      label: 'Leg verbatim or leg',
      afterField: 'legVerbatim',
    },
    {
      field: 'detFormatted',
      label: 'Det. (formatted)',
      afterField: 'det',
    }
  ];

  getAllFields(fields: SearchField[]): ILabelField[] {
    return this.addCustomFields(
      fields.map(({ field, label }) => ({
        field,
        label: label || field,
        type:
          field === 'id'
            ? FieldType.id
            : field === 'domain'
              ? FieldType.domain
              : undefined,
      })),
    );
  }

  getData(
    fields: ILabelField[],
    data: SearchResult[],
  ): Observable<ILabelData[]> {
    return of(
      data.map((row) => {
        const result: ILabelData = {};
        const augmented = this.augmentSearchResult(row);

        for (const { field } of fields) {
          if (!field) {
            continue;
          }

          const value: unknown = get(augmented, field);

          if (
            typeof value === 'string' ||
            typeof value === 'number' ||
            typeof value === 'boolean'
          ) {
            result[field] = value;
          } else if (Array.isArray(value)) {
            result[field] = value.map((item) =>
              typeof item === 'object' ? JSON.stringify(item) : String(item),
            );
          } else if (value !== null && typeof value === 'object') {
            result[field] = JSON.stringify(value);
          }
        }

        return result;
      }),
    );
  }

  private addCustomFields(fields: ILabelField[]): ILabelField[] {
    const result = [...fields];

    for (const cf of [...this.customFields].reverse()) {
      const { afterField, ...item } = cf;

      if (!afterField) {
        result.splice(0, 0, item);
      } else {
        const idx = result.findIndex((f) => f.field === afterField);
        if (idx >= 0) {
          result.splice(idx + 1, 0, item);
        } else {
          result.push(item);
        }
      }
    }

    return result;
  }

  private augmentSearchResult(
    row: SearchResult,
  ): SearchResult & AugmentedFields {
    const result: SearchResult & AugmentedFields = { ...row };

    result.coordinates_short = formatCoordinates(
      result.coordinateSystem,
      result.latitude,
      result.longitude,
      result.wgs84Latitude,
      result.wgs84Longitude,
      result.coordinateRadius,
      'short',
    );
    result.coordinates_long = formatCoordinates(
      result.coordinateSystem,
      result.latitude,
      result.longitude,
      result.wgs84Latitude,
      result.wgs84Longitude,
      result.coordinateRadius,
      'long',
    );

    if (
      result.coordinateSystem === 'MY.coordinateSystemYkj' &&
      result.latitude &&
      result.longitude &&
      !(result.wgs84Latitude && result.wgs84Longitude)
    ) {
      const converted = convertYkjToWGS84(result.latitude, result.longitude);
      if (converted) {
        if (!result.wgs84Latitude) {
          result.wgs84Latitude = converted[0].toString();
        }
        if (!result.wgs84Longitude) {
          result.wgs84Longitude = converted[1].toString();
        }
      }
    }

    if (result.wgs84Latitude) {
      result.wgs84Latitude_1dec = this.roundToDecimals(result.wgs84Latitude, 1);
      result.wgs84Latitude_2dec = this.roundToDecimals(result.wgs84Latitude, 2);
      result.wgs84Latitude_3dec = this.roundToDecimals(result.wgs84Latitude, 3);
      result.wgs84Latitude_4dec = this.roundToDecimals(result.wgs84Latitude, 4);
      result.wgs84Latitude_5dec = this.roundToDecimals(result.wgs84Latitude, 5);
    }
    if (result.wgs84Longitude) {
      result.wgs84Longitude_1dec = this.roundToDecimals(result.wgs84Longitude, 1);
      result.wgs84Longitude_2dec = this.roundToDecimals(result.wgs84Longitude, 2);
      result.wgs84Longitude_3dec = this.roundToDecimals(result.wgs84Longitude, 3);
      result.wgs84Longitude_4dec = this.roundToDecimals(result.wgs84Longitude, 4);
      result.wgs84Longitude_5dec = this.roundToDecimals(result.wgs84Longitude, 5);
    }

    result.date_roman = formatDate(result.dateBegin, result.dateEnd);
    result.date_month = formatDate(result.dateBegin, result.dateEnd, 'abbr');

    result.legVerbatim_or_leg = result.legVerbatim || result.leg;
    result.province = result.biologicalProvince || result.administrativeProvince;
    if ('det' in result) {
      result.detFormatted = formatDeterminer(result.det);
    }

    return result;
  }

  private roundToDecimals(
    value: string | undefined,
    decimals: number,
  ): string | undefined {
    const num = Number(value);
    return Number.isNaN(num) ? undefined : num.toFixed(decimals);
  }
}
