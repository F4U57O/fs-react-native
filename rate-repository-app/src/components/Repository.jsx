import RepositoryItem from "./RepositoryItem";
import { GET_REPOSITORY, GET_REVIEWS } from "../graphql/queries";
import { useParams } from "react-router-native";
import { Text, View, StyleSheet, FlatList } from "react-native";
import { useQuery } from "@apollo/client/react";
import ReviewItem from "./ReviewItem";

const styles = StyleSheet.create({
    container: {
        paddingTop: 10,
    
    },
    seperator: {
        height: 10,
    }
});

const ItemSeparator = () => <View style={styles.seperator} />;

const Repository = () => {
    const { id } = useParams();
    const { data, error } = useQuery(GET_REPOSITORY, {
        fetchPolicy: 'cache-and-network',
        variables: { id },
    });
    const { data: reviewsData, error: reviewsError } = useQuery(GET_REVIEWS, {
        fetchPolicy: 'cache-and-network',
        variables: { id },
    });
    if ( error || reviewsError ||!data?.repository) {
        return <Text>No data found</Text>;
    }
    const repository = data.repository;
    const reviews = reviewsData?.repository?.reviews?.edges.map((edge) => edge.node) || [];
    return (
        <FlatList
            data={reviews}
            renderItem={({ item }) => <ReviewItem review={item} />}
            keyExtractor={({ id }) => id}
            ItemSeparatorComponent={ItemSeparator}
            ListHeaderComponent={() => ( 
        <View style={styles.container}>
            <RepositoryItem item={repository} githubLink />
            <ItemSeparator />
        </View>
        )} />
    );
};

export default Repository;