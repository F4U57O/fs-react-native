import { View, StyleSheet } from 'react-native';
import { format } from 'date-fns';
import Text from './Text';

const styles = StyleSheet.create({
    container: {
        padding: 15,
        flexDirection: 'row',
        backgroundColor: 'white',
        marginVertical: 5,
        marginHorizontal: 10,
        elevation: 3
    },
    ratingContainer: {
        width: 45,
        height: 45,
        borderRadius: 45 / 2,
        borderWidth: 2,
        borderColor: 'blue',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    contentContainer: {
        flex: 1,
    },
    ratingText: {
        color: 'blue',
    },
    userText: {
        marginBottom: 2,
    },
    dateText: {
        color: 'grey',
        marginBottom: 8,
    }

})

const ReviewItem = ({ review }) => {
    const formattedDate = format(new Date(review.createdAt), 'dd.MM.yyyy');

    return (
        <View style={styles.container}>
            <View style={styles.ratingContainer}>
            <Text style={styles.ratingText}>
                {review.rating}
            </Text>
            </View>
            <View style={styles.contentContainer}>
            <Text fontWeight="bold" style={styles.userText} >
                {review.user.username}
            </Text>
            <Text style={styles.dateText}>
                {formattedDate}
            </Text>
            <Text>
                {review.text}
            </Text>
            </View>    
        </View>
    )
};


export default ReviewItem;