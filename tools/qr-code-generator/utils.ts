export type GeneratorMode = 'qr' | 'barcode';

export type QrContentType =
  | 'url'
  | 'text'
  | 'email'
  | 'phone'
  | 'sms'
  | 'wifi'
  | 'vcard';

export type QrErrorCorrectionLevel = 'L' | 'M' | 'Q' | 'H';
export type WifiEncryption = 'WPA' | 'WEP' | 'nopass';

export type BarcodeFormat =
  | 'CODE128'
  | 'CODE39'
  | 'EAN13'
  | 'EAN8'
  | 'UPC'
  | 'UPCE'
  | 'ITF14'
  | 'ITF'
  | 'MSI'
  | 'pharmacode'
  | 'codabar';

export type BarcodeTextAlign = 'left' | 'center' | 'right';
export type BarcodeTextPosition = 'bottom' | 'top';

export interface QrContentForm {
  type: QrContentType;
  text: string;
  url: string;
  emailAddress: string;
  emailSubject: string;
  emailBody: string;
  phone: string;
  smsNumber: string;
  smsMessage: string;
  wifiSsid: string;
  wifiPassword: string;
  wifiEncryption: WifiEncryption;
  wifiHidden: boolean;
  vcardName: string;
  vcardCompany: string;
  vcardTitle: string;
  vcardPhone: string;
  vcardEmail: string;
  vcardWebsite: string;
}

export interface QrStyleOptions {
  size: number;
  margin: number;
  errorCorrectionLevel: QrErrorCorrectionLevel;
  foregroundColor: string;
  backgroundColor: string;
}

export interface BarcodeForm {
  format: BarcodeFormat;
  value: string;
}

export interface BarcodeStyleOptions {
  width: number;
  height: number;
  margin: number;
  displayValue: boolean;
  fontSize: number;
  textAlign: BarcodeTextAlign;
  textPosition: BarcodeTextPosition;
  lineColor: string;
  backgroundColor: string;
}

export interface BarcodeFormatInfo {
  value: BarcodeFormat;
  label: string;
  description: string;
  placeholder: string;
  hint: string;
}

export const barcodeFormats: BarcodeFormatInfo[] = [
  {
    value: 'CODE128',
    label: 'CODE 128',
    description: 'Most versatile',
    placeholder: 'SKU-12345-ABC',
    hint: 'Any printable ASCII text (letters, numbers, symbols).',
  },
  {
    value: 'CODE39',
    label: 'CODE 39',
    description: 'Industrial standard',
    placeholder: 'ABC-1234',
    hint: 'Uppercase A–Z, digits 0–9, and - . $ / + % space.',
  },
  {
    value: 'EAN13',
    label: 'EAN-13',
    description: 'Retail barcode',
    placeholder: '5901234123457',
    hint: '12 digits (checksum auto-added) or full 13-digit EAN.',
  },
  {
    value: 'EAN8',
    label: 'EAN-8',
    description: 'Small packages',
    placeholder: '96385074',
    hint: '7 digits (checksum auto-added) or full 8-digit EAN.',
  },
  {
    value: 'UPC',
    label: 'UPC-A',
    description: 'US retail',
    placeholder: '012345678905',
    hint: '11 digits (checksum auto-added) or full 12-digit UPC-A.',
  },
  {
    value: 'UPCE',
    label: 'UPC-E',
    description: 'Compact UPC',
    placeholder: '01234565',
    hint: '6–8 digit UPC-E code.',
  },
  {
    value: 'ITF14',
    label: 'ITF-14',
    description: 'Shipping cartons',
    placeholder: '10012345678902',
    hint: '13 digits (checksum auto-added) or full 14-digit ITF-14.',
  },
  {
    value: 'ITF',
    label: 'ITF / I2of5',
    description: 'Logistics',
    placeholder: '12345670',
    hint: 'Even number of digits only.',
  },
  {
    value: 'MSI',
    label: 'MSI',
    description: 'Inventory',
    placeholder: '1234567',
    hint: 'Digits 0–9 only.',
  },
  {
    value: 'pharmacode',
    label: 'Pharmacode',
    description: 'Pharma packaging',
    placeholder: '1234',
    hint: 'Integer from 3 to 131070.',
  },
  {
    value: 'codabar',
    label: 'Codabar',
    description: 'Libraries & labs',
    placeholder: 'A123456B',
    hint: 'Starts and ends with A–D; body uses 0–9 and - $ : / . +',
  },
];

