
import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { useNavigation } from '@react-navigation/native';

import SearchPage from './index';
import { useSearchBooksQuery } from '../../actions/bookActions';
import { Book } from '../../types';

jest.mock('../../actions/bookActions', () => ({
    useSearchBooksQuery: jest.fn(),
}));

jest.mock('@react-navigation/native', () => ({
    useNavigation: jest.fn(),
}));

jest.mock('../../hooks', () => ({
    useDebounce: (value: string) => value,
}));

const mockUseSearchBooksQuery = useSearchBooksQuery as jest.Mock;
const mockUseNavigation = useNavigation as jest.Mock;

const mockNavigate = jest.fn();

const mockBook: Book = {
    key: '/works/OL123W',
    title: 'Harry Potter',
    author_name: ['J.K. Rowling'],
    first_publish_year: 1997,
};

describe('SearchPage', () => {
    beforeEach(() => {
        jest.clearAllMocks();

        mockUseNavigation.mockReturnValue({
            navigate: mockNavigate,
        });

        mockUseSearchBooksQuery.mockReturnValue({
            data: undefined,
            error: undefined,
        });
    });

    it('renders the search input', () => {
        const { getByPlaceholderText } = render(<SearchPage />);

        expect(
            getByPlaceholderText('Search for a book')
        ).toBeTruthy();
    });

    it('displays a message when fewer than three characters are entered', () => {
        const { getByText } = render(<SearchPage />);

        expect(
            getByText(
                'You need to enter three characters in order to search the database.'
            )
        ).toBeTruthy();
    });

    it('does not display books when fewer than three characters are entered', () => {
        mockUseSearchBooksQuery.mockReturnValue({
            data: {
                docs: [mockBook],
            },
            error: undefined,
        });

        const { queryByText } = render(<SearchPage />);

        expect(queryByText('Harry Potter')).toBeNull();
    });

    it('displays books returned from the API', () => {
        mockUseSearchBooksQuery.mockReturnValue({
            data: {
                docs: [mockBook],
            },
            error: undefined,
        });

        const { getByPlaceholderText, getByText } = render(<SearchPage />);

        fireEvent.changeText(
            getByPlaceholderText('Search for a book'),
            'Harry Potter'
        );

        expect(getByText('Harry Potter')).toBeTruthy();
        expect(getByText('J.K. Rowling')).toBeTruthy();
    });

    it('navigates to Details when a book is selected', () => {
        mockUseSearchBooksQuery.mockReturnValue({
            data: {
                docs: [mockBook],
            },
            error: undefined,
        });

        const { getByPlaceholderText, getByText } = render(<SearchPage />);

        fireEvent.changeText(
            getByPlaceholderText('Search for a book'),
            'Harry Potter'
        );

        fireEvent.press(getByText('Harry Potter'));

        expect(mockNavigate).toHaveBeenCalledWith(
            'Details',
            { book: mockBook }
        );
    });

    it('displays an error message when the request fails', () => {
        mockUseSearchBooksQuery.mockReturnValue({
            data: undefined,
            error: {
                status: 'FETCH_ERROR',
                error: 'Network request failed',
            },
        });

        const { getByPlaceholderText, getByText } = render(<SearchPage />);

        fireEvent.changeText(
            getByPlaceholderText('Search for a book'),
            'Harry Potter'
        );

        expect(
            getByText(/Unable to search for books/i)
        ).toBeTruthy();

        expect(
            getByText(/check your internet connection/i)
        ).toBeTruthy();
    });

    it('does not display the error message when fewer than three characters are entered', () => {
        mockUseSearchBooksQuery.mockReturnValue({
            data: undefined,
            error: {
                status: 'FETCH_ERROR',
                error: 'Network request failed',
            },
        });

        const { queryByText } = render(<SearchPage />);

        expect(
            queryByText(/Unable to search for books/i)
        ).toBeNull();
    });

    it('calls the search query with the entered search value', () => {
        const { getByPlaceholderText } = render(<SearchPage />);

        fireEvent.changeText(
            getByPlaceholderText('Search for a book'),
            'Harry Potter'
        );

        expect(mockUseSearchBooksQuery).toHaveBeenLastCalledWith(
            'Harry Potter'
        );
    });
});
