import React from "react";

type Comment = {
    commentText: string;
    author: string;
    date: Date;
}
export function CommentList({ commentList }: { commentList: Comment[] }) {
    if (!commentList || commentList.length === 0) {
      return <p>No comments yet.</p>;
    }
  
    return (
      <div className="mt-4 space-y-3">
        {commentList.map((comment, index) => (
          <div key={index} className="border p-3 rounded">
            <p className="text-gray-800">{comment.commentText}</p>
            <p className="text-sm text-gray-600">Author: {comment.author}</p>
            <p className="text-xs text-gray-500">
              Date: {new Date(comment.date).toLocaleDateString()}
            </p>
          </div>
        ))}
      </div>
    );
  }
  