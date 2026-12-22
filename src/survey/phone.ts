export type PhoneCountry = { iso: string; name: string; dial: string };

/** Países con prefijo; prioridad LATAM y luego resto del mundo en español. */
export const PHONE_COUNTRIES: readonly PhoneCountry[] = [
  { iso: 'CO', name: 'Colombia', dial: '+57' },
  { iso: 'MX', name: 'México', dial: '+52' },
  { iso: 'AR', name: 'Argentina', dial: '+54' },
  { iso: 'CL', name: 'Chile', dial: '+56' },
  { iso: 'PE', name: 'Perú', dial: '+51' },
  { iso: 'EC', name: 'Ecuador', dial: '+593' },
  { iso: 'VE', name: 'Venezuela', dial: '+58' },
  { iso: 'UY', name: 'Uruguay', dial: '+598' },
  { iso: 'PY', name: 'Paraguay', dial: '+595' },
  { iso: 'BO', name: 'Bolivia', dial: '+591' },
  { iso: 'CR', name: 'Costa Rica', dial: '+506' },
  { iso: 'PA', name: 'Panamá', dial: '+507' },
  { iso: 'GT', name: 'Guatemala', dial: '+502' },
  { iso: 'HN', name: 'Honduras', dial: '+504' },
  { iso: 'SV', name: 'El Salvador', dial: '+503' },
  { iso: 'NI', name: 'Nicaragua', dial: '+505' },
  { iso: 'DO', name: 'República Dominicana', dial: '+1' },
  { iso: 'CU', name: 'Cuba', dial: '+53' },
  { iso: 'PR', name: 'Puerto Rico', dial: '+1' },
  { iso: 'BR', name: 'Brasil', dial: '+55' },
  { iso: 'ES', name: 'España', dial: '+34' },
  { iso: 'US', name: 'Estados Unidos', dial: '+1' },
  { iso: 'CA', name: 'Canadá', dial: '+1' },
] as const;

