import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import { useFetchArticles } from "../../hooks/useFetchArticles";
import React from "react";

const PAGE_SIZE = 10;
const mockFilenames = Array.from({ length: 14 }, (_, i) => `article-${i + 1}`);

// Pages the way TinaCMS does for `last` + `before`: newest first, with
// startCursor on the first article returned and endCursor on the last.
jest.mock("../../services/server/articles", () => ({
  getArticles: jest.fn(async ({ pageParam }: { pageParam?: string }) => {
    const start = pageParam ? mockFilenames.indexOf(pageParam) + 1 : 0;
    const page = mockFilenames.slice(start, start + PAGE_SIZE);
    return {
      articlesConnection: {
        pageInfo: {
          hasPreviousPage: start + PAGE_SIZE < mockFilenames.length,
          startCursor: page[0],
          endCursor: page[page.length - 1],
        },
        edges: page.map((filename) => ({ node: { _sys: { filename } } })),
      },
    };
  }),
}));

const Wrapper = ({ children }: { children: React.ReactNode }) => {
  const [client] = React.useState(() => new QueryClient());
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
};

describe("useFetchArticles", () => {
  it("loads each article once when paging through the list", async () => {
    const { result } = renderHook(() => useFetchArticles(), {
      wrapper: Wrapper,
    });
    const filenames = () =>
      result.current.nextArticles.map((article) => article._sys.filename);

    await waitFor(() => expect(filenames()).toHaveLength(PAGE_SIZE));
    expect(result.current.hasMoreArticles).toBe(true);

    await act(async () => {
      await result.current.fetchMoreArticles();
    });

    await waitFor(() => expect(filenames()).toEqual(mockFilenames));
    expect(result.current.hasMoreArticles).toBe(false);
  });
});
