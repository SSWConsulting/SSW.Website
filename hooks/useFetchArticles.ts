import { useInfiniteQuery } from "@tanstack/react-query";
import { getArticles } from "../services/server/articles";

export const ARTICLES_QUERY_KEY = "articlesKey";

export const useFetchArticles = () => {
  const { data, fetchNextPage, isFetchingNextPage, error, isLoading } =
    useInfiniteQuery({
      queryKey: [ARTICLES_QUERY_KEY],
      queryFn: getArticles,
      initialPageParam: undefined,
      getNextPageParam: (lastPage) => {
        // Articles come back newest first, so endCursor is the oldest one on the
        // page. startCursor would fetch almost the same page again.
        return lastPage.articlesConnection.pageInfo.endCursor;
      },
    });
  return {
    nextArticles:
      data?.pages.flat().flatMap((item) =>
        item.articlesConnection.edges.map((edge) => ({
          ...edge.node,
        }))
      ) || [],

    error,
    isLoadingFuturePages: isLoading,
    fetchMoreArticles: fetchNextPage,
    isFetchingArticles: isFetchingNextPage,
    hasMoreArticles:
      data?.pages[data?.pages.length - 1].articlesConnection.pageInfo
        .hasPreviousPage,
  };
};
