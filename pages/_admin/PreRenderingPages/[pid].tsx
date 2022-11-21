import { GetStaticPaths, GetStaticProps } from "next";
import React from "react";

function Post({ post }: any) {
  return <div>{post.body}</div>;
}

export default Post;

export const getStaticProps: GetStaticProps = async (context) => {
  console.log(`context:`, context.params);
  const id = context?.params?.pid;
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  const post = await res.json();

  if (!post) {
    return { notFound: true };
  }
  return {
    props: { post },
  };
};
// боломжит бүх url - үүдийг гаргаж өгдөг функц
export const getStaticPaths: GetStaticPaths = async () => {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts`);
  const posts = await res.json();

  const data = posts.map((post: any) => ({
    params: {
      pid: post.id.toString(),
    },
  }));
  return {
    paths: data,
    fallback: false, // paths - д байгаагаас өөр cid - тэй зам орж ирвэл 404 хуудсыг үзүүлнэ
  };
};
