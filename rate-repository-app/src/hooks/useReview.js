import { useMutation } from "@apollo/client/react";
import { CREATE_REVIEW } from "../graphql/mutations";

const useReview = () => {
    const [mutate, result] = useMutation(CREATE_REVIEW);

    const createReview = async ({ ownerName, repoName, rating, review }) => {
        const { data } = await mutate({
            variables: {
                review: {
                    ownerName,
                    repositoryName: repoName,
                    rating: Number(rating),
                    text: review
                },
            },
        });
        return data;
    };
    return [createReview, result];
};

export default useReview;