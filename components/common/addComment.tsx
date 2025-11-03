'use client'
import { useEffect, useRef, useState } from "react";
import { CommentList } from "./commentsList";

type Comment = {
  commentText: string;
  author: string;
  date: Date;
};

export default function AddComment() {
  const [comments, setComments] = useState<Comment[]>([]);
  const [inputValue, setInputValue] = useState("");

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Focus the input when component mounts
    inputRef.current?.focus();
  }, []);


  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const newComment: Comment = {
      commentText: inputValue,
      author: "Jitesh",
      date: new Date(),
    };

    setComments((prev) => [...prev, newComment]);
    setInputValue("");
  };

  return (
    <div className="p-4">
      <form onSubmit={handleAdd} className="space-x-2">
        <input ref={inputRef}
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="border p-2 rounded"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-3 py-2 rounded"
        >
          Add Comment
        </button>
      </form>

      <CommentList commentList={comments} />
    </div>
  );
}
