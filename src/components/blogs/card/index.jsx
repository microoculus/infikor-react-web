import React from "react";
import Link from "next/link";
import Image from "next/image";

const BlogCard = ({ blogs }) => {
  return blogs.length > 0 ? (
    blogs?.map((blog, index) => (
      <Link href={`/blogs/${blog.id}`} key={index} className="hover:-translate-y-2 duration-500">
        <div className="max-w-[25rem] rounded-lg shadow-2xs">
          <Image
            className="object-cover rounded-t-lg w-100"
            src={typeof blog.image === 'string' ? blog.image : blog.image?.src || '/img/blog-1.jpg'}
            alt={blog.title || 'Blog post image'}
            width={400}
            height={250}
          />
          <div className="py-3 px-1">
          <h2 className="text-[1.125rem] max-sm:text-[1rem] font-medium primary-text-color">
            {blog.title}
          </h2>
        </div>
      </div>
      </Link>
    ))
  ) : (
    <div>No Blogs Found</div>
  );
};

export default BlogCard;
