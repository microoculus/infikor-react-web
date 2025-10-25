import React from "react";
import BlogDetailViewPage from './index'

const page = async ({ params }) => {
  const param = await params;
  return (
    <>
      <BlogDetailViewPage param={param}/>
    </>
  );
};

export default page;
