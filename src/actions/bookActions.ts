
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Book } from '../types';

type BookSearchResponse = {
  numFound: number;
  start: number;
  docs: Book[];
};

type CachedResponse = {
  data: BookSearchResponse;
  timestamp: number;
};

const CACHE_DURATION = 60 * 60 * 1000

const getCacheKey = (searchTerm: string) =>
  `books_${encodeURIComponent(searchTerm.trim().toLowerCase())}`;

export const bookApi = createApi({
  reducerPath: 'bookApi',

  baseQuery: fetchBaseQuery({
    baseUrl: 'https://openlibrary.org/',
  }),

  endpoints: (builder) => ({
    searchBooks: builder.query<BookSearchResponse, string>({
      async queryFn(searchTerm, _api, _extraOptions, fetchWithBQ) {
        const cacheKey = getCacheKey(searchTerm);

        let cached: CachedResponse | null = null;

        try {
          const stored = await AsyncStorage.getItem(cacheKey);
          if (stored) {
            cached = JSON.parse(stored) as CachedResponse;
          }
        } catch (error){
          console.log('localStorage Error', error)
        }

        if (
          cached &&
          Date.now() - cached.timestamp < CACHE_DURATION
        ) {
          return { data: cached.data };
        }

        const result = await fetchWithBQ({
          url: 'search.json',
          params: {
            q: searchTerm,
          },
        });

        if (result.error) {
          if (cached) {
            return { data: cached.data };
          }

          return { error: result.error };
        }

        const response = result.data as BookSearchResponse;

        try {
          const cacheEntry: CachedResponse = {
            data: response,
            timestamp: Date.now(),
          };

          await AsyncStorage.setItem(
            cacheKey,
            JSON.stringify(cacheEntry),
          );
        } catch (e){
            console.log('Error fetchin response', e)
        }

        return { data: response };
      },
    }),
  }),
});

export const { useSearchBooksQuery } = bookApi;
