import Glass from "@/components/ui/Glass";
import PageHeader from "@/components/admin/PageHeader";
import PostForm from "../PostForm";
import { createPost } from "../actions";

export default function NewPostPage() {
  return (
    <>
      <PageHeader label="Content" title="New post" />
      <Glass className="p-6 sm:p-8">
        <PostForm action={createPost} submitLabel="Create post" />
      </Glass>
    </>
  );
}