export const PHONE_COUNTRIES_REST: readonly PhoneCountry[] = [
  { iso: 'AX', name: '', dial: '+358' },
  { iso: 'AS', name: '', dial: '+1' },
  { iso: 'AI', name: '', dial: '+1' },
  { iso: 'AQ', name: '', dial: '+672' },
  { iso: 'AW', name: '', dial: '+297' },
  { iso: 'BM', name: '', dial: '+1' },
  { iso: 'BQ', name: '', dial: '+599' },
  { iso: 'BV', name: '', dial: '+47' },
  { iso: 'IO', name: '', dial: '+246' },
  { iso: 'VG', name: '', dial: '+1' },
  { iso: 'KY', name: '', dial: '+1' },
  { iso: 'HK', name: '', dial: '+852' },
  { iso: 'MO', name: '', dial: '+853' },
  { iso: 'CX', name: '', dial: '+61' },
  { iso: 'CC', name: '', dial: '+61' },
  { iso: 'CW', name: '', dial: '+599' },
  { iso: 'FK', name: '', dial: '+500' },
  { iso: 'FO', name: '', dial: '+298' },
  { iso: 'GF', name: '', dial: '+594' },
  { iso: 'PF', name: '', dial: '+689' },
  { iso: 'TF', name: '', dial: '+262' },
  { iso: 'GI', name: '', dial: '+350' },
  { iso: 'GL', name: '', dial: '+299' },
  { iso: 'GP', name: '', dial: '+590' },
  { iso: 'GU', name: '', dial: '+1' },
  { iso: 'GG', name: '', dial: '+44' },
  { iso: 'HM', name: '', dial: '+672' },
  { iso: 'IM', name: '', dial: '+44' },
  { iso: 'CI', name: '', dial: '+225' },
  { iso: 'JE', name: '', dial: '+44' },
  { iso: 'MQ', name: '', dial: '+596' },
  { iso: 'YT', name: '', dial: '+262' },
  { iso: 'MS', name: '', dial: '+1' },
  { iso: 'NC', name: '', dial: '+687' },
  { iso: 'NF', name: '', dial: '+672' },
  { iso: 'MP', name: '', dial: '+1' },
  { iso: 'PN', name: '', dial: '+870' },
  { iso: 'RE', name: '', dial: '+262' },
  { iso: 'BL', name: '', dial: '+590' },
  { iso: 'SH', name: '', dial: '+290' },
  { iso: 'MF', name: '', dial: '+590' },
  { iso: 'PM', name: '', dial: '+508' },
  { iso: 'SX', name: '', dial: '+1' },
  { iso: 'GS', name: '', dial: '+500' },
  { iso: 'SJ', name: '', dial: '+47' },
  { iso: 'TW', name: '', dial: '+886' },
  { iso: 'TK', name: '', dial: '+690' },
  { iso: 'TR', name: '', dial: '+90' },
  { iso: 'TC', name: '', dial: '+1' },
  { iso: 'VI', name: '', dial: '+1' },
  { iso: 'WF', name: '', dial: '+681' },
  { iso: 'EH', name: '', dial: '+212' },
  { iso: 'AF', name: 'Afganistán', dial: '+93' },
  { iso: 'AL', name: 'Albania', dial: '+355' },
  { iso: 'DE', name: 'Alemania', dial: '+49' },
  { iso: 'AD', name: 'Andorra', dial: '+376' },
  { iso: 'AO', name: 'Angola', dial: '+244' },
  { iso: 'AG', name: 'Antigua y Barbuda', dial: '+1' },
  { iso: 'SA', name: 'Arabia Saudita', dial: '+966' },
  { iso: 'DZ', name: 'Argelia', dial: '+213' },
  { iso: 'AM', name: 'Armenia', dial: '+374' },
  { iso: 'AU', name: 'Australia', dial: '+61' },
  { iso: 'AT', name: 'Austria', dial: '+43' },
  { iso: 'AZ', name: 'Azerbaiyán', dial: '+994' },
  { iso: 'BS', name: 'Bahamas', dial: '+1' },
  { iso: 'BH', name: 'Bahrein', dial: '+973' },
  { iso: 'BD', name: 'Bangladesh', dial: '+880' },
  { iso: 'BB', name: 'Barbados', dial: '+1' },
  { iso: 'BY', name: 'Belarús', dial: '+375' },
  { iso: 'BE', name: 'Bélgica', dial: '+32' },
  { iso: 'BZ', name: 'Belice', dial: '+501' },
  { iso: 'BJ', name: 'Benin', dial: '+229' },
  { iso: 'BT', name: 'Bhután', dial: '+975' },
  { iso: 'BA', name: 'Bosnia y Herzegovina', dial: '+387' },
  { iso: 'BW', name: 'Botswana', dial: '+267' },
  { iso: 'BN', name: 'Brunei Darussalam', dial: '+673' },
  { iso: 'BG', name: 'Bulgaria', dial: '+359' },
  { iso: 'BF', name: 'Burkina Faso', dial: '+226' },
  { iso: 'BI', name: 'Burundi', dial: '+257' },
  { iso: 'CV', name: 'Cabo Verde', dial: '+238' },
  { iso: 'KH', name: 'Camboya', dial: '+855' },
  { iso: 'CM', name: 'Camerún', dial: '+237' },
  { iso: 'TD', name: 'Chad', dial: '+235' },
  { iso: 'CZ', name: 'Chequia', dial: '+420' },
  { iso: 'CN', name: 'China', dial: '+86' },
  { iso: 'CY', name: 'Chipre', dial: '+357' },
  { iso: 'KM', name: 'Comoras', dial: '+269' },
  { iso: 'CG', name: 'Congo', dial: '+242' },
  { iso: 'HR', name: 'Croacia', dial: '+385' },
  { iso: 'DK', name: 'Dinamarca', dial: '+45' },
  { iso: 'DJ', name: 'Djibouti', dial: '+253' },
  { iso: 'DM', name: 'Dominica', dial: '+1' },
  { iso: 'EG', name: 'Egipto', dial: '+20' },
  { iso: 'AE', name: 'Emiratos Árabes Unidos', dial: '+971' },
  { iso: 'ER', name: 'Eritrea', dial: '+291' },
  { iso: 'SK', name: 'Eslovaquia', dial: '+421' },
  { iso: 'SI', name: 'Eslovenia', dial: '+386' },
  { iso: 'PS', name: 'Estado de Palestina', dial: '+970' },
  { iso: 'EE', name: 'Estonia', dial: '+372' },
  { iso: 'SZ', name: 'Eswatini', dial: '+268' },
  { iso: 'ET', name: 'Etiopía', dial: '+251' },
  { iso: 'RU', name: 'Federación de Rusia', dial: '+7' },
  { iso: 'FJ', name: 'Fiji', dial: '+679' },
  { iso: 'PH', name: 'Filipinas', dial: '+63' },
  { iso: 'FI', name: 'Finlandia', dial: '+358' },
  { iso: 'FR', name: 'Francia', dial: '+33' },
  { iso: 'GA', name: 'Gabón', dial: '+241' },
  { iso: 'GM', name: 'Gambia', dial: '+220' },
  { iso: 'GE', name: 'Georgia', dial: '+995' },
  { iso: 'GH', name: 'Ghana', dial: '+233' },
  { iso: 'GD', name: 'Granada', dial: '+1' },
  { iso: 'GR', name: 'Grecia', dial: '+30' },
  { iso: 'GN', name: 'Guinea', dial: '+224' },
  { iso: 'GQ', name: 'Guinea Ecuatorial', dial: '+240' },
  { iso: 'GW', name: 'Guinea-Bissau', dial: '+245' },
  { iso: 'GY', name: 'Guyana', dial: '+592' },
  { iso: 'HT', name: 'Haití', dial: '+509' },
  { iso: 'HU', name: 'Hungría', dial: '+36' },
  { iso: 'IN', name: 'India', dial: '+91' },
  { iso: 'ID', name: 'Indonesia', dial: '+62' },
  { iso: 'IR', name: 'Irán', dial: '+98' },
  { iso: 'IQ', name: 'Iraq', dial: '+964' },
  { iso: 'IE', name: 'Irlanda', dial: '+353' },
  { iso: 'IS', name: 'Islandia', dial: '+354' },
  { iso: 'CK', name: 'Islas Cook', dial: '+682' },
  { iso: 'MH', name: 'Islas Marshall', dial: '+692' },
  { iso: 'SB', name: 'Islas Salomón', dial: '+677' },
  { iso: 'IL', name: 'Israel', dial: '+972' },
  { iso: 'IT', name: 'Italia', dial: '+39' },
  { iso: 'JM', name: 'Jamaica', dial: '+1' },
  { iso: 'JP', name: 'Japón', dial: '+81' },
  { iso: 'JO', name: 'Jordania', dial: '+962' },
  { iso: 'KZ', name: 'Kazajstán', dial: '+7' },
  { iso: 'KE', name: 'Kenya', dial: '+254' },
  { iso: 'KG', name: 'Kirguistán', dial: '+996' },
  { iso: 'KI', name: 'Kiribati', dial: '+686' },
  { iso: 'XK', name: 'Kosovo', dial: '+383' },
  { iso: 'KW', name: 'Kuwait', dial: '+965' },
  { iso: 'LS', name: 'Lesotho', dial: '+266' },
  { iso: 'LV', name: 'Letonia', dial: '+371' },
  { iso: 'LB', name: 'Líbano', dial: '+961' },
  { iso: 'LR', name: 'Liberia', dial: '+231' },
  { iso: 'LY', name: 'Libia', dial: '+218' },
  { iso: 'LI', name: 'Liechtenstein', dial: '+423' },
  { iso: 'LT', name: 'Lituania', dial: '+370' },
  { iso: 'LU', name: 'Luxemburgo', dial: '+352' },
  { iso: 'MK', name: 'Macedonia del Norte', dial: '+389' },
  { iso: 'MG', name: 'Madagascar', dial: '+261' },
  { iso: 'MY', name: 'Malasia', dial: '+60' },
  { iso: 'MW', name: 'Malawi', dial: '+265' },
  { iso: 'MV', name: 'Maldivas', dial: '+960' },
  { iso: 'ML', name: 'Malí', dial: '+223' },
  { iso: 'MT', name: 'Malta', dial: '+356' },
  { iso: 'MA', name: 'Marruecos', dial: '+212' },
  { iso: 'MU', name: 'Mauricio', dial: '+230' },
  { iso: 'MR', name: 'Mauritania', dial: '+222' },
  { iso: 'FM', name: 'Micronesia', dial: '+691' },
  { iso: 'MC', name: 'Mónaco', dial: '+377' },
  { iso: 'MN', name: 'Mongolia', dial: '+976' },
  { iso: 'ME', name: 'Montenegro', dial: '+382' },
  { iso: 'MZ', name: 'Mozambique', dial: '+258' },
  { iso: 'MM', name: 'Myanmar', dial: '+95' },
  { iso: 'NA', name: 'Namibia', dial: '+264' },
  { iso: 'NR', name: 'Nauru', dial: '+674' },
  { iso: 'NP', name: 'Nepal', dial: '+977' },
  { iso: 'NE', name: 'Níger', dial: '+227' },
  { iso: 'NG', name: 'Nigeria', dial: '+234' },
  { iso: 'NU', name: 'Niue', dial: '+683' },
  { iso: 'NO', name: 'Noruega', dial: '+47' },
  { iso: 'NZ', name: 'Nueva Zelandia', dial: '+64' },
  { iso: 'OM', name: 'Omán', dial: '+968' },
  { iso: 'NL', name: 'Países Bajos', dial: '+31' },
  { iso: 'PK', name: 'Pakistán', dial: '+92' },
  { iso: 'PW', name: 'Palau', dial: '+680' },
  { iso: 'PG', name: 'Papua Nueva Guinea', dial: '+675' },
  { iso: 'PL', name: 'Polonia', dial: '+48' },
  { iso: 'PT', name: 'Portugal', dial: '+351' },
  { iso: 'QA', name: 'Qatar', dial: '+974' },
  { iso: 'GB', name: 'Reino Unido de Gran Bretaña e Irlanda del Norte', dial: '+44' },
  { iso: 'SY', name: 'República Árabe Siria', dial: '+963' },
  { iso: 'CF', name: 'República Centroafricana', dial: '+236' },
  { iso: 'KR', name: 'República de Corea', dial: '+82' },
  { iso: 'MD', name: 'República de Moldova', dial: '+373' },
  { iso: 'CD', name: 'República Democrática del Congo', dial: '+243' },
  { iso: 'LA', name: 'República Democrática Popular Lao', dial: '+856' },
  { iso: 'KP', name: 'República Popular Democrática de Corea', dial: '+850' },
  { iso: 'TZ', name: 'República Unida de Tanzanía', dial: '+255' },
  { iso: 'RO', name: 'Rumania', dial: '+40' },
  { iso: 'RW', name: 'Rwanda', dial: '+250' },
  { iso: 'KN', name: 'Saint Kitts y Nevis', dial: '+1' },
  { iso: 'WS', name: 'Samoa', dial: '+685' },
  { iso: 'SM', name: 'San Marino', dial: '+378' },
  { iso: 'VC', name: 'San Vicente y las Granadinas', dial: '+1' },
  { iso: 'LC', name: 'Santa Lucía', dial: '+1' },
  { iso: 'VA', name: 'Santa Sede', dial: '+3906' },
  { iso: 'ST', name: 'Santo Tomé y Príncipe', dial: '+239' },
  { iso: 'SN', name: 'Senegal', dial: '+221' },
  { iso: 'RS', name: 'Serbia', dial: '+381' },
  { iso: 'SC', name: 'Seychelles', dial: '+248' },
  { iso: 'SL', name: 'Sierra Leona', dial: '+232' },
  { iso: 'SG', name: 'Singapur', dial: '+65' },
  { iso: 'SO', name: 'Somalia', dial: '+252' },
  { iso: 'LK', name: 'Sri Lanka', dial: '+94' },
  { iso: 'ZA', name: 'Sudáfrica', dial: '+27' },
  { iso: 'SD', name: 'Sudán', dial: '+249' },
  { iso: 'SS', name: 'Sudán del Sur', dial: '+211' },
  { iso: 'SE', name: 'Suecia', dial: '+46' },
  { iso: 'CH', name: 'Suiza', dial: '+41' },
  { iso: 'SR', name: 'Suriname', dial: '+597' },
  { iso: 'TH', name: 'Tailandia', dial: '+66' },
  { iso: 'TJ', name: 'Tayikistán', dial: '+992' },
  { iso: 'TL', name: 'Timor-Leste', dial: '+670' },
  { iso: 'TG', name: 'Togo', dial: '+228' },
  { iso: 'TO', name: 'Tonga', dial: '+676' },
  { iso: 'TT', name: 'Trinidad y Tabago', dial: '+1' },
  { iso: 'TN', name: 'Túnez', dial: '+216' },
  { iso: 'TM', name: 'Turkmenistán', dial: '+993' },
  { iso: 'TV', name: 'Tuvalu', dial: '+688' },
  { iso: 'UA', name: 'Ucrania', dial: '+380' },
  { iso: 'UG', name: 'Uganda', dial: '+256' },
  { iso: 'UZ', name: 'Uzbekistán', dial: '+998' },
  { iso: 'VU', name: 'Vanuatu', dial: '+678' },
  { iso: 'VN', name: 'Viet Nam', dial: '+84' },
  { iso: 'YE', name: 'Yemen', dial: '+967' },
  { iso: 'ZM', name: 'Zambia', dial: '+260' },
  { iso: 'ZW', name: 'Zimbabwe', dial: '+263' },
] as const;

