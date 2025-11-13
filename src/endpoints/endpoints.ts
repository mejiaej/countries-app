const BASE_API_URL = 'https://restcountries.com/v3.1';
const FIELDS = 'cca3,name,flags,region,capital,population';
const GET_ALL_COUNTRIES_ENDPOINT = `${BASE_API_URL}/all?fields=${FIELDS}`;
const GET_COUNTRY_BY_NAME_ENDPOINT = `${BASE_API_URL}/name`;

export { GET_ALL_COUNTRIES_ENDPOINT, GET_COUNTRY_BY_NAME_ENDPOINT };
