import React, { useEffect, useMemo, useState } from 'react';
import {
    ActivityIndicator,
    Button,
    FlatList,
    Image,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    useColorScheme,
    View,
} from 'react-native';
import { styles } from './styles'
import { useNavigation } from '@react-navigation/native';
import { useSearchBooksQuery } from '../../actions/bookActions';
import { Book, RootStackParamList } from '../../types';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useDebounce } from '../../hooks';

type SearchNavigationProp = NativeStackNavigationProp<
    RootStackParamList,
    'Home'
>;

function SearchPage(): React.JSX.Element {
    const [searchText, setSearchText] = useState<string>('')
    
    const navigation = useNavigation<SearchNavigationProp>();
    
    const debouncedSearchText = useDebounce(searchText, 400);
    const { data, error } = useSearchBooksQuery(debouncedSearchText);   
    
    const books = useMemo(() => {
        if(searchText.length < 3)
            return []

        return data?.docs ?? []
    }, [data, searchText])

    const ItemRow = (book: Book) => {
        return(
            <TouchableOpacity
        onPress={() => {
            navigation.navigate("Details", { book: book })
        }}
      >
        <View style={styles.bookRow} >
            <Text style={styles.bookTitle}>
                {book.title}
            </Text>
            <View style={styles.authorsContainer}>
            <Text style={styles.authorNames}>
                 {book?.author_name?.join(", ")}
            </Text>
            </View>
        </View>
        </TouchableOpacity>
        )
    }

    return (
        <SafeAreaView >
            <StatusBar barStyle={'light-content'} />
                <View style={styles.searchContainer}>
                    <TextInput style={styles.searchInput} placeholder={"Search for a book"} value={searchText} onChangeText={(text => setSearchText(text))} />
                </View>
                {searchText.length < 3 && (
                <View style={styles.feedbackContainer}>
                    <Text>
                        You need to enter three characters in order to search the database.
                    </Text>
                </View>
            )}
                {error && searchText.length > 2 && (
                <View style={styles.feedbackContainer}>
                    <Text>
                        Unable to search for books.
                        Please check your internet connection and try again.
                    </Text>
                </View>
            )}

                <FlatList
                    ItemSeparatorComponent={() => {
                        return (<View style={styles.separator} />);
                    }}
                    data={books}
                    renderItem={({ item }) => ItemRow(item) }
                />
        </SafeAreaView>
    );
}

export default SearchPage;