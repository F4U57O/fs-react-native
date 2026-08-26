import { View, Image, StyleSheet, Button } from 'react-native';
import Text from './Text';
import theme from '../theme';
import * as Linking from 'expo-linking';


const k = (count) => {
    if (count < 1000) return String(count);
    const thousands = count / 1000;
    return `${+thousands.toFixed(1)}k`
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: 'white',
        padding: 15,
        marginVertical: 5,
        marginHorizontal: 10,
        elevation: 3
    },
    header: {
        flexDirection: 'row',
        marginBottom: 10,
        alignItems: 'center'
    },
    avatar: {
        width: 50,
        height: 50,
        borderRadius: 5,
        marginRight: 15,
    },
    headerText: {
        flex: 1,
    },
    fullName: {
        marginBottom: 5,
    },
    description: {
        marginBottom: 10,
        flexShrink: 1
    },
    languageContainer: {
        backgroundColor: theme.colors.primary,
        paddingVertical: 5,
        paddingHorizontal: 10,
        alignSelf: 'flex-start',
        marginBottom: 15,
        borderRadius: 4,
    },
    languageText: {
        color: 'white',
    },
    stats: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        borderTopWidth: 2,
        borderTopColor: theme.colors.textSecondary,
        paddingTop: 10
    },
    statItem: {
        alignItems: 'center',
    }

});

const RepositoryItem = ({ item, githubLink = false }) => {
    return (
        <View testID="repositoryItem">

        <View style={styles.container}>
            <View style={styles.header}>
                {item.ownerAvatarUrl && (
                    <Image
                    source={{ uri: item.ownerAvatarUrl }}
                    style={styles.avatar}
                    />
                )}
                <View style={styles.headerText}>
                    <Text testID="fullName" fontWeight="bold" fontSize="subheading" style={styles.fullName}>
                        {item.fullName}
                    </Text>
                    {item.description && (
                        <Text testID="description" color="textSecondary" style={styles.description}>
                            {item.description}
                        </Text>
                    )}
                </View>
            </View>
            {item.language && (
        <View style={styles.languageContainer}>
            <Text testID="language" style={styles.languageText}>
                {item.language}
            </Text>

        </View>
            )}
            <View style={styles.stats}>
                <View style={styles.statItem}>
                    <Text testID="stargazersCount">{k(item.stargazersCount)}</Text>
                    <Text color="textSecondary">Stars</Text>
                </View>
            <View style={styles.statItem}>
                    <Text testID="forksCount">{k(item.forksCount)}</Text>
                    <Text color="textSecondary">Forks</Text>
                </View>
            <View style={styles.statItem}>
                    <Text testID="reviewCount">{k(item.reviewCount)}</Text>
                    <Text color="textSecondary">Reviews</Text>
                </View>
            <View style={styles.statItem}>
                    <Text testID="ratingAverage">{k(item.ratingAverage)}</Text>
                    <Text color="textSecondary">Rating</Text>
                </View>
            </View>
                {githubLink && (
                <Button title="Open in GitHub"
                onPress={() => Linking.openURL(item.url)}/>
            )}
        </View>
    </View>
    );
};

export default RepositoryItem;