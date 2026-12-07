import React from 'react';
import {
    SafeAreaView,
    ScrollView,
    StatusBar,
    Text,
    View,
} from 'react-native';
import {styles} from './styles'
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Book, RootStackParamList } from '../../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Details'>;

function DetailsPage({ route, navigation }: Props): React.JSX.Element {
    const { book } = route.params;

    const rows: {
        key: keyof Book;
        label: string;
    }[] = [
        {
            key: 'title',
            label: 'Title',
        },
        {
            key: 'author_name',
            label: 'Author(s)',
        },
        {
            key: 'first_publish_year',
            label: 'Year published',
        },
    ];

    const ItemRow = (value: typeof rows[number]) => {
        const bookValue = book[value.key];

        return (
            <View style={styles.rowContainer}>
                <Text style={styles.title}>
                    {value.label}
                </Text>

                <Text style={styles.subTitle}>
                    {Array.isArray(bookValue)
                        ? bookValue.join(', ')
                        : bookValue?.toString() ?? '-'}
                </Text>
            </View>
        );
    };

    return (
        <SafeAreaView>
            <StatusBar barStyle="light-content" />
            <ScrollView contentInsetAdjustmentBehavior="automatic">
                {rows.map(value => (
                    <View key={value.key}>
                        {ItemRow(value)}
                    </View>
                ))}
            </ScrollView>
        </SafeAreaView>
    );
}

export default DetailsPage;