export const defaultQrContent: QrContentForm = {
  type: 'url',
  text: 'QuickUtils makes everyday web tools fast and free.',
  url: 'https://quickutils.in',
  emailAddress: '',
  emailSubject: '',
  emailBody: '',
  phone: '',
  smsNumber: '',
  smsMessage: '',
  wifiSsid: '',
  wifiPassword: '',
  wifiEncryption: 'WPA',
  wifiHidden: false,
  vcardName: '',
  vcardCompany: '',
  vcardTitle: '',
  vcardPhone: '',
  vcardEmail: '',
  vcardWebsite: '',
};

export const defaultQrStyle: QrStyleOptions = {
  size: 320,
  margin: 2,
  errorCorrectionLevel: 'M',
  foregroundColor: '#1a1917',
  backgroundColor: '#ffffff',
};

export const defaultBarcodeForm: BarcodeForm = {
  format: 'CODE128',
  value: 'QUICKUTILS-001',
};

export const defaultBarcodeStyle: BarcodeStyleOptions = {
  width: 2,
  height: 100,
  margin: 10,
  displayValue: true,
  fontSize: 16,
  textAlign: 'center',
  textPosition: 'bottom',
  lineColor: '#1a1917',
  backgroundColor: '#ffffff',
};

function escapeWifiValue(value: string): string {
  return value.replace(/([\\;,":])/g, '\\$1');
}

function encodeMailtoField(value: string): string {
  return encodeURIComponent(value.trim()).replace(/%20/g, '+');
}

function normalizeUrl(value: string): string {
  const trimmedValue: string = value.trim();

  if (!trimmedValue) return '';
  if (/^[a-z][a-z0-9+.-]*:/i.test(trimmedValue)) return trimmedValue;

  return `https://${trimmedValue}`;
}

function buildVCard(form: QrContentForm): string {
  const lines: string[] = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${form.vcardName.trim()}`,
  ];

  if (form.vcardCompany.trim()) lines.push(`ORG:${form.vcardCompany.trim()}`);
  if (form.vcardTitle.trim()) lines.push(`TITLE:${form.vcardTitle.trim()}`);
  if (form.vcardPhone.trim()) lines.push(`TEL:${form.vcardPhone.trim()}`);
  if (form.vcardEmail.trim()) lines.push(`EMAIL:${form.vcardEmail.trim()}`);
  if (form.vcardWebsite.trim()) lines.push(`URL:${normalizeUrl(form.vcardWebsite)}`);

  lines.push('END:VCARD');

  return lines.join('\n');
}

export function buildQrPayload(form: QrContentForm): string {
  switch (form.type) {
    case 'url':
      return normalizeUrl(form.url);
    case 'text':
      return form.text.trim();
    case 'email': {
      const address: string = form.emailAddress.trim();
      const queryParts: string[] = [];

      if (form.emailSubject.trim()) {
        queryParts.push(`subject=${encodeMailtoField(form.emailSubject)}`);
      }
      if (form.emailBody.trim()) {
        queryParts.push(`body=${encodeMailtoField(form.emailBody)}`);
      }

      return `mailto:${address}${queryParts.length > 0 ? `?${queryParts.join('&')}` : ''}`;
    }
    case 'phone':
      return `tel:${form.phone.trim()}`;
    case 'sms':
      return `SMSTO:${form.smsNumber.trim()}:${form.smsMessage.trim()}`;
    case 'wifi':
      return [
        'WIFI:',
        `T:${form.wifiEncryption};`,
        `S:${escapeWifiValue(form.wifiSsid.trim())};`,
        form.wifiEncryption === 'nopass'
          ? ''
          : `P:${escapeWifiValue(form.wifiPassword)};`,
        form.wifiHidden ? 'H:true;' : '',
        ';',
      ].join('');
    case 'vcard':
      return buildVCard(form);
  }
}

export function getQrPayloadError(form: QrContentForm): string | null {
  switch (form.type) {
    case 'url':
      return normalizeUrl(form.url) ? null : 'Enter a URL to generate a QR code.';
    case 'text':
      return form.text.trim() ? null : 'Enter text to generate a QR code.';
    case 'email':
      return form.emailAddress.trim()
        ? null
        : 'Enter an email address to generate a QR code.';
    case 'phone':
      return form.phone.trim() ? null : 'Enter a phone number to generate a QR code.';
    case 'sms':
      return form.smsNumber.trim()
        ? null
        : 'Enter a phone number for the SMS QR code.';
    case 'wifi':
      return form.wifiSsid.trim()
        ? null
        : 'Enter a Wi-Fi network name to generate a QR code.';
    case 'vcard':
      return form.vcardName.trim()
        ? null
        : 'Enter a contact name to generate a vCard QR code.';
  }
}

export function getQrFileName(form: QrContentForm, extension: 'png' | 'svg'): string {
  const labelByType: Record<QrContentType, string> = {
    url: 'url',
    text: 'text',
    email: 'email',
    phone: 'phone',
    sms: 'sms',
    wifi: 'wifi',
    vcard: 'vcard',
  };

  return `quickutils-${labelByType[form.type]}-qr-code.${extension}`;
}

export function getBarcodeFormatInfo(format: BarcodeFormat): BarcodeFormatInfo {
  return (
    barcodeFormats.find((item: BarcodeFormatInfo) => item.value === format) ??
    barcodeFormats[0]!
  );
}

function isDigitsOnly(value: string): boolean {
  return /^\d+$/.test(value);
}

function isEvenDigitLength(value: string): boolean {
  return isDigitsOnly(value) && value.length % 2 === 0 && value.length > 0;
}

function isValidCode39(value: string): boolean {
  return /^[0-9A-Z\-. $/+%]+$/.test(value);
}

function isValidCodabar(value: string): boolean {
  return /^[A-Da-d][0-9\-$:/.+]+[A-Da-d]$/.test(value);
}

function isValidPharmacode(value: string): boolean {
  if (!/^\d+$/.test(value)) return false;
  const number: number = Number(value);
  return number >= 3 && number <= 131070;
}

export function getBarcodeValueError(
  form: BarcodeForm,
): string | null {
  const value: string = form.value.trim();

  if (!value) {
    return 'Enter a value to generate a barcode.';
  }

  switch (form.format) {
    case 'CODE128':
      return null;
    case 'CODE39':
      return isValidCode39(value.toUpperCase())
        ? null
        : 'CODE 39 allows A–Z, 0–9, and - . $ / + % space only.';
    case 'EAN13':
      return isDigitsOnly(value) && (value.length === 12 || value.length === 13)
        ? null
        : 'EAN-13 needs 12 or 13 digits.';
    case 'EAN8':
      return isDigitsOnly(value) && (value.length === 7 || value.length === 8)
        ? null
        : 'EAN-8 needs 7 or 8 digits.';
    case 'UPC':
      return isDigitsOnly(value) && (value.length === 11 || value.length === 12)
        ? null
        : 'UPC-A needs 11 or 12 digits.';
    case 'UPCE':
      return isDigitsOnly(value) &&
        (value.length === 6 || value.length === 7 || value.length === 8)
        ? null
        : 'UPC-E needs 6, 7, or 8 digits.';
    case 'ITF14':
      return isDigitsOnly(value) && (value.length === 13 || value.length === 14)
        ? null
        : 'ITF-14 needs 13 or 14 digits.';
    case 'ITF':
      return isEvenDigitLength(value)
        ? null
        : 'ITF needs an even number of digits.';
    case 'MSI':
      return isDigitsOnly(value) ? null : 'MSI allows digits 0–9 only.';
    case 'pharmacode':
      return isValidPharmacode(value)
        ? null
        : 'Pharmacode needs an integer from 3 to 131070.';
    case 'codabar':
      return isValidCodabar(value)
        ? null
        : 'Codabar must start and end with A–D (e.g. A123456B).';
  }
}

export function normalizeBarcodeValue(
  format: BarcodeFormat,
  value: string,
): string {
  const trimmed: string = value.trim();

  if (format === 'CODE39') return trimmed.toUpperCase();
  if (format === 'codabar') {
    if (trimmed.length < 2) return trimmed.toUpperCase();
    const start: string = trimmed[0]!.toUpperCase();
    const end: string = trimmed[trimmed.length - 1]!.toUpperCase();
    return `${start}${trimmed.slice(1, -1)}${end}`;
  }

  return trimmed;
}

export function getBarcodeFileName(
  form: BarcodeForm,
  extension: 'png' | 'svg',
): string {
  const safeFormat: string = form.format.toLowerCase();
  return `quickutils-${safeFormat}-barcode.${extension}`;
}
