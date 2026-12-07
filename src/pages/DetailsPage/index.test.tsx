import React from 'react';
import { render } from '@testing-library/react-native';

import DetailsPage from './index';
import { Book } from '../../types';

const mockBook: Book = {
    key: '/works/OL123W',
    title: 'Harry Potter',
    author_name: ['J.K. Rowling'],
    first_publish_year: 1997,
};

const renderDetailsPage = (book: Book) => {
    return render(
        <DetailsPage
            route={{
                params: { book },
            } as any}
            navigation={{} as any}
        />
    );
};

describe('DetailsPage', () => {
    it('renders the book title', () => {
        const { getByText } = renderDetailsPage(mockBook);

        expect(getByText('Title')).toBeTruthy();
        expect(getByText('Harry Potter')).toBeTruthy();
    });

    it('renders the author name', () => {
        const { getByText } = renderDetailsPage(mockBook);

        expect(getByText('Author(s)')).toBeTruthy();
        expect(getByText('J.K. Rowling')).toBeTruthy();
    });

    it('renders the publication year', () => {
        const { getByText } = renderDetailsPage(mockBook);

        expect(getByText('Year published')).toBeTruthy();
        expect(getByText('1997')).toBeTruthy();
    });

    it('renders multiple authors separated by commas', () => {
        const book: Book = {
            ...mockBook,
            author_name: ['J.K. Rowling', 'Another Author'],
        };

        const { getByText } = renderDetailsPage(book);

        expect(
            getByText('J.K. Rowling, Another Author')
        ).toBeTruthy();
    });

    it('renders a dash when the title is missing', () => {
        const book: Book = {
            ...mockBook,
            title: undefined as any,
        };

        const { getAllByText } = renderDetailsPage(book);

        expect(getAllByText('-').length).toBeGreaterThan(0);
    });

    it('renders a dash when the authors are missing', () => {
        const book: Book = {
            ...mockBook,
            author_name: undefined,
        };

        const { getByText } = renderDetailsPage(book);

        expect(getByText('-')).toBeTruthy();
    });

    it('renders a dash when the publication year is missing', () => {
        const book: Book = {
            ...mockBook,
            first_publish_year: undefined,
        };

        const { getByText } = renderDetailsPage(book);

        expect(getByText('-')).toBeTruthy();
    });

    it('renders all three field labels', () => {
        const { getByText } = renderDetailsPage(mockBook);

        expect(getByText('Title')).toBeTruthy();
        expect(getByText('Author(s)')).toBeTruthy();
        expect(getByText('Year published')).toBeTruthy();
    });
});