export const DEFAULT_PHONE_ISO = 'CO' as const;

const BY_ISO = new Map<string, PhoneCountry>();
for (const c of [...PHONE_COUNTRIES, ...PHONE_COUNTRIES_REST]) BY_ISO.set(c.iso, c);

type DialRow = PhoneCountry & { dialDigits: string };

const DIAL_PREFIX_BY_ISO: Record<string, readonly string[]> = {
  'AF': [
    "93"
  ],
  'AX': [
    "358"
  ],
  'AL': [
    "355"
  ],
  'DZ': [
    "213"
  ],
  'AS': [
    "1684"
  ],
  'AD': [
    "376"
  ],
  'AO': [
    "244"
  ],
  'AI': [
    "1264"
  ],
  'AQ': [
    "672"
  ],
  'AG': [
    "1268"
  ],
  'AR': [
    "54"
  ],
  'AM': [
    "374"
  ],
  'AW': [
    "297"
  ],
  'AU': [
    "61"
  ],
  'AT': [
    "43"
  ],
  'AZ': [
    "994"
  ],
  'BS': [
    "1242"
  ],
  'BH': [
    "973"
  ],
  'BD': [
    "880"
  ],
  'BB': [
    "1246"
  ],
  'BY': [
    "375"
  ],
  'BE': [
    "32"
  ],
  'BZ': [
    "501"
  ],
  'BJ': [
    "229"
  ],
  'BM': [
    "1441"
  ],
  'BT': [
    "975"
  ],
  'BO': [
    "591"
  ],
  'BQ': [
    "599"
  ],
  'BA': [
    "387"
  ],
  'BW': [
    "267"
  ],
  'BV': [
    "47"
  ],
  'BR': [
    "55"
  ],
  'IO': [
    "246"
  ],
  'VG': [
    "1284"
  ],
  'BN': [
    "673"
  ],
  'BG': [
    "359"
  ],
  'BF': [
    "226"
  ],
  'BI': [
    "257"
  ],
  'CV': [
    "238"
  ],
  'KH': [
    "855"
  ],
  'CM': [
    "237"
  ],
  'CA': [
    "1"
  ],
  'KY': [
    "1345"
  ],
  'CF': [
    "236"
  ],
  'TD': [
    "235"
  ],
  'CL': [
    "56"
  ],
  'CN': [
    "86"
  ],
  'HK': [
    "852"
  ],
  'MO': [
    "853"
  ],
  'CX': [
    "61"
  ],
  'CC': [
    "61"
  ],
  'CO': [
    "57"
  ],
  'KM': [
    "269"
  ],
  'CG': [
    "242"
  ],
  'CK': [
    "682"
  ],
  'CR': [
    "506"
  ],
  'HR': [
    "385"
  ],
  'CU': [
    "53"
  ],
  'CW': [
    "599"
  ],
  'CY': [
    "357"
  ],
  'CZ': [
    "420"
  ],
  'KP': [
    "850"
  ],
  'CD': [
    "243"
  ],
  'DK': [
    "45"
  ],
  'DJ': [
    "253"
  ],
  'DM': [
    "1767"
  ],
  'DO': [
    "1809",
    "1829",
    "1849"
  ],
  'EC': [
    "593"
  ],
  'EG': [
    "20"
  ],
  'SV': [
    "503"
  ],
  'GQ': [
    "240"
  ],
  'ER': [
    "291"
  ],
  'EE': [
    "372"
  ],
  'SZ': [
    "268"
  ],
  'ET': [
    "251"
  ],
  'FK': [
    "500"
  ],
  'FO': [
    "298"
  ],
  'FJ': [
    "679"
  ],
  'FI': [
    "358"
  ],
  'FR': [
    "33"
  ],
  'GF': [
    "594"
  ],
  'PF': [
    "689"
  ],
  'TF': [
    "262"
  ],
  'GA': [
    "241"
  ],
  'GM': [
    "220"
  ],
  'GE': [
    "995"
  ],
  'DE': [
    "49"
  ],
  'GH': [
    "233"
  ],
  'GI': [
    "350"
  ],
  'GR': [
    "30"
  ],
  'GL': [
    "299"
  ],
  'GD': [
    "1473"
  ],
  'GP': [
    "590"
  ],
  'GU': [
    "1671"
  ],
  'GT': [
    "502"
  ],
  'GG': [
    "44"
  ],
  'GN': [
    "224"
  ],
  'GW': [
    "245"
  ],
  'GY': [
    "592"
  ],
  'HT': [
    "509"
  ],
  'HM': [
    "672"
  ],
  'VA': [
    "3906"
  ],
  'HN': [
    "504"
  ],
  'HU': [
    "36"
  ],
  'IS': [
    "354"
  ],
  'IN': [
    "91"
  ],
  'ID': [
    "62"
  ],
  'IR': [
    "98"
  ],
  'IQ': [
    "964"
  ],
  'IE': [
    "353"
  ],
  'IM': [
    "44"
  ],
  'IL': [
    "972"
  ],
  'IT': [
    "39"
  ],
  'CI': [
    "225"
  ],
  'JM': [
    "1876"
  ],
  'JP': [
    "81"
  ],
  'JE': [
    "44"
  ],
  'JO': [
    "962"
  ],
  'KZ': [
    "7"
  ],
  'KE': [
    "254"
  ],
  'KI': [
    "686"
  ],
  'KW': [
    "965"
  ],
  'KG': [
    "996"
  ],
  'LA': [
    "856"
  ],
  'LV': [
    "371"
  ],
  'LB': [
    "961"
  ],
  'LS': [
    "266"
  ],
  'LR': [
    "231"
  ],
  'LY': [
    "218"
  ],
  'LI': [
    "423"
  ],
  'LT': [
    "370"
  ],
  'LU': [
    "352"
  ],
  'MG': [
    "261"
  ],
  'MW': [
    "265"
  ],
  'MY': [
    "60"
  ],
  'MV': [
    "960"
  ],
  'ML': [
    "223"
  ],
  'MT': [
    "356"
  ],
  'MH': [
    "692"
  ],
  'MQ': [
    "596"
  ],
  'MR': [
    "222"
  ],
  'MU': [
    "230"
  ],
  'YT': [
    "262"
  ],
  'MX': [
    "52"
  ],
  'FM': [
    "691"
  ],
  'MC': [
    "377"
  ],
  'MN': [
    "976"
  ],
  'ME': [
    "382"
  ],
  'MS': [
    "1664"
  ],
  'MA': [
    "212"
  ],
  'MZ': [
    "258"
  ],
  'MM': [
    "95"
  ],
  'NA': [
    "264"
  ],
  'NR': [
    "674"
  ],
  'NP': [
    "977"
  ],
  'NL': [
    "31"
  ],
  'NC': [
    "687"
  ],
  'NZ': [
    "64"
  ],
  'NI': [
    "505"
  ],
  'NE': [
    "227"
  ],
  'NG': [
    "234"
  ],
  'NU': [
    "683"
  ],
  'NF': [
    "672"
  ],
  'MP': [
    "1670"
  ],
  'MK': [
    "389"
  ],
  'NO': [
    "47"
  ],
  'OM': [
    "968"
  ],
  'PK': [
    "92"
  ],
  'PW': [
    "680"
  ],
  'PA': [
    "507"
  ],
  'PG': [
    "675"
  ],
  'PY': [
    "595"
  ],
  'PE': [
    "51"
  ],
  'PH': [
    "63"
  ],
  'PN': [
    "870"
  ],
  'PL': [
    "48"
  ],
  'PT': [
    "351"
  ],
  'PR': [
    "1"
  ],
  'QA': [
    "974"
  ],
  'KR': [
    "82"
  ],
  'MD': [
    "373"
  ],
  'RE': [
    "262"
  ],
  'RO': [
    "40"
  ],
  'RU': [
    "7"
  ],
  'RW': [
    "250"
  ],
  'BL': [
    "590"
  ],
  'SH': [
    "290"
  ],
  'KN': [
    "1869"
  ],
  'LC': [
    "1758"
  ],
  'MF': [
    "590"
  ],
  'PM': [
    "508"
  ],
  'VC': [
    "1784"
  ],
  'WS': [
    "685"
  ],
  'SM': [
    "378"
  ],
  'ST': [
    "239"
  ],
  'SA': [
    "966"
  ],
  'SN': [
    "221"
  ],
  'RS': [
    "381"
  ],
  'SC': [
    "248"
  ],
  'SL': [
    "232"
  ],
  'SG': [
    "65"
  ],
  'SX': [
    "1721"
  ],
  'SK': [
    "421"
  ],
  'SI': [
    "386"
  ],
  'SB': [
    "677"
  ],
  'SO': [
    "252"
  ],
  'ZA': [
    "27"
  ],
  'GS': [
    "500"
  ],
  'SS': [
    "211"
  ],
  'ES': [
    "34"
  ],
  'LK': [
    "94"
  ],
  'PS': [
    "970"
  ],
  'SD': [
    "249"
  ],
  'SR': [
    "597"
  ],
  'SJ': [
    "47"
  ],
  'SE': [
    "46"
  ],
  'CH': [
    "41"
  ],
  'SY': [
    "963"
  ],
  'TW': [
    "886"
  ],
  'TJ': [
    "992"
  ],
  'TH': [
    "66"
  ],
  'TL': [
    "670"
  ],
  'TG': [
    "228"
  ],
  'TK': [
    "690"
  ],
  'TO': [
    "676"
  ],
  'TT': [
    "1868"
  ],
  'TN': [
    "216"
  ],
  'TR': [
    "90"
  ],
  'TM': [
    "993"
  ],
  'TC': [
    "1649"
  ],
  'TV': [
    "688"
  ],
  'UG': [
    "256"
  ],
  'UA': [
    "380"
  ],
  'AE': [
    "971"
  ],
  'GB': [
    "44"
  ],
  'TZ': [
    "255"
  ],
  'US': [
    "1"
  ],
  'VI': [
    "1340"
  ],
  'UY': [
    "598"
  ],
  'UZ': [
    "998"
  ],
  'VU': [
    "678"
  ],
  'VE': [
    "58"
  ],
  'VN': [
    "84"
  ],
  'WF': [
    "681"
  ],
  'EH': [
    "212"
  ],
  'YE': [
    "967"
  ],
  'ZM': [
    "260"
  ],
  'ZW': [
    "263"
  ],
  'XK': [
    "383"
  ]
};

