import CreatePost from "@/components/CreatePost";
import WhoToFollow from "@/components/WhoToFollow";
import PostCard from "@/components/PostCard"; // Adicionado
import { getPosts } from "@/src/actions/post.action"; // Adicionado
import { currentUser } from "@clerk/nextjs/server";
import { getDbUserId } from "@/src/actions/user.action";

export default async function Home() {
  const user = await currentUser();
  const posts = await getPosts();
  const dbUserId = await getDbUserId();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-10 gap-6">
      {/* Coluna principal */}
      <div className="lg:col-span-6">
        {/* Criar Post */}
        {user ? <CreatePost /> : null}

        {/* Listagem de Posts */}
        <div className="space-y-6">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} dbUserId={dbUserId} />
          ))}
        </div>
      </div>

      {/* Sidebar */}
      <div className="hidden lg:block lg:col-span-4 sticky top-20">
        <WhoToFollow />
      </div>
    </div>
  );
}
