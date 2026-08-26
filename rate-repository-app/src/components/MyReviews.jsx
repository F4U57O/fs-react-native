import { FlatList, View, StyleSheet, Alert, Pressable } from 'react-native';
import { useMutation, useQuery } from '@apollo/client/react';
import { format } from 'date-fns';
import Text from './Text';
import { GET_ME } from '../graphql/queries';
import { useNavigate } from 'react-router-native';
import { DELETE_REVIEW } from '../graphql/mutations';

const styles = StyleSheet.create({
    container: {
        padding: 15,
        flexDirection: 'column',
        backgroundColor: 'white',
        marginVertical: 5,
        marginHorizontal: 10,
        elevation: 3
    },
    reviewContainer: {
        flexDirection: 'row',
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
    },
    separator: {
        height: 5,
    },
    buttonsContainer: {
        marginTop: 15,
        flexDirection: 'row',
        justifyContent: 'space-around'
    },
    button: {
        marginHorizontal: 5,
        alignItems: 'center',
        flex: 1,
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 4,
    },
    viewButton: {
        backgroundColor: 'blue',
    },
    deleteButton: {
        backgroundColor: 'red',
    },
    textButton: {
        color: 'white',
        fontWeight: 'bold'
    }

})

const ItemSeparator = () => <View style={styles.separator} />

const ReviewItem = ({ review, refetch }) => {
    const formattedDate = format(new Date(review.createdAt), 'dd.MM.yyyy');
    const navigate = useNavigate();
    const [deleteReview] = useMutation(DELETE_REVIEW);

    const handleViewRepo = () => {
        navigate(`/repository/${review.repository.id}`);
    };

    const handleDeleteReview = () => {
        Alert.alert(
            'Delete review',
            'Are you sure you want to delete this review?',
            [{
                text: 'Cancel',
            },
        {
            text: 'Delete',
            onPress: async () => {
                try {
                    await deleteReview({ variables: {id: review.id}});
                    await refetch();
                } catch (e) {
                    console.log(e);
                }
            }
        }]

        )
    }

    return (
        <View style={styles.container}>
        <View style={styles.reviewContainer}>
            <View style={styles.ratingContainer}>
            <Text style={styles.ratingText}>
                {review.rating}
            </Text>
            </View>
            <View style={styles.contentContainer}>
            <Text fontWeight="bold" style={styles.userText} >
                {review.repository.fullName}
            </Text>
            <Text style={styles.dateText}>
                {formattedDate}
            </Text>
            <Text>
                {review.text}
            </Text>
            </View> 
            </View>
            <View style={styles.buttonsContainer}>
                <Pressable style={[styles.button, styles.viewButton]} onPress={handleViewRepo}>
                    <Text style={styles.textButton}>View Repository</Text>
                </Pressable>
                <Pressable style={[styles.button, styles.deleteButton]} onPress={handleDeleteReview}>
                    <Text style={styles.textButton}>Delete Review</Text>
                </Pressable>
            </View>
        </View>

    )
};

const MyReviews = () => {
    const { data, refetch } = useQuery(GET_ME, {
        variables: { includeReviews: true },
        fetchPolicy: 'cache-and-network',
    });
    const reviews = data?.me?.reviews
        ? data.me.reviews.edges.map((edge) => edge.node)
        : [];

    return (
        <FlatList
            data={reviews}
            renderItem={({ item }) => <ReviewItem review={item} refetch={refetch}/>}
            keyExtractor={({ id }) => id}
            ItemSeparatorComponent={ItemSeparator} />
    );
};


export default MyReviews;