const BY_DIAL: DialRow[] = Object.entries(DIAL_PREFIX_BY_ISO)
  .flatMap(([iso, prefixes]) => {
    const country = BY_ISO.get(iso);
    if (!country) return [];
    return prefixes.map((dialDigits) => ({ ...country, dialDigits }));
  })
  .sort((a, b) => b.dialDigits.length - a.dialDigits.length);

export function countryByIso(iso: string): PhoneCountry | undefined {
  return BY_ISO.get(iso);
}

export function allPhoneCountries(): readonly PhoneCountry[] {
  return [...PHONE_COUNTRIES, ...PHONE_COUNTRIES_REST];
}

/** Solo dígitos en la parte local; vacío si local vacío. */
export function formatPhone(iso: string, local: string): string {
  const digits = local.replace(/\D/g, '');
  if (!digits) return '';
  const country = BY_ISO.get(iso) ?? BY_ISO.get(DEFAULT_PHONE_ISO)!;
  return `${country.dial} ${digits}`;
}

/** Dos países comparten prefijo (p. ej. +1 EE. UU./Puerto Rico/Rep. Dominicana). */
export function sameDial(a: string, b: string): boolean {
  return BY_ISO.get(a)?.dial === BY_ISO.get(b)?.dial;
}

/** Reanuda desde borrador; por defecto Colombia si no hay coincidencia de prefijo. */
export function parsePhone(value: string | undefined): { iso: string; local: string } {
  const raw = (value ?? '').trim();
  if (!raw) return { iso: DEFAULT_PHONE_ISO, local: '' };
  const digitsAll = raw.replace(/\D/g, '');
  if (!digitsAll) return { iso: DEFAULT_PHONE_ISO, local: '' };
  if (raw.startsWith('+')) {
    for (const c of BY_DIAL) {
      if (digitsAll.startsWith(c.dialDigits)) {
        const local = digitsAll.slice(c.dialDigits.length);
        return { iso: c.iso, local };
      }
    }
  }
  return { iso: DEFAULT_PHONE_ISO, local: digitsAll };
}
