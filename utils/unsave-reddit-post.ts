export async function unsaveRedditPost(postId: string) {
  const id = postId.startsWith("t3_")
    ? postId
    : `t3_${postId}`;

  const response = await fetch(
    "https://www.reddit.com/api/unsave",
    {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: new URLSearchParams({ id })
    }
  );

if (!response.ok) {
  const errorBody = await response.text();

  throw new Error(
    `Failed to unsave post: HTTP ${response.status} ${response.statusText}\n${errorBody.slice(0, 500)}`
  );
}
}