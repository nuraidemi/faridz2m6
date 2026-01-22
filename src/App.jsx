import { useQuery } from "@tanstack/react-query";

const getPosts = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  if (!res.ok) {
    throw new Error("Ошибка загрузки");
  }
  return res.json();
};

function App() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["posts"],
    queryFn: getPosts,
    staleTime: 1000 * 60,
  });

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>{error.message}</div>;

  return (
    <>
      {data.map((post) => (
        <h2 key={post.id}>{post.title}</h2>
      ))}
    </>
  );
}

export default